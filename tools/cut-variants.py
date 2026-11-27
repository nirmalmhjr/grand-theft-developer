# Usage: python3 tools/cut-variants.py
# Smaller copies of delivered images for slots that show them small (the files in site/ stay as they are):
#   site/projects/thumbs/<name>.avif  360x233 (17:11, top of the page) for the home "More projects" strip, which
#                                     shows them at most 17u (109 CSS px) wide; the full 1080x2025 shots cost
#                                     ~650KB and 11 megapixels of decoding on a phone for five thumbnails.
#   site/blog/sm/<slug>.avif          1080 wide for the home blog cards (~330 CSS px on phones = ~1000 device px
#                                     at 3x; 28vw on desktop); the 1672-wide covers stay for /blog.
# Re-run after a project screenshot or blog cover changes.
from pathlib import Path
from PIL import Image

SITE = Path(__file__).resolve().parent.parent / 'src/assets/site'


def save(im, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, 'AVIF', quality=62)
    print(path.relative_to(SITE), im.size, path.stat().st_size // 1024, 'KB')


THUMB = (360, 233)
for src in sorted((SITE / 'projects').glob('*.avif')):
    im = Image.open(src).convert('RGB')
    w, h = im.size
    # Cover crop from the top (the strip shows object-position 50% 0).
    scale = max(THUMB[0] / w, THUMB[1] / h)
    im = im.resize((round(w * scale), round(h * scale)), Image.LANCZOS)
    left = (im.width - THUMB[0]) // 2
    save(im.crop((left, 0, left + THUMB[0], THUMB[1])), SITE / 'projects/thumbs' / src.name)

for src in sorted((SITE / 'blog').glob('*.avif')):
    im = Image.open(src).convert('RGB')
    if im.width > 1080:
        im = im.resize((1080, round(im.height * 1080 / im.width)), Image.LANCZOS)
    save(im, SITE / 'blog/sm' / src.name)
