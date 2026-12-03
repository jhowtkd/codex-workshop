from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parent
DIST = ROOT / 'dist'
if DIST.exists():
    shutil.rmtree(DIST)
DIST.mkdir()
names = ['keep-simple-v9.js', 'keep-simple-v9.css', 'README.md', 'index.html', 'styles.css', 'app.js', 'content.js', 'harness.js', 'harness.css', 'revision.js', 'revision.css', 'capture-stage.js', 'capture-stage.css', 'capture-manifest.js', 'pricing.js', 'pricing.css', 'pricing-data.js', 'capture-brief.md', 'application-scenes.js', 'application-scenes.css', 'dots-v4.js', 'dots-v4.css', 'polish-v4.css', 'favicon.svg', 'manual-web.html', 'roteiro-apresentador.html', 'design-tokens.json', 'image-prompts.md', 'image-prompts-v6.md', 'pricing-v6.js', 'pricing-v6.css', 'benchmark-v6.js', 'benchmark-v6.css', 'v6-layout.css', 'v7-layout.css', 'image-prompts-v7.md']
for name in names:
    shutil.copy2(ROOT / name, DIST / name)
shutil.copytree(ROOT / 'assets', DIST / 'assets', dirs_exist_ok=True)
shutil.copytree(ROOT / 'research', DIST / 'research', dirs_exist_ok=True)
for obsolete in ['tour.js', 'tour.css']:
    path = DIST / obsolete
    if path.exists():
        path.unlink()
print('Apresentação V9 preparada em dist/.')
