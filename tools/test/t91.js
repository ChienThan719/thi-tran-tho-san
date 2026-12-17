// Đợt BF: trang bị trong thẻ, mua đồ, Kho, các tab Lò rèn hiển thị dạng lưới (điện thoại + iPad)
const{chromium}=require('playwright');const O=process.env.OUT||'.';let errs=0;const bad=(c,m)=>{if(!c){errs++;console.log('LỖI',m)}};
(async()=>{const b=await chromium.launch();for(const[vw,vh,tag]of[[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>{errs++;console.log('pageerror',e.message)});
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);const E=f=>p.evaluate(f),W=t=>p.waitForTimeout(t);
await E(()=>{const g=__game,S=g.S;S.sgOn=false;S.gems=999;S.hall=5;S.D=7;S.maxD=7;S.gold=5e7;g.doAct('sum','10');g.doAct('close');S.bl.smith=5;S.bl.eq=5;S.it.ens=99;S.it.ups=20;
 const mk=(z,t,s,c,e)=>{const it=g.ev(`makeItem({z:${z},tier:${t},slot:'${s}',cls:${c?"'"+c+"'":null}})`);it.en=e;return it},h=S.hunters[0];h.lv=100;h.gold=3e6;S.inv.length=0;
 ['wpn','arm','pant','glv','nek','ring'].forEach((s,i)=>h.eq[s]=mk(i%3,5-i%2,s,s=='wpn'?h.cls:null,[20,12,3,0,7,20][i]));
 for(let i=0;i<24;i++)S.inv.push(mk(i%3,i%6,['wpn','arm','pant','glv','nek','ring','helm','belt'][i%8],i%8?null:h.cls,i%9));
 for(let z=0;z<3;z++)for(let m=0;m<3;m++)for(let r=0;r<3;r++)for(let t=0;t<6;t++)S.mat[g.ev('mkey')(z,m,r,t)]=r==1?9:40;S.mat[g.ev('recipe')(0,5,'arm')[0][0]]=1;for(const x of S.hunters)g.recalc(x);g.tick=()=>{}});
// số cột, tràn ngang, ô nút đủ lớn
const grid=async(root,sel,n,min)=>{const r=await p.evaluate(([root,sel])=>{const R=document.querySelector(root),L=[...R.querySelectorAll(sel)],y=L.length?Math.round(L[0].getBoundingClientRect().top):0,sc=R.querySelector('.mb')||R;return{n:L.length,c:L.filter(e=>Math.abs(e.getBoundingClientRect().top-y)<2).length,o:sc.scrollWidth-sc.clientWidth,h:Math.min(...[...R.querySelectorAll(sel+' button:not(.gti)')].map(e=>e.getBoundingClientRect().height),99),cut:L.some(e=>e.scrollWidth>e.clientWidth+1)}},[root,sel]);
 bad(r.n>=n,`${tag} ${sel} thiếu ô ${r.n}/${n}`);bad(r.c>=min,`${tag} ${sel} chỉ ${r.c} cột`);bad(r.o<=0,`${tag} tràn ngang ${r.o}`);bad(r.h>=34,`${tag} nút thấp ${r.h}`);bad(!r.cut,`${tag} ${sel} chữ tràn ô`);return r};
// thẻ thợ săn › Trang bị
await E(()=>{const g=__game;g.ev('sel=S.hunters[0]');g.doAct('card',String(g.S.hunters[0].id));g.doAct('ctab','eq')});await W(250);await grid('#mc','.gt',8,3);bad(await p.locator('#mc .itm2').count()==0,'thẻ còn dạng dòng');await p.evaluate(q=>document.querySelector(q).scrollIntoView({block:'center'}),'#mc .gt');await p.screenshot({path:`${O}/t91_${tag}_eq.png`});
await p.locator('#mc .gt [data-act=idet]').nth(1).click();await W(200);bad(await E(()=>__game.ev('mod=="idet"&&idet==S.hunters[0].eq.arm.id')),'bấm ô không mở chi tiết');await E(()=>__game.doAct('idclose'));
// mua đồ
await E(()=>__game.doAct('eqcat','armor'));await W(250);await grid('#mc','.gt',12,3);bad(await p.locator('#mc [data-act=buy]').count()>=4,'thiếu nút Mua');const bt=await p.locator('#mc [data-act=buy]').first().textContent();bad(/Mua · [\d.]+/.test(bt),'nút Mua thiếu giá '+bt);await p.evaluate(q=>document.querySelector(q).scrollIntoView({block:'center'}),'#mc [data-act=buy]');await p.screenshot({path:`${O}/t91_${tag}_buy.png`});
await p.locator('#mc [data-act=buy]:not([disabled])').first().click();bad(await E(()=>__game.S.hunters[0].buy!=null),'Mua không chạy');
// kho
await E(()=>{const g=__game;g.doAct('cclose');g.openTab('store',1);g.doAct('stab','eq')});await W(400);await grid('#tab','.gt',24,vw>700?5:3);await p.screenshot({path:`${O}/t91_${tag}_kho.png`});
const n0=await E(()=>__game.S.inv.length),D=p.locator('#tab [data-act=ds]').first();await D.click();await W(200);bad((await D.textContent()).includes('Bấm lần nữa'),'phân rã thiếu xác nhận');await D.click();await W(200);bad(await E(()=>__game.S.inv.length)==n0-1,'phân rã không chạy');
// chế tạo: bấm ô hiện nguyên liệu ngay dưới hàng đó
await E(()=>{const g=__game;g.doAct('fOpen','armor');g.doAct('ftier','5')});await W(250);await grid('#mc','.fi',9,3);bad(await p.locator('#mc .gx').count()==0,'chưa bấm đã hiện nguyên liệu');
await p.locator('#mc .fi .gti').first().click();await W(200);const gx=await E(()=>{const a=document.querySelector('#mc .fi'),x=document.querySelector('#mc .gx');return x&&[x.querySelectorAll('.mch').length,x.getBoundingClientRect().top-a.getBoundingClientRect().bottom,x.querySelectorAll('.mch.no').length]});
bad(gx&&gx[0]==await E(()=>__game.ev("recipe(0,5,'arm').length"))&&gx[1]>=0&&gx[1]<12&&gx[2]>=1,'bảng nguyên liệu sai '+gx);bad((await p.locator('#mc .fi').first().textContent()).includes('Thiếu '+gx[2]),'số loại thiếu không khớp');await p.screenshot({path:`${O}/t91_${tag}_craft.png`});
await p.locator('#mc .fi .gti').first().click();await W(150);bad(await p.locator('#mc .gx').count()==0,'bấm lần hai không đóng');
const cnt=()=>E(()=>__game.S.inv.length+__game.S.forge.length),n1=await cnt();await E(()=>__game.doAct('ftier','0'));await W(200);await p.locator('#mc .fi button.buy:not([disabled])').first().click();let n2=n1;for(let i=0;i<20&&n2==n1;i++){await W(100);n2=await cnt()}bad(n2==n1+1,'Chế tạo không chạy '+n1+'→'+n2);
// vũ khí bậc 6
await E(()=>{const g=__game;g.doAct('fcat','wpn');g.doAct('ftier','6')});await W(250);const w6=await p.locator('#mc .fi').count();if(w6){await grid('#mc','.fi',20,3);await p.locator('#mc .fi .gti').first().click();await W(150);bad(await p.locator('#mc .gx').count()==1,'bậc 6 không hiện dòng độc nhất');await p.evaluate(q=>document.querySelector(q).scrollIntoView({block:'center'}),'#mc .gx');await p.screenshot({path:`${O}/t91_${tag}_w6.png`})}else bad(0,'không mở được bậc 6');
// ba tab còn lại
for(const[t,a,n]of[['enh','enSel',20],['up','upSel',20],['than','thOpen',2]]){await p.evaluate(t=>__game.doAct('ftab',t),t);await W(200);await grid('#mc','.gt',n,t=='than'?2:3);if(t!='than'){await p.locator(`#mc .gt [data-act=${a}]`).first().click();await W(150);bad(await p.locator('#mc .enp .itm2').count()==1,t+' chọn món không hiện bảng');await p.locator(`#mc [data-act=${a}]`).first().click();await W(100)}await p.screenshot({path:`${O}/t91_${tag}_${t}.png`})}
await p.close()}await b.close();console.log('errs',errs);process.exit(errs?1:0)})();
