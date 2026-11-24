# Usage: python3 -I tools/swapdiff.py <prefix> -> pixel diff of .measure/intro/<prefix>-canvas.png vs -poster.png
import sys,numpy as np
from PIL import Image
p=sys.argv[1]
a=np.array(Image.open(f'.measure/intro/{p}-canvas.png').convert('RGB')).astype(int)
b=np.array(Image.open(f'.measure/intro/{p}-poster.png').convert('RGB')).astype(int)
d=np.abs(a-b).max(axis=2)
print(p,a.shape,'max',d.max(),'mean',round(d.mean(),3),'>8:',round((d>8).mean(),4),'>24:',round((d>24).mean(),4))
Image.fromarray(np.clip(d*4,0,255).astype('uint8')).save(f'.measure/intro/{p}-diff.png')
