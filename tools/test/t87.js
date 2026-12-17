// Quay lại game thì hỏi bản mới ngay (cách nhau ít nhất 1 phút), bản mới luôn tải từ máy chủ; thẻ "Cài game vào máy" trong Cài đặt (điện thoại, iPad, PC)
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
(async()=>{const root=path.resolve(__dirname,'../../game'),OUT=process.env.OUT||'.';let v2=0;
const TY={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webmanifest':'application/manifest+json','.woff2':'font/woff2','.png':'image/png'};
// máy chủ giả giống GitHub Pages (cho trình duyệt nhớ file 10 phút); v2=1: phát bản mới
const srv=http.createServer((q,r)=>{let f=decodeURIComponent(q.url.split('?')[0]);if(f=='/')f='/index.html';fs.readFile(path.join(root,f),(e,d)=>{if(e){r.statusCode=404;r.end();return}
 if(v2&&f=='/sw.js')d=d.toString().replace(/const V="([^"]+)"/,'const V="$1-v2"');if(v2&&f=='/index.html')d=d.toString().replace('</title>','</title><meta name="t87" content="v2">');
 r.setHeader('Content-Type',TY[path.extname(f)]||'application/octet-stream');r.setHeader('Cache-Control','max-age=600');r.end(d)})}).listen(0);
const U='http://localhost:'+srv.address().port+'/';const errs=[],o={};const b=await chromium.launch();
const bad=(c,m)=>{if(!c)errs.push('Error: '+m)};
const ctx=await b.newContext({viewport:{width:1024,height:1366}}),p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto(U);await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForFunction(()=>__game.ev('!!updR'));await p.waitForTimeout(500);
const back=ms=>p.evaluate(ms=>{const g=__game;g.ev('updT=Date.now()-'+ms);document.dispatchEvent(new Event('visibilitychange',{bubbles:true}))},ms);
const ban=()=>p.evaluate(()=>document.getElementById('upd').classList.contains('on'));
// đếm số lần hỏi
o.n=await p.evaluate(()=>{const g=__game;window.__n=0;const R=g.ev('updR'),u=R.update.bind(R);R.update=()=>{__n++;return u()};const f=(ms,ev)=>{g.ev('updT=Date.now()-'+ms);(ev=='focus'?window:document).dispatchEvent(new Event(ev,{bubbles:true}));return __n};
 return [f(5e3,'visibilitychange'),f(61e3,'visibilitychange'),f(5e3,'focus'),f(61e3,'focus'),f(5e3,'online')]});
bad(JSON.stringify(o.n)=='[0,1,1,2,3]','số lần hỏi sai '+o.n);
await p.waitForTimeout(500);v2=1;await back(5e3);await p.waitForTimeout(1500);o.soon=await ban();bad(!o.soon,'chưa đủ 1 phút mà đã hỏi');
await back(61e3);await p.waitForFunction(()=>document.getElementById('upd').classList.contains('on'),null,{timeout:15000});o.banner=true;
await Promise.all([p.waitForNavigation(),p.click('#upd button')]);await p.waitForTimeout(1000);
o.v2=await p.evaluate(()=>!!document.querySelector('meta[name=t87]'));bad(o.v2,'cập nhật xong vẫn là file cũ');
await ctx.close();
// thẻ cài đặt
const IPAD='Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',AND='Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36';
for(const [n,w,h,ua,tx] of [['phone',390,844,AND,'Thêm vào màn hình chính'],['ipad',1024,1366,IPAD,'Thêm vào Màn hình chính'],['pc',1920,1000,undefined,'thanh địa chỉ']]){
 const c=await b.newContext({viewport:{width:w,height:h},userAgent:ua,serviceWorkers:'block'}),q=await c.newPage();q.on('pageerror',e=>errs.push(e.message));await q.goto(U);await q.waitForTimeout(700);
 await q.evaluate(()=>{__game.ev('instE=null');__game.openTab('set',1)});await q.waitForTimeout(400);
 const card=q.locator('.card',{hasText:'Cài game vào máy'});await card.scrollIntoViewIfNeeded();o[n]=(await card.innerText()).includes(tx);bad(o[n],n+' sai hướng dẫn');
 bad(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),n+' tràn ngang');await q.screenshot({path:`${OUT}/t87_${n}.png`});
 if(n=='pc'){await q.evaluate(()=>{window.__ask=0;const e=new Event('beforeinstallprompt',{cancelable:true});e.prompt=()=>{__ask++;return Promise.resolve()};dispatchEvent(e)});await q.waitForTimeout(500);
  await q.evaluate(()=>{__game.ev("tabH=''");__game.openTab('set',1)});await card.scrollIntoViewIfNeeded();await q.screenshot({path:`${OUT}/t87_pcbtn.png`});await q.click('[data-act=inst]');await q.waitForTimeout(400);
  o.ask=await q.evaluate(()=>__ask);bad(o.ask==1,'nút Cài đặt không gọi lời mời');
  await q.evaluate(()=>{dispatchEvent(new Event('appinstalled'));const m=window.matchMedia;window.matchMedia=s=>s.includes('standalone')?{matches:true}:m(s);__game.ev("tabH=''");__game.openTab('set',1)});await q.waitForTimeout(400);o.hidden=await card.count()==0;bad(o.hidden,'đã cài mà vẫn hiện thẻ')}
 await c.close()}
console.log(JSON.stringify(o));console.log('ERR',errs);await b.close();srv.close()})();
