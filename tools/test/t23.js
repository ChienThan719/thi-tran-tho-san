const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:1280,height:800}});p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(1000);
await p.evaluate(()=>{const g=__game;g.S.hall=6;g.S.gems=9999;for(let i=0;i<10;i++)g.doAct('sum','1');g.doAct('close');for(let i=0;i<20*30;i++)g.tick(0.05)});
await p.evaluate(()=>{const g=__game,S=g.S;const SL=['wpn','helm','arm','pant','glv','nek','ring','belt'];
 S.hunters.slice(0,10).forEach((h,i)=>{const z=i%4-1;h.eq={};if(z>=0)for(const s of SL)h.eq[s]={slot:s,z,tier:i<4?3:i<7?4:5,q:i%5,cls:h.cls,v:1,subs:[]};h.st='idle';h.sc=0;h.path=[];h.x=420+(i%5)*110;h.y=560+Math.floor(i/5)*90;h.face=1;g.recalc&&g.recalc(h)});
const r=await p.evaluate(()=>{const g=__game,S=g.S,SL=['wpn','helm','arm','pant','glv','nek','ring','belt'];const h=S.hunters[9],out={};
 const st=()=>({hp:h.mx.hp,atk:h.atk,def:h.def,aspd:+h.aspd.toFixed(3),ls:h.ls,cdmg:h.cdmg});
 h.eq={};g.recalc(h);out.none=st();
 for(const[z,t,n]of[[2,3,4],[2,3,8],[2,5,8],[0,4,8],[1,5,8]]){h.eq={};SL.slice(0,n).forEach(s=>h.eq[s]={slot:s,z,tier:t,q:2,cls:h.cls,v:1,subs:[]});g.recalc(h);out[`z${z}t${t}n${n}`]=[st(),h.setI]}
 h.eq={};SL.forEach((s,i)=>h.eq[s]={slot:s,z:2,tier:i?5:4,q:2,cls:h.cls,v:1,subs:[]});g.recalc(h);
 g.doAct('card',h.id);g.doAct('ctab','eq');return out});
console.log(JSON.stringify(r,null,0));await p.waitForTimeout(500);await p.screenshot({path:'g_set.png'});console.log(errs);await b.close()})();
