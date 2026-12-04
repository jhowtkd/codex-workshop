"""Offline-only regression checks for a paid async API adapter. No network."""
import contextlib
import importlib.util
import io
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch
import urllib.error
import urllib.request

from PIL import Image

SCRIPT = Path(__file__).resolve().parents[1] / 'scripts' / 'generate_magnific.py'
sys.path.insert(0, str(SCRIPT.parent))
spec = importlib.util.spec_from_file_location('generate_magnific', SCRIPT)
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)


class FakeResponse:
    def __init__(self, raw):
        self.raw = io.BytesIO(raw)
    def __enter__(self):
        return self
    def __exit__(self, *_):
        return False
    def read(self, count=-1):
        return self.raw.read(count)


class AdapterTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.prompt = self.root / 'prompt.txt'
        self.prompt.write_text('A blue circle with a transparent background.', encoding='utf-8')
        self.output = self.root / 'asset.png'
        self.meta = self.root / 'asset.png.json'
        self.key = 'offline-test-secret-not-real'
        self.environment = patch.dict(os.environ, {'MAGNIFIC_API_KEY': self.key})
        self.environment.start()
        self.addCleanup(self.environment.stop)
        self.calls = []
        self.output_bytes = self.png(transparent=True)

    def png(self, transparent):
        image = Image.new('RGBA', (2, 2), (0, 120, 255, 255))
        if transparent:
            image.putpixel((0, 0), (0, 0, 0, 0))
        buffer = io.BytesIO()
        image.save(buffer, format='PNG')
        return buffer.getvalue()

    def args(self, *extra):
        return ['--prompt-file', str(self.prompt), '--output', str(self.output), *extra]

    def api(self, method, endpoint, key, timeout, payload=None):
        self.calls.append((method, endpoint, payload))
        self.assertEqual(key, self.key)
        state = json.loads(self.meta.read_text())
        if method == 'POST':
            self.assertEqual(state['state'], 'submitting')
            self.assertEqual(state['post_attempts'], 1)
            self.assertIsNone(state['task_id'])
            return {'task_id': 'offline-task-123', 'status': 'IN_PROGRESS', 'generated': []}
        self.assertEqual(state['task_id'], 'offline-task-123')
        return {'task_id': 'offline-task-123', 'status': 'COMPLETED', 'generated': ['https://cdn.example.test/out.png']}

    def download(self, url, output, timeout):
        state = json.loads(self.meta.read_text())
        self.assertEqual(state['task_id'], 'offline-task-123')
        self.assertEqual(state['state'], 'downloading')
        temporary = output.with_name(output.name + '.fixture')
        temporary.write_bytes(self.output_bytes)
        return temporary

    def run_main(self, argv, api=None):
        stdout, stderr = io.StringIO(), io.StringIO()
        with patch.object(m, 'api_json', side_effect=api or self.api), \
                patch.object(m, 'download', side_effect=self.download), \
                patch.object(m.time, 'sleep'), \
                contextlib.redirect_stdout(stdout), contextlib.redirect_stderr(stderr):
            code = m.main(argv)
        self.assertNotIn(self.key, stdout.getvalue() + stderr.getvalue())
        if self.meta.exists():
            self.assertNotIn(self.key, self.meta.read_text())
        return code, stdout.getvalue(), stderr.getvalue()

    def resume_metadata(self):
        _, metadata, path = m.prepare(m.parser().parse_args(self.args()))
        metadata.update(task_id='offline-task-123', state='poll_timeout', post_attempts=1)
        m.write_json(path, metadata, exclusive=True)

    def test_success_uses_exact_schema_and_persists_before_poll(self):
        code, stdout, _ = self.run_main(self.args())
        self.assertEqual(code, 0)
        self.assertEqual([c[0] for c in self.calls], ['POST', 'GET'])
        payload = self.calls[0][2]
        self.assertEqual(payload, {
            'prompt': self.prompt.read_text(), 'variant': 'sunburst', 'num_images': 1,
            'quality': 'medium', 'resolution': '1k', 'aspect_ratio': 'auto',
            'background': 'transparent', 'output_format': 'png',
        })
        self.assertEqual(self.output.read_bytes(), self.output_bytes)
        state = json.loads(self.meta.read_text())
        self.assertEqual(state['state'], 'generated')
        self.assertTrue(state['alpha_check']['passes_transparency_check'])
        self.assertEqual(state['sha256'], m.sha256_file(self.output))
        self.assertEqual(json.loads(stdout)['task_id'], 'offline-task-123')

    def test_opaque_result_fails_when_transparent_is_required(self):
        self.output_bytes = self.png(transparent=False)
        code, _, _ = self.run_main(self.args('--transparent'))
        self.assertEqual(code, 1)
        self.assertTrue(self.output.exists())
        state = json.loads(self.meta.read_text())
        self.assertEqual(state['state'], 'generated_needs_review')
        self.assertFalse(state['alpha_check']['passes_transparency_check'])
        self.assertEqual(sum(c[0] == 'POST' for c in self.calls), 1)

    def test_opaque_option_accepts_visible_opaque_png(self):
        self.output_bytes = self.png(transparent=False)
        code, _, _ = self.run_main(self.args('--opaque'))
        self.assertEqual(code, 0)
        self.assertEqual(self.calls[0][2]['background'], 'opaque')

    def test_edit_uses_base64_reference_and_edit_endpoint(self):
        reference = self.root / 'reference.png'
        reference.write_bytes(self.png(transparent=False))
        code, _, _ = self.run_main(self.args('--reference', str(reference), '--quality', 'max',
                                               '--resolution', '2k', '--aspect-ratio', 'square_1_1'))
        self.assertEqual(code, 0)
        self.assertEqual(self.calls[0][1], m.EDIT_ENDPOINT)
        self.assertEqual(self.calls[0][2]['quality'], 'max')
        self.assertEqual(len(self.calls[0][2]['reference_images']), 1)
        self.assertEqual(m.base64.b64decode(self.calls[0][2]['reference_images'][0]), reference.read_bytes())
        self.assertNotIn('reference_images', self.meta.read_text())

    def test_resume_calls_get_only(self):
        self.resume_metadata()
        code, _, _ = self.run_main(['--resume', str(self.meta)])
        self.assertEqual(code, 0)
        self.assertEqual([c[0] for c in self.calls], ['GET'])
        self.assertEqual(json.loads(self.meta.read_text())['post_attempts'], 1)

    def test_post_timeout_is_uncertain_and_never_reposted(self):
        attempts = []
        def timeout(method, *args):
            attempts.append(method)
            raise TimeoutError('unsafe provider error should not be printed: ' + self.key)
        code, _, _ = self.run_main(self.args(), api=timeout)
        self.assertEqual(code, 3)
        self.assertEqual(attempts, ['POST'])
        state = json.loads(self.meta.read_text())
        self.assertEqual(state['state'], 'uncertain')
        self.assertIsNone(state['task_id'])
        code, _, _ = self.run_main(self.args(), api=timeout)
        self.assertEqual(code, 2)
        code, _, _ = self.run_main(['--resume', str(self.meta)], api=timeout)
        self.assertEqual(code, 2)
        self.assertEqual(attempts, ['POST'])

    def test_existing_destination_is_untouched(self):
        self.output.write_bytes(b'original destination')
        code, _, _ = self.run_main(self.args())
        self.assertEqual(code, 2)
        self.assertEqual(self.output.read_bytes(), b'original destination')
        self.assertFalse(self.meta.exists())
        self.assertEqual(self.calls, [])

    def test_dangling_destination_symlink_is_not_followed(self):
        target = self.root / 'unrelated.png'
        self.output.symlink_to(target)
        code, _, _ = self.run_main(self.args())
        self.assertEqual(code, 2)
        self.assertTrue(self.output.is_symlink())
        self.assertFalse(target.exists())
        self.assertEqual(self.calls, [])

    def test_dry_run_works_without_site_packages_or_key(self):
        environment = dict(os.environ)
        environment.pop('MAGNIFIC_API_KEY', None)
        result = subprocess.run([sys.executable, '-S', str(SCRIPT), *self.args('--dry-run')],
                                env=environment, text=True, capture_output=True, timeout=10)
        self.assertEqual(result.returncode, 0, result.stderr)
        preview = json.loads(result.stdout)
        self.assertFalse(preview['network_request'])
        self.assertEqual(preview['post_requests_if_executed'], 1)
        self.assertFalse(self.meta.exists())
        self.assertFalse(self.output.exists())

    def test_resume_dry_run_uses_no_network(self):
        self.resume_metadata()
        before = self.meta.read_bytes()
        code, stdout, _ = self.run_main(['--resume', str(self.meta), '--dry-run'])
        self.assertEqual(code, 0)
        self.assertEqual(self.calls, [])
        self.assertEqual(json.loads(stdout)['post_requests_if_executed'], 0)
        self.assertEqual(self.meta.read_bytes(), before)

    def test_resume_rejects_untrusted_endpoint(self):
        self.resume_metadata()
        data = json.loads(self.meta.read_text())
        data['endpoint'] = 'https://attacker.example.test/collect'
        self.meta.write_text(json.dumps(data))
        code, _, _ = self.run_main(['--resume', str(self.meta)])
        self.assertEqual(code, 2)
        self.assertEqual(self.calls, [])

    def test_poll_timeout_retains_id_for_resume(self):
        self.resume_metadata()
        with patch.object(m.time, 'monotonic', side_effect=[100.0, 101.0]):
            code, _, _ = self.run_main(['--resume', str(self.meta), '--poll-timeout', '0.1'])
        self.assertEqual(code, 3)
        state = json.loads(self.meta.read_text())
        self.assertEqual(state['state'], 'poll_timeout')
        self.assertEqual(state['task_id'], 'offline-task-123')
        self.assertEqual(self.calls, [])

    def test_malformed_post_status_still_preserves_task_id(self):
        def malformed(*_):
            return {'task_id': 'offline-task-123', 'status': 'NEW_UNKNOWN_STATUS'}
        code, _, _ = self.run_main(self.args(), api=malformed)
        self.assertEqual(code, 3)
        state = json.loads(self.meta.read_text())
        self.assertEqual(state['task_id'], 'offline-task-123')
        self.assertEqual(state['state'], 'poll_error')

    def test_non_png_download_is_preserved_but_not_published(self):
        self.output_bytes = b'<html>This is not a PNG</html>'
        code, _, _ = self.run_main(self.args())
        self.assertEqual(code, 3)
        self.assertFalse(self.output.exists())
        state = json.loads(self.meta.read_text())
        self.assertEqual(state['state'], 'download_error')
        self.assertEqual(Path(state['downloaded_file']).read_bytes(), self.output_bytes)

    def test_download_request_has_no_credentials(self):
        captured = []
        class Opener:
            def open(_, request, timeout):
                captured.append(request)
                return FakeResponse(self.output_bytes)
        with patch.object(m.urllib.request, 'build_opener', return_value=Opener()):
            downloaded = m.download('https://cdn.example.test/image.png', self.output, 30)
        self.assertEqual(downloaded.read_bytes(), self.output_bytes)
        headers = {name.lower() for name in captured[0].headers}
        self.assertEqual(headers, {'accept', 'user-agent'})
        self.assertNotIn(self.key, repr(captured[0].headers))

    def test_redirect_cannot_forward_api_key_or_downgrade_https(self):
        request = urllib.request.Request('https://example.test/first', headers={
            'x-magnific-api-key': self.key, 'Authorization': 'Bearer fake', 'Cookie': 'secret=1'})
        with self.assertRaises(m.AdapterError):
            m.NoAPIRedirect().redirect_request(request, None, 307, '', {}, 'https://other.test/')
        redirected = m.HTTPSDownloadRedirect().redirect_request(
            request, None, 302, '', {}, 'https://cdn.example.test/final.png')
        self.assertEqual({k.lower() for k in redirected.headers}, {'accept', 'user-agent'})
        self.assertNotIn(self.key, repr(redirected.headers))
        for url in ['http://cdn.example.test/final.png', 'https://user:pass@example.test/file']:
            with self.assertRaises(m.AdapterError):
                m.HTTPSDownloadRedirect().redirect_request(request, None, 302, '', {}, url)

    def test_api_transport_uses_magnific_header_and_blocks_redirects(self):
        captured = []
        handlers = []
        class Opener:
            def open(_, request, timeout):
                captured.append(request)
                return FakeResponse(b'{"data":{"task_id":"offline-task-123","status":"CREATED","generated":[]}}')
        def opener(handler):
            handlers.append(handler)
            return Opener()
        with patch.object(m.urllib.request, 'build_opener', side_effect=opener):
            result = m.api_json('POST', m.GENERATE_ENDPOINT, self.key, 60, {'variant': 'sunburst'})
        self.assertEqual(result['task_id'], 'offline-task-123')
        headers = {k.lower(): v for k, v in captured[0].headers.items()}
        self.assertEqual(headers['x-magnific-api-key'], self.key)
        self.assertNotIn('authorization', headers)
        self.assertEqual(len(captured), 1)
        self.assertIsInstance(handlers[0], m.NoAPIRedirect)

    def test_reference_limit_fails_before_network(self):
        reference = self.root / 'oversize.png'
        with reference.open('wb') as file:
            file.truncate(m.MAX_REFERENCE_BYTES + 1)
        code, _, _ = self.run_main(self.args('--reference', str(reference)))
        self.assertEqual(code, 2)
        self.assertEqual(self.calls, [])


if __name__ == '__main__':
    unittest.main(verbosity=2)
