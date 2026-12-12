# executed inside bld.py namespace
CX,GY=300,470
from scipy import ndimage as _nd
def biggest(im):
    a=np.array(im);m=a[:,:,3]>0;lab,n=_nd.label(_nd.binary_dilation(m,iterations=2))
    if n<2:return im
    sz=_nd.sum(m,lab,range(1,n+1));k=int(np.argmax(sz))+1;a[:,:,3]=np.where(lab==k,a[:,:,3],0);return trim(Image.fromarray(a))
CHEV=biggest(CHEV)
BAR=L('x_lpc_base_assets/LPC Base Assets/tiles/barrel.png');BAR1=trim(BAR,(0,0,32,64));BAR3=trim(BAR,(64,0,128,64))
RACK=trim(DECO,(34,1500,90,1537));BOWR=trim(DECO,(62,1546,98,1602));ARRB=trim(DECO,(98,1566,130,1602))
CO=L('x_lpc_base_assets/LPC Base Assets/tiles/castle_outside.png');CXT=L('castle-extras.png')
def tint_roof(im,col,mix=.3):
    a=np.array(im).astype(float);lum=a[:,:,:3].mean(axis=2,keepdims=True)
    t=np.array(col,dtype=float)*lum/110;a[:,:,:3]=a[:,:,:3]*mix+t*(1-mix)
    return weather(Image.fromarray(a.clip(0,255).astype('uint8')),.7,.9)
def wallimg(style,panels,band=True):
    wx,wy=WALLS[style];w=Image.new('RGBA',(96*len(panels),128 if band else 96))
    for i,p in enumerate(panels):
        w.alpha_composite(COT.crop((wx+p*96,wy,wx+p*96+96,wy+96)),(i*96,0))
        if band:w.alpha_composite(COT.crop((wx,wy+96,wx+96,wy+128)),(i*96,96))
    return weather(w,.6,.86)
def cone(c,k=.55):
    b=Image.new('RGBA',(96,256));b.alpha_composite(CXT.crop((c*96,290,c*96+96,512)),(0,34));b.alpha_composite(CXT.crop((c*96+32,262,c*96+62,290)),(32,6))
    b=trim(b);return b.resize((round(b.width*k),round(b.height*k)),Image.NEAREST)
def column(h,w=46):
    c=CO.crop((32,262,128,340));c=c.resize((w,h),Image.NEAREST);return weather(c,.25,.72)
def chimney(h=58):
    h=min(h,92);s=COT.crop((20,262,52,262+h));c=Image.new('RGBA',(36,h+6));c.alpha_composite(weather(s,.5,.75),(2,6));d=ImageDraw.Draw(c);d.rectangle((0,0,35,7),fill=(70,66,62,255),outline=(38,34,32,255));return c
STALL={'brown':(384,1024,481,1118),'blue':(384,1120,481,1214),'green':(384,1216,481,1310)}
COUNTER=trim(DECO,(0,928,96,960));SHED=trim(DECO,(288,655,352,760));HSHED=trim(DECO,(350,655,416,760))
BENCH=trim(DECO,(192,1088,256,1120))
class Comp:
    def __init__(s):s.im=Image.new('RGBA',(600,500));s.fx={'smoke':[],'glow':[],'flag':[],'fire':[]}
    def put(s,img,x,yb,ax=.5):  # x: center offset from CX ; yb: bottom offset above ground (positive up)
        X=round(CX+x-img.width*ax);Y=round(GY-yb-img.height);s.im.alpha_composite(img,(X,Y));return X,Y
    def fin(s,name,seed):
        im=s.im;bb=im.getbbox();im=im.crop(bb);ax,ay=CX-bb[0],GY-bb[1]
        PIECES['b_'+name]=im;BFX[name]={'a':[ax,ay],**{k:v for k,v in s.fx.items() if v}}
BFX={}
def house_on(c,x,style,panels,roofcol,seed,yb=0,door=True,boarded=(),signk=None,roof=None,lit=(),floors=1,big=True,chim=None,chimcol=None):
    pw=96*len(panels);x0=x-pw/2
    # walls
    ws=[wallimg(style,panels)]
    if floors>1:ws.insert(0,wallimg('cream' if style!='cream' else 'tan',panels,band=False))
    roof=roof or HIP;rf=tint_roof(roof,roofcol) if roofcol else weather(roof,.5,.78)
    n=len(panels);rw,rh=rf.size
    totalw=sum(w.height for w in ws)
    wall_top=yb+totalw  # top of walls above ground
    if chim:cimg=chimney(rh-12);c.put(cimg,x+chim,wall_top-10);c.fx['smoke'].append([x+chim,-(wall_top-10+cimg.height)+4,chimcol or 'g'])
    y=yb
    for w in reversed(ws):c.put(w,x,y);y+=w.height
    # windows per floor
    wins=[]
    fy=yb
    for fi,w in enumerate(reversed(ws)):
        for i in range(n):
            cx=x0+i*96
            for wxx in ([cx+8,cx+96-8-WIN1.width] if (door and fi==0 and i==n//2 and n%2==1) else [cx+12,cx+96-12-WIN1.width]):
                wins.append((wxx,fy+(40 if fi==0 else 26)))
        fy+=w.height
    for j,(wxx,wy) in enumerate(wins):
        X,Y=c.put(WIN1,wxx+WIN1.width/2,wy)
        if j in boarded:board(c.im,X,Y,WIN1.width,WIN1.height,seed+j)
        elif j in lit:c.fx['glow'].append([X-CX+5,Y-GY+5,WIN1.width-10,WIN1.height-12])
    if door:
        if door=='double':c.put(weather(DOOR1,.7,.85),x-DOOR1.width/2,yb);c.put(weather(DOOR1,.7,.85),x+DOOR1.width/2,yb)
        else:c.put(weather(DOOR1,.7,.85),x,yb)
    damage(c.im,seed,holes=0,cracks=6,moss=8,area=(round(CX+x0),round(GY-wall_top),round(CX+x0+pw),round(GY-yb)))
    # roofs
    ry=wall_top-44
    if big and n>1:
        step=rw-14;tot=rw+step*(n-1);
        for i in range(n):c.put(rf,x-tot/2+rw/2+i*step,ry)
    else:c.put(rf,x,ry)
    damage(c.im,seed+7,holes=4,cracks=0,moss=8,area=(round(CX+x-rw*n/2),round(GY-ry-rh),round(CX+x+rw*n/2),round(GY-ry-14)))
    if signk:
        s=weather(sign(signk),.8,.95);c.put(s,x+DOOR1.width/2+s.width/2+(DOOR1.width/2 if door=='double' else 0)+2,yb+DOOR1.height-s.height+4)
    return wall_top+rh-44
def tower(c,x,h,col,yb=0,flag=None,tc=None):
    cl=column(h);c.put(cl,x,yb);cn=cone(col)
    if tc:cn=tint_roof(cn,tc,.2)
    c.put(cn,x,yb+h-14)
    top=yb+h-14+cn.height
    if flag:c.fx['flag'].append([x,-top,flag])
    return top
# --- Hội quán: pháo đài đá + 2 tháp
c=Comp()
house_on(c,0,'stone',[1,2,1],(120,60,50),11,door='double',boarded=(0,5),lit=(2,3))
tower(c,-190,150,2,flag='#b03a2e');tower(c,190,150,2,flag='#b03a2e')
for sx in(-118,118):c.put(weather(trim(DECO,(96,1218,128,1268)),.6,.9),sx,46)
c.fin('hall',11)
# --- Quán ăn: nhà thấp + mái hiên bếp ngoài trời
c=Comp()
house_on(c,-40,'tan',[0],(170,100,50),21,signk=(2,0),lit=(0,1),chim=30)
aw=weather(trim(DECO,STALL['brown']),.55,.85);c.put(aw,70,0)
c.put(BENCH,70,2);c.put(DECO.crop((348,1536,388,1580)).crop(DECO.crop((348,1536,388,1580)).getbbox()),40,-2)
c.fx['fire'].append([40,2,.5])
c.fin('food',21)
# --- Shop trang bị: nhà gỗ + mái hiên + giá vũ khí, khiên
c=Comp()
house_on(c,0,'cream',[1],(80,100,130),31,signk=(1,0),boarded=(0,))
c.put(weather(RACK,.7,.9),-80,0);c.put(weather(BOWR,.7,.9),-108,0);c.put(ARRB,96,0);c.put(weather(trim(DECO,(160,1218,190,1268)),.6,.9),74,6)
c.put(trim(DECO,(32,1504,64,1536)),-74,22) if False else None
c.fin('eq',31)
# --- Tiệm thuốc: nhà hẹp cao 2 tầng, mái nhọn xanh, khói xanh
c=Comp()
house_on(c,0,'cream',[3],(70,130,80),41,signk=(4,0),boarded=(),floors=2,roof=CHEV,chim=-6,chimcol='p',lit=(2,3))
c.put(BAR1,-62,0);c.put(trim(DECO,(64,448,96,480)),62,0);c.put(trim(DECO,(64,416,128,470)) ,64,0) if False else None
c.fin('shop',41)
# --- Quán rượu: 2 tầng, rộng, đèn sáng
c=Comp()
house_on(c,0,'tan',[2,0],(130,55,45),51,signk=(1,1),lit=(0,1,2,3),chim=60)
c.put(BAR3,-118,0);c.put(BAR1,116,0)
c.put(trim(DECO,(416,128,448,190)),-84,0)
c.fin('tavern',51)
# --- Nhà trọ: nhà dài 3 gian + chuồng ngựa
c=Comp()
house_on(c,-30,'cream',[0,3,0],(60,85,120),61,signk=(2,1),lit=(0,3,6),boarded=(5,))
c.put(weather(trim(DECO,(350,702,418,762)),.6,.85),158,0)
c.fin('inn',61)
# --- Lò rèn: lán hở + ống khói đá + lò lửa
c=Comp()
ch=chimney(110);c.put(ch,-46,0);c.fx['smoke'].append([-46,-ch.height+4,'d'])
c.put(weather(SHED.resize((SHED.width*2,SHED.height*3//2),Image.NEAREST),.6,.85),20,0)
c.put(trim(DECO,(414,734,450,766)),10,0);c.put(trim(DECO,(452,642,510,702)),100,0);c.put(trim(DECO,(456,770,508,798)),-10,-6) if False else None
c.fx['fire'].append([-46,0,.7]);c.put(weather(sign((4,1)),.8,.95),70,56)
c.fin('smith',71)
# --- Chợ: 3 sạp
c=Comp()
for i,(k,dx) in enumerate([('brown',-100),('blue',0),('green',100)]):
    c.put(weather(trim(DECO,STALL[k]),.55,.85),dx,0);c.put(COUNTER,dx,0)
c.put(weather(trim(DECO,(194,512,280,580)),.7,.85),-170,0);c.put(weather(trim(DECO,(424,536,500,640)),.7,.85).resize((46,62),Image.NEAREST),160,0)
c.fin('market',81)
# --- Điện thờ: nhà nguyện đá + tháp chuông xanh
c=Comp()
tower(c,-74,150,0)
house_on(c,10,'stone',[0],(150,150,160),91,roof=HIPL,lit=(0,1))
c.put(trim(RUIN,(540,222,576,292)),80,0)
c.fin('temple',91)
# --- Học viện: nhà đá + tháp pháp sư tím
c=Comp()
house_on(c,-30,'stone',[2],(90,70,130),101,signk=(0,1),boarded=(0,),lit=(1,))
t=tower(c,62,170,1,flag='#7d4bd6',tc=(110,70,170))
c.put(trim(RUIN,(576,322,610,384)),104,0);c.put(BAR1,-96,0)
c.fin('aca',101)
