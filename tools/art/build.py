import os,json,base64,io
from PIL import Image
import comp
from comp import get,recolor,T,D
ANIM={'war':'slash','arc':'shoot','mag':'spellcast','kni':'slash','ass':'thrust'}
NF={'walk':9,'slash':6,'shoot':13,'spellcast':7,'thrust':8,'hurt':6}
def ft(g):return 'male' if g=='male' else 'thin'
def kit(c,g):
    F=ft(g);tor={'male':'male','female':'female'}[g]
    W=[(0,f'weapon/sword/longsword_alt/{{a}}/behind/longsword_alt.png',None),(5,f'weapon/sword/longsword_alt/{{a}}/longsword_alt.png',None)]
    if c=='war': return W[:1]+[(1,f'body/bodies/{g}/',None),(2,f'feet/boots/basic/{F}/',None),(2,f'legs/armour/plate/{F}/',None),(2,f'torso/armour/plate/{tor}/',None),(3,f'head/heads/human/{g}/',None),(3,'eyes/human/adult/default/','blue'),(4,'hair/plain/adult/',None),(5,'hat/helmet/barbuta_simple/adult/',None)]+W[1:]
    if c=='arc': return [(0,'weapon/ranged/bow/recurve/universal/background/','recurve'),(0,'weapon/ranged/bow/recurve/{a}/background.png',None),(0,'quiver/','quiver'),(1,f'body/bodies/{g}/',None),(2,f'feet/boots/basic/{F}/',None),(2,f'legs/pants/{F}/','cloth:forest'),(2,f'torso/armour/leather/{tor}/',None),(3,f'head/heads/human/{g}/',None),(3,'eyes/human/adult/default/','green'),(4,'hair/plain/adult/',None),(5,'weapon/ranged/bow/recurve/universal/foreground/','recurve'),(5,'weapon/ranged/bow/recurve/{a}/foreground.png',None)]
    if c=='mag':
        body=[(2,'torso/clothes/robe/female/','purple')] if g=='female' else [(2,f'feet/boots/basic/{F}/',None),(2,f'legs/pants/{F}/','cloth:purple'),(2,'torso/clothes/longsleeve/longsleeve/male/','cloth:purple')]
        return [(1,f'body/bodies/{g}/',None)]+body+[(3,f'head/heads/human/{g}/',None),(3,'eyes/human/adult/default/','purple'),(4,'hair/plain/adult/',None),(5,'hat/magic/wizard/base/adult/','purple')]
    if c=='kni': return [(1,f'body/bodies/{g}/',None),(2,f'feet/boots/basic/{F}/',None),(2,f'legs/armour/plate/{F}/',None),(2,f'torso/armour/plate/{tor}/',None),(3,f'head/heads/human/{g}/',None),(4,'hair/plain/adult/',None),(5,f'hat/helmet/greathelm/{g}/',None)]+W[1:]+[(5,f'shield/kite/{g}/','kite_blue_blue')]
    if c=='ass':
        tors=(2,'torso/clothes/vest/male/','black') if g=='male' else (2,'torso/clothes/longsleeve/longsleeve/female/','cloth:black')
        return [(0,'weapon/polearm/spear/background/','spear'),(1,f'body/bodies/{g}/',None),(2,f'feet/boots/basic/{F}/',None),(2,f'legs/pants/{F}/','cloth:charcoal'),tors,(3,f'head/heads/human/{g}/',None),(3,'eyes/human/adult/default/','red'),(4,'hair/plain/adult/',None),(5,'hat/cloth/hood/adult/','cloth:black'),(5,'weapon/polearm/spear/foreground/','spear')]
def path(b,a,v):
    if b.endswith('.png'):
        p=b.replace('{a}',a);return p if p in T else None
    if v and not v.startswith(('cloth:','hair:')): r=comp.res(b,a,v)
    else: r=comp.res(b,a)
    return r
def atlas(c,g):
    an=['walk',ANIM[c],'hurt'];A=Image.new('RGBA',(13*64,3*6*64));miss=[]
    for ai,a in enumerate(an):
        row=0 if a=='hurt' else 3
        for gi,b,v in kit(c,g):
            p=path(b,a,v)
            if not p: miss.append((a,b));continue
            im=get(p)
            if v and v.startswith(('cloth:','hair:')):mt,tg=v.split(':');im=recolor(im,mt,tg)
            fs={256:64,64:64,512:128,128:128,768:192,192:192}.get(im.height);rows=im.height//fs;o=(fs-64)//2;r=min(row,rows-1)
            for i in range(min(NF[a],im.width//fs)):
                A.alpha_composite(im.crop((i*fs+o,r*fs+o,i*fs+o+64,r*fs+o+64)),(i*64,(ai*6+gi)*64))
    return A,miss
out={}
os.makedirs(D+'atl',exist_ok=True)
for c in ANIM:
    for g in ['male','female']:
        A,m=atlas(c,g);A.save(D+f'atl/{c}_{g}.png',optimize=True);print(c,g,m)
