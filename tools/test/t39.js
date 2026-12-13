// Nghề 2: đo sát thương mỗi giây của từng hướng, đánh một mình (1 mục tiêu / cụm 6 quái), so với khi chưa có nghề 2 (env L=cấp kỹ năng, T=giây, GT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{let s=777;Math.random=()=>(s=(s*16807)%2147483647)/2147483647});
await p.addInitScript(`window.__C=${JSON.stringify({L:+(process.env.L||30),T:+(process.env.T||120),GT:+(process.env.GT||5)})}`);
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>__game.ev(`(()=>{const g=__game,C=window.__C;S.D=6;S.maxD=6;S.gems=999;g.doAct('sum','1');g.doAct('close');const h=S.hunters[0];
 const mk=(slot,cls)=>{S.forge=[{z:2,tier:C.GT,slot,cls,t:0.01}];g.tick(0.05);return S.inv.pop()};const zs=zst(2),D=dm(),GE={};
 const run=(cls,j,n)=>{h.cls=cls;h.aw=5;h.lv=100;if(!GE[cls]){GE[cls]={};for(const s of['wpn','arm','pant','glv','nek','ring'])GE[cls][s]=mk(s,cls)}h.eq=Object.assign({},GE[cls]);h.sk=[10,10,10];h.j2=j;h.j2l=C.L;h.scd=[0,0,0,0];h.bf={};h.tfT=0;h.sy=[];h.mh=null;h.whl=0;h.pcd=0;h.wcd=0;recalc(h);
  h.zone=2;h.sc=3;h.st='hunt';h.x=500;h.y=400;h.path=[];h.dead=false;h.tgt=null;h.cd=0;lat=[];
  const ms=[];for(let i=0;i<n;i++){const a=i*2.4,rr=i?22+6*i:0;ms.push({z:2,mi:0,type:n==1?2:0,name:'x',c:'#fff',s:'slime',x:560+Math.cos(a)*rr,y:400+Math.sin(a)*rr*.6,mhp:1e15,hp:1e15,atk:0,def:zs.def*D*MBUF.def,cd:9,wx:0,wy:0,wt:0,aggro:h,sz:n==1?2:1,anim:0,hit:0,face:1,dm:{},tt:0,tb:null,sw:10,sl:0,slp:0})}
  const keep=mons;mons=ms;const ox=ms.map(m=>[m.x,m.y]);let t=0;
  while(t<C.T){h.sat=h.mx.sat;h.mood=h.mx.mood;h.sta=h.mx.sta;h.hp=h.mx.hp;h.st='hunt';updH(h,.05);ms.forEach((m,i)=>{m.x=ox[i][0];m.y=ox[i][1];if(m.stn>0)m.stn-=.05;if(m.vAt>0)m.vAt-=.05;if(m.vBt>0)m.vBt-=.05;m.hp=1e15-(1e15-m.hp)});
   for(const o of lat)o.t-=.05;const due=lat.filter(o=>o.t<=0);lat=lat.filter(o=>o.t>0);for(const o of due)o.f();sfx=[];t+=.05}
  mons=keep;let s=0;for(const m of ms)s+=1e15-m.hp;return s/C.T};
 const o={};for(const c of['war','arc','mag','kni','ass']){const b1=run(c,null,1),b6=run(c,null,6);o[c]={base:[Math.round(b1/1e3)+'k',Math.round(b6/1e3)+'k']};for(let j=0;j<3;j++){const s1=run(c,j,1),s6=run(c,j,6);o[c][J2[c][j].n]=[+(s1/b1).toFixed(2),+(s6/b6).toFixed(2)]}}
 return o})()`));
for(const c in r)console.log(c,JSON.stringify(r[c]));console.log('ERR',errs);await b.close()})();
