// Kỹ năng thú cưng Huyền thoại: Sói 10% cắn thêm 50%; Rùa chặn 1 đòn mỗi 20 giây; Cú −50% sát thương đòn đập/chiêu diện rộng; Mèo hạ quái 10% +1 nguyên liệu; Thỏ hạ quái +30% tốc đánh 3 giây; thú Hiếm không có (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
const p=await b.newPage({viewport:{width:1024,height:1366},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={},E=s=>g.ev(s);S.gems=999;S.hall=5;g.doAct('sum','10');g.doAct('close');S.pets=[];S.pid=1;
 const M=E('mons'),rnd=Math.random,fix=v=>{Math.random=()=>v},un=()=>{Math.random=rnd};
 const mon=()=>{for(let i=M.length-1;i>=0;i--)if(M[i]._t)M.splice(i,1);const m={_t:1,z:0,mi:0,type:0,x:320,y:300,sz:1,hp:1e9,mhp:1e9,dm:{},def:0,atk:100,cd:9,anim:0,hit:0,face:1,wx:0,wy:0,wt:0,sw:10,sl:0,slp:0,tt:0};M.push(m);return m};
 let ci=0;const mk=(s,r)=>{const h=S.hunters[ci++];h.cls='arc';h.j2=null;h.j3=null;h.eq={};h.rs=null;S.pets=S.pets.filter(x=>x.h!==h.id);S.pets.push({id:S.pid++,s,r,h:h.id});g.recalc(h);h.hp=h.mx.hp;h.dead=false;h.eva=0;h.inv=0;h.rsI=0;h.shd=0;h.ex=Object.assign({},h.ex,{dr:0});h.pTb=0;h.pRb=0;h.st='hunt';h.zone=0;h.x=300;h.y=300;return h};
 {const h=mk('wolf',2),m=mon(),L=E('lat').length;fix(0);E('pLAtk')(h,m);un();o.wolf=E('lat').length-L;const h2=mk('wolf',1),L2=E('lat').length;fix(0);E('pLAtk')(h2,m);un();o.wolfR=E('lat').length-L2}
 {const h=mk('tur',2),m=mon();fix(.99);const a=h.hp;E('hurt')(h,m);const b1=h.hp;E('hurt')(h,m);const b2=h.hp;E('pLTick')(h,20.1);E('hurt')(h,m);const b3=h.hp;un();o.tur=[a==b1,b2<b1,b3==b2]}
 {const h=mk('owl',2),m=mon();fix(.99);let a=h.hp;E('hurt')(h,m,1);const d1=a-h.hp;a=h.hp;E('hurt')(h,m,1,1);const d2=a-h.hp;un();o.owl=+(d2/d1).toFixed(2);const h2=mk('owl',1);fix(.99);a=h2.hp;E('hurt')(h2,m,1);const e1=a-h2.hp;a=h2.hp;E('hurt')(h2,m,1,1);const e2=a-h2.hp;un();o.owlR=+(e2/e1).toFixed(2)}
 {const h=mk('cat',2),m=mon();h.bag={};fix(0);E('pLKill')(h,m,'x');un();o.cat=h.bag.x||0;fix(.99);E('pLKill')(h,m,'x');un();o.cat2=h.bag.x}
 {const h=mk('rab',2),m=mon();const a0=E('aspdE')(h);E('pLKill')(h,m,'x');const a1=E('aspdE')(h);E('pLTick')(h,3.1);const a2=E('aspdE')(h);o.rab=[+(a0/a1).toFixed(2),a2==a0]}
 o.line=E('petLine')(S.hunters[0]).includes('✨');g.doAct('petfor','');return o});
await p.waitForTimeout(500);const ui=await p.evaluate(()=>document.body.innerText.includes('Mỗi 20 giây chặn hoàn toàn 1 đòn'));await p.screenshot({path:O+'/t81_ipad.png'});
console.log(JSON.stringify({...r,ui}));
const bad=[];if(r.wolf!=1||r.wolfR!=0)bad.push('wolf');if(r.tur.join()!='true,true,true')bad.push('tur');if(Math.abs(r.owl-.5)>.02||r.owlR!=1)bad.push('owl');if(r.cat!=1||r.cat2!=1)bad.push('cat');if(Math.abs(r.rab[0]-1.3)>.01||!r.rab[1])bad.push('rab');if(!r.line||!ui)bad.push('ui');
if(bad.length)console.log('ERR ['+bad.join(',')+']');if(errs.length)console.log('Error',errs);await b.close()})();
