// Ngục Sâu: dò độ khó. node t31.js <đội: 1 Hiệp sĩ, 0 Chiến binh thay tank, 2 toàn sát thương> <cấp> <sao đồ>; env D=bậc thế giới+1, SEED, PRM=mã JS ghi đè (vd DGT[2]=6)
const {chromium}=require('playwright');const TANK=+process.argv[2],LV=+process.argv[3],GT=+process.argv[4];
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript((SD)=>{let s=SD;Math.random=()=>(s=(s*16807)%2147483647)/2147483647},+(process.env.SEED||4242));
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(([TANK,LV,GT,PRM,DD])=>__game.ev(`(()=>{const g=__game;S.D=${DD};S.maxD=${DD};for(let i=1;i<${DD}-1;i++)S.dg.won[i]=true;S.hall=4;S.gems=9999;S.gold=1e7;S.it.dk=3;for(let i=0;i<6;i++)g.doAct('sum','1');
 const C=${TANK}==2?['ass','arc','mag','arc','mag','ass']:${TANK}?['kni','arc','mag','war','ass','mag']:['war','arc','mag','ass','arc','mag'];
 const P={wpn:[100,900],arm:[50,750],pant:[50,750],glv:[50,750],helm:[50,750],nek:[800,600],ring:[800,600],belt:[800,600]},x=Math.pow(2,${GT});
 S.hunters.forEach((h,i)=>{h.cls=C[i];h.trait=0;h.pts=Array(10).fill(1);h.lv=${LV};h.aw=${DD}-1;h.gold=20000;h.eq={};for(const s in P)h.eq[s]={id:S.nit++,slot:s,cls:h.cls,z:1,tier:${GT},q:2,v:P[s][0]*x,p:P[s][1]*x,subs:[],v2:1,rsv:null};g.recalc(h);for(const k of MK)h[k]=h.mx[k]});
 ${PRM};g.doAct('dgs');dgStart();const st={aoe:{},hit:{},taunt:0,fl:{},dps:S.hunters.filter(h=>h.dg).map(h=>h.cls+':'+Math.round(h.dps)+'/'+h.mx.hp+'/'+h.def)};
 st.dd=[];const oh=hurt;hurt=function(h,m,k){if(!h.dg)return oh(h,m,k);const b=h.hp;oh(h,m,k);const d=b-h.hp;const o=k?st.aoe:st.hit;o[h.cls]=(o[h.cls]||0)+Math.round(d);if(h.dead&&b>0)st.dd.push(S.dg.run.f+':'+h.cls+'<'+m.dk+(k?'A':'H')+'@'+Math.round(t))};
 var t=0;while(S.dg.run&&t<3600){g.tick(.05);t+=.05;const R=S.dg.run;if(R){st.fl[R.f]=(st.fl[R.f]||0)+.05}}
 for(const k in st.fl)st.fl[k]=Math.round(st.fl[k]);st.mon=(()=>{const D=mulD(2);return{n_hp:Math.round(DGB.hp*D*MBUF.hp*1.3),n_atk:Math.round(DGB.atk*D*MBUF.atk)}})();st.best=S.dg.best;return st})()`),[TANK,LV,GT,process.env.PRM||'',+(process.env.D||2)]);
console.log(JSON.stringify(r));console.log(errs);await b.close()})();
