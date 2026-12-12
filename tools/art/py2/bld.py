import sys,json,random,base64,io
from PIL import Image,ImageDraw,ImageEnhance
import numpy as np
D=sys.argv[1]  # dl2 dir
OUT=sys.argv[2]
def L(p):return Image.open(D+'/'+p).convert('RGBA')
DEAD=L('x_lpc-trees/lpc-trees/trees-dead.png');GRN=L('x_lpc-trees/lpc-trees/trees-green.png')
DECO=L('x_decoration_medieval/decoration_medieval/decorations-medieval.png')
RUIN=L('x_LPC_cavern_ruins/LPC_cavern_ruins/cavern_ruins.png')
COT=L('cottage.png');ROOF=L('thatched-roof.png');DOOR=L('doors_0.png');WIN=L('windows.png')
TER=L('x_lpc-terrains/lpc-terrains/terrain-v7.png')
def trim(im,b=None):
    c=im.crop(b) if b else im
    bb=c.getbbox();return c.crop(bb) if bb else c
def weather(im,sat=.45,dark=.82,seed=1):
    a=np.array(im).astype(float);rgb=a[:,:,:3];g=rgb.mean(axis=2,keepdims=True)
    rgb=g+(rgb-g)*sat;rgb*=dark;a[:,:,:3]=rgb;return Image.fromarray(a.clip(0,255).astype('uint8'))
def tint(im,col,k):
    a=np.array(im).astype(float);a[:,:,:3]=a[:,:,:3]*(1-k)+np.array(col)*k*(a[:,:,:3].mean(axis=2,keepdims=True)/160);return Image.fromarray(a.clip(0,255).astype('uint8'))
def damage(im,seed,holes=4,cracks=3,moss=6,area=None):
    r=random.Random(seed);d=ImageDraw.Draw(im);w,h=im.size;x0,y0,x1,y1=area or (0,0,w,h)
    px=im.load()
    def opaque(x,y):return 0<=x<w and 0<=y<h and px[x,y][3]>200
    for _ in range(holes):
        cx,cy=r.randint(x0+6,x1-8),r.randint(y0+6,y1-8);rr=r.randint(2,4)
        for yy in range(cy-rr,cy+rr+1):
            for xx in range(cx-rr-1,cx+rr+2):
                if (xx-cx)**2/(rr+1)**2+(yy-cy)**2/rr**2<=1 and opaque(xx,yy):
                    p=px[xx,yy];k=.35 if (xx-cx)**2+(yy-cy)**2<(rr-1)**2 else .62
                    px[xx,yy]=(int(p[0]*k),int(p[1]*k),int(p[2]*k),255)
    for _ in range(cracks):
        x,y=r.randint(x0+4,x1-4),r.randint(y0+4,y1-4)
        for s in range(r.randint(6,14)):
            if opaque(x,y):p=px[x,y];px[x,y]=(int(p[0]*.4),int(p[1]*.4),int(p[2]*.4),255)
            x+=r.choice([-1,0,1]);y+=1
    for _ in range(moss):
        cx,cy=r.randint(x0,x1-1),r.randint(y0,y1-1)
        for k in range(r.randint(4,10)):
            xx,yy=cx+r.randint(-3,3),cy+r.randint(-2,2)
            if opaque(xx,yy):p=px[xx,yy];px[xx,yy]=(int(p[0]*.55+40),int(p[1]*.55+62),int(p[2]*.45+20),255)
    return im
def board(im,x,y,w,h,seed):
    r=random.Random(seed);d=ImageDraw.Draw(im)
    for i in range(2):
        yy=y+4+i*(h//2)+r.randint(-2,2);d.polygon([(x-2,yy+r.randint(-2,2)),(x+w+2,yy+r.randint(-2,2)),(x+w+2,yy+5),(x-2,yy+5)],fill=(92,64,40,255),outline=(48,32,22,255))
PIECES={};
# ---------- houses
WALLS={'tan':(0,0),'cream':(0,128),'stone':(0,256)}
HIP=trim(ROOF,(80,224,212,336))  # dark brown hip roof
HIPL=trim(ROOF,(80,0,212,112))
CHEV=trim(ROOF,(304,224,432,340))
DOOR1=trim(DOOR,(16,0,48,48));WIN1=trim(WIN,(160,14,194,52))
def sign(k):
    c,r=k;return trim(DECO,(192+c*32,r*32,224+c*32,r*32+32))
def house(style,panels,seed,door=True,signk=None,boarded=(1,),roof=HIP,big=False):
    wx,wy=WALLS[style];pw=96*len(panels)
    wall=Image.new('RGBA',(pw,128))
    for i,p in enumerate(panels):
        wall.alpha_composite(COT.crop((wx+p*96,wy,wx+p*96+96,wy+96)),(i*96,0))
        wall.alpha_composite(COT.crop((wx,wy+96,wx+96,wy+128)),(i*96,96))
    wall=weather(wall,.6,.86)
    rw,rh=roof.size;n=len(panels)
    W=max(pw,rw*(n if big else 1)-(14*(n-1) if big else 0))+8;H=rh+128-44+6
    im=Image.new('RGBA',(W,H));wx0=(W-pw)//2;wy0=rh-44
    im.alpha_composite(wall,(wx0,wy0))
    # windows
    wins=[]
    for i in range(n):
        cx=wx0+i*96
        if door and i==n//2 and (n%2==1):
            for j,xx in enumerate([cx+8,cx+96-8-WIN1.width]):wins.append((xx,wy0+40))
        else:
            for xx in [cx+12,cx+96-12-WIN1.width]:wins.append((xx,wy0+40))
    for j,(xx,yy) in enumerate(wins):
        im.alpha_composite(WIN1,(xx,yy))
        if j in boarded:board(im,xx,yy,WIN1.width,WIN1.height,seed+j)
    if door:
        dx=W//2-DOOR1.width//2;im.alpha_composite(weather(DOOR1,.7,.85),(dx,wy0+128-DOOR1.height))
    im=damage(im,seed,holes=0,cracks=5,moss=8,area=(wx0,wy0+rh-wy0,wx0+pw,wy0+128))
    rf=weather(roof,.5,.78)
    if big:
        for i in range(n):
            x=(W-(rw*n-14*(n-1)))//2+i*(rw-14);im.alpha_composite(rf,(x,0))
    else:im.alpha_composite(rf,((W-rw)//2,0))
    im=damage(im,seed+7,holes=5,cracks=0,moss=10,area=(0,0,W,rh-12))
    if signk:
        s=weather(sign(signk),.8,.95);im.alpha_composite(s,(wx0+pw-s.width-2 if not door else W//2+DOOR1.width//2+2,wy0+128-DOOR1.height-4))
    return im
exec(open('/tmp/claude-0/s/919258946543/scratchpad/art/py2/houses2.py').read())
# ---------- trees
DT=[(3,139,61,219),(131,133,218,224),(66,243,152,350),(163,230,247,352),(710,237,822,352),(140,393,216,492),(702,389,844,508),(26,555,165,703),(384,229,477,351),(1,364,58,504)]
for i,b in enumerate(DT):PIECES['td%d'%i]=trim(DEAD,b)
AU=[(544,96,640,216),(582,0,665,92),(491,515,661,704),(64,107,128,224)]
for i,b in enumerate(AU):PIECES['ta%d'%i]=trim(DEAD,b)
GR=[(544,96,640,216),(582,0,665,92),(491,515,661,704),(672,515,830,704)]
for i,b in enumerate(GR):PIECES['tg%d'%i]=weather(trim(GRN,b),.75,.8)
PIECES['tworld']=trim(GRN,(268,704,539,1018))
for i,b in enumerate([(11,11,54,61),(131,2,186,60)]):
    PIECES['bd%d'%i]=trim(DEAD,b);PIECES['bg%d'%i]=weather(trim(GRN,b),.7,.8)
# burnt trees for lava
for i in [0,2,5,7]:PIECES['tb%d'%i]=tint(weather(PIECES['td%d'%i],.2,.45),(60,20,10),.25)
# ---------- props
def P(n,src,b,w=None):PIECES[n]=trim(src,b) if w is None else weather(trim(src,b),*w)
P('well',DECO,(440,414,512,512),(.8,.9))
for k in range(5):PIECES['fire%d'%k]=DECO.crop((256+32*k,1500,288+32*k,1570))
P('cauldron',DECO,(348,1536,388,1580))
P('anvil',DECO,(414,734,450,766))
P('anvil2',DECO,(456,770,508,798))
P('wood',DECO,(452,642,510,702))
P('stump',DECO,(446,702,482,740))
P('hay',DECO,(0,648,64,730),(.6,.85))
P('target',DECO,(140,1512,178,1548))
P('target2',DECO,(160,1568,192,1604))
P('rack',DECO,(36,1480,90,1512))
P('cart',DECO,(194,512,280,580),(.7,.85))
P('wagon',DECO,(196,1376,318,1460),(.6,.85))
P('tent',DECO,(240,1600,394,1736),(.5,.8))
P('tent2',DECO,(382,1728,512,1862),(.5,.8))
P('grave1',DECO,(96,0,162,64))
P('grave2',DECO,(0,0,34,66))
P('grave3',DECO,(34,64,66,100))
P('grave4',DECO,(64,128,96,160))
P('cross',DECO,(0,164,36,290))
P('statue',DECO,(0,290,32,352))
P('gallows',DECO,(0,1304,62,1380),(.6,.8))
P('banner',DECO,(128,1218,160,1268),(.6,.85))
P('lamp',DECO,(416,128,448,190))
P('clocktree',DECO,(410,290,512,414),(.5,.8))
P('barrels',DECO,(62,704,96,762))
P('crate',DECO,(424,536,500,640),(.7,.85))
# ruins
P('crys',RUIN,(288,322,348,386))
P('pillar',RUIN,(576,224,608,296))
P('angel',RUIN,(540,222,576,292))
P('gargoyle',RUIN,(480,290,544,350))
P('stone1',RUIN,(512,350,546,384))
P('stone2',RUIN,(544,350,580,386))
P('obelisk',RUIN,(576,322,610,384))
P('tomb',RUIN,(646,414,724,480))
P('coffin',RUIN,(700,64,740,128))
P('skel',RUIN,(736,64,768,104))
P('rock1',RUIN,(384,288,420,318))
P('arch',RUIN,(288,384,480,480),(.6,.7))
# ---------- terrain blobs (96x96) and fill tiles
import re
tsx=open(D+'/x_lpc-terrains/lpc-terrains/terrain-v7.tsx').read()
TT=dict((n,int(k)) for n,k in re.findall(r'<terrain name="([^"]+)" tile="(\d+)"',tsx))
for n in ['Dirt_Tan','Dirt_Brown','Dirt_Dark','Rock_Gray','Rock_Dark','Rock_Black','Mud_Brown','Grass','Grass_Dark','Grass_Dead','Gravel_1','Dirt_Roots','Water_Green','Water_Purple','Lava','Earth_Cracked','Stone_Tan','Mudstone_Gray','Mudstone_Brown','Hole_Black']:
    r,c=divmod(TT[n],32)
    sat,dk={'Lava':(1,1),'Water_Purple':(.9,.9),'Grass':(.55,.72),'Grass_Dark':(.6,.85),'Grass_Dead':(.55,.8),'Earth_Cracked':(.5,.7)}.get(n,(.72,.86))
    PIECES['x_'+n]=weather(TER.crop((c*32-32,r*32-32,c*32+64,r*32+64)),sat,dk)
    PIECES['f_'+n]=weather(TER.crop((c*32,r*32,c*32+32,r*32+32)),sat,dk)
# ---------- pack
items=sorted(PIECES.items(),key=lambda kv:-kv[1].height)
W=1024;x=y=rowh=0;R={}
for n,im in items:
    if x+im.width>W:x=0;y+=rowh+1;rowh=0
    R[n]=[x,y,im.width,im.height];x+=im.width+1;rowh=max(rowh,im.height)
H=y+rowh;A=Image.new('RGBA',(W,H))
for n,im in items:A.alpha_composite(im,tuple(R[n][:2]))
A.save(OUT+'/bgatlas.png',optimize=True)
json.dump(R,open(OUT+'/bgatlas.json','w'));json.dump(BFX,open(OUT+'/bfx.json','w'))
print('atlas',W,H,len(R))
