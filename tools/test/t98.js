// Đợt BM: quái Biến dị (1/200, máu ×5, nguyên liệu ×3, rơi Tinh chất) + nhuộm tóc; đội hình bãi săn (3 nghề, đủ cận chiến + tầm xa → +10% công)
const{chromium}=require('playwright');const O=process.env.OUT||'.';let errs=0;const bad=(c,m)=>{if(!c){errs++;console.log('LỖI',m)}};
(async()=>{const b=await chromium.launch();for(const[vw,vh,tag]of[[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>{errs++;console.log('pageerror',e.message)});
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);const E=(f,a)=>p.evaluate(f,a),W=t=>p.waitForTimeout(t);
const o=await E(()=>{const g=__game,S=g.S,o={};S.sgOn=false;S.gems=999;g.doAct('sum','10');g.doAct('close');const mons=g.mons,R=Math.random,sp=g.ev('spawnMon');
 S.kc={};S.seaF=null;g.ev("seaE0='';seaET=Date.now()+1e9");g.ev('window._sp=spawnPos;window._p0=_sp(0);spawnPos=()=>({..._p0})');Math.random=()=>.9;sp(0);const n=mons[mons.length-1];Math.random=()=>.001;sp(0);const v=mons[mons.length-1];Math.random=R;g.ev('spawnPos=_sp');
 o.nv=!!n.vr;o.vv=!!v.vr;o.hp=v.mhp/n.mhp;o.nm=v.name;
 const h=S.hunters[0],cnt=()=>Object.values(h.bag).reduce((a,x)=>a+x,0);Math.random=()=>0;let c0=cnt();g.ev('kill')(h,Object.assign({},n,{hp:0}));o.dn=cnt()-c0;c0=cnt();const vd0=S.it.vd||0;g.ev('kill')(h,Object.assign({},v,{hp:0}));o.dv=cnt()-c0;o.vd=(S.it.vd||0)-vd0;Math.random=R;o.kV=h.kV;
 const[a,b2,c]=S.hunters,set=(cl)=>{[a,b2,c].forEach((x,i)=>{x.cls=cl[i];x.st='hunt';x.dead=false;x.dg=false;x.zone=0;x.sc=1});S.hunters.slice(3).forEach(x=>{x.st='in'});g.ev('frT=0');g.ev('frTick')(1);return [a,b2,c].map(x=>x.fmB).join('')};
 o.f1=set(['war','arc','mag']);const e1=g.ev('atkE')(a);a.fmB=0;const e0=g.ev('atkE')(a);a.fmB=1;o.r=e1/e0;o.f2=set(['war','kni','ass']);o.f3=set(['arc','mag','arc']);o.f4=set(['war','kni','arc']);
 o.buf=g.ev('hBuff')(a);return o});
bad(!o.nv&&o.vv,'không sinh Biến dị đúng tỉ lệ '+JSON.stringify(o));bad(Math.abs(o.hp-5)<.01,'máu Biến dị phải ×5: '+o.hp);bad(o.dn==3&&o.dv==9,'nguyên liệu Biến dị phải ×3: '+o.dn+' '+o.dv);bad(o.vd==1,'không rơi Tinh chất');
bad(o.f1=='111'&&o.f2=='000'&&o.f3=='000'&&o.f4=='111','đội hình sai '+[o.f1,o.f2,o.f3,o.f4]);bad(Math.abs(o.r-1.1)<1e-9,'đội hình phải +10% công: '+o.r);bad(o.buf.includes('Đội hình'),'thẻ không ghi đội hình');
bad(await E(()=>__game.ev('ITM.vd')[0]=='Tinh chất biến dị'),'thiếu vật phẩm');
// vẽ quái Biến dị
await E(async()=>{const g=__game,v=g.mons.find(m=>m.vr);v.hp=v.mhp;const c=g.cam();g.setScene(1,1);c.z=1.6;c.x=v.x;c.y=v.y;g.ev('follow=null');await new Promise(r=>setTimeout(r,500));c.x=v.x;c.y=v.y});await W(300);await p.screenshot({path:`${O}/t98_${tag}_vr.png`});
// danh sách thợ săn có dòng đội hình
await E(()=>__game.openTab('hunters',1));await W(300);bad((await p.locator('#tab .fmh').textContent()).includes('Đang có ở'),'tab thợ săn thiếu dòng đội hình');
// nhuộm tóc
await E(()=>{const g=__game,h=g.S.hunters[0];g.S.it.vd=1;h.hc='black';g.doAct('card',String(h.id));g.doAct('ctab','mng')});await W(300);
const dc=await p.locator('#mc .dyes button').count();bad(dc==10,'thiếu ô màu '+dc);await E(()=>document.querySelector('#mc .dyes').scrollIntoView({block:'center'}));await W(150);await p.screenshot({path:`${O}/t98_${tag}_dye.png`});
const bs=await E(()=>[...document.querySelectorAll('#mc .dyes button')].map(b=>{const r=b.getBoundingClientRect();return Math.min(r.width,r.height)}));bad(Math.min(...bs)>=34,'ô màu nhỏ '+Math.min(...bs));
await p.click('#mc .dyes button:nth-child(7)');await W(200);const d=await E(()=>[__game.S.hunters[0].hc,__game.S.it.vd]);bad(d[0]=='red'&&d[1]==0,'nhuộm không chạy '+d);
bad(await E(()=>[...document.querySelectorAll('#mc .dyes button')].every(b=>b.disabled)),'hết tinh chất mà vẫn bấm được');
const ov=await E(()=>{const m=document.querySelector('#mc');return m.scrollWidth-m.clientWidth});bad(ov<=0,'tràn ngang '+ov);
await p.close()}await b.close();console.log('errs',errs);process.exit(errs?1:0)})();
