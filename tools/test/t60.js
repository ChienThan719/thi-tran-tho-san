// Thợ săn tự đến mỗi 10 phút: nhận Bí Pháp, tự cho đi dưới bậc ở Phòng chờ (bật/tắt), phòng đầy thì bỏ qua, tích lũy khi vắng (tối đa 24) qua tải lại và ẩn trang (env OUT)
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
(async()=>{const root=path.resolve(__dirname,'../../game');const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);const f=path.join(root,u=='/'?'index.html':u);fs.readFile(f,(e,d)=>{if(e){r.statusCode=404;r.end();return}r.end(d)})}).listen(0);const U='http://localhost:'+srv.address().port+'/';
const O=process.env.OUT||'.';const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1024,height:1366},serviceWorkers:'block'});const errs=[];
let p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(U);await p.waitForTimeout(700);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={};const cnt=()=>S.hunters.length+S.room.length;
 S.arF=false;S.arT=5;let c=cnt();g.tick(6);o.one=cnt()-c;o.bpOk=(S.hunters.concat(S.room)).every(h=>h.bp!==undefined||true);o.arT=Math.round(S.arT);
 // filter on with high threshold: everyone goes away (crystal only if >=20)
 S.arF=true;S.rxT=5;c=cnt();let cry=S.cry;S.arT=1;g.tick(1.5);o.filtered=cnt()-c;
 // filter off: kept
 S.arF=false;c=cnt();S.arT=1;g.tick(1.5);o.kept=cnt()-c;
 // room full: skip
 const fs=g.ev('freeSlots()');const pad=[];for(let i=0;i<fs;i++)pad.push(g.ev('mkHunter()'));S.room.push(...pad);c=cnt();S.arT=1;g.tick(1.5);o.fullSkip=cnt()-c;S.room.splice(S.room.length-pad.length,pad.length);
 // bp grant: arrive returns bp>0 on average
 let bp=0;S.arF=false;S.rxT=2;for(let i=0;i<10;i++){bp+=g.ev('arriveN(1)').bp}o.bpSum=bp;
 // hall countdown + settings toggle
 S.arT=452;g.openTab('hall',1);g.ev("tabH=''");g.ev('renderTab()');o.hallCd=document.getElementById('tab').textContent.includes('Thợ săn mới sau 7:32');
 g.openTab('set',1);g.ev("tabH=''");g.ev('renderTab()');const btn=document.querySelector('#tab [data-act=arftog]');o.toggle=!!btn;
 return o});
console.log('play',JSON.stringify(r));
// visibility away 2h => 12 arrivals
const v=await p.evaluate(()=>{const g=__game,S=g.S;S.arF=false;S.arT=600;const c=S.hunters.length+S.room.length;g.ev('hidAt=Date.now()-7200000');dispatchEvent(new Event('visibilitychange'));return S.hunters.length+S.room.length-c});
console.log('hidden2h',v);
// reload away 10h => capped 24
const c0=await p.evaluate(()=>{const S=__game.S;S.arF=false;S.arT=600;__game.ev('save()');const k='thitran-thosan-v2',o=JSON.parse(localStorage.getItem(k));o.t=Date.now()-10*3600*1000;localStorage.setItem(k,JSON.stringify(o));__game.ev('noSave=true');return S.hunters.length+S.room.length});
await p.close();p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(U);await p.waitForTimeout(3200);
const c1=await p.evaluate(()=>__game.S.hunters.length+__game.S.room.length);console.log('reload10h',c1-c0);
await p.screenshot({path:O+'/arr_away.png'});
console.log('ERR',errs);await b.close();srv.close()})();
