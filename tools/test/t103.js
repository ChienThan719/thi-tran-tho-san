// Đợt BS: Sổ tay quái vật (Hội quán) — đếm quái đã hạ theo loại, ô bóng đen khi chưa gặp, hình động, chi tiết khi bấm; lưu cũ được ghi là đã gặp
const{chromium}=require('playwright');const O=process.env.OUT||'.';let errs=0;const bad=(c,m)=>{if(!c){errs++;console.log('LỖI',m)}};
(async()=>{const b=await chromium.launch();for(const[vw,vh,tag]of[[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>{errs++;console.log('pageerror',e.message)});
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);const E=(f,a)=>p.evaluate(f,a),W=t=>p.waitForTimeout(t);
const o=await E(()=>{const g=__game,S=g.S,ev=g.ev,o={};S.sgOn=false;S.gems=999;g.doAct('sum','10');g.doAct('close');const h=S.hunters[0],base=g.mons.find(m=>m.z==0)||g.mons[0];
 const K=(x)=>ev('kill')(h,Object.assign({},base,{z:0,mi:0,hp:0,dm:{}},x));K({type:0});K({type:0});K({type:1});K({type:2});K({type:0,vr:1});K({type:0,ev:'xmas'});
 ev('dgKill')(h,{dk:'n',name:'Bọ hang',dm:{},x:0,y:0,type:0,sz:1});ev('dgKill')(h,{dk:'w',name:'Cai Ngục',dm:{},x:0,y:0,type:2,sz:2});
 o.z=JSON.stringify(S.bk['z0-0']);o.ev=ev("bkN('ev-xmas')");o.dg=[ev("bkN('dg-1')"),ev("bkN('dg-w')")];o.n=ev('bkList().length');o.seen=ev('bkList().filter(x=>bkSeen(x.k)).length');return o});
bad(o.z=='{"n":2,"e":1,"l":1,"v":1}','đếm quái bãi săn sai '+o.z);bad(o.ev==1&&o.dg.join()=='1,1','đếm sự kiện/Ngục sai '+o.ev+' '+o.dg);bad(o.n==18&&o.seen==4,'số loại sai '+o.n+' '+o.seen);
await E(()=>__game.openTab('hall',1));await W(400);bad((await p.locator('#tab .bkc').textContent()).includes('4/18'),'thẻ Hội quán sai');await p.click('#tab .bkc [data-act=bkopen]');await W(500);
bad(await p.locator('#mc .bkt').count()==6,'tab Bãi săn phải có 6 ô');bad(await p.locator('#mc .bkt.unk').count()==5,'phải có 5 ô chưa gặp');
const px=await E(()=>{const c=document.querySelector('#mc .bkt:not(.unk) canvas'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i])n++;return n});bad(px>200,'hình quái chưa vẽ '+px);
await p.click('#mc .bkt:not(.unk) .gti');await W(300);const t=await p.locator('#mc .bkd').textContent();bad(t.includes('Tinh anh 1')&&t.includes('Biến dị 1')&&t.includes('Gel slime'),'chi tiết sai '+t);
await p.screenshot({path:`${O}/t103_${tag}_z.png`});
await p.click('#mc [data-act=bkg][data-v="Sự kiện"]');await W(400);const ev=await E(()=>[...document.querySelectorAll('#mc .bkt b')].map(b=>b.textContent).join(','));bad(ev=='Người Tuyết Lạc,???,???','tab Sự kiện sai '+ev);
const sil=await E(()=>{const c=document.querySelector('#mc .bkt.unk canvas'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0,col=0;for(let i=0;i<d.length;i+=4)if(d[i+3]){n++;if(d[i]>80)col++}return[n,col]});bad(sil[0]>200&&sil[1]==0,'chưa gặp phải là bóng đen '+sil);
await p.screenshot({path:`${O}/t103_${tag}_ev.png`});
const u=await E(()=>{const m=document.querySelector('#mc');return{ov:m.scrollWidth-m.clientWidth,h:Math.min(...[...m.querySelectorAll('.seg button')].map(b=>b.getBoundingClientRect().height))}});bad(u.ov<=0,'tràn ngang '+u.ov);bad(u.h>=34,'nút nhỏ '+u.h);
// lưu cũ: có S.kc thì ghi là đã gặp
const mg=await E(()=>{const k='thitran-thosan-v2',S=JSON.parse(JSON.stringify(__game.S));delete S.bk;S.kc={'1-1':{a:1,b:1,pe:0,pb:0}};localStorage.__proto__.getItem.call(localStorage,k);const st=Storage.prototype.getItem;Storage.prototype.getItem=function(x){return x==k?JSON.stringify(S):st.call(this,x)};__game.ev('load()');Storage.prototype.getItem=st;return Object.keys(__game.S.bk).join()});bad(mg=='z1-1','chuyển đổi lưu cũ sai '+mg);
await p.close()}await b.close();console.log('errs',errs);process.exit(errs?1:0)})();
