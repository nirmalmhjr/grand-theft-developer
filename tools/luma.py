# Usage: python3 -I tools/luma.py <video> <fps> -> prints t, mean luma of whole frame, centre, and bottom UI row (small gray frames)
import subprocess,sys,numpy as np
v,fps=sys.argv[1],float(sys.argv[2])
W,H=192,108
p=subprocess.run(['ffmpeg','-loglevel','error','-i',v,'-vf',f'fps={fps},scale={W}:{H},format=gray','-f','rawvideo','-'],capture_output=True)
a=np.frombuffer(p.stdout,dtype=np.uint8).reshape(-1,H,W).astype(float)
for i,f in enumerate(a):
    c=f[25:75,40:150].mean(); ui=f[80:92,20:172].mean(); nav=f[2:12,0:192].mean()
    print('%.2f all=%.1f centre=%.1f ui=%.1f nav=%.1f'%(i/fps,f.mean(),c,ui,nav))
