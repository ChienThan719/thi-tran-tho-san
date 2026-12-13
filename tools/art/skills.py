# Tạo game/skills.js: icon kỹ năng (Painterly Spell Icons, CC-BY 3.0) + chiến mã (LPC Horses, CC-BY 3.0)
# Thêm: icon nghề 3 (j3*), Lữ Thương (src/merchant/mer.png, tạo bằng merchant.py), rồng (src/dragon, CC-BY 3.0)
# Nguồn: tools/art/src/spell_icons/*.png (chép từ các gói zip trên OpenGameArt), tools/art/src/horse/horse-black_0.png
import json,base64,io,os,sys
from PIL import Image
R=os.path.dirname(os.path.abspath(__file__));SRC=R+'/src/spell_icons/'
ICO={'war0':'slice-orange-3','war1':'protect-red-3','war2':'horror-red-3',
 'arc0':'needles-fire-3','arc1':'evil-eye-eerie-3','arc2':'beam-orange-3',
 'mag0':'fireball-red-3','mag1':'explosion-orange-3','mag2':'ice-blue-3',
 'kni0':'evil-eye-red-3','kni1':'protect-sky-3','kni2':'shielding-spirit-3',
 'ass0':'beam-red-3','ass1':'rip-sky-3','ass2':'needles-blue-3',
 'j2war0':'slice-sky-3','j2war1':'rip-magenta-3','j2war2':'air-burst-air-3',
 'j2arc0':'fire-arrows-sky-3','j2arc1':'beam-royal-3','j2arc2':'haste-fire-3',
 'j2mag0':'wind-sky-3','j2mag1':'runes-royal-3','j2mag2':'rock-orange-3',
 'j2kni0':'heal-royal-3','j2kni1':'enchant-sky-3','j2kni2':'enchant-magenta-3',
 'j2ass0':'wild-orange-3','j2ass1':'wind-grasp-eerie-3','j2ass2':'wind-red-3'}
J3I={'j3mag0': 'link-spirit-3', 'j3mag1': 'horror-eerie-3', 'j3mag2': 'fog-magenta-3', 'j3war0': 'enchant-red-3', 'j3war1': 'slice-spirit-3', 'j3war2': 'wind-grasp-sky-3', 'j3arc0': 'heal-jade-3', 'j3arc1': 'fog-acid-3', 'j3arc2': 'fire-arrows-magenta-3', 'j3kni0': 'protect-blue-3', 'j3kni1': 'light-sky-3', 'j3kni2': 'runes-magenta-3', 'j3ass0': 'beam-jade-3', 'j3ass1': 'needles-royal-3', 'j3ass2': 'explosion-red-3'}
ICO.update(J3I)
def u(im,fmt='PNG'):
    b=io.BytesIO()
    if fmt=='JPEG':im.save(b,'JPEG',quality=86);m='jpeg'
    else:im.save(b,'PNG',optimize=True);m='png'
    return 'data:image/'+m+';base64,'+base64.b64encode(b.getvalue()).decode()
out={'ico':{}}
for k,n in ICO.items():out['ico'][k]=u(Image.open(SRC+n+'.png').convert('RGB').resize((64,64),Image.LANCZOS),'JPEG')
H=Image.open(R+'/src/horse/horse-black_0.png').convert('RGBA')
hs=Image.new('RGBA',(512,256));hs.alpha_composite(H.crop((0,7*128,512,8*128)),(0,0));hs.alpha_composite(H.crop((0,3*128,512,4*128)),(0,128))
out['horse']=u(hs)
out['mer']=u(Image.open(R+'/src/merchant/mer.png').convert('RGBA'))
DG=Image.open(R+'/src/dragon/flying_dragon-red-RGB.png').convert('RGBA');ds=Image.new('RGBA',(3*96,81))
for i in range(3):ds.alpha_composite(DG.crop((i*191,161,i*191+191,322)).resize((96,81),Image.LANCZOS),(i*96,0))
out['drg']=u(ds)
out['cred']=[["Biểu tượng kỹ năng: Painterly Spell Icons (phần 1–4)","J. W. Bjerk (eleazzaar), www.jwbjerk.com/art","CC-BY 3.0","https://opengameart.org/content/painterly-spell-icons-part-1"],
 ["Rồng của Long Kỵ: Flying Dragon Rework (dựa trên Red Dragon của ZaPaper)","ZaPaper; Jordan Irwin (AntumDeluge)","CC-BY 3.0","https://opengameart.org/content/flying-dragon-rework"],
 ["Lữ Thương: ghép từ Universal LPC Spritesheet Character Generator","xem mục Thợ săn (LPC)","CC-BY-SA 3.0 / OGA-BY 3.0 / GPL 3.0","https://github.com/LiberatedPixelCup/Universal-LPC-Spritesheet-Character-Generator"],
 ["Chiến mã của Thiết Kỵ: [LPC] Horses","bluecarrot16","CC-BY 3.0 / GPL 3.0 / OGA-BY 3.0","https://opengameart.org/content/lpc-horses"]]
s='window.SKI='+json.dumps(out,ensure_ascii=False)+';\n'
open(R+'/../../game/skills.js','w').write(s);print(len(s)//1024,'KB')
