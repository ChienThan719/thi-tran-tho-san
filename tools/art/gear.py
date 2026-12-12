import os,json,base64,io,sys
from PIL import Image
sys.path.insert(0,'/tmp/claude-0/s/919258946543/scratchpad/art')
import comp
from comp import get,T,D,PAL,recolor
PD=D+'lpc/palette_definitions/'
PAL['metal']=(json.load(open(PD+'metal/metal_ulpc.json')),'steel')
ANIM={'war':'slash','arc':'shoot','mag':'spellcast','kni':'slash','ass':'thrust'}
NF={'walk':9,'slash':6,'shoot':13,'spellcast':7,'thrust':8,'hurt':6}
ALIAS={'slash':['slash','attack_slash'],'thrust':['thrust','attack_thrust'],'walk':['walk'],'hurt':['hurt'],'shoot':['shoot'],'spellcast':['spellcast']}
BACKW={'background','behind','bg','universal_behind'}
ENT={}
for p in T:
    ENT.setdefault(p.split('/')[0],[]).append(p)
def find(base,a,v=None,back=False,front=None):
    """front: required segment for front part (e.g. 'foreground','fg')"""
    cands=[]
    for p in ENT.get(base.split('/')[0],[]):
        if not p.startswith(base+'/') or not p.endswith('.png'):continue
        seg=p[len(base)+1:-4].split('/');stem=seg[-1]
        if not any(x in seg for x in ALIAS[a]):continue
        isb=any(x in BACKW for x in seg)
        if back!=isb:continue
        if front and front not in seg:continue
        score=0
        if v:
            if stem==v:score=3
            elif v in seg:score=2
            else:continue
        else:
            score=3 if stem in ALIAS[a] else 1
        cands.append((score,-len(seg),p))
    if not cands:return None
    cands.sort(reverse=True);return cands[0][2]
def frames(p,a,mat=None):
    im=get(p)
    if mat:
        m,t=mat.split(':');im=recolor(im.copy(),m,t)
    fs={256:64,64:64,512:128,128:128,768:192,192:192}.get(im.height)
    if not fs:
        # universal sheet? 21 rows of 64
        return None
    rows=im.height//fs;o=(fs-64)//2;r=0 if a=='hurt' else min(3,rows-1)
    out=Image.new('RGBA',(13*64,64))
    for i in range(min(NF[a],im.width//fs,13)):
        out.alpha_composite(im.crop((i*fs+o,r*fs+o,i*fs+o+64,r*fs+o+64)),(i*64,0))
    return out
CC={'war':'maroon','arc':'forest','mag':'purple','kni':'navy','ass':'charcoal'}
def spec(cls,g):
    F='male' if g=='male' else 'thin';Tt=g
    S={}
    # each entry: list of parts (base, variant, mat, back, front)
    S['body']=[[('body/bodies/'+g,None,None,False,None)]]
    S['head']=[[('head/heads/human/'+g,None,None,False,None),('eyes/human/adult/default',{'war':'blue','arc':'green','mag':'purple','kni':'blue','ass':'red'}[cls],None,False,None)]]
    S['hair']=[[('hair/plain/adult',None,None,False,None)]]
    S['pant']=[[('legs/pants/'+F,None,'cloth:'+CC[cls],False,None),('feet/boots/basic/'+F,None,None,False,None)],
               [('legs/pants/'+F,None,'cloth:leather',False,None),('feet/boots/basic/'+F,None,None,False,None)],
               [('legs/pants/'+F,None,'cloth:charcoal',False,None),('feet/boots/basic/'+F,None,None,False,None)],
               [('legs/armour/plate/'+F,None,'metal:copper',False,None),('feet/armour/plate/'+F,None,'metal:copper',False,None)]]
    S['arm']=[[('torso/clothes/longsleeve/longsleeve/'+Tt,None,'cloth:'+CC[cls],False,None)],
              [('torso/clothes/longsleeve/longsleeve/'+Tt,None,'cloth:brown',False,None),('torso/armour/leather/'+Tt,None,None,False,None)],
              [('torso/clothes/longsleeve/longsleeve/'+Tt,None,'cloth:charcoal',False,None),('torso/chainmail/'+Tt,None,None,False,None)],
              [('torso/armour/plate/'+Tt,None,'metal:copper',False,None),('arms/armour/plate/'+F,None,'metal:copper',False,None)]]
    S['belt']=[[],[('torso/waist/belt_leather/'+Tt,'leather',None,False,None)],[('torso/waist/belt_leather/'+Tt,'charcoal',None,False,None)],[('torso/waist/belt_leather/'+Tt,'black',None,False,None)]]
    S['glv']=[[],[('arms/hands/gloves/'+F,None,None,False,None)],[('arms/bracers/'+F,None,'metal:iron',False,None)],[('arms/hands/gloves/'+F,None,None,False,None),('arms/bracers/'+F,None,'metal:gold',False,None)]]
    dh=[]
    if cls=='mag':dh=[('hat/magic/wizard/base/adult','purple',None,False,None)]
    if cls=='ass':dh=[('hat/cloth/hood/adult',None,'cloth:black',False,None)]
    S['helm']=[dh,[('hat/cloth/leather_cap/adult','leather',None,False,None)],[('hat/helmet/kettle/adult',None,'metal:iron',False,None)],[('hat/helmet/horned/adult',None,'metal:copper',False,None)]]
    W={'war':[None,[('weapon/sword/dagger','dagger',None,True,None),('weapon/sword/dagger','dagger',None,False,None)],
               [('weapon/sword/longsword_alt','longsword_alt',None,True,None),('weapon/sword/longsword_alt','longsword_alt',None,False,None)],
               [('weapon/sword/glowsword','red',None,True,None),('weapon/sword/glowsword','red',None,False,None)]],
       'arc':[None]+[[('quiver','quiver',None,False,None,'B'),('weapon/ranged/bow/'+b,b,None,True,None),('weapon/ranged/bow/'+b,b,None,False,'foreground')] for b in ['normal','recurve','great']],
       'mag':[None]+[[('weapon/magic/simple','simple',m,True,None),('weapon/magic/simple','simple',m,False,'foreground')] for m in [None,'wood:dark','wood:red']],
       'kni':[None,[('weapon/sword/longsword_alt','longsword_alt',None,False,None),('shield/round','brown',None,False,None)],
               [('weapon/sword/longsword_alt','longsword_alt',None,False,None),('shield/kite/'+g,'kite_gray_blue',None,False,None)],
               [('weapon/sword/longsword_alt','longsword_alt',None,False,None),('shield/kite/'+g,'kite_red_gray',None,False,None)]],
       'ass':[None]+[[('weapon/polearm/'+s,s,None,True,None),('weapon/polearm/'+s,s,None,False,'foreground')] for s in ['spear','longspear','dragonspear']]}[cls]
    W[0]=W[1]
    S['wpn']=W
    return S
def build(cls,g):
    S=spec(cls,g);an=['walk',ANIM[cls],'hurt']
    layers=[];miss=[]
    for slot,vs in S.items():
        for z,parts in enumerate(vs):
            back=Image.new('RGBA',(13*64,3*64));main=Image.new('RGBA',(13*64,3*64));hb=hm=False
            for pt in parts:
                base,v,mat,isback,front=pt[:5];forceB=len(pt)>5
                for ai,a in enumerate(an):
                    if mat and mat.startswith('wood:'):m2=None
                    else:m2=mat
                    p=find(base,a,v,isback,front)
                    if not p and front:p=find(base,a,v,isback,None)
                    if not p and v:p=find(base,a,None,isback,front)
                    if not p:
                        if not isback:miss.append((slot,z,base,a))
                        continue
                    fr=frames(p,a,m2)
                    if fr is None:miss.append((slot,z,p,'size'));continue
                    if mat and mat.startswith('wood:'):
                        import numpy as np
                        arr=np.array(fr).astype(float)
                        if mat=='wood:dark':arr[:,:,:3]*=.55
                        else:arr[:,:,0]=arr[:,:,0]*1.15+30;arr[:,:,1]*=.6;arr[:,:,2]*=.45
                        fr=Image.fromarray(arr.clip(0,255).astype('uint8'))
                    if isback or forceB:back.alpha_composite(fr,(0,ai*64));hb=True
                    else:main.alpha_composite(fr,(0,ai*64));hm=True
            layers.append((slot,z,back if hb else None,main if hm else None))
    return layers,miss
if __name__=='__main__':
    os.makedirs(D+'gear',exist_ok=True)
    META={};DATA={}
    for cls in ANIM:
        for g in ['male','female']:
            L,m=build(cls,g)
            rows=[];idx={}
            for slot,z,b,mn in L:
                e=[-1,-1]
                for k,im in enumerate([b,mn]):
                    if im is not None and im.getbbox():e[k]=len(rows);rows.append(im)
                idx[f'{slot}{z}']=e
            A=Image.new('RGBA',(13*64,len(rows)*192))
            for i,im in enumerate(rows):A.alpha_composite(im,(0,i*192))
            A=A.quantize(colors=255,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE) if False else A
            bio=io.BytesIO();A.save(bio,'PNG',optimize=True);A.save(D+f'gear/{cls}_{g}.png')
            DATA[cls+'_'+g]='data:image/png;base64,'+base64.b64encode(bio.getvalue()).decode();META[cls+'_'+g]=idx
            print(cls,g,len(rows),len(bio.getvalue())//1024,'KB',[x for x in m if x[3]!='hurt'][:8])
    json.dump({'img':DATA,'idx':META},open(D+'gear/gear.json','w'))

def pal_png(A):
    import numpy as np
    a=np.array(A);flat=a.reshape(-1,4)
    flat=np.where(flat[:,3:4]==0,0,flat)
    u,inv=np.unique(flat,axis=0,return_inverse=True)
    bio=io.BytesIO()
    if len(u)>256:
        A.save(bio,'PNG',optimize=True);return bio.getvalue()
    P=Image.fromarray(inv.reshape(a.shape[:2]).astype('uint8'),'P')
    pal=[];tr=[]
    for c in u:pal+=list(c[:3]);tr.append(int(c[3]))
    P.putpalette(pal+[0]*(768-len(pal)))
    P.save(bio,'PNG',optimize=True,transparency=bytes(tr))
    chk=np.array(Image.open(io.BytesIO(bio.getvalue())).convert('RGBA')).reshape(-1,4);chk=np.where(chk[:,3:4]==0,0,chk)
    assert (chk==flat).all()
    return bio.getvalue()
