# Đợt CB — nhà mới trong làng: cắt nhà dựng sẵn từ ảnh mẫu LPC, tách nền, ghép thêm đồ, rồi thay b_* trong game/bgart.js.
# Chạy: python3 tools/art/py2/bld3.py [thư mục xem thử]   (chạy lại an toàn: thay các hình cũ cùng tên)
import sys,io,os,json,base64,random
from collections import deque
import numpy as np
from PIL import Image,ImageDraw
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..')
S2=lambda f:os.path.join(ROOT,'tools/art/src/dl2',f);S3=lambda f:os.path.join(ROOT,'tools/art/src/dl3',f)
def L(p):return Image.open(p).convert('RGBA')
CAS=L(S2('castle-demo-dark.png'));COTP=L(S2('preview_280.png'));COTD=L(S3('bld/preview-cottage.png'))
MKT=L(S3('bld/preview-market.png'));SMI=L(S3('bld/blacksmith-smelter.png'));BARN=L(S3('bld/barn.png'));BLADE=L(S3('bld/blade.png'))
CRN=L(S3('bld/crane-body.png'));MINE=L(S3('bld/mine.png'))
DECO=L(S2('x_decoration_medieval/decoration_medieval/decorations-medieval.png'))
def trim(im,b=None):
    c=im.crop(b) if b else im;bb=c.getbbox();return c.crop(bb) if bb else c
def weather(im,sat=.6,dark=.86):
    a=np.array(im).astype(float);rgb=a[:,:,:3];g=rgb.mean(axis=2,keepdims=True)
    a[:,:,:3]=(g+(rgb-g)*sat)*dark;return Image.fromarray(a.clip(0,255).astype('uint8'))
def pal(im,boxes):
    s=set()
    for b in boxes:
        a=np.array(im.crop(b))[:,:,:3].reshape(-1,3);s|={tuple(p) for p in a}
    return s
TOL=10
def key(im,P=None,loose=False,keep1=True):
    """xóa nền nối với viền: màu thuộc bảng P (nền đã lấy mẫu) hoặc cỏ/đất theo sắc độ (loose)"""
    a=np.array(im).astype(int);h,w=a.shape[:2]
    pad=np.zeros((h+2,w+2,4),int);pad[1:-1,1:-1]=a;a=pad;h+=2;w+=2
    r,g,b=a[...,0],a[...,1],a[...,2];grd=a[...,3]<10
    if P is not None:
        from scipy.spatial import cKDTree
        d,_=cKDTree(np.array(list(P),float)).query(a[...,:3].reshape(-1,3).astype(float));grd|=(d<TOL).reshape(h,w)
    if loose:
        mx=np.maximum(np.maximum(r,g),b);mn=np.minimum(np.minimum(r,g),b);sat=(mx-mn)/np.maximum(mx,1)
        grd|=((g>r+8)&(g>b))|((r>g)&(g>b)&(sat>.28)&(r>90))
    vis=np.zeros((h,w),bool);vis[0,:]=vis[-1,:]=vis[:,0]=vis[:,-1]=True;q=deque(zip(*np.nonzero(vis)))
    while q:
        y,x=q.popleft()
        for yy,xx in((y+1,x),(y-1,x),(y,x+1),(y,x-1)):
            if 0<=yy<h and 0<=xx<w and not vis[yy,xx] and grd[yy,xx]:vis[yy,xx]=1;q.append((yy,xx))
    a[vis,3]=0
    if loose:a[(a[...,1]>a[...,0]+20)&(a[...,1]>a[...,2]+20),3]=0   # túi cỏ kín
    for _ in range(3):   # bỏ viền cỏ xanh sát mép
        al=a[...,3]>0;nb=np.zeros_like(al);nb[1:,:]|=~al[:-1,:];nb[:-1,:]|=~al[1:,:];nb[:,1:]|=~al[:,:-1];nb[:,:-1]|=~al[:,1:]
        gr=(a[...,1]>a[...,0]+12)&(a[...,1]>a[...,2]+8)&al&nb;a[gr,3]=0
    if keep1:
        from scipy import ndimage as nd
        m=a[...,3]>0;lab,n=nd.label(m)
        if n>1:
            sz=nd.sum(m,lab,range(1,n+1));big=[i+1 for i,v in enumerate(sz) if v>=max(sz)*.04];a[~np.isin(lab,big),3]=0
    out=Image.fromarray(a[1:-1,1:-1].astype('uint8'));return trim(out)
def sc(im,k):
    a=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS);n=np.array(a);n[...,3]=np.where(n[...,3]>110,255,0);return Image.fromarray(n).quantize(96,method=Image.Quantize.FASTOCTREE).convert("RGBA")
def damage(im,seed,holes=4,moss=8,area=None):
    im=im.copy();r=random.Random(seed);w,h=im.size;x0,y0,x1,y1=area or (0,0,w,h);px=im.load()
    op=lambda x,y:0<=x<w and 0<=y<h and px[x,y][3]>200
    for _ in range(holes):
        cx,cy=r.randint(x0+6,x1-8),r.randint(y0+6,y1-8);rr=r.randint(2,4)
        for yy in range(cy-rr,cy+rr+1):
            for xx in range(cx-rr-1,cx+rr+2):
                if (xx-cx)**2/(rr+1)**2+(yy-cy)**2/rr**2<=1 and op(xx,yy):
                    p=px[xx,yy];k=.35 if (xx-cx)**2+(yy-cy)**2<(rr-1)**2 else .62;px[xx,yy]=(int(p[0]*k),int(p[1]*k),int(p[2]*k),255)
    for _ in range(moss):
        cx,cy=r.randint(x0,x1-1),r.randint(y0,y1-1)
        for k in range(r.randint(4,10)):
            xx,yy=cx+r.randint(-3,3),cy+r.randint(-2,2)
            if op(xx,yy):p=px[xx,yy];px[xx,yy]=(int(p[0]*.55+40),int(p[1]*.55+62),int(p[2]*.45+20),255)
    return im
CX,GY=420,620
class Comp:
    def __init__(s):s.im=Image.new('RGBA',(840,700));s.fx={'smoke':[],'glow':[],'flag':[],'fire':[]}
    def put(s,img,x,yb=0,ax=.5):
        X=round(CX+x-img.width*ax);Y=round(GY-yb-img.height);s.im.alpha_composite(img,(X,Y));return X-CX,Y-GY
    def fin(s,name):
        im=s.im;bb=im.getbbox();OUT['b_'+name]=im.crop(bb);FX[name]={'a':[CX-bb[0],GY-bb[1]],**{k:v for k,v in s.fx.items() if v}}
OUT={};FX={}
# ---------- nguồn ghép thêm
BAR=L(S2('x_lpc_base_assets/LPC Base Assets/tiles/barrel.png'));BAR1=trim(BAR,(0,0,32,64));BAR3=trim(BAR,(64,0,128,64))
D=lambda b,w=None:weather(trim(DECO,b),*w) if w else trim(DECO,b)
def sign(c,r):return weather(trim(DECO,(192+c*32,r*32,224+c*32,r*32+32)),.8,.95)
RACK=D((34,1500,90,1537),(.7,.9));BOWR=D((62,1546,98,1602),(.7,.9));ARRB=D((98,1566,130,1602))
BANR=D((128,1218,160,1268),(.6,.85));LAMP=D((416,128,448,190));TORCH=D((416,128,448,190))
# nền mẫu: đất + cỏ của ảnh nhà mái rạ (dùng chung cho ảnh có trang trí)
P0=pal(COTP,[(600,380,860,560),(300,600,460,660),(150,380,250,470),(1188,430,1200,600),(860,640,1200,700),(1300,440,1320,600),(580,600,860,640)])
PG=P0|pal(COTD,[(20,180,60,230),(1240,330,1270,400)])
PM=P0|pal(MKT,[(330,430,500,470),(20,300,90,420),(130,380,200,420),(660,250,700,300)])
def HS(src,b,P=P0,w=(.62,.86),seed=0,holes=5):
    im=weather(key(src.crop(b),P),*w);return damage(im,seed,holes=holes,moss=10,area=(0,0,im.width,im.height//2))
def castle(b,ex=None):return weather(key(CAS.crop(b),loose=True),.8,.92)
def build():
    # --- Hội quán: pháo đài đá (Castle Mega-Pack), ép sân trong cho gọn
    k=castle((200,280,700,980));bk=k.crop((0,0,k.width,300));fr=k.crop((0,292,k.width,k.height))
    f=Image.new('RGBA',(k.width,300+fr.height-150));f.alpha_composite(bk,(0,0));f.alpha_composite(fr,(0,150));f=sc(trim(f),.52)
    c=Comp();X,Y=c.put(f,0);c.fx['flag']+= [[X+30,Y+8,'#b03a2e'],[X+f.width-30,Y+8,'#b03a2e']]
    c.put(BANR,-58,8);c.put(BANR,58,8);c.put(LAMP,-96,0);c.put(LAMP,96,0)
    c.fx['glow']+=[[-14,-44,28,16]];c.fin('hall')
    # --- Điện thờ: mặt tiền nhà thờ Gothic (bỏ hai cánh chống)
    k=castle((1030,1560,1780,2290));k=k.crop((95,0,612,k.height));k=sc(trim(k),.47)
    c=Comp();X,Y=c.put(k,0);c.fx['glow']+=[[X+20,Y+k.height-70,34,44],[X+k.width-54,Y+k.height-70,34,44]];c.fin('temple')
    # --- Học viện: lâu đài hai tháp nhọn đỏ (bỏ tường thành phía sau)
    k=castle((250,1400,750,1960));a=np.array(k);top=165
    sub=a[:top];red=(sub[...,0].astype(int)>sub[...,1].astype(int)+30);sub[~red,3]=0;a[:top]=sub;k=trim(Image.fromarray(a));k=sc(k,.6)
    c=Comp();X,Y=c.put(k,0);c.fx['flag']+=[[X+round(k.width*.17),Y+4,'#7d4bd6']];c.fx['glow']+=[[-8,-62,16,20]];c.put(BAR1,-k.width/2-10,0);c.fin('aca')
    # --- Quán ăn: nhà chữ L mái rạ + hiên kho, bếp lửa ngoài trời
    h=HS(COTP,(195,130,520,365),seed=21);c=Comp();X,Y=c.put(h,-20)
    c.put(BAR3,X+h.width-10,0);c.put(D((348,1536,388,1580)),60,-2);c.fx['fire'].append([60,2,.5])
    c.put(sign(2,0),-58,42);c.fx['smoke'].append([X+40,Y+20,'g']);c.fin('food')
    # --- Shop trang bị: nhà 2 tầng có mái che sọc + giá vũ khí
    h=HS(COTD,(435,0,620,312),PG,seed=31);c=Comp();X,Y=c.put(h,0)
    c.put(RACK,-h.width/2-30,0);c.put(BOWR,-h.width/2-60,0);c.put(ARRB,h.width/2+18,0);c.put(sign(1,0),h.width/2+14,40);c.fin('eq')
    # --- Tiệm thuốc: nhà nhỏ tường đá bên hông, khói xanh, thùng thảo dược
    h=HS(COTP,(420,383,580,592),seed=41);c=Comp();X,Y=c.put(h,0)
    c.put(BAR1,-h.width/2-14,0);c.put(D((64,448,96,480)),h.width/2+16,0);c.put(sign(4,0),26,40)
    c.fx['smoke'].append([X+h.width-20,Y+48,'p']);c.fin('shop')
    # --- Quán rượu: nhà lớn mái rạ, cửa đôi, cờ, đuốc, thùng rượu
    h=sc(HS(COTP,(868,383,1190,622),seed=51),.85);c=Comp();X,Y=c.put(h,0)
    c.put(BANR,X-12,6);c.put(BAR3,-h.width/2-36,0);c.put(BAR1,h.width/2+16,0);c.put(sign(1,1),-62,46)
    c.fx['fire']+=[[-70,50,.32],[0,50,.32]];c.fx['smoke'].append([X+h.width-40,Y+10,'g']);c.fin('tavern')
    # --- Nhà trọ: hai nhà nối cổng, chuồng ngựa
    h=HS(COTP,(868,116,1382,334),seed=61,holes=7);h=sc(h,.7);c=Comp();X,Y=c.put(h,0)
    c.put(sign(2,1),X+round(h.width*.24),26);c.fin('inn')
    # --- Lò rèn: lò nung mái nón (LPC Blacksmith), đe, bàn dụng cụ, đống than
    fo=weather(trim(SMI,(384,0,512,192)),.75,.9);c=Comp();X,Y=c.put(fo,-20)
    c.fx['smoke'].append([X+fo.width//2,Y+2,'d']);c.fx['glow'].append([X+30,Y+118,68,40])
    c.put(weather(trim(SMI,(262,198,376,246)),.8,.9),-118,0);c.put(trim(SMI,(330,416,380,450)),70,0)
    c.put(weather(trim(SMI,(320,480,382,546)),.75,.9),118,0);c.put(weather(trim(SMI,(256,480,318,546)),.75,.9),-100,-4,.5) if False else None
    c.put(weather(trim(SMI,(150,580,226,604)),.8,.9),46,-2);c.put(sign(4,1),X+fo.width-6,70);c.fin('smith')
    # --- Chợ: các sạp có hàng (ảnh mẫu Medieval Village Decorations)
    c=Comp();xs=-200
    for b in[(128,232,226,372),(255,135,322,265),(415,135,545,265),(543,232,642,372)]:
        im=weather(key(MKT.crop(b),PM),.6,.86);c.put(im,xs+im.width/2,0);xs+=im.width+2
    c.put(weather(key(MKT.crop((135,105,252,210)),PM,loose=True),.6,.86),xs+50,0) if False else None
    c.fin('market')
    # --- Khu tập luyện: lều, bia tập bắn, giá vũ khí, lửa trại
    tn=np.array(D((240,1600,394,1736),(.55,.82)));tn[(tn[...,1].astype(int)>tn[...,0].astype(int)+12),3]=0
    c=Comp();c.put(trim(Image.fromarray(tn)),-40,20)
    c.put(D((140,1512,178,1548)),-150,0);c.put(D((160,1568,192,1604)),-118,-8);c.put(RACK,90,24);c.put(BOWR,128,20)
    c.put(D((0,648,64,730),(.6,.85)),100,-10);c.put(D((446,702,482,740)),40,-14);c.put(D((446,702,482,740)),-4,-22)
    c.fx['fire'].append([18,24,.55]);c.fin('train')
    # --- trang trí thêm (đặt trong buildPix): kho lúa, cối xay gió, giàn giếng mỏ, cửa hầm mỏ
    OUT['k_silo']=weather(trim(BARN,(192,764,256,930)),.6,.85)
    m=Image.new('RGBA',(140,230));s=weather(trim(BARN,(0,764,64,930)),.6,.85);s=s.resize((s.width*5//4,s.height*5//4),Image.NEAREST)
    m.alpha_composite(s,(70-s.width//2,230-s.height));bl=weather(trim(BLADE,(0,0,128,128)),.6,.85);m.alpha_composite(bl,(70-bl.width//2,230-s.height+18-bl.height//2+20));OUT['k_mill']=trim(m)
    OUT['k_crane']=weather(trim(CRN,(0,0,128,226)),.6,.85);OUT['k_mine']=weather(trim(CRN,(62,420,162,514)),.6,.85)
def main(prev=None):
    build()
    p=os.path.join(ROOT,'game/bgart.js');s=open(p).read()
    a=s.index('base64,')+7;b=s.index('",r:');c=s.index(',fx:');e=s.index(',cred:')
    A=Image.open(io.BytesIO(base64.b64decode(s[a:b]))).convert('RGBA');R=json.loads(s[b+4:c]);F=json.loads(s[c+4:e])
    old=[R[k] for k in OUT if k in R]
    y0=max(v[1]+v[3] for k,v in R.items() if k not in OUT)+1
    A=A.crop((0,0,A.width,max(y0,max([v[1]+v[3] for v in old if v[1]<y0]+[0]))))
    for x,y,w,h in old:
        if y<A.height:A.paste(Image.new('RGBA',(w,h)),(x,y))
    x=0;y=y0;rh=0;pos=[]
    for k,im in sorted(OUT.items(),key=lambda kv:-kv[1].height):
        if x+im.width>A.width:x=0;y+=rh+1;rh=0
        pos.append((k,im,x,y));x+=im.width+1;rh=max(rh,im.height)
    N=Image.new('RGBA',(A.width,y+rh+1));N.paste(A,(0,0))
    for k,im,x,y in pos:N.paste(im,(x,y));R[k]=[x,y,im.width,im.height]
    F.update(FX)
    CR=json.loads(s[e+6:s.rindex(']')+1])
    for c in [["[LPC] Blacksmith Workshop","bluecarrot16","OGA-BY 3.0 / CC-BY 3.0+ / GPL 2.0+","opengameart.org/content/lpc-blacksmith"],
              ["[LPC] Farm","bluecarrot16, Wolthera van Hövell tot Westerflier (TheraHedwig), Ivan Voirol","CC-BY 4.0","opengameart.org/content/lpc-farm"],
              ["[LPC] Mine","bluecarrot16, Lanea Zimmerman (Sharm), Ivan Voirol","CC-BY 4.0","opengameart.org/content/lpc-mine"]]:
        if not any(x[0]==c[0] for x in CR):CR.append(c)
    bio=io.BytesIO();N.save(bio,'PNG',optimize=True)
    s=s[:a]+base64.b64encode(bio.getvalue()).decode()+'",r:'+json.dumps(R,separators=(',',':'))+',fx:'+json.dumps(F,separators=(',',':'))+',cred:'+json.dumps(CR,ensure_ascii=False)+'};'
    open(p,'w').write(s);print('atlas',N.size,'hình',len(OUT),'bytes',len(s))
    if prev:
        os.makedirs(prev,exist_ok=True)
        for k,im in OUT.items():im.save(os.path.join(prev,k+'.png'))
if __name__=='__main__':main(sys.argv[1] if len(sys.argv)>1 else None)
