// Đợt BP: Thử thách tuần ở Ngục Sâu — 4 luật xoay theo tuần, chạy từ tầng 1 không đổi tầng cao nhất/điểm lưu, qua tầng 5 → 1 huy hiệu/tuần, 5 huy hiệu → rương đồ Hiếm
const{chromium}=require('playwright');const O=process.env.OUT||'.';let errs=0;const bad=(c,m)=>{if(!c){errs++;console.log('LỖI',m)}};
(async()=>{const b=await chromium.launch();for(const[vw,vh,tag]of[[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>{errs++;console.log('pageerror',e.message)});
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);const E=(f,a)=>p.evaluate(f,a),W=t=>p.waitForTimeout(t);
const o=await E(()=>{const g=__game,S=g.S,ev=g.ev,o={};S.sgOn=false;S.D=3;S.maxD=3;S.hall=3;S.gems=2000;for(let i=0;i<4;i++)g.doAct('sum','1');g.doAct('close');S.gold=1e6;S.it.dk=9;
 S.hunters.forEach(h=>{h.lv=100;h.aw=2;g.recalc(h);h.hp=h.mx.hp});S.dg.team=S.hunters.slice(0,4).map(h=>h.id);
 const wk=ev('wkId');o.wk=[wk(new Date(2026,11,20,12)),wk(new Date(2026,11,21,1)),wk(new Date(2026,11,14,1))];
 const t=ev('dgTier()'),best0=S.dg.best[t]||0,cp0=S.dg.cp[t];
 ev('dgStart')(3);o.r3=!!S.dg.run;
 ev('dgStart')(0);const R0=S.dg.run;o.ch=R0&&R0.ch;o.f=R0&&R0.f;
 const sp=k=>{const m=ev('dgSpawn')('n',1,t);g.mons.splice(g.mons.indexOf(m),1);return m};R0.ch=undefined;const a=sp();R0.ch=0;const b0=sp();R0.ch=2;const c=sp();R0.ch=0;o.hpK=b0.mhp/a.mhp;o.atkK=c.atk/a.atk;o.hp2=c.mhp/a.mhp;
 for(let f=1;f<=7;f++){R0.f=f;ev('dgClear()');if(!S.dg.run)break}
 o.best=[best0,S.dg.best[t]||0];o.cp=[cp0,S.dg.cp[t]];o.W=JSON.stringify(S.wk);o.bdg=S.it.bdg;
 const h=g.S.hunters.find(x=>x.dg);h.hp=h.mx.hp*.5;R0.ch=1;R0.f=8;ev('dgClear()');o.heal1=h.hp/h.mx.hp;R0.ch=0;R0.f=9;ev('dgClear()');o.heal0=h.hp/h.mx.hp;
 ev("dgEnd('quit')");o.end=S.dg.run;
 S.it.bdg=4;const n0=S.inv.length;ev('wkChest()');o.c4=S.inv.length-n0;S.it.bdg=5;ev('wkChest()');const it=S.inv[S.inv.length-1];o.c5=[S.inv.length-n0,S.it.bdg,it.q>=3,it.z==3];
 S.wk.w=1;ev('wkS()');o.reset=S.wk.best==0&&S.wk.got==0;return o});
bad(o.wk[0]==o.wk[2]&&o.wk[1]==o.wk[0]+1,'tuần không đổi vào thứ Hai '+o.wk);bad(!o.r3,'đội 4 người vẫn vào được luật Đội nhỏ');bad(o.ch===0&&o.f==1,'thử thách phải bắt đầu tầng 1 '+o.ch+' '+o.f);
bad(Math.abs(o.hpK-1.5)<1e-6&&Math.abs(o.atkK-1.5)<1e-6&&Math.abs(o.hp2-1)<1e-6,'luật máu/công sai '+[o.hpK,o.atkK,o.hp2]);
bad(o.best[0]==o.best[1]&&o.cp[0]==o.cp[1],'thử thách làm đổi tầng cao nhất/điểm lưu '+JSON.stringify(o));bad(JSON.parse(o.W).best==7&&JSON.parse(o.W).got==1&&o.bdg==1,'huy hiệu sai '+o.W+' '+o.bdg);
bad(Math.abs(o.heal1-.5)<1e-9&&o.heal0>.5,'luật không hồi máu sai '+o.heal1+' '+o.heal0);bad(o.end==null,'không thoát được');
bad(o.c4==0&&o.c5[0]==1&&o.c5[1]==0&&o.c5[2]&&o.c5[3],'đổi rương sai '+JSON.stringify(o.c5));bad(o.reset,'tuần mới không đặt lại');
// giao diện
await E(()=>{const g=__game,S=g.S;S.it.bdg=5;S.dg.team=S.hunters.slice(0,3).map(h=>h.id);g.openTab('dg',1)});await W(400);
const u=await E(()=>{const t=document.getElementById('tab'),c=t.querySelector('.wkc');c.scrollIntoView({block:'center'});return{ov:t.scrollWidth-t.clientWidth,txt:c.textContent,rule:__game.ev('WKR[wkR()][0]'),h:Math.min(...[...c.querySelectorAll('button')].map(b=>b.getBoundingClientRect().height))}});
bad(u.txt.includes(u.rule)&&u.txt.includes('5/5'),'thẻ thử thách thiếu '+u.txt);bad(u.ov<=0,'tràn ngang '+u.ov);bad(u.h>=34,'nút nhỏ '+u.h);await W(200);await p.screenshot({path:`${O}/t101_${tag}.png`});
await p.click('#tab .wkc [data-act=wkc]');await W(200);await p.click('#tab .wkc [data-act=dgw]');await W(300);
const r=await E(()=>{const S=__game.S;return[S.dg.run&&S.dg.run.ch,__game.ev('wkR()'),S.it.bdg]});bad(r[0]===r[1]&&r[2]==0,'bấm vào thử thách sai '+r);
bad((await p.locator('#tab').textContent()).includes('🏆'),'trạng thái thiếu tên luật');
await p.close()}await b.close();console.log('errs',errs);process.exit(errs?1:0)})();
