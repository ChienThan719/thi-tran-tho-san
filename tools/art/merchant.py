# Lữ Thương: ghép các lớp LPC (Universal LPC Spritesheet Character Generator) thành dải đi bộ hướng phải 9 khung (khung 0 đứng yên)
import sys,csv,io,base64
from PIL import Image
import comp
from comp import get,recolor,T,D
L=[('backpack/basket/bg/walk/square.png',None),('body/bodies/male/walk.png',None),('feet/boots/basic/male/walk.png',None),
 ('legs/pants/male/walk.png','cloth:brown'),('torso/clothes/longsleeve/longsleeve/male/walk.png','cloth:white'),('torso/jacket/frock/male/walk/brown.png',None),
 ('head/heads/human/male/walk.png',None),('beards/beard/medium/walk.png','hair:gray'),('hair/plain/adult/walk.png','hair:gray'),
 ('hat/formal/bowler/adult/walk/base_brown.png',None),('backpack/basket/fg/walk/square.png',None)]
A=Image.new('RGBA',(9*64,64));used=[]
for p,v in L:
    if p not in T: print('MISSING',p);continue
    im=get(p)
    if v:mt,tg=v.split(':');im=recolor(im,mt,tg)
    for i in range(9):A.alpha_composite(im.crop((i*64,3*64,i*64+64,4*64)),(i*64,0))
    used.append(p)
A.save(D+'mer.png');print('ok',A.size)
au=set();lic=set()
for r in csv.reader(open(D+'lpc/CREDITS.csv')):
    if any(r[0].startswith(u.rsplit('/',1)[0]) or r[0]==u for u in used):au.update(a.strip() for a in r[2].split(',') if a.strip());lic.update(l.strip() for l in r[3].split(',') if l.strip())
print(sorted(au));print(sorted(lic))
