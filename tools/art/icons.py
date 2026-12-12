import sys,json,base64,io
sys.path.insert(0,'/tmp/claude-0/s/919258946543/scratchpad/art')
from PIL import Image,ImageDraw
import numpy as np
from comp import get,recolor,PAL,D
PAL['metal']=(json.load(open(D+'lpc/palette_definitions/metal/metal_ulpc.json')),'steel')
I=D+'dl2/x_496/';RL=Image.open(D+'dl2/roguelikeitems_1.png').convert('RGBA')
def i496(n):return Image.open(I+n+'.png').convert('RGBA')
def rl(c,r):return RL.crop((c*16,r*16,c*16+16,r*16+16)).resize((32,32),Image.NEAREST)
def tintb(im,k=(1.0,.75,.5)):
    a=np.array(im).astype(float);g=a[:,:,:3].mean(axis=2,keepdims=True);a[:,:,:3]=g*np.array(k);return Image.fromarray(a.clip(0,255).astype('uint8'))
def lpcfront(p,mat=None,box=(20,40,44,62)):
    im=get(p)
    if mat:m,t=mat.split(':');im=recolor(im.copy(),m,t)
    fr=im.crop((0,128,64,192)).crop(box);return fr.resize((fr.width*1,fr.height*1),Image.NEAREST)
def belt(cols):
    s,b,m=cols;im=Image.new('RGBA',(16,16));d=ImageDraw.Draw(im)
    d.rectangle((0,6,15,10),fill=s,outline=(40,26,18,255));d.rectangle((5,4,10,12),fill=b,outline=(40,26,18,255));d.rectangle((7,6,8,10),fill=s)
    for x in(2,13):d.point((x,8),fill=m)
    return im.resize((32,32),Image.NEAREST)
def pad(im,S=34):
    o=Image.new('RGBA',(S,S));o.alpha_composite(im,((S-im.width)//2,(S-im.height)//2));return o
ICO={}
for z,n in enumerate(['W_Sword002','W_Sword009','W_Sword016']):ICO['wwar%d'%z]=i496(n)
for z,n in enumerate(['W_Bow01','W_Bow04','W_Bow08']):ICO['warc%d'%z]=i496(n)
for z,n in enumerate(['W_Staff01','W_Staff04','W_Staff03']):ICO['wmag%d'%z]=i496(n)
for z,n in enumerate(['W_Spear001','W_Spear007','W_Spear014']):ICO['wass%d'%z]=i496(n)
for z,n in enumerate(['A_Armour01','A_Armor04','A_Armor05']):ICO['arm%d'%z]=i496(n)
for z,n in enumerate(['Ac_Necklace02','Ac_Necklace06','Ac_Necklace01']):ICO['nek%d'%z]=i496(n)
for z,(c,r) in enumerate([(5,11),(9,11),(8,11)]):ICO['wkni%d'%z]=pad(rl(c,r))
for z,(c,r) in enumerate([(0,9),(4,9),(6,9)]):ICO['helm%d'%z]=pad(tintb(rl(c,r)) if z==0 else rl(c,r))
ICO['glv0']=pad(tintb(rl(10,9)));ICO['glv1']=pad(rl(10,9));ICO['glv2']=pad(rl(10,10))
for z,(c,r) in enumerate([(4,0),(2,1),(3,2)]):ICO['ring%d'%z]=pad(rl(c,r))
ICO['belt0']=pad(belt([(122,80,48,255),(196,160,90,255),(230,210,150,255)]))
ICO['belt1']=pad(belt([(58,58,64,255),(150,150,160,255),(200,200,210,255)]))
ICO['belt2']=pad(belt([(40,30,30,255),(230,180,60,255),(255,230,120,255)]))
for z,(p,m) in enumerate([('legs/pants/male/walk.png','cloth:leather'),('legs/pants/male/walk.png','cloth:charcoal'),('legs/armour/plate/male/walk.png','metal:copper')]):
    fr=lpcfront(p,m);fr=fr.crop(fr.getbbox());print(fr.size);k=2;ICO['pant%d'%z]=pad(fr.resize((fr.width*k,fr.height*k),Image.NEAREST).crop((0,0,min(34,fr.width*k),min(34,fr.height*k))))
out={}
sheet=Image.new('RGBA',(len(ICO)*40,40),(60,60,60,255))
for i,(k,im) in enumerate(sorted(ICO.items())):
    b=io.BytesIO();im.save(b,'PNG',optimize=True);out[k]='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
    sheet.alpha_composite(im,(i*40+3,3))
json.dump(out,open(D+'gear/icons.json','w'))
sheet.resize((sheet.width*2,80),Image.NEAREST).save('/tmp/claude-0/s/919258946543/scratchpad/v_icons.png')
print(sorted(ICO),sum(len(v) for v in out.values())//1024,'KB')
