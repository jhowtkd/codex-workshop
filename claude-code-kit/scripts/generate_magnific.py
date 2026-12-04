#!/usr/bin/env python3
"""Magnific GPT Image 2.5 / Sunburst adapter for portable Claude Code skills.

Only the Python standard library is needed for --dry-run. Real runs also use
Pillow and the adjacent check_alpha.py. A new run makes at most ONE POST;
--resume only polls/downloads the task already recorded in the JSON sidecar.

Official schema reviewed on 2026-12-04:
https://docs.magnific.com/api-reference/text-to-image/gpt-image-2-5/generate
https://docs.magnific.com/api-reference/text-to-image/gpt-image-2-5/task-by-id
https://docs.magnific.com/api-reference/text-to-image/gpt-image-2-5-edit/edit
"""

from __future__ import annotations

import argparse
import base64
from datetime import datetime, timezone
import hashlib
from io import BytesIO
import json
import math
import os
from pathlib import Path
import re
import shutil
import sys
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request


API_BASE = "https://api.magnific.com/v1/ai/text-to-image/"
GENERATE_ENDPOINT = API_BASE + "gpt-image-2-5"
EDIT_ENDPOINT = API_BASE + "gpt-image-2-5-edit"
MODEL = "gpt-image-2-5"
VARIANT = "sunburst"
QUALITIES = ("low", "medium", "high", "xhigh", "max")
RESOLUTIONS = ("1k", "2k", "4k")
ASPECT_RATIOS = (
    "auto", "square_1_1", "classic_4_3", "traditional_3_4",
    "widescreen_16_9", "social_story_9_16", "film_horizontal_21_9",
    "standard_3_2", "portrait_2_3", "horizontal_2_1", "banner_3_1",
)
MAX_REFERENCE_BYTES = 20 * 1024 * 1024
MAX_REFERENCES_BYTES = 64 * 1024 * 1024
MAX_DOWNLOAD_BYTES = 128 * 1024 * 1024
MAX_RESPONSE_BYTES = 2 * 1024 * 1024
PNG_SIGNATURE = b"\x89PNG\r\n\x1a\n"
PENDING_STATUSES = {"CREATED", "IN_PROGRESS"}
USER_AGENT = "landing-page-job-magnific/1.0"


class AdapterError(Exception):
    """An intentional error whose message contains no remote response/secrets."""


class PollTimeout(AdapterError):
    pass


class RemoteFailed(AdapterError):
    pass


def now() -> str:
    return datetime.now(timezone.utc).isoformat()


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as source:
        for chunk in iter(lambda: source.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def exists(path: Path) -> bool:
    # Also reject dangling symlinks; opening a destination must never follow one.
    return os.path.lexists(path)


def absolute(path: Path) -> Path:
    return path.expanduser().absolute()


def write_json(path: Path, value: dict, *, exclusive: bool = False) -> None:
    """Flush every transition; updates atomically replace the previous state."""
    encoded = (json.dumps(value, ensure_ascii=False, indent=2) + "\n").encode("utf-8")
    temporary = None
    if exclusive:
        descriptor = os.open(path, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600)
    else:
        descriptor, name = tempfile.mkstemp(prefix=path.name + ".", suffix=".tmp", dir=path.parent)
        temporary = Path(name)
    try:
        with os.fdopen(descriptor, "wb") as target:
            target.write(encoded)
            target.flush()
            os.fsync(target.fileno())
        if temporary is not None:
            os.replace(temporary, path)
    finally:
        if temporary is not None and temporary.exists():
            temporary.unlink()


def save_state(path: Path, metadata: dict, **changes) -> None:
    metadata.update(changes)
    metadata["updated_at"] = now()
    write_json(path, metadata)


def safe_task_id(value) -> str:
    if not isinstance(value, str) or not re.fullmatch(r"[A-Za-z0-9_-]{1,200}", value):
        raise AdapterError("A API não forneceu um task_id válido; não reenvie a geração.")
    return value


def https_url(value) -> str:
    if not isinstance(value, str) or any(ord(char) < 32 for char in value):
        raise AdapterError("O resultado não contém uma URL HTTPS válida.")
    try:
        parsed = urllib.parse.urlsplit(value)
        valid = (parsed.scheme == "https" and parsed.hostname and not parsed.username
                 and not parsed.password and parsed.port in (None, 443))
    except ValueError:
        valid = False
    if not valid:
        raise AdapterError("O download aceita apenas HTTPS sem credenciais na URL.")
    return value


class NoAPIRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        # Never redirect a POST or forward x-magnific-api-key to another URL.
        raise AdapterError("A API tentou redirecionar a requisição; o redirecionamento foi bloqueado.")


class HTTPSDownloadRedirect(urllib.request.HTTPRedirectHandler):
    max_redirections = 5

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        # Rebuild the request with this small allowlist, never API/auth headers.
        return urllib.request.Request(
            https_url(newurl), method="GET",
            headers={"Accept": "image/png", "User-Agent": USER_AGENT},
        )


def api_json(method: str, endpoint: str, api_key: str, timeout: float,
             payload: dict | None = None) -> dict:
    allowed = endpoint in {GENERATE_ENDPOINT, EDIT_ENDPOINT}
    if method == "GET":
        base, _, identifier = endpoint.rpartition("/")
        allowed = base in {GENERATE_ENDPOINT, EDIT_ENDPOINT} and bool(
            re.fullmatch(r"[A-Za-z0-9_-]{1,200}", identifier)
        )
    if not allowed or method not in {"POST", "GET"}:
        raise AdapterError("Endpoint inesperado. Nenhuma credencial foi enviada.")
    headers = {"Accept": "application/json", "User-Agent": USER_AGENT,
               "x-magnific-api-key": api_key}
    data = None
    if payload is not None:
        data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        headers["Content-Type"] = "application/json"
    request = urllib.request.Request(endpoint, data=data, headers=headers, method=method)
    # urllib has no automatic POST retry; redirects are explicitly disabled.
    opener = urllib.request.build_opener(NoAPIRedirect())
    with opener.open(request, timeout=timeout) as response:
        raw = response.read(MAX_RESPONSE_BYTES + 1)
    if len(raw) > MAX_RESPONSE_BYTES:
        raise AdapterError("A resposta da API ultrapassou o limite local.")
    try:
        result = json.loads(raw)
    except (ValueError, UnicodeError):
        raise AdapterError("A resposta da API não contém JSON válido.") from None
    if not isinstance(result, dict) or not isinstance(result.get("data"), dict):
        raise AdapterError("A resposta da API não contém o objeto data documentado.")
    return result["data"]


def parser() -> argparse.ArgumentParser:
    command = argparse.ArgumentParser(
        description="Gera/edita um PNG com Magnific GPT Image 2.5, variant sunburst. "
                    "--dry-run é offline; --resume nunca envia uma nova geração.",
    )
    command.add_argument("--prompt-file", type=Path, help="Prompt UTF-8 (obrigatório sem --resume).")
    command.add_argument("--output", type=Path, help="Novo arquivo .png (obrigatório sem --resume).")
    command.add_argument("--reference", type=Path, action="append", default=[],
                         help="Arquivo local PNG/JPEG/WebP; repetível. Ativa o endpoint de edição.")
    backgrounds = command.add_mutually_exclusive_group()
    backgrounds.add_argument("--transparent", dest="background", action="store_const",
                             const="transparent", help="Exige transparência real (padrão).")
    backgrounds.add_argument("--opaque", dest="background", action="store_const",
                             const="opaque", help="Fundo preenchido, para imagem completa/OpenGraph.")
    command.add_argument("--quality", choices=QUALITIES, help="Padrão: medium.")
    command.add_argument("--resolution", choices=RESOLUTIONS, help="Padrão: 1k.")
    command.add_argument("--aspect-ratio", choices=ASPECT_RATIOS, help="Padrão: auto.")
    command.add_argument("--resume", type=Path, metavar="METADATA",
                         help="Retoma o task_id do .png.json usando apenas GET/download.")
    command.add_argument("--dry-run", action="store_true",
                         help="Valida/mostra o plano sem chave, dependências externas ou rede.")
    command.add_argument("--request-timeout", type=float, default=60.0,
                         help="Timeout de cada operação HTTP, em segundos (padrão: 60).")
    command.add_argument("--poll-timeout", type=float, default=600.0,
                         help="Tempo máximo de consulta nesta execução (padrão: 600 segundos).")
    command.add_argument("--poll-interval", type=float, default=5.0,
                         help="Intervalo de consultas GET (padrão: 5 segundos).")
    return command


def validate_timing(args) -> None:
    for value in (args.request_timeout, args.poll_timeout, args.poll_interval):
        if not math.isfinite(value) or value <= 0:
            raise AdapterError("Timeouts e intervalo devem ser números positivos e finitos.")


def prepare(args) -> tuple[dict, dict, Path]:
    if args.prompt_file is None or args.output is None:
        raise AdapterError("Informe --prompt-file e --output, ou use --resume METADATA.")
    output = absolute(args.output)
    metadata_path = output.with_name(output.name + ".json")
    if output.suffix.lower() != ".png":
        raise AdapterError("A saída deve terminar em .png.")
    if exists(output) or exists(metadata_path):
        raise AdapterError("Saída ou proveniência já existe. Use --resume ou um novo nome de versão.")
    prompt_path = absolute(args.prompt_file)
    prompt = prompt_path.read_text(encoding="utf-8")
    if not prompt.strip() or len(prompt) > 32000:
        raise AdapterError("O prompt deve ter conteúdo e no máximo 32000 caracteres.")
    if len(args.reference) > 16:
        raise AdapterError("A edição aceita até 16 referências.")
    references = []
    for source in args.reference:
        source = absolute(source)
        if not source.is_file() or source.suffix.lower() not in {".png", ".jpg", ".jpeg", ".webp"}:
            raise AdapterError("As referências devem ser arquivos locais PNG, JPEG ou WebP.")
        size = source.stat().st_size
        if not 0 < size <= MAX_REFERENCE_BYTES:
            raise AdapterError("Cada referência deve ter conteúdo e no máximo 20 MiB.")
        references.append({"path": str(source), "sha256": sha256_file(source), "bytes": size})
    if sum(reference["bytes"] for reference in references) > MAX_REFERENCES_BYTES:
        raise AdapterError("As referências devem totalizar no máximo 64 MiB.")
    payload = {
        "prompt": prompt, "variant": VARIANT, "num_images": 1,
        "quality": args.quality or "medium", "resolution": args.resolution or "1k",
        "aspect_ratio": args.aspect_ratio or "auto", "output_format": "png",
        "background": args.background or "transparent",
    }
    metadata = {
        "schema_version": 1, "provider": "magnific", "model": MODEL,
        "created_at": now(), "state": "prepared",
        "endpoint": EDIT_ENDPOINT if references else GENERATE_ENDPOINT,
        "output": str(output), "prompt_file": str(prompt_path), "prompt": prompt,
        "prompt_sha256": hashlib.sha256(prompt.encode("utf-8")).hexdigest(),
        "references": references,
        "parameters": {key: value for key, value in payload.items() if key != "prompt"},
        "task_id": None, "post_attempts": 0, "automatic_post_retries": 0,
        "cost_estimate": None, "visual_review_required": True,
    }
    return payload, metadata, metadata_path


def prepare_resume(args) -> tuple[dict, Path]:
    if any((args.prompt_file, args.output, args.reference, args.background,
            args.quality, args.resolution, args.aspect_ratio)):
        raise AdapterError("--resume usa os parâmetros salvos; não combine com parâmetros de geração.")
    path = absolute(args.resume)
    if path.stat().st_size > 1024 * 1024:
        raise AdapterError("Arquivo de proveniência excede o limite local.")
    metadata = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(metadata, dict) or metadata.get("schema_version") != 1:
        raise AdapterError("Formato de proveniência não reconhecido.")
    if (metadata.get("provider") != "magnific" or metadata.get("model") != MODEL
            or metadata.get("endpoint") not in {GENERATE_ENDPOINT, EDIT_ENDPOINT}):
        raise AdapterError("A proveniência não pertence a este adaptador Magnific.")
    safe_task_id(metadata.get("task_id"))
    parameters = metadata.get("parameters", {})
    if (not isinstance(parameters, dict) or parameters.get("variant") != VARIANT
            or parameters.get("num_images") != 1 or parameters.get("output_format") != "png"
            or parameters.get("background") not in {"transparent", "opaque"}):
        raise AdapterError("Parâmetros salvos incompatíveis com este adaptador.")
    if not isinstance(metadata.get("output"), str):
        raise AdapterError("A proveniência não contém o caminho de saída.")
    output = Path(metadata["output"])
    if not output.is_absolute() or output.suffix.lower() != ".png":
        raise AdapterError("A proveniência deve conter um caminho absoluto para um PNG.")
    if exists(output):
        raise AdapterError("A saída já existe; a retomada não sobrescreve arquivos. Confira o PNG salvo.")
    return metadata, path


def add_reference_payload(payload: dict, metadata: dict, image_module) -> None:
    encoded = []
    for reference in metadata["references"]:
        with Path(reference["path"]).open("rb") as source:
            raw = source.read(MAX_REFERENCE_BYTES + 1)
        if (len(raw) != reference["bytes"]
                or hashlib.sha256(raw).hexdigest() != reference["sha256"]):
            raise AdapterError("Uma referência mudou durante a preparação; nenhuma geração foi enviada.")
        with image_module.open(BytesIO(raw)) as image:
            if image.format not in {"PNG", "JPEG", "WEBP"}:
                raise AdapterError("Formato real da referência não suportado.")
            image.verify()
        encoded.append(base64.b64encode(raw).decode("ascii"))
    if encoded:
        payload["reference_images"] = encoded


def preview(metadata: dict, path: Path, *, resume: bool) -> None:
    # Do not dump prompts, base64 references, API keys or remote response bodies.
    print(json.dumps({
        "state": "dry_run", "provider": "magnific", "model": MODEL,
        "endpoint": metadata["endpoint"], "parameters": metadata["parameters"],
        "output": metadata["output"], "provenance": str(path),
        "task_id": metadata.get("task_id"),
        "prompt_characters": len(metadata.get("prompt", "")),
        "references": metadata.get("references", []),
        "network_request": False, "post_requests_if_executed": 0 if resume else 1,
        "automatic_post_retries": 0,
        "reference_encoding": "base64" if metadata.get("references") else None,
        "reference_decode_validation": "deferred_until_real_run",
        "cost_estimate": None,
    }, ensure_ascii=False, indent=2))


def record_task(data: dict, metadata: dict, path: Path) -> str:
    if safe_task_id(data.get("task_id")) != metadata["task_id"]:
        raise AdapterError("A API retornou um task_id diferente do solicitado.")
    status = data.get("status")
    if status not in PENDING_STATUSES | {"COMPLETED", "FAILED"}:
        raise AdapterError("A API retornou um estado de tarefa não reconhecido.")
    changes = {"remote_status": status, "last_polled_at": now()}
    if status == "COMPLETED":
        generated = data.get("generated")
        if not isinstance(generated, list) or len(generated) != 1:
            raise AdapterError("A tarefa concluída não contém exatamente uma imagem.")
        changes["generated_urls"] = [https_url(generated[0])]
        changes["state"] = "ready_to_download"
    elif status == "FAILED":
        changes["state"] = "remote_failed"
    else:
        changes["state"] = "polling"
    save_state(path, metadata, **changes)
    if status == "FAILED":
        raise RemoteFailed("A tarefa falhou no provedor; nenhuma nova geração foi enviada.")
    return status


def poll_task(metadata: dict, path: Path, api_key: str, args, initial: dict | None) -> str:
    deadline = time.monotonic() + args.poll_timeout
    if initial is not None and record_task(initial, metadata, path) == "COMPLETED":
        return metadata["generated_urls"][0]
    task_url = metadata["endpoint"] + "/" + safe_task_id(metadata["task_id"])
    while True:
        remaining = deadline - time.monotonic()
        if remaining <= 0:
            raise PollTimeout("A consulta atingiu o tempo limite; retome com --resume.")
        data = api_json("GET", task_url, api_key, min(args.request_timeout, remaining))
        if record_task(data, metadata, path) == "COMPLETED":
            return metadata["generated_urls"][0]
        remaining = deadline - time.monotonic()
        if remaining <= 0:
            raise PollTimeout("A consulta atingiu o tempo limite; retome com --resume.")
        time.sleep(min(args.poll_interval, remaining, 60.0))


def download(url: str, output: Path, timeout: float) -> Path:
    """Use a completely separate client with no API key, even across redirects."""
    request = urllib.request.Request(
        https_url(url), method="GET", headers={"Accept": "image/png", "User-Agent": USER_AGENT},
    )
    opener = urllib.request.build_opener(HTTPSDownloadRedirect())
    descriptor, name = tempfile.mkstemp(prefix=output.name + ".download-", suffix=".tmp", dir=output.parent)
    temporary = Path(name)
    try:
        with os.fdopen(descriptor, "wb") as target:
            with opener.open(request, timeout=timeout) as response:
                size = 0
                while True:
                    chunk = response.read(min(1024 * 1024, MAX_DOWNLOAD_BYTES + 1 - size))
                    if not chunk:
                        break
                    size += len(chunk)
                    if size > MAX_DOWNLOAD_BYTES:
                        raise AdapterError("O download ultrapassou o limite local de 128 MiB.")
                    target.write(chunk)
            target.flush()
            os.fsync(target.fileno())
        return temporary
    except BaseException:
        temporary.unlink(missing_ok=True)
        raise


def publish_output(temporary: Path, output: Path) -> None:
    """Exclusive creation also handles a collision that occurs after preflight."""
    with output.open("xb") as target, temporary.open("rb") as source:
        shutil.copyfileobj(source, target, length=1024 * 1024)
        target.flush()
        os.fsync(target.fileno())
    temporary.unlink()


def finish_image(url: str, metadata: dict, path: Path, args, image_module, alpha_statistics) -> int:
    output = Path(metadata["output"])
    save_state(path, metadata, state="downloading", download_started_at=now())
    temporary = download(url, output, args.request_timeout)
    # Keep the paid download recoverable if decoding/publication fails locally.
    save_state(path, metadata, downloaded_file=str(temporary))
    with temporary.open("rb") as source:
        if source.read(8) != PNG_SIGNATURE:
            raise AdapterError("O provedor não retornou PNG; o download foi preservado para revisão.")
    with image_module.open(temporary) as image:
        if image.format != "PNG":
            raise AdapterError("O arquivo retornado não é PNG.")
        image.verify()
    stats = alpha_statistics(temporary)
    digest = sha256_file(temporary)
    size = temporary.stat().st_size
    valid = stats["has_visible_pixels"] and (
        metadata["parameters"]["background"] != "transparent" or stats["passes_transparency_check"]
    )
    publish_output(temporary, output)
    stats["file"] = str(output)
    metadata.pop("downloaded_file", None)
    save_state(path, metadata, state="generated" if valid else "generated_needs_review",
               completed_at=now(), sha256=digest, bytes=size, alpha_check=stats)
    print(json.dumps({
        "state": metadata["state"], "output": str(output), "provenance": str(path),
        "task_id": metadata["task_id"], "alpha_check_passed": stats["passes_transparency_check"],
        "visual_review_required": True,
    }, ensure_ascii=False, indent=2))
    if not valid:
        print("PNG salvo, mas reprovado em transparência/visibilidade. Não houve nova geração.", file=sys.stderr)
    return 0 if valid else 1


def report_failure(error: BaseException, metadata: dict, path: Path, phase: str) -> int:
    """Never print exception text from HTTP/network/image libraries or headers."""
    changes = {"error_type": type(error).__name__, "failed_phase": phase, "finished_at": now()}
    if isinstance(error, urllib.error.HTTPError):
        changes["http_status"] = error.code
        error.close()
    if phase == "submit" and not metadata.get("task_id"):
        definitive_rejection = (isinstance(error, urllib.error.HTTPError)
                                and 400 <= error.code < 500 and error.code != 408)
        changes["state"] = "rejected" if definitive_rejection else "uncertain"
        message = "Resultado do POST não confirmado. Consulte a conta antes de criar outra geração."
    elif isinstance(error, RemoteFailed):
        changes["state"] = "remote_failed"
        message = "O provedor informou falha; não houve nova geração."
    elif isinstance(error, PollTimeout):
        changes["state"] = "poll_timeout"
        message = "Tempo de consulta esgotado. --resume retoma esta tarefa sem novo POST."
    else:
        changes["state"] = "download_error" if phase == "download" else "poll_error"
        message = "Tarefa registrada. --resume consulta/baixa a mesma tarefa sem novo POST."
    metadata.update(changes)
    try:
        save_state(path, metadata)
    except OSError:
        print("Não foi possível atualizar a proveniência; preserve o arquivo e o task_id abaixo.", file=sys.stderr)
    print(json.dumps({
        "state": metadata["state"], "provenance": str(path),
        "task_id": metadata.get("task_id"), "http_status": changes.get("http_status"),
        "error_type": type(error).__name__, "message": message,
        "automatic_post_retries": 0,
    }, ensure_ascii=False), file=sys.stderr)
    return 130 if isinstance(error, KeyboardInterrupt) else 3


def main(argv: list[str] | None = None) -> int:
    args = parser().parse_args(argv)
    try:
        validate_timing(args)
        if args.resume:
            metadata, metadata_path = prepare_resume(args)
            payload = None
        else:
            payload, metadata, metadata_path = prepare(args)
    except (OSError, ValueError, AdapterError) as error:
        message = str(error) if isinstance(error, AdapterError) else "Não foi possível validar os arquivos locais."
        print(message, file=sys.stderr)
        return 2
    if args.dry_run:
        preview(metadata, metadata_path, resume=bool(args.resume))
        return 0
    api_key = os.environ.get("MAGNIFIC_API_KEY", "").strip()
    if not api_key or "\n" in api_key or "\r" in api_key:
        print("Configure MAGNIFIC_API_KEY no ambiente; não coloque a chave no prompt.", file=sys.stderr)
        return 2
    try:
        from PIL import Image
        from check_alpha import alpha_statistics
        if payload is not None:
            add_reference_payload(payload, metadata, Image)
        Path(metadata["output"]).parent.mkdir(parents=True, exist_ok=True)
        if exists(Path(metadata["output"])):
            raise AdapterError("A saída passou a existir; nenhuma geração será enviada.")
        if payload is not None:
            # The exclusive sidecar is the guard against accidental same-name reruns.
            # A crash after this point must be treated as an uncertain submission.
            metadata.update(state="submitting", submitted_at=now(), post_attempts=1)
            write_json(metadata_path, metadata, exclusive=True)
        else:
            save_state(metadata_path, metadata, state="resuming", resumed_at=now())
    except (ImportError, OSError, ValueError, AdapterError) as error:
        message = ("Instale Pillow e mantenha check_alpha.py ao lado deste script."
                   if isinstance(error, ImportError) else "Pré-checagem local falhou; nenhuma geração foi enviada.")
        print(message, file=sys.stderr)
        return 2
    phase = "submit" if payload is not None else "poll"
    try:
        initial = None
        if payload is not None:
            initial = api_json("POST", metadata["endpoint"], api_key, args.request_timeout, payload)
            # Save the ID before interpreting status, URLs or any other fields.
            metadata["task_id"] = safe_task_id(initial.get("task_id"))
            save_state(metadata_path, metadata, state="submitted", accepted_at=now())
        phase = "poll"
        url = poll_task(metadata, metadata_path, api_key, args, initial)
        phase = "download"
        return finish_image(url, metadata, metadata_path, args, Image, alpha_statistics)
    except (Exception, KeyboardInterrupt) as error:
        return report_failure(error, metadata, metadata_path, phase)


if __name__ == "__main__":
    raise SystemExit(main())
