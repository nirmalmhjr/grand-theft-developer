# Usage: python3 tools/cut-scenes.py [name ...]
# Re-cuts the scene artwork in src/assets/site/ from src/assets/source/scenes/ after the source PNGs change.
# Each crop matches the cut the asset was first delivered with (found by comparing the delivered AVIF to its source).
# With names (e.g. `scene card-short`), only those are cut; with none, all are.
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent / 'src/assets'

# name: (source PNG, output path under site/, crop box (left, top, right, bottom) or None for the whole image)
CUTS = {
    'scene': ('scenes/projects-developer-supercar.png', 'meet-the-developer/scene.avif', (0, 0, 1672, 858)),
    'card-short': ('scenes/rooftop-full-stack.png', 'services/card-short.avif', None),
    'featured-desktop': ('scenes/sportbike-rider.png', 'meet-the-developer/featured-desktop.avif', (0, 61, 1672, 730)),
}

for name in sys.argv[1:] or CUTS:
    src, out, box = CUTS[name]
    im = Image.open(ROOT / 'source' / src).convert('RGB')
    if box:
        im = im.crop(box)
    path = ROOT / 'site' / out
    im.save(path, 'AVIF', quality=62)
    print(out, im.size, path.stat().st_size // 1024, 'KB')
