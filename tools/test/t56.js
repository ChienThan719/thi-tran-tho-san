// Lưu/tải: Bí Pháp, nghề 2, nghề 3, điểm thức tỉnh của thợ săn còn nguyên sau khi tắt và mở lại game
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
(async()=>{const root=path.resolve(__dirname,'../../game');const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0])=='/'?'index.html':decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.statusCode=404;r.end();return}r.end(d)})}).listen(0);const U='http://localhost:'+srv.address().port+'/';
const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1024,height:1366},serviceWorkers:'block'});const errs=[];
let p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(U);await p.waitForTimeout(700);
const K=['bp','bpq','j2','j2l','j2p','j2w','j2s','j3','j3l','j3p','j3w','j3s','hl','hlx','pin','sk','pts','lv','aw','lock'];
const before=await p.evaluate(K=>{const g=__game,S=g.S;S.gems=999;for(let i=0;i<2;i++)g.doAct('sum','1');g.doAct('close');const h=S.hunters[0];
 Object.assign(h,{bp:{atk:7,hp:3},bpq:{def:2},j2:1,j2l:4,j2w:1,j2s:12,j3:2,j3l:3,j3w:2,j3s:40,hl:5,hlx:123,aw:5,lv:100,lock:true,pin:true});h.sk=[3,2,1];g.recalc(h);g.ev('save()');const o={};for(const k of K)o[k]=h[k];o.id=h.id;return JSON.stringify(o)},K);
await p.close();p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(U);await p.waitForTimeout(900);
const after=await p.evaluate(([K,id])=>{const h=__game.S.hunters.find(x=>x.id==id);if(!h)return 'missing';const o={};for(const k of K)o[k]=h[k];o.id=h.id;return JSON.stringify(o)},[K,JSON.parse(before).id]);
console.log('before',before);console.log('after ',after);console.log('same',before==after);
console.log('ERR',errs);await b.close();srv.close()})();
