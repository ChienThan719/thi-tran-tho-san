// Nghề 2 đợt 2: kiểm tra từng hiệu ứng (Thánh Ân, Thiết Kỵ, choáng boss, hóa đá, Ngân/Hắc Nhận khi Khiêu khích, bỏ qua DEF, Song Thủ Kiếm, Chu Tước)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>__game.ev(`(()=>{const g=__game,o={};S.gems=999;for(let i=0;i<2;i++)g.doAct('sum','1');g.doAct('close');
 const h=S.hunters[0];h.aw=5;h.lv=100;h.st='hunt';h.zone=0;const set=(c,j,L)=>{h.cls=c;h.j2=j;h.j2l=L;h.scd=[0,0,0,0];h.ex={};recalc(h);h.hp=h.mx.hp};
 const M=(t,x)=>({type:t||0,hp:1e13,mhp:1e13,def:5000,atk:1000,x:x||h.x+20,y:h.y,z:0,sz:1,dm:{},aggro:h,anim:0,cd:9,hit:0,sl:0,slp:0,wx:0,wy:0,wt:0,tt:0,tb:null,sw:10});
 // Thánh Ân
 set('kni',0,30);h.eva=0;const m0=M();h.hp=h.mx.hp*.45;hurt(h,m0);o.holy={inv:+h.inv.toFixed(2),ihp:h.ihp,cd:h.scd[3]};const hp1=h.hp;hurt(h,m0);o.holyBlock=h.hp==hp1;for(let i=0;i<20;i++)updHx(h,.05);o.holyHeal=+((h.hp-hp1)/h.mx.hp).toFixed(3);
 // Thiết Kỵ giảm sát thương
 set('ass',null,1);h.eva=0;h.inv=0;let a=h.hp;Math.random=(()=>.99);hurt(h,m0);const d0=a-h.hp;set('ass',0,30);h.eva=0;a=h.hp;hurt(h,m0);o.rideDr=+(1-(a-h.hp)/d0).toFixed(3);
 // choáng: thường 2.5, boss 1.25; hóa đá
 set('arc',1,30);const mn=M(0),mb=M(3);j2Cast(h,mn);j2Cast(h,mb);o.stun={n:mn.stn,b:mb.stn};set('mag',1,30);const mp=M(0);j2Cast(h,mp);o.pet={stn:+mp.stn.toFixed(2),pet:+mp.pet.toFixed(2)};
 // bỏ qua DEF
 set('war',null,1);const md=M(0);md.def=1e6;const dA=hitM(h,md,1,0,0,1);const dB=hitM(h,md,1,0,0,1,1);o.ignDef=dB>dA*50;
 // Ngân Nhận: ATK +30% và đánh khi khiêu khích
 set('kni',null,1);const atk0=h.atk;set('kni',1,30);o.silverAtk=+(h.atk/atk0).toFixed(3);const mt=M(1);mt.aggro=S.hunters[1];mons.push(mt);let n=0;const oh=hitM;hitM=function(...x){n++;return oh(...x)};h.scd=[0,0,0,1e9];h.sk=[1,1,1];cast(h,mt);g.tick(.3);hitM=oh;o.silverHits=n;mons.splice(mons.indexOf(mt),1);
 // Hắc Nhận: quái bị khiêu khích nhận thêm sát thương
 set('kni',2,30);const mk=M(1);mk.aggro=S.hunters[1];mons.push(mk);h.scd=[0,0,0,1e9];cast(h,mk);o.darkVul=[+mk.vB.toFixed(1),mk.vBt];mons.splice(mons.indexOf(mk),1);
 // Song Thủ Kiếm: đòn tay trái
 set('war',0,30);const mw=M(0);n=0;hitM=function(...x){n++;return oh(...x)};attack(h,mw);for(let i=0;i<6;i++)g.tick(.05);hitM=oh;o.dualHits=n;
 // Chu Tước: tăng sát thương nhận
 set('arc',2,30);Math.random=(()=>.01);const mc=M(0);h.pcd=0;attack(h,mc);for(let i=0;i<10;i++)g.tick(.05);o.bird=[+mc.vA.toFixed(1),h.pcd>0];
 // Toàn Phong Thương
 set('ass',2,30);const ms=M(0);mons.push(ms);ms.z=h.zone;h.wcd=0;attack(h,ms);o.spin=h.whl;n=0;hitM=function(...x){n++;return oh(...x)};for(let i=0;i<44;i++)updHx(h,.05);hitM=oh;o.spinTicks=n;mons.splice(mons.indexOf(ms),1);
 return o})()`.replace(/updHx/g,'updH')));
console.log(JSON.stringify(r));console.log('ERR',errs);await b.close()})();
