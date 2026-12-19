// Code quà tặng: trang tạo code hiện mọi món (thêm Đá cường hóa, Bùa bảo hộ, Chìa khóa Ngục, Huy hiệu, Tinh chất biến dị, Đá Nâng Cấp, Đá Thần...), danh sách RWD của trang trùng với game, game nhận đúng quà, code kiểu cũ vẫn dùng được; điện thoại và iPad (env OUT = thư mục ảnh)
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||require('os').tmpdir();const errs=[];const bad=(c,m)=>{if(!c)errs.push(m)};
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){
 const c=await b.newPage({viewport:{width:vw,height:vh}});c.on('pageerror',e=>errs.push(tag+' code pageerror: '+e.message));
 await c.goto('file://'+path.resolve(__dirname,'../code.html'));await c.waitForTimeout(300);
 const pg=await c.evaluate(()=>{const ins=[...document.querySelectorAll('#rw input')];const names=[...document.querySelectorAll('#rw .rw span:nth-child(2)')].map(e=>e.textContent);
  const set=(n,v)=>{const i=names.indexOf(n);ins[i].value=v};set('Đá cường hóa',50);set('Bùa bảo hộ',3);set('Chìa khóa Ngục',4);set('Huy hiệu Thử thách',2);set('Tinh chất biến dị',5);set('Đá Thần III',1);set('Vàng',1000);
  document.getElementById('go').click();const code=document.querySelector('.code b').textContent;
  const old=__codec.encCode(777,0,[[7,2],[8,500]]);return{n:ins.length,names,code,old,ow:document.documentElement.scrollWidth}});
 await c.screenshot({path:path.join(O,'t123_'+tag+'.png'),fullPage:true});
 bad(pg.n==27,tag+' số món trên trang: '+pg.n);bad(pg.ow<=vw+1,tag+' trang tràn ngang '+pg.ow);
 const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>errs.push(tag+' game pageerror: '+e.message));
 await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
 await p.goto('file://'+path.resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
 const r=await p.evaluate(([code,old,names])=>{const g=__game,S=g.S,ev=g.ev,R=ev('RWD');const it=k=>S.it[k]||0;
  const same=R.length==names.length&&R.every((x,i)=>x[1]==names[i]);
  const b0={ens:it('ens'),prot:it('prot'),dk:it('dk'),bdg:it('bdg'),vd:it('vd'),th3:it('th3'),gold:S.gold};
  ev('redeem')(code);const d={ens:it('ens')-b0.ens,prot:it('prot')-b0.prot,dk:it('dk')-b0.dk,bdg:it('bdg')-b0.bdg,vd:it('vd')-b0.vd,th3:it('th3')-b0.th3,gold:S.gold-b0.gold};
  const u0=it('bkU');ev('redeem')(old);const od=it('bkU')-u0;const ens2=it('ens');ev('redeem')(code);
  return{same,rn:R.map(x=>x[1]),d,od,again:it('ens')==ens2}},[pg.code,pg.old,pg.names]);
 bad(r.same,tag+' danh sách trang khác game: '+JSON.stringify(r.rn.filter((x,i)=>x!=pg.names[i])));
 bad(JSON.stringify(r.d)==JSON.stringify({ens:50,prot:3,dk:4,bdg:2,vd:5,th3:1,gold:1000}),tag+' quà nhận: '+JSON.stringify(r.d));
 bad(r.od==2,tag+' code kiểu cũ không nhận được');bad(r.again,tag+' dùng lại code 2 lần');
 console.log(tag,JSON.stringify({n:pg.n,d:r.d,od:r.od,again:r.again}));await c.close();await p.close()}
console.log('ERR',errs);await b.close();process.exit(errs.length?1:0)})();
