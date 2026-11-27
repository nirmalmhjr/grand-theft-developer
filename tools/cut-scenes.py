# Usage: python3 tools/cut-scenes.py [name ...]
# Re-cuts the scene artwork in src/assets/site/ from src/assets/source/scenes/ after the source PNGs change.
# Each crop matches the cut the asset was first delivered with (found by comparing the delivered AVIF to its source).
# With names (e.g. `scene card-short`), only those are cut; with none, all are.
import sys
from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent / 'src/assets'

# name: (source PNG, output path under site/, crop box (left, top, right, bottom) or None for the whole image,
#        optional (blur std dev in source px, shrink factor))
CUTS = {
    'scene': ('scenes/projects-developer-supercar.png', 'meet-the-developer/scene.avif', (0, 0, 1672, 858)),
    # Phones' blurred fill above the scene (meet.css). It was a CSS blur(30px) on the scene, which a phone's GPU
    # redoes every frame under the scene's fades. On a 390x844 phone the art is drawn at ~1.08x, so 30 CSS px is
    # ~28 source px; blurred that much, a sixth of the size loses nothing when the browser scales it back up.
    'scene-blur': ('scenes/projects-developer-supercar.png', 'meet-the-developer/scene-blur.avif', (0, 0, 1672, 858), (28, 6)),
    'card-short': ('scenes/rooftop-full-stack.png', 'services/card-short.avif', None),
    'featured-desktop': ('scenes/sportbike-rider.png', 'meet-the-developer/featured-desktop.avif', (0, 61, 1672, 730)),
}

for name in sys.argv[1:] or CUTS:
    src, out, box, *blur = CUTS[name]
    im = Image.open(ROOT / 'source' / src).convert('RGB')
    if box:
        im = im.crop(box)
    if blur:
        radius, shrink = blur[0]
        im = im.filter(ImageFilter.GaussianBlur(radius))
        im = im.resize((round(im.width / shrink), round(im.height / shrink)), Image.LANCZOS)
    path = ROOT / 'site' / out
    im.save(path, 'AVIF', quality=62)
    print(out, im.size, path.stat().st_size // 1024, 'KB')
