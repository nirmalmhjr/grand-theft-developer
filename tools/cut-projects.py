# Usage: python3 tools/cut-projects.py <source dir> [--max=1080] [--out=projects] <name=file.jpg> [name=file.jpg ...]
# Converts images to AVIF in src/assets/site/<out>/<name>.avif (default out: projects, for the project cards on
# the home page and /projects; also blog covers (--out=blog) and the about portrait (--out=about)). Keeps the whole image (full-page shots scroll on hover) and never upscales:
# anything wider than --max (default 1080px) is scaled down to it. Run once per size group, e.g.
#   python3 tools/cut-projects.py ~/Javascript/portfolio/src/assets/images/projects plex-bit=plexbit-after.jpg ...
#   python3 tools/cut-projects.py ~/Javascript/portfolio/src/assets/images/projects --max=1200 devevents=devevents.jpg ...
import sys
from pathlib import Path
from PIL import Image

args = sys.argv[1:]
src_dir = Path(args.pop(0))
max_w = 1080
out = 'projects'
pairs = []
for a in args:
    if a.startswith('--max='):
        max_w = int(a[6:])
    elif a.startswith('--out='):
        out = a[6:]
    else:
        pairs.append(a)
out_dir = Path(__file__).resolve().parent.parent / 'src/assets/site' / out
out_dir.mkdir(exist_ok=True)

for pair in pairs:
    name, file = pair.split('=', 1)
    im = Image.open(src_dir / file).convert('RGB')
    if im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    out = out_dir / f'{name}.avif'
    im.save(out, 'AVIF', quality=62)
    print(out.name, im.size, out.stat().st_size // 1024, 'KB')
