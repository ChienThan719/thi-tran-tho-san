import sys
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
from scipy import ndimage
def comps(path,dil=3,minsz=12):
    im=Image.open(path).convert('RGBA');a=np.array(im)[:,:,3]>0
    m=ndimage.binary_dilation(a,iterations=dil)
    lab,n=ndimage.label(m)
    out=[]
    for i,sl in enumerate(ndimage.find_objects(lab)):
        y0,y1,x0,x1=sl[0].start,sl[0].stop,sl[1].start,sl[1].stop
        sub=a[y0:y1,x0:x1]&(lab[y0:y1,x0:x1]==i+1)
        ys,xs=np.nonzero(sub)
        if len(ys)==0:continue
        bx=(x0+xs.min(),y0+ys.min(),x0+xs.max()+1,y0+ys.max()+1)
        if bx[2]-bx[0]<minsz or bx[3]-bx[1]<minsz:continue
        out.append(bx)
    out.sort(key=lambda b:(b[1]//32,b[0]))
    return im,out
if __name__=='__main__':
    p,o=sys.argv[1],sys.argv[2];dil=int(sys.argv[3]) if len(sys.argv)>3 else 3
    im,bs=comps(p,dil)
    bg=Image.new('RGBA',im.size,(60,60,60,255));bg.alpha_composite(im);d=ImageDraw.Draw(bg)
    for i,b in enumerate(bs):
        d.rectangle(b,outline=(0,255,255));d.text((b[0]+1,b[1]+1),str(i),fill=(255,255,0))
        print(i,b)
    bg.convert('RGB').save(o)
