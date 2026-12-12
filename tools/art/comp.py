import os,sys,urllib.request
from PIL import Image
D='/tmp/claude-0/s/919258946543/scratchpad/art/'
T=set(l.strip()[len('spritesheets/'):] for l in open(D+'tree.txt'))
RAW='https://raw.githubusercontent.com/LiberatedPixelCup/Universal-LPC-Spritesheet-Character-Generator/HEAD/spritesheets/'
def get(p):
    f=D+'cache/'+p.replace('/','__')
    if not os.path.exists(f):
        urllib.request.urlretrieve(RAW+p,f)
    return Image.open(f).convert('RGBA')
import json
PD=D+'lpc/palette_definitions/'
PAL={'cloth':(json.load(open(PD+'cloth/cloth_ulpc.json')),'white'),'hair':(json.load(open(PD+'hair/hair_ulpc.json')),json.load(open(PD+'hair/meta_hair.json')).get('base','orange'))}
def recolor(im,mat,tgt):
    P,b=PAL[mat];src=[tuple(int(c[i:i+2],16) for i in (1,3,5)) for c in P[b]];dst=[tuple(int(c[i:i+2],16) for i in (1,3,5)) for c in P[tgt]]
    m=dict(zip(src,dst));px=im.load()
    for y in range(im.height):
        for x in range(im.width):
            r,g,bb,a=px[x,y]
            if a and (r,g,bb) in m: px[x,y]=m[(r,g,bb)]+(a,)
    return im
def res(base,a,v=None):
    c=[]
    if v: c+=[f'{base}{a}/{v}.png',f'{base}{v}/{a}.png']
    c+=[f'{base}{a}.png']
    for x in c:
        if x in T: return x
    return None
# layer spec: (base, variant)  ; '{g}' gender
KIT={
 'war':dict(g='male',L=[('weapon/sword/longsword_alt/{a}/behind/','longsword_alt'),('body/bodies/{g}/',None),('feet/boots/basic/{g}/',None),('legs/armour/plate/{g}/',None),('torso/armour/plate/{g}/',None),('head/heads/human/{g}/',None),('eyes/human/adult/default/','blue'),('hair/plain/adult/','hair:dark_brown'),('hat/helmet/barbuta_simple/adult/',None),('weapon/sword/longsword_alt/{a}/','longsword_alt')],atk='slash'),
 'arc':dict(g='male',L=[('weapon/ranged/bow/recurve/universal/background/','recurve'),('weapon/ranged/bow/recurve/{a}/background.png',None),('quiver/','quiver'),('body/bodies/{g}/',None),('feet/boots/basic/{g}/',None),('legs/pants/{g}/','cloth:forest'),('torso/armour/leather/{g}/',None),('head/heads/human/{g}/',None),('eyes/human/adult/default/','green'),('hair/plain/adult/','hair:chestnut'),('weapon/ranged/bow/recurve/universal/foreground/','recurve'),('weapon/ranged/bow/recurve/{a}/foreground.png',None)],atk='shoot'),
 'mag':dict(g='female',L=[('body/bodies/{g}/',None),('torso/clothes/robe/{g}/','purple'),('head/heads/human/{g}/',None),('eyes/human/adult/default/','purple'),('hair/plain/adult/','hair:platinum'),('hat/magic/wizard/base/adult/','purple')],atk='spellcast'),
 'kni':dict(g='male',L=[('body/bodies/{g}/',None),('feet/boots/basic/{g}/',None),('legs/armour/plate/{g}/',None),('torso/armour/plate/{g}/',None),('head/heads/human/{g}/',None),('hat/helmet/greathelm/{g}/',None),('weapon/sword/longsword_alt/{a}/','longsword_alt'),('shield/kite/{g}/','kite_blue_blue')],atk='slash'),
 'ass':dict(g='male',L=[('weapon/polearm/spear/background/','spear'),('body/bodies/{g}/',None),('feet/boots/basic/{g}/',None),('legs/pants/{g}/','cloth:charcoal'),('torso/clothes/vest/{g}/','black'),('head/heads/human/{g}/',None),('eyes/human/adult/default/','red'),('hair/plain/adult/','hair:black'),('hat/cloth/hood/adult/','cloth:black'),('weapon/polearm/spear/foreground/','spear')],atk='thrust')}
def comp(cls,a):
    k=KIT[cls];miss=[];bi=get(res('body/bodies/'+k['g']+'/',a));out=Image.new('RGBA',bi.size)
    for base,v in k['L']:
        b=base.replace('{g}',k['g'])
        if b.endswith('.png'):
            p=b.replace('{a}',a);p=p if p in T else None
        elif '{a}' in b:
            p=res(b.replace('{a}',a),'',None)
            p=None
            for x in [b.replace('{a}',a)+v+'.png']:
                if x in T:p=x
        else: p=res(b,a,v)
        if not p: miss.append(b);continue
        im=get(p)
        if isinstance(v,str) and v.startswith(('cloth:','hair:')):
            mt,tg=v.split(':');im=recolor(im,mt,tg)
        fs={256:64,64:64,512:128,128:128,768:192,192:192}.get(im.height)
        if not fs: miss.append(p+' h'+str(im.height));continue
        rows=im.height//fs;cols=im.width//fs;o=(fs-64)//2
        for r in range(min(rows,out.height//64)):
            for c in range(min(cols,out.width//64)):
                out.alpha_composite(im.crop((c*fs+o,r*fs+o,c*fs+o+64,r*fs+o+64)),(c*64,r*64))
    return out,miss
if __name__=='__main__':
    for c in KIT:
        for a in ['walk',KIT[c]['atk'],'hurt']:
            im,m=comp(c,a);os.makedirs(D+'out',exist_ok=True);im.save(D+f'out/{c}_{a}.png');print(c,a,im.size,m)
