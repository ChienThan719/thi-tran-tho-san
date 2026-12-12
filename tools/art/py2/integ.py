import re
G='/home/user/thi-tran-tho-san/index.html'
s=open(G).read()
scene=open('/tmp/claude-0/s/919258946543/scratchpad/art/bgscene.js').read()
def cut(s,start,endmark):
    i=s.index(start);j=s.index(endmark,i)+len(endmark);return s[:i],s[i:j],s[j:]
# 1. script tag
s=s.replace('<script src="sprites.js"></script>','<script src="sprites.js"></script>\n<script src="bgart.js"></script>',1)
# 2. buildBG
a,old,b=cut(s,'function buildBG(sc){','bg=c;bgSc=sc}')
new=scene+"\nfunction buildBG(sc){if(!BAI)bgaReady(()=>{});if(!BAI.complete)return;const[w,h]=SCW[sc],c=document.createElement('canvas');c.width=w*BGS;c.height=h*BGS;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.scale(BGS,BGS);\n buildPix(g,sc,w,h,rnd(11+sc*7),{BLD,FOUNT,TG,ZE,TWALL,door});\n bg=c;bgSc=sc}"
s=a+new+b
# 3. house / drawTree / drawTrain / drawAltar / fountain
a,old,b=cut(s,'function house(k,T){',"label(b,b.n+(k=='hall'?' · '+S.hall:UPG.includes(k)?' · '+lvB(k):''))}")
s=a+"function bName(k){const b=BLD[k];return b.n+(k=='hall'?' · '+S.hall:UPG.includes(k)?' · '+lvB(k):'')}"+b
for st,en in [('function drawTree(T){','label(b,b.n)}'),('function drawTrain(T){','label(b,b.n)}'),('function drawAltar(T){','label(b,b.n)}')]:
    a,old,b=cut(s,st,en);s=a+b
a,old,b=cut(s,'function fountain(T){','ctx.fill()}}')
s=a+b
# 4. draw entities
old=[l for l in s.split('\n') if l.startswith(" if(sc==0){scaled(FOUNT,()=>fountain(T));")][0]
nxt=" for(const k in BLD)if(BLD[k].c)ents.push({y:BLD[k].y+20,d:()=>scaled(BLD[k],()=>house(k,T))})}"
assert nxt in s
s=s.replace(old+'\n'+nxt," if(sc==0){ents.push({y:FOUNT.y+22,d:()=>{ctx.imageSmoothingEnabled=false;drawWell(ctx,FOUNT,T)}});\n  for(const k in BLD)ents.push({y:BLD[k].y+24,d:()=>{ctx.imageSmoothingEnabled=false;drawPixB(ctx,k,BLD[k],T);if(k=='altar'){ctx.save();ctx.globalAlpha=.25+.15*Math.sin(T*3);ctx.fillStyle='#9ff0ff';ctx.beginPath();ctx.ellipse(BLD[k].x,BLD[k].y-10,20,30,0,0,7);ctx.fill();ctx.restore()}scaled(BLD[k],()=>label(BLD[k],bName(k)))}})}")
# 5. bg draw guard
s=s.replace("if(bgSc!=sc)buildBG(sc);const[w,h]=SCW[sc];ctx.drawImage(bg,0,0,w,h);","if(bgSc!=sc)buildBG(sc);const[w,h]=SCW[sc];if(bg&&bgSc==sc)ctx.drawImage(bg,0,0,w,h);")
# 6. credits
s=s.replace("${SPR.cred.map(([t,a,l,u])","${SPR.cred.concat(BGA.cred||[]).map(([t,a,l,u])")
open(G,'w').write(s)
print('ok')
