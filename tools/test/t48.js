// Nghề 3 đợt 2: 15 kỹ năng chiến đấu. 15 thợ săn (mỗi nhánh 1) ngoài bãi; đo sát thương/người, số lần thi triển, hiệu ứng (env W, MIN, IMM=1 quái bất tử để so sát thương, J3=0 tắt nghề 3, J3L cấp, OUT ảnh)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{let s=4242;Math.random=()=>(s=(s*16807)%2147483647)/2147483647;Storage.prototype.setItem=function(){}});
const C={W:+(process.env.W||20),J3:process.env.J3!=='0',L:+(process.env.J3L||30)};
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(600);
await p.evaluate(C=>{const g=__game,S=g.S;S.D=C.W+1;S.maxD=C.W+1;S.hall=10;S.gems=99999;S.gold=1e12;for(let i=0;i<15;i++)g.doAct('sum','1');g.doAct('close');
 const mk=(slot,cls)=>{S.forge=[{z:2,tier:5,slot,cls,t:0.01}];g.tick(0.05);const it=S.inv.pop();it.en=10;it.q=4;return it};
 const CL=['war','arc','mag','kni','ass'];S.hunters.forEach((h,i)=>{h.cls=CL[i%5];h.aw=5;h.lv=100;h.eq={};for(const s of['wpn','arm','pant','glv','nek','ring'])h.eq[s]=mk(s,h.cls);h.sk=[10,10,10];h.j2=null;if(C.J3){h.j3=Math.floor(i/5);h.j3l=C.L}g.recalc(h);h.hp=h.mx.hp;h.zone=1});
 window.__dmin=g.ev("dm()")*60;window.__dm={};window.__cast={};window.__fx={pnc:0,b3a:0,k3r:0,xdr:0,dbf:0,ex:0,cyc:0,lv:0,fam:0,sng:0};
 const oh=g.ev('hitM');g.ev('hitM=function(h,m,...a){const hp=m.hp;const r=window.__hm(h,m,...a);const k=h.cls+(h.j3!=null?h.j3:"");if(m.def>window.__dmin)window.__dm[k]=(window.__dm[k]||0)+Math.max(0,hp-Math.max(0,m.hp));if(h.famE)window.__fx.fam++;return r}');window.__hm=oh;
 const oj=g.ev('j3Cast');g.ev('j3Cast=function(h,m){const r=window.__j3(h,m);if(r){const k=h.cls+h.j3;window.__cast[k]=(window.__cast[k]||0)+1}return r}');window.__j3=oj;
 const oc=g.ev('pncM');g.ev('pncM=function(m,t){window.__fx.pnc++;return window.__pn(m,t)}');window.__pn=oc;
 window.__d=0;window.__dd=g.ev('die');g.ev('die=(h,m)=>{window.__d++;return window.__dd(h,m)}');
 const os=g.ev('sfxA');g.ev('sfxA=function(o){if(o.k=="notes")window.__fx.sng++;return window.__sf(o)}');window.__sf=os},C);
const MIN=+(process.env.MIN||3);if(process.env.IMM)await p.evaluate(()=>{window.__imm=1});
for(let s=0;s<MIN;s++)await p.evaluate(()=>{const g=__game,S=g.S,F=window.__fx;for(let i=0;i<1200;i++){if(window.__imm)for(const m of g.mons)if(m.hp>0&&m.mhp<1e12){m.mhp=1e13;m.hp=1e13}g.tick(.05);if(i%20==0)for(const h of S.hunters){if(h.b3aT>0)F.b3a++;if(h.k3rT>0)F.k3r++;if(h.xdrT>0)F.xdr++;if(h.exT>0)F.ex++;if(h.cyc>0)F.cyc++;if(h.lvT>0)F.lv++}if(i%20==0)for(const m of g.mons)if(m.dbfT>0)F.dbf++}});
const r=await p.evaluate(MIN=>{const D=window.__dm,o={};for(const k of Object.keys(D).sort())o[k]=Math.round(D[k]/MIN/60);return{dps:o,cast:window.__cast,fx:window.__fx,deaths:window.__d}},MIN);
console.log(JSON.stringify(Object.assign({W:C.W,J3:C.J3,L:C.L},r)));
if(process.env.OUT){const O=process.env.OUT;
 const shot=async(n,f)=>{await p.evaluate(f);await p.waitForTimeout(150);await p.screenshot({path:O+'/'+n+'.png'})};
 await p.evaluate(()=>{const g=__game;g.doAct('close');g.ev('card=null;renderCard()');g.ev('closeSheet()')});
 for(const [n,cls,j] of [['j3_gas','arc',1],['j3_breath','ass',2],['j3_hand','kni',1],['j3_night','mag',2],['j3_cyc','war',2]])
  await shot(n,`(()=>{const g=__game,S=g.S;const h=S.hunters.find(h=>h.cls=='${cls}'&&h.j3==${j});g.ev('follow=null');const c=g.cam();g.setScene(h.sc||0,1);c.x=g.ev('OFF['+(h.sc||0)+'][0]')+h.x;c.y=g.ev('OFF['+(h.sc||0)+'][1]')+h.y;c.z=2;const m=h.tgt&&h.tgt.hp>0?h.tgt:g.mons.find(m=>m.z==h.zone&&m.hp>0);if(m){h.scd[4]=0;g.ev('j3Cast')(h,m);if('${cls}'=='kni')h.hgT=0}for(let i=0;i<8;i++)g.tick(.05)})()`.replace(/^/,'')).catch(e=>console.log('shotErr',n,e.message));
}
if(errs.length)console.log('ERR',errs);await b.close()})();
