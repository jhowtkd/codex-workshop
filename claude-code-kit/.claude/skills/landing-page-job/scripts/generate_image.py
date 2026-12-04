#!/usr/bin/env python3
"""Portable OpenAI Images adapter for Claude Code.

Dry-run is completely offline and imports neither OpenAI nor Pillow.
One execution submits at most one generation/edit request (n=1, no retries).
"""

from __future__ import annotations

import argparse
import base64
from contextlib import ExitStack
from datetime import datetime, timezone
import hashlib
import json
import os
from pathlib import Path
import re
import sys
import uuid


DEFAULT_MODEL = "gpt-image-2.6-sunburst"
API_BASE = "https://api.openai.com/v1"
MAX_REFERENCE_BYTES = 50 * 1024 * 1024


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as source:
        for chunk in iter(lambda: source.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def now() -> str:
    return datetime.now(timezone.utc).isoformat()


def request_id(value) -> str | None:
    # Never print response headers or raw SDK exceptions.
    if isinstance(value, str) and re.fullmatch(r"[A-Za-z0-9_.:-]{1,200}", value):
        return value
    return None


def write_json(path: Path, data: dict, *, exclusive: bool = False) -> None:
    with path.open("x" if exclusive else "w", encoding="utf-8") as out:
        json.dump(data, out, ensure_ascii=False, indent=2)
        out.write("\n")


def parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(
        description="Gera ou edita um PNG pela API OpenAI. Use --dry-run para conferir sem custo."
    )
    p.add_argument("--prompt-file", type=Path, required=True)
    p.add_argument("--output", type=Path, required=True)
    p.add_argument("--reference", type=Path, action="append", default=[],
                   help="Imagem de entrada; repetível. Com referência, usa o endpoint de edição.")
    p.add_argument("--model", default=os.environ.get("OPENAI_IMAGE_MODEL", DEFAULT_MODEL))
    p.add_argument("--transparent", action="store_true")
    p.add_argument("--size", default="1024x1024")
    p.add_argument("--quality", choices=["low", "medium", "high", "xhigh", "max", "auto"],
                   default="medium")
    p.add_argument("--dry-run", action="store_true",
                   help="Valida arquivos e mostra parâmetros sem importar o SDK, acessar chave ou rede.")
    return p


def prepare(args) -> tuple[dict, dict, Path]:
    if args.output.suffix.lower() != ".png":
        raise ValueError("A saída deste adaptador deve terminar em .png.")
    metadata_path = args.output.with_name(args.output.name + ".json")
    if args.output.exists() or metadata_path.exists():
        raise ValueError("Saída ou proveniência já existe. Escolha um nome de versão novo.")
    if not args.model.strip():
        raise ValueError("Informe um modelo de imagem válido.")
    if args.size != "auto":
        match = re.fullmatch(r"([1-9][0-9]*)x([1-9][0-9]*)", args.size)
        if not match:
            raise ValueError("Tamanho inválido; use WIDTHxHEIGHT ou auto.")
        width, height = map(int, match.groups())
        if (width % 16 or height % 16 or max(width, height) > 3840
                or max(width, height) > 3 * min(width, height)
                or not 655360 <= width * height <= 8294400):
            raise ValueError("Dimensões fora dos limites documentados para GPT-Image-2.6.")
    prompt = args.prompt_file.read_text(encoding="utf-8")
    if not prompt.strip() or len(prompt) > 32000:
        raise ValueError("O prompt precisa ter conteúdo e no máximo 32000 caracteres.")
    if len(args.reference) > 16:
        raise ValueError("Este adaptador aceita até 16 imagens de referência.")
    references = []
    for ref in args.reference:
        if not ref.is_file() or ref.suffix.lower() not in {".png", ".jpg", ".jpeg", ".webp"}:
            raise ValueError("Referências devem ser arquivos PNG, JPEG ou WebP existentes.")
        size = ref.stat().st_size
        if not 0 < size < MAX_REFERENCE_BYTES:
            raise ValueError("Cada referência deve ter conteúdo e menos de 50 MiB.")
        references.append({"path": str(ref), "sha256": sha256_file(ref), "bytes": size})
    payload = {
        "model": args.model,
        "prompt": prompt,
        "size": args.size,
        "quality": args.quality,
        "background": "transparent" if args.transparent else "opaque",
        "output_format": "png",
        "n": 1,
    }
    metadata = {
        "schema_version": 1,
        "created_at": now(),
        "state": "prepared",
        "provider": "openai",
        "endpoint": API_BASE + ("/images/edits" if references else "/images/generations"),
        "output": str(args.output),
        "prompt_file": str(args.prompt_file),
        "prompt": prompt,
        "prompt_sha256": hashlib.sha256(prompt.encode("utf-8")).hexdigest(),
        "references": references,
        "model": args.model,
        "parameters": {key: value for key, value in payload.items() if key not in {"model", "prompt"}},
        "request_id": None,
        "usage": None,
        "automatic_retries": 0,
        "cost_estimate": None,
    }
    return payload, metadata, metadata_path


def main(argv: list[str] | None = None) -> int:
    args = parser().parse_args(argv)
    try:
        payload, metadata, metadata_path = prepare(args)
    except (OSError, ValueError) as error:
        print(str(error), file=sys.stderr)
        return 2
    if args.dry_run:
        preview = {key: value for key, value in metadata.items() if key != "prompt"}
        preview.update({"state": "dry_run", "network_request": False,
                        "prompt_characters": len(payload["prompt"]),
                        "provenance_file": str(metadata_path)})
        print(json.dumps(preview, ensure_ascii=False, indent=2))
        return 0
    if not os.environ.get("OPENAI_API_KEY"):
        print("Configure OPENAI_API_KEY no ambiente; não coloque a chave no prompt.", file=sys.stderr)
        return 2
    try:
        from openai import APIConnectionError, APIStatusError, OpenAI
        from PIL import Image
        from check_alpha import alpha_statistics
    except ImportError:
        print("Instale os requisitos do kit antes de executar a geração.", file=sys.stderr)
        return 2
    # Decode references before spending anything. No source image is modified.
    try:
        for ref in args.reference:
            with Image.open(ref) as image:
                image.verify()
        args.output.parent.mkdir(parents=True, exist_ok=True)
        write_json(metadata_path, metadata, exclusive=True)
    except (OSError, ValueError) as error:
        print(f"Pré-checagem local falhou ({type(error).__name__}); nenhuma geração enviada.",
              file=sys.stderr)
        return 2

    generated_path = args.output
    try:
        with OpenAI(base_url=API_BASE, max_retries=0, timeout=300.0) as client:
            with ExitStack() as stack:
                if args.reference:
                    files = [stack.enter_context(path.open("rb")) for path in args.reference]
                    result = client.images.edit(image=files, **payload)
                else:
                    result = client.images.generate(**payload)
        metadata["request_id"] = request_id(getattr(result, "_request_id", None))
        usage = getattr(result, "usage", None)
        if hasattr(usage, "model_dump"):
            metadata["usage"] = usage.model_dump(mode="json")
        elif isinstance(usage, dict):
            metadata["usage"] = usage
        if not result.data or not result.data[0].b64_json:
            raise ValueError("A API retornou resposta sem imagem.")
        data = base64.b64decode(result.data[0].b64_json, validate=True)
        if not data.startswith(b"\x89PNG\r\n\x1a\n"):
            raise ValueError("A API não retornou um PNG válido.")
        try:
            with args.output.open("xb") as image_file:
                image_file.write(data)
        except FileExistsError:
            # Preserve paid output if another process created the desired name meanwhile.
            generated_path = args.output.with_name(args.output.stem + ".recovered-" + uuid.uuid4().hex[:8] + ".png")
            with generated_path.open("xb") as image_file:
                image_file.write(data)
            metadata["output"] = str(generated_path)
            metadata["output_name_collision"] = True
        stats = alpha_statistics(generated_path)
        metadata.update({"completed_at": now(), "sha256": sha256_file(generated_path),
                         "bytes": len(data), "alpha_check": stats})
        valid = stats["has_visible_pixels"] and (
            not args.transparent or stats["passes_transparency_check"]
        )
        metadata["state"] = "generated" if valid else "generated_needs_review"
        write_json(metadata_path, metadata)
        print(json.dumps({"state": metadata["state"], "output": str(generated_path),
                          "provenance": str(metadata_path), "request_id": metadata["request_id"],
                          "alpha_check_passed": stats["passes_transparency_check"],
                          "visual_review_required": True}, ensure_ascii=False, indent=2))
        if not valid:
            print("Imagem salva, mas falhou na verificação de alpha/visibilidade. Não houve nova tentativa.",
                  file=sys.stderr)
        return 0 if valid else 1
    except APIConnectionError:
        metadata.update({"state": "uncertain", "finished_at": now(),
                         "error_type": "connection_or_timeout",
                         "message": "Resultado remoto incerto. Não repetir automaticamente."})
    except APIStatusError as error:
        status = error.status_code
        metadata.update({"state": "uncertain" if status >= 500 or status == 408 else "failed",
                         "finished_at": now(), "http_status": status,
                         "request_id": request_id(getattr(error, "request_id", None)),
                         "error_type": "api_status_error"})
    except Exception as error:
        metadata.update({"state": "output_error", "finished_at": now(),
                         "error_type": type(error).__name__,
                         "message": "Falha ao processar ou salvar a resposta; não repetir automaticamente."})
    try:
        write_json(metadata_path, metadata)
    except OSError:
        print("Não foi possível atualizar a proveniência; confira os arquivos antes de repetir.", file=sys.stderr)
    print(json.dumps({"state": metadata["state"], "provenance": str(metadata_path),
                      "request_id": metadata.get("request_id"),
                      "http_status": metadata.get("http_status"),
                      "message": "A chamada não foi repetida. Confira a falha antes de uma nova execução."},
                     ensure_ascii=False), file=sys.stderr)
    return 3


if __name__ == "__main__":
    raise SystemExit(main())
