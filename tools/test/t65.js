// Tắt/mở lại game giữ vị trí và trạng thái thợ săn: đang trong công trình (giữ thời gian còn lại), đang tái sinh (hồn về Thánh đàn), đang săn ngoài bãi
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
(async()=>{const root=path.resolve(__dirname,'../../game');const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);const f=path.join(root,u=='/'?'index.html':u);fs.readFile(f,(e,d)=>{if(e){r.statusCode=404;r.end();return}r.end(d)})}).listen(0);const U='http://localhost:'+srv.address().port+'/';
const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1024,height:1366},serviceWorkers:'block'});const errs=[];
let p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(U);await p.waitForTimeout(700);
const before=await p.evaluate(()=>{const g=__game,S=g.S;S.gems=999;g.doAct('sum','10');g.doAct('close');
 // let them play a bit so someone is in the field
 const real=Date.now;let off=0;Date.now=()=>real()+off;for(let i=0;i<3000;i++){off+=50;g.tick(.05)}Date.now=real;
 const [a,c]=S.hunters;S.hunters.forEach(h=>h.lock=true);
 a.st='in';a.inside='train';a.goal='train';a.t=200;a.tt=300;
 g.ev('die(__game.S.hunters[1])');
 const o=S.hunters.map(h=>({id:h.id,st:h.st,inside:h.inside,t:Math.round(h.t),dead:!!h.dead,sc:h.sc||0,x:Math.round(h.x),y:Math.round(h.y)}));g.ev('save()');g.ev('noSave=true');return o});
await p.close();p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(U);await p.waitForTimeout(900);
const after=await p.evaluate(ids=>ids.map(id=>{const h=__game.S.hunters.find(x=>x.id==id);return{id,st:h.st,inside:h.inside,t:Math.round(h.t),dead:!!h.dead,sc:h.sc||0,x:Math.round(h.x),y:Math.round(h.y)}}),before.map(x=>x.id));
console.log('before',JSON.stringify(before));console.log('after ',JSON.stringify(after));
const ok=after[0].st=='in'&&after[0].inside=='train'&&after[0].t>=190&&after[0].t<=200&&after[1].dead&&before.slice(2).every((x,i)=>{const y=after[i+2];return Math.hypot(x.x-y.x,x.y-y.y)<80&&x.sc==y.sc});
console.log('same',ok);
// play on: dead one revives, trainee finishes later; no errors
const later=await p.evaluate(()=>{const g=__game,S=g.S;for(let i=0;i<800;i++)g.tick(.05);return S.hunters.map(h=>h.st+(h.dead?'†':''))});console.log('later',JSON.stringify(later));
console.log('ERR',errs);await b.close();srv.close()})();
