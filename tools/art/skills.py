# Tạo game/skills.js: icon kỹ năng (Painterly Spell Icons, CC-BY 3.0) + chiến mã (LPC Horses, CC-BY 3.0)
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
out['cred']=[["Biểu tượng kỹ năng: Painterly Spell Icons (phần 1–4)","J. W. Bjerk (eleazzaar), www.jwbjerk.com/art","CC-BY 3.0","https://opengameart.org/content/painterly-spell-icons-part-1"],
 ["Chiến mã của Thiết Kỵ: [LPC] Horses","bluecarrot16","CC-BY 3.0 / GPL 3.0 / OGA-BY 3.0","https://opengameart.org/content/lpc-horses"]]
s='window.SKI='+json.dumps(out,ensure_ascii=False)+';\n'
open(R+'/../../game/skills.js','w').write(s);print(len(s)//1024,'KB')
