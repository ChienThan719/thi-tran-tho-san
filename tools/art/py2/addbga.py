# Thêm hình vào atlas nền game/bgart.js (BGA): cắt từ ảnh LPC, xếp thêm hàng ở cuối atlas.
# Chạy lại an toàn: hình đã có tên trong BGA.r thì bỏ qua (xóa bằng --redo).
import sys,io,json,base64,os
from PIL import Image
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..')
JR=os.path.join(ROOT,'tools/art/src/dl2/x_jungle/lpc-jungle-ruins/jungle-ruins.png')
FN=os.path.join(ROOT,'tools/art/src/dl2/x_decoration_medieval/decoration_medieval/fence_medieval.png')
# tên: (ảnh nguồn, hộp cắt x0,y0,x1,y1) — [LPC] Medieval Village Decorations (CC-BY-SA 3.0)
ADD={'pal':(FN,(256,460,281,512)),'pal2':(FN,(280,460,305,512)),'sbar':(FN,(288,222,321,256)),'rub1':(FN,(192,354,234,381)),'rub2':(FN,(248,356,286,381)),
     'rw1':(FN,(256,672,352,738)),'rw2':(FN,(384,672,482,738)),'pick':(FN,(12,198,85,221)),
     # [LPC] Jungle Ruins (bluecarrot16, CC-BY 3.0)
     'jcol':(JR,(704,416,737,545)),'jcolb':(JR,(736,448,768,512)),'jarch':(JR,(864,448,993,545)),'jfl1':(JR,(0,704,96,768)),'jfl2':(JR,(0,768,96,864)),'jfl3':(JR,(96,768,192,864)),'jfl4':(JR,(96,704,192,768)),'jrb1':(JR,(288,940,352,1020)),'jrb2':(JR,(352,940,416,1020)),'jst1':(JR,(224,930,256,1024)),'jst2':(JR,(256,970,290,1024)),'jwall':(JR,(320,480,416,545))}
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
