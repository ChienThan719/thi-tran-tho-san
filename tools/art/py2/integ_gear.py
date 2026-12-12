import json,re
D='/tmp/claude-0/s/919258946543/scratchpad/art/';G='/home/user/thi-tran-tho-san/'
g=json.load(open(D+'gear/gear.json'));ic=json.load(open(D+'gear/icons.json'))
open(G+'gear.js','w').write('window.GEAR='+json.dumps({'img':g['img'],'idx':g['idx'],'ico':ic},separators=(',',':'))+';')
# strip hunter atlases from sprites.js
s=open(G+'sprites.js').read();assert s.startswith('window.SPR=')
o=json.loads(s[len('window.SPR='):].rstrip().rstrip(';'))
o['h']={};open(G+'sprites.js','w').write('window.SPR='+json.dumps(o,separators=(',',':'),ensure_ascii=False)+';')
h=open(G+'index.html').read()
h=h.replace('<script src="bgart.js"></script>','<script src="bgart.js"></script>\n<script src="gear.js"></script>',1)
# hSheet
a=h.index('function hSheet(h){');b=h.index('return HSH[key]=o}',a)+len('return HSH[key]=o}')
new=r"""const GSL=['pant','arm','belt','glv','helm','wpn'],GIMG={};
function gsig(h){return GSL.map(s=>{const it=h.eq&&h.eq[s];return it?it.z+1:0}).join('')}
function hSheet(h){if(!h.g)look(h);const sig=gsig(h),key=h.cls+'_'+h.g+'_'+h.skin+'_'+h.hc+'_'+sig;if(HSH[key])return HSH[key];const ak=h.cls+'_'+h.g;let im=GIMG[ak];if(!im){im=GIMG[ak]=new Image();im.src=GEAR.img[ak]}if(!im.complete||!im.width)return null;
 const P=SPR.pal,sm=pmap(P.skin.base,P.skin.opts[h.skin]||P.skin.base),hm=pmap(P.hair.base,P.hair.opts[h.hc]||P.hair.base),X=GEAR.idx[ak],W=im.width,o=document.createElement('canvas');o.width=W;o.height=192;const og=o.getContext('2d');
 const t=document.createElement('canvas');t.width=W;t.height=192;const tg=t.getContext('2d',{willReadFrequently:true});
 const lay=(r,mp)=>{if(r<0)return;if(!mp){og.drawImage(im,0,r*192,W,192,0,0,W,192);return}tg.clearRect(0,0,W,192);tg.drawImage(im,0,r*192,W,192,0,0,W,192);const d=tg.getImageData(0,0,W,192),a=d.data;for(let i=0;i<a.length;i+=4){if(!a[i+3])continue;const c=mp.get(a[i]<<16|a[i+1]<<8|a[i+2]);if(c!=null){a[i]=c>>16;a[i+1]=c>>8&255;a[i+2]=c&255}}tg.putImageData(d,0,0);og.drawImage(t,0,0)};
 const z={};GSL.forEach((s,i)=>z[s]=+sig[i]);const e=(k)=>X[k]||[-1,-1];
 for(const s of['wpn','helm','arm'])lay(e(s+z[s])[0]);
 lay(e('body0')[1],sm);for(const s of['pant','arm','belt','glv'])lay(e(s+z[s])[1]);lay(e('head0')[1],sm);lay(e('hair0')[1],hm);lay(e('helm'+z.helm)[1]);lay(e('wpn'+z.wpn)[1]);
 return HSH[key]=o}
function gearStar(h){let m=99;for(const[s]of SLOTS){const it=h.eq&&h.eq[s];if(!it)return 0;m=Math.min(m,it.tier)}return m}"""
h=h[:a]+new+h[b:]
# effects in drawH: aura before sprite, weapon fx after
old=" const sh=hSheet(h);if(sh){"
assert old in h
h=h.replace(old," const gs=pf||h.dead?0:gearStar(h);if(gs>=4){const k=.5+.5*Math.sin(T*3+h.id),col=gs>=5?'255,212,90':'150,210,255';ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(${col},${.4+.3*k})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,0,16+2*k,6+k,0,0,7);ctx.stroke();ctx.fillStyle=`rgba(${col},${.12+.08*k})`;ctx.fill();ctx.restore()}\n const sh=hSheet(h);if(sh){",1)
old="ctx.drawImage(sh,fi*64,ai*64,64,64,-32*k,-60*k,64*k,64*k)}"
assert old in h
h=h.replace(old,old[:-1]+";if(!h.dead)wfx(h,T,ai,fi)}",1)
# after drawH restore: set aura particles (inside scale is fine)
old=" ctx.restore();\n if(pf)return;"
assert old in h
h=h.replace(old," if(gs>=5)for(let i=0;i<5;i++){const p=(T*.5+i/5+h.id*.137)%1,a=i*1.9+h.id;ctx.fillStyle=`rgba(255,220,110,${(1-p)*.9})`;ctx.fillRect(Math.cos(a)*13-1,-p*44,2,2)}\n ctx.restore();\n if(pf)return;",1)
wfx=r"""function wfx(h,T,ai,fi){const w=h.eq&&h.eq.wpn;if(!w||w.tier<4)return;const col=QL[w.q][2],c=h.cls;ctx.save();ctx.globalCompositeOperation='lighter';
 if(c=='mag'){const k=.5+.5*Math.sin(T*4+h.id);ctx.globalAlpha=.5+.4*k;ctx.fillStyle=col;ctx.shadowColor=col;ctx.shadowBlur=10;ctx.beginPath();ctx.arc(ai==1?14:6,ai==1?-50:-46,2.5+k*1.5,0,7);ctx.fill()}
 if(ai==1&&(c=='war'||c=='kni'||c=='ass')){const p=fi/(HNF[c]-1);ctx.globalAlpha=.75*(1-Math.abs(p-.5)*1.6);ctx.strokeStyle=col;ctx.shadowColor=col;ctx.shadowBlur=8;ctx.lineWidth=3;ctx.beginPath();if(c=='ass'){ctx.moveTo(4,-26);ctx.lineTo(4+28*p+8,-26)}else ctx.arc(4,-24,20,-2.2+p*1.2,-0.6+p*1.6);ctx.stroke()}
 if(ai==1&&c=='arc'){ctx.globalAlpha=.6;ctx.fillStyle=col;ctx.shadowColor=col;ctx.shadowBlur=10;ctx.beginPath();ctx.arc(14,-28,3,0,7);ctx.fill()}
 if(w.tier>=5){ctx.globalAlpha=1;ctx.shadowBlur=0;for(let i=0;i<3;i++){const p=(T*.9+i/3+h.id*.31)%1;ctx.fillStyle=col;ctx.globalAlpha=1-p;ctx.fillRect(8+Math.sin(T*3+i*2)*6,-30-p*18,2,2)}}
 ctx.restore()}
"""
h=h.replace("function drawH(h,T,pf){",wfx+"function drawH(h,T,pf){",1)
# shot trail
old="function shoot(h,m,k){shots.push({x:h.x,y:h.y-16,tx:m.x,ty:m.y-10*m.sz,t:0,k:k||h.cls,sc:CS})}"
assert old in h
h=h.replace(old,"function shoot(h,m,k){const w=h.eq&&h.eq.wpn;shots.push({x:h.x,y:h.y-16,tx:m.x,ty:m.y-10*m.sz,t:0,k:k||h.cls,sc:CS,tr:w&&w.tier>=5?QL[w.q][2]:null})}")
old="for(const s of shots){if(s.sc!=sc)continue;const x=s.x+(s.tx-s.x)*s.t,y=s.y+(s.ty-s.y)*s.t;"
assert old in h
h=h.replace(old,old+"if(s.tr){const t0=Math.max(0,s.t-.18),x0=s.x+(s.tx-s.x)*t0,y0=s.y+(s.ty-s.y)*t0,gr=ctx.createLinearGradient(x0,y0,x,y);gr.addColorStop(0,'#0000');gr.addColorStop(1,s.tr);ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=gr;ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x,y);ctx.stroke();ctx.restore()}")
# icons override
old=" const st=document.createElement('style');st.textContent=css.join('');document.head.appendChild(st)}"
assert old in h
h=h.replace(old," for(const k in GEAR.ico)css.push(`.i-${k}{background-image:url(${GEAR.ico[k]});image-rendering:pixelated}`);\n"+old,1)
# credits
h=h.replace("${SPR.cred.concat(BGA.cred||[])","${SPR.cred.concat(BGA.cred||[],GEAR.cred||[])")
open(G+'index.html','w').write(h);print('ok')
