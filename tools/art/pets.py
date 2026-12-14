# Tạo game/pets.js (atlas thú cưng). Chạy: python3 -I tools/art/pets.py <thư mục tải về> <thư mục tạm> game/pets.js
# Nguồn: wolfsheet1.png (LPC Wolf Animation), cat_0.png (LPC Cats and Dogs), bunnysheet5.png, turtle_4.png (Animated turtle), cute-animals.zip (Cute Pixel Animals) trên opengameart.org
import sys,json,base64,io,zipfile
from PIL import Image
import numpy as np
D=sys.argv[1];OUT=sys.argv[2]
def L(f):return Image.open(D+'/'+f).convert('RGBA')
def gray(im,k=.85):
    a=np.array(im).astype(float);g=a[:,:,:3].mean(2,keepdims=True)*1.25;a[:,:,:3]=a[:,:,:3]*(1-k)+np.concatenate([g*.95,g,g*1.08],2)*k;return Image.fromarray(a.clip(0,255).astype('uint8'))
W=gray(L('wolfsheet1.png'));C=L('cat_0.png');B=L('bunnysheet5.png');T=L('turtle_4.png')
z=zipfile.ZipFile(D+'/cute-animals.zip');O=Image.open(io.BytesIO(z.read('cute-animals/1x/little-brown-owl.png'))).convert('RGBA')
SP={'wolf':(W,[(320+64*i,96,64,32) for i in range(5)]),'cat':(C,[(128+32*i,0,32,32) for i in range(3)]),
'rab':(B,[(27,217,27,29),(58,215,28,30),(90,216,35,30),(133,217,31,27)]),'tur':(T,[(32*i,0,32,32) for i in range(4)]),'owl':(O,[(0,0,15,15)])}
cells={};fr={}
for k,(im,fs) in SP.items():
    cs=[im.crop((x,y,x+w,y+h)) for x,y,w,h in fs];cs=[c.crop(c.getbbox()) for c in cs]
    cw=max(c.width for c in cs);ch=max(c.height for c in cs);cells[k]=(cs,cw,ch)
AW=max(len(v[0])*v[1] for v in cells.values());AH=sum(v[2]+1 for v in cells.values())
A=Image.new('RGBA',(AW,AH));y=0
for k,(cs,cw,ch) in cells.items():
    for i,c in enumerate(cs):A.alpha_composite(c,(i*cw+(cw-c.width)//2,y+ch-c.height))
    fr[k]=[y,cw,ch,len(cs)];y+=ch+1
A.save(OUT+'/petatlas.png');b=io.BytesIO();A.save(b,'PNG',optimize=True)
cred=[["[LPC] Wolf Animation","Stephen \"Redshrike\" Challener (họa sĩ), William.Thompsonj (đóng góp); đổi sang màu xám","CC-BY 3.0","opengameart.org/content/lpc-wolf-animation"],
["[LPC] Cats and Dogs","bluecarrot16","CC-BY 3.0","opengameart.org/content/lpc-cats-and-dogs"],
["Bunny Rabbit LPC style for PixelFarm","Stephen \"Redshrike\" Challener, đặt vẽ bởi tebruno99","CC-BY 3.0","opengameart.org/content/bunny-rabbit-lpc-style-for-pixelfarm"],
["Animated turtle","sogomn","CC0","opengameart.org/content/animated-turtle"],
["Cute Pixel Animals","Pixel art by hoanglam.bk57 (simplepixelart.com)","CC-BY 4.0","opengameart.org/content/cute-pixel-animals"]]
open(sys.argv[3],'w').write('window.PET={src:"data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()+'",f:'+json.dumps(fr)+',cred:'+json.dumps(cred,ensure_ascii=False)+'};')
print(fr,A.size)
