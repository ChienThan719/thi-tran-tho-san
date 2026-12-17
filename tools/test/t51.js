// PWA offline: chạy game qua localhost, service worker lưu file, ngắt mạng vẫn mở được; font cục bộ; sao lưu/khôi phục; banner bản mới
const {chromium}=require('playwright'),{spawn}=require('child_process'),path=require('path'),fs=require('fs');
(async()=>{const G=fs.mkdtempSync(path.join(require('os').tmpdir(),'tts51-'));fs.cpSync(path.resolve(__dirname,'../../game'),G,{recursive:true});const PORT=8000+Math.floor(Math.random()*900);const srv=spawn(process.env.PY||(process.platform=='win32'?'python':'python3'),['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:G,stdio:'ignore'});await new Promise(r=>setTimeout(r,800));
const U='http://localhost:'+PORT+'/';const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:820,height:1180},deviceScaleFactor:1});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const o={};const ext=[];p.on('request',r=>{if(!r.url().startsWith(U))ext.push(r.url())});
await p.goto(U);await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForTimeout(500);
o.cached=await p.evaluate(async()=>{const ks=await caches.keys();const c=await caches.open(ks[0]);return (await c.keys()).length});
o.fontsLoaded=await p.evaluate(async()=>{await document.fonts.ready;return [document.fonts.check('800 16px "Baloo 2"'),document.fonts.check('700 16px Nunito')]});
// tạo tiến trình rồi sao lưu
o.bk=await p.evaluate(async()=>{const g=__game,S=g.S;S.gems=4242;S.gold=777;g.doAct('sum','1');g.doAct('close');const s=await g.ev('bkMake()');const r=await g.ev('bkRead')(s);return{prefix:s.slice(0,5),len:s.length,ok:!!r&&r.gems===S.gems&&r.gold===S.gold}});
const code=await p.evaluate(()=>__game.ev('bkMake()'));
// offline
await ctx.setOffline(true);await p.reload();await p.waitForTimeout(1500);
o.offline=await p.evaluate(()=>({game:!!window.__game,hunters:__game.S.hunters.length,gems:__game.S.gems,canvas:!!document.querySelector('canvas')}));
// khôi phục: xóa rồi nhập mã
o.restore=await p.evaluate(async c=>{const g=__game;g.S.gems=1;g.ev("tab='set'");g.openTab('set',1);await new Promise(r=>setTimeout(r,400));document.getElementById('bkIn').value=c;g.doAct('bkimp');await new Promise(r=>setTimeout(r,300));return !!g.ev('armed.bkimp')},code);
await Promise.all([p.waitForNavigation().catch(()=>{}),p.evaluate(()=>__game.doAct('bkimp'))]);await p.waitForTimeout(1500);
o.afterRestore=await p.evaluate(()=>__game.S.gems);
await ctx.setOffline(false);
// bản mới: đổi sw.js
const sw=path.join(G,'sw.js'),old=fs.readFileSync(sw,'utf8');fs.writeFileSync(sw,old.replace(/const V="([^"]+)"/,'const V="$1-test"'));
await p.evaluate(()=>navigator.serviceWorker.getRegistration().then(r=>r.update()));await p.waitForTimeout(1500);
o.updBanner=await p.evaluate(()=>document.getElementById('upd').classList.contains('on'));
await p.screenshot({path:(process.env.OUT||'.')+'/pwa_upd.png'});
fs.writeFileSync(sw,old);
o.external=ext.filter(u=>!u.startsWith('data:')&&!u.startsWith('blob:'));
console.log(JSON.stringify(o));console.log('ERR',errs);await b.close();srv.kill();setTimeout(()=>{try{fs.rmSync(G,{recursive:true,force:true})}catch(e){}},500)})();
