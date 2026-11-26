# Usage: python3 tools/place-hero-pieces.py [03 05 ...]
# Puts edited desktop hero pieces back into the intro's format after their art was repainted elsewhere
# (e.g. text changed in an image editor, which flattens the piece and changes its size).
#
# Input:  src/assets/source/hero-edits/desktop/shard-NN.png  full-frame edit (any 16:9 size, no alpha needed)
# Output: src/assets/site/hero/desktop/shard-NN.avif          2560x1440 RGBA, cut with source/hero-masks/desktop/shard-NN.png
#         src/assets/site/hero/desktop/poster.avif            hero-edits/desktop/poster-base.avif with all 10 pieces drawn over it,
#                                                              so the poster equals the intro's last frame
#
# Each edit's painted area (its box in the edit, found by thresholding the black around it) is stretched onto the
# piece outline's bounding box. 05/08 are a plain 1.25x downscale of the frame; 03 was regenerated with a black
# strip on its left and bottom, so its painted box is measured separately (x/y scale 1.289/1.278).
# Every layer must stay 2560x1440: lib/intro.js sizes the canvas from the first shard.
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent / 'src/assets'
SITE = ROOT / 'site/hero/desktop'
EDITS = ROOT / 'source/hero-edits/desktop'
MASKS = ROOT / 'source/hero-masks/desktop'
W, H = 2560, 1440

# piece: painted box in the edit (left, top, right, bottom), or None = the whole edit is the 2560x1440 frame scaled down
ART = {'03': (1046, 34, 1604, 480), '05': None, '08': None}

for n in sys.argv[1:] or ART:
    edit = Image.open(EDITS / f'shard-{n}.png').convert('RGB')
    mask = Image.open(MASKS / f'shard-{n}.png').convert('L')
    frame = Image.new('RGB', (W, H))
    if ART[n]:
        l, t, r, b = mask.getbbox()
        frame.paste(edit.crop(ART[n]).resize((r - l, b - t), Image.LANCZOS), (l, t))
    else:
        frame.paste(edit.resize((W, H), Image.LANCZOS))
    piece = frame.convert('RGBA')
    piece.putalpha(mask)
    piece.save(SITE / f'shard-{n}.avif', 'AVIF', quality=70)
    print(f'shard-{n}', piece.size, (SITE / f'shard-{n}.avif').stat().st_size // 1024, 'KB')

poster = Image.open(EDITS / 'poster-base.avif').convert('RGBA')
for i in range(1, 11):
    poster.alpha_composite(Image.open(SITE / f'shard-{i:02d}.avif').convert('RGBA'))
poster.convert('RGB').save(SITE / 'poster.avif', 'AVIF', quality=70)
print('poster', poster.size, (SITE / 'poster.avif').stat().st_size // 1024, 'KB')

# Phones: mobile pieces are re-crops of the desktop ones (same art, other outline). Each entry maps a desktop piece
# (its outline box) into a mobile piece: scale and top-left in the 1366x1366 mobile frame, found by edge correlation
# against the delivered mobile piece (0.977 for 03 -> 02). The mobile poster is 640x640: the new mobile pieces are
# drawn over hero-edits/mobile/poster-base.avif at that size, leaving the rest of it untouched.
MSITE = ROOT / 'site/hero/mobile'
MOBILE = {'03': ('02', 0.809, 388, 31)}
changed = [m for d, m in ((d, v[0]) for d, v in MOBILE.items()) if d in (sys.argv[1:] or ART)]
for d, (m, s, ox, oy) in MOBILE.items():
    if m not in changed:
        continue
    art = Image.open(SITE / f'shard-{d}.avif').convert('RGB').crop(Image.open(MASKS / f'shard-{d}.png').getbbox())
    frame = Image.new('RGB', (1366, 1366))
    frame.paste(art.resize((round(art.width * s), round(art.height * s)), Image.LANCZOS), (ox, oy))
    piece = frame.convert('RGBA')
    piece.putalpha(Image.open(ROOT / f'source/hero-masks/mobile/shard-{m}.png').convert('L'))
    piece.save(MSITE / f'shard-{m}.avif', 'AVIF', quality=70)
    print(f'mobile shard-{m}', piece.size, (MSITE / f'shard-{m}.avif').stat().st_size // 1024, 'KB')
if changed:
    mposter = Image.open(EDITS.parent / 'mobile/poster-base.avif').convert('RGBA')
    for m in changed:
        mposter.alpha_composite(Image.open(MSITE / f'shard-{m}.avif').convert('RGBA').resize(mposter.size, Image.LANCZOS))
    mposter.convert('RGB').save(MSITE / 'poster.avif', 'AVIF', quality=70)
    print('mobile poster', mposter.size, (MSITE / 'poster.avif').stat().st_size // 1024, 'KB')
