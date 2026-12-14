// Chào mừng trở lại: theo dõi tốc độ (quái/EXP/nguyên liệu mỗi phút), khi vắng nhận 50% vàng, quái, EXP (lên cấp), nguyên liệu, trần 8 giờ, bảng tóm tắt (env OUT)
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
(async()=>{const root=path.resolve(__dirname,'../../game');const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);const f=path.join(root,u=='/'?'index.html':u);fs.readFile(f,(e,d)=>{if(e){r.statusCode=404;r.end();return}r.end(d)})}).listen(0);const U='http://localhost:'+srv.address().port+'/';
const O=process.env.OUT||'.';const b=await chromium.launch();const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){
const ctx=await b.newContext({viewport:{width:vw,height:vh},deviceScaleFactor:2,serviceWorkers:'block'});
let p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(U);await p.waitForTimeout(700);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={};S.gems=999;for(let i=0;i<2;i++)g.doAct('sum','1');g.doAct('close');
 // tracker: fake 3 minutes of activity
 const h=S.hunters[0];g.ev('afA.k=30;afA.x['+h.id+']=300;afA.m["a|1"]=6;afA.t0=Date.now()-180000');S.D=1;g.ev('afkTrack()');o.rk=Math.round(S.afk.k);o.rx=Math.round(S.afk.x[h.id]);
 const mk=Object.keys(S.mat).concat(['x']);return o});
console.log(tag,'track',JSON.stringify(r));
const c0=await p.evaluate(()=>{const g=__game,S=g.S;S.rate=600;S.arF=false;S.arT=600;const h=S.hunters[0];S.afk={k:10,x:{[h.id]:5000},m:{[g.ev('mkey(0,0,0,0)')]:2}};S.bl.market=Math.max(1,S.bl.market||0);const k=Object.keys(S.mat)[0];
 h.lv=1;h.xp=0;g.ev('save()');const K='thitran-thosan-v2',o=JSON.parse(localStorage.getItem(K));o.t=Date.now()-10*3600*1000;localStorage.setItem(K,JSON.stringify(o));g.ev('noSave=true');return {gold:S.gold,kills:S.kills,lv:h.lv,id:h.id}});
await p.close();p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(U);await p.waitForTimeout(1500);
const r2=await p.evaluate(c0=>{const g=__game,S=g.S,h=S.hunters.find(x=>x.id==c0.id),mc=document.getElementById('mc');return{mod:g.ev('mod'),gold:S.gold-c0.gold,kills:S.kills-c0.kills,lv:h.lv,txt:mc.textContent.slice(0,200),ups:mc.querySelectorAll('.card .row').length,mats:mc.querySelectorAll('.mch').length,ovVisible:!document.getElementById('ov').hidden}},c0);
console.log(tag,'away',JSON.stringify(r2));
await p.screenshot({path:O+'/wb_'+tag+'.png'});
const r3=await p.evaluate(()=>{document.querySelector('#mc .wbok').click();return{mod:__game.ev('mod'),hidden:document.getElementById('ov').hidden}});console.log(tag,'close',JSON.stringify(r3));
// short hide (2 min) -> no modal
const r4=await p.evaluate(()=>{const g=__game;g.ev('hidAt=Date.now()-120000');dispatchEvent(new Event('visibilitychange'));return g.ev('mod')});console.log(tag,'short',r4);
await ctx.close()}
console.log('ERR',errs);await b.close();srv.close()})();
