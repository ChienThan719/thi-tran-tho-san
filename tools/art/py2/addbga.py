# Thêm hình vào atlas nền game/bgart.js (BGA): cắt từ ảnh LPC, xếp thêm hàng ở cuối atlas.
# Chạy lại an toàn: hình đã có tên trong BGA.r thì bỏ qua (xóa bằng --redo).
import sys,io,json,base64,os
from PIL import Image
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..')
JR=os.path.join(ROOT,'tools/art/src/dl2/x_jungle/lpc-jungle-ruins/jungle-ruins.png')
FN=os.path.join(ROOT,'tools/art/src/dl2/x_decoration_medieval/decoration_medieval/fence_medieval.png')
D3=lambda f:os.path.join(ROOT,'tools/art/src/dl3',f)
PL=D3('x_lpc-flowers-plants-fungi-wood/lpc-flowers-plants-fungi-wood/plants.png');GV=D3('x_lpc_grave_markers_rework-1.3/PNG/32x32/grave_markers.png');DG=D3('x_dungeon_0/dungeonex.png')
CT=D3('x_container-v4_2/container-v4_2/container.png');KT=D3('castle-ctw.png');KTB=D3('castle-ctwb.png');PO=D3('PathAndObjects.png')
# tên: (ảnh nguồn, hộp cắt x0,y0,x1,y1) — [LPC] Medieval Village Decorations (CC-BY-SA 3.0)
ADD={'pal':(FN,(256,460,281,512)),'pal2':(FN,(280,460,305,512)),'sbar':(FN,(288,222,321,256)),'rub1':(FN,(192,354,234,381)),'rub2':(FN,(248,356,286,381)),
     'rw1':(FN,(256,672,352,738)),'rw2':(FN,(384,672,482,738)),'pick':(FN,(12,198,85,221)),
     # [LPC] Jungle Ruins (bluecarrot16, CC-BY 3.0)
     'jcol':(JR,(704,416,737,545)),'jcolb':(JR,(736,448,768,512)),'jarch':(JR,(864,448,993,545)),'jfl1':(JR,(0,704,96,768)),'jfl2':(JR,(0,768,96,864)),'jfl3':(JR,(96,768,192,864)),'jfl4':(JR,(96,704,192,768)),'jrb1':(JR,(288,940,352,1020)),'jrb2':(JR,(352,940,416,1020)),'jst1':(JR,(224,930,256,1024)),'jst2':(JR,(256,970,290,1024)),'jwall':(JR,(320,480,416,545)),
     # Đợt CB — [LPC] Flowers / Plants / Fungi / Wood (bluecarrot16 và cộng sự, CC-BY-SA 3.0)
     'p_cat1':(PL,(32,416,64,480)),'p_cat2':(PL,(64,416,96,480)),'p_reed':(PL,(96,416,128,480)),'p_tgr':(PL,(128,416,192,447)),
     'p_lily1':(PL,(0,480,32,512)),'p_lily2':(PL,(32,480,64,512)),'p_lily3':(PL,(64,480,96,512)),'p_lily4':(PL,(96,480,128,512)),'p_lot1':(PL,(0,512,32,544)),'p_lot2':(PL,(64,512,96,544)),
     'p_mu1':(PL,(0,576,32,608)),'p_mu2':(PL,(0,640,32,672)),'p_mub1':(PL,(0,704,32,736)),'p_mub2':(PL,(32,704,64,736)),'p_mub3':(PL,(64,736,96,768)),
     'p_stp1':(PL,(0,768,32,800)),'p_stp2':(PL,(32,768,64,800)),'p_stpb':(PL,(32,800,96,850)),'p_log1':(PL,(0,860,98,926)),'p_log2':(PL,(65,927,160,958)),'p_log3':(PL,(130,865,192,895)),
     'p_br1':(PL,(96,896,128,928)),'p_br2':(PL,(136,896,180,928)),'p_dtr1':(PL,(450,705,480,768)),'p_dtr2':(PL,(480,705,512,768)),'p_bare':(PL,(192,640,256,704)),'p_fd1':(PL,(64,288,96,320)),'p_fd2':(PL,(96,288,128,320)),'p_lv1':(PL,(0,224,64,256)),'p_lv2':(PL,(64,224,128,256)),
     # LPC Grave Markers Rework (AntumDeluge và cộng sự, CC-BY-SA 3.0 / GPL 3.0)
     'g_tomb':(GV,(0,0,64,96)),'g_rnd':(GV,(64,0,96,32)),'g_rip':(GV,(96,0,128,32)),'g_scr':(GV,(128,0,160,32)),'g_wcr':(GV,(160,32,192,64)),'g_big':(GV,(66,80,126,128)),'g_tall':(GV,(128,64,160,128)),'g_rock':(GV,(160,128,192,180)),'g_dcr':(GV,(192,128,224,180)),'g_rcr':(GV,(192,64,224,116)),
     # [LPC] Dungeon Elements (Sharm, William.Thompsonj; CC-BY 3.0 / OGA-BY 3.0)
     'd_skel':(DG,(0,256,32,320)),'d_skp':(DG,(32,288,64,320)),'d_bones':(DG,(64,288,96,320)),'d_skull':(DG,(64,256,96,288)),'d_bn2':(DG,(96,256,128,288)),'d_caul':(DG,(32,0,64,32)),'d_ash':(DG,(32,32,64,64)),'d_web1':(DG,(288,128,320,160)),'d_web2':(DG,(288,160,320,192)),
     # [LPC] Containers (bluecarrot16 và cộng sự, CC-BY-SA 4.0)
     'c_bar3':(CT,(64,0,126,64)),'c_bar4':(CT,(64,64,128,128)),'c_cr1':(CT,(256,696,290,736)),'c_crs':(CT,(320,672,384,736)),'c_cro':(CT,(96,704,128,736)),'c_cr3':(CT,(384,672,448,736)),'c_sks':(CT,(97,801,160,865)),'c_sk':(CT,(256,832,288,865)),'c_sk3':(CT,(384,864,416,896)),'c_hay':(CT,(416,736,448,766)),'c_hays':(CT,(448,747,512,800)),
     # [LPC] Castle Mega-Pack (bluecarrot16, Zabin, Evert, theidiotmachine, Daniel Armstrong, Sharm; CC-BY-SA 3.0) — tháp tròn cắt từ ảnh mẫu, đã tách nền
     'k_tw':(KT,(0,0,64,163)),'k_twb':(KTB,(0,0,65,163)),
     # RPG Tiles: Cobble stone paths (Zabin, Jetrel; CC-BY-SA 3.0) — ô đá cuội lặp
     'f_Cob':(PO,(64,96,96,128)),'c_wood':(PO,(230,355,280,410))}
def main(redo=False):
    p=os.path.join(ROOT,'game/bgart.js');s=open(p).read()
    a=s.index('base64,')+7;b=s.index('",r:');c=s.index(',fx:')
    A=Image.open(io.BytesIO(base64.b64decode(s[a:b]))).convert('RGBA');R=json.loads(s[b+4:c])
    if redo:
        for k in ADD:R.pop(k,None)
    new=[(k,Image.open(f).convert('RGBA').crop(bx)) for k,(f,bx) in ADD.items() if k not in R]
    new=[(k,im.crop(im.getbbox())) for k,im in new]
    if not new:print('không có gì mới');return
    y0=max(v[1]+v[3] for v in R.values())+1;x=0;y=y0;rh=0;pos=[]
    for k,im in new:
        if x+im.width>A.width:x=0;y+=rh+1;rh=0
        pos.append((k,im,x,y));x+=im.width+1;rh=max(rh,im.height)
    N=Image.new('RGBA',(A.width,y+rh+1),(0,0,0,0));N.paste(A,(0,0))
    for k,im,x,y in pos:N.paste(im,(x,y));R[k]=[x,y,im.width,im.height]
    bio=io.BytesIO();N.save(bio,'PNG',optimize=True)
    s=s[:a]+base64.b64encode(bio.getvalue()).decode()+'",r:'+json.dumps(R,separators=(',',':'))+s[c:]
    open(p,'w').write(s);print('thêm',[k for k,*_ in pos],'atlas',N.size)
if __name__=='__main__':main('--redo' in sys.argv)
