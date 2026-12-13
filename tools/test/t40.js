// Chế tạo: quái rơi 2 loại thường + 1 hiếm, công thức tăng theo bậc, gỡ dòng Bỏ qua DEF khỏi vũ khí cũ, ảnh Lò rèn (env OUT)
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
const U='file://'+path.resolve(__dirname,'../../game/index.html');await p.goto(U);await p.waitForTimeout(600);
const r=await p.evaluate(()=>__game.ev(`(()=>{const g=__game,o={};S.gems=999;g.doAct('sum','1');g.doAct('close');const h=S.hunters[0];h.bag={};
 const run=(t,n)=>{h.bag={};for(let i=0;i<n;i++){const m={z:1,mi:0,type:t,x:h.x,y:h.y,dm:{},name:'x',hp:0,mhp:1};kill(h,m)}const c={};for(const k in h.bag){const r=k.split('|')[0].split('-')[2];c[r]=(c[r]||0)+h.bag[k]}return c};
 S.D=1;o.drop0=run(0,2000);o.drop1=run(1,10);o.drop2=run(2,1);
 o.names=[0,1,2].map(r=>rname(mkey(2,1,r,0)));
 o.rc=[0,1,2,3,4,5].map(t=>recipe(0,t,'wpn').map(x=>x[1]).join(','));o.rcRing5=recipe(1,5,'ring').map(x=>x[1]).join(',');
 // vũ khí 5★ mới không có dòng ign
 let ign=0;for(let i=0;i<200;i++){const it=makeItem({z:2,tier:5,slot:'wpn',cls:'war'});if(it.subs.some(s=>s[0]=='ign'))ign++}o.newIgn=ign;
 // cường hóa dùng cả nguyên liệu thường loại 2
 S.mat={};S.mat[mkey(0,0,2,0)]=7;S.mat[mkey(0,1,0,0)]=3;o.enHave=matHave(0,0);
 return o})()`));
console.log(JSON.stringify(r));
// save cũ có dòng ign → tải lại thì bị gỡ
await p.evaluate(()=>{const g=__game,S=g.S;const h=S.hunters[0];const it=g.ev("makeItem({z:2,tier:5,slot:'wpn',cls:h0.cls})".replace('h0','S.hunters[0]'));it.subs.push(['ign',40]);h.eq.wpn=it;const it2=g.ev("makeItem({z:2,tier:5,slot:'wpn',cls:'mag'})");it2.subs.push(['ign',45]);S.inv.push(it2);g.recalc(h);localStorage.setItem('thitran-thosan-v2',JSON.stringify(S));Storage.prototype.setItem=function(){}});
await p.reload();await p.waitForTimeout(800);
console.log(JSON.stringify(await p.evaluate(()=>{const S=__game.S;const all=[...S.inv,...S.hunters.flatMap(h=>Object.values(h.eq||{}))].filter(Boolean);return{ign:all.filter(it=>it.subs.some(s=>s[0]=='ign')).length,log:S.log.find(l=>l.includes('Bỏ qua DEF'))}})));
await p.evaluate(()=>{const g=__game,S=g.S;S.bl.smith=6;S.D=6;for(const z of[0,1,2])for(const mi of[0,1])for(const r of[0,1,2])for(const t of[0,3,5])S.mat[g.ev(`mkey(${z},${mi},${r},${t})`)]=60;g.doAct('forge')});await p.waitForTimeout(500);await p.screenshot({path:(process.env.OUT||'.')+'/forge.png'});
console.log('ERR',errs);await b.close()})();
