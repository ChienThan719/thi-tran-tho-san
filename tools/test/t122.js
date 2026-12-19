// Gọi boss (Kẻ Giữ Cửa): lúc gọi và suốt khi boss đang gọi/đang đánh, cứ 5 giây kiểm tra lại, ai đủ điều kiện (đang săn/ra bãi săn, kể cả đang săn trong Hư Không) thì bị gọi về chuẩn bị rồi đánh boss; người trong Ngục không bị gọi; không ai đủ điều kiện mà vẫn săn quái quá 5 giây; điện thoại và iPad (env OUT = thư mục ảnh)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||require('os').tmpdir();const errs=[];const bad=(c,m)=>{if(!c)errs.push(m)};
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>errs.push(tag+' pageerror: '+e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const g=__game,S=g.S,ev=g.ev;S.sgOn=false;S.askF=false;S.D=7;S.maxD=7;S.hall=6;S.gems=99999;S.gold=1e9;g.doAct('close');g.doAct('sum','10');g.doAct('close');
 S.hunters.forEach(h=>{h.lv=100;h.aw=5;h.gold=1e6;g.recalc(h);for(const k of['hp','sat','mood','sta'])h[k]=h.mx[k]});for(let i=0;i<1200;i++)g.tick(.05);
 const H=S.hunters,inn=H[1],vz=H[2],dg=H[3];for(const h of[inn,vz]){h.dead=false;h.buy=null;h.req=null;h.bpq={};h.j2w=0;h.j3w=0;h.toRoom=false;h.pots=9;h.ens=0;h.call=null;for(const k of['hp','sat','mood','sta'])h[k]=h.mx[k];h.need={}}
 // một người đang nghỉ trong nhà trọ, một người đang săn trong Hư Không, một người trong Ngục
 inn.st='in';inn.inside='inn';inn.t=8;inn.tt=8;inn.path=[];inn.sta=inn.mx.sta*.5;inn.need={sta:true};
 vz.st='hunt';vz.zone=3;vz.sc=4;vz.path=[];vz.tgt=null;
 dg.dg=true;dg.st='hunt';dg.zone=4;dg.sc=5;
 S.bs={st:'ready',t:0};ev('callBoss()');const at0={inn:!!inn.bm,vz:!!vz.bm,dg:!!dg.bm,n:H.filter(h=>h.bm).length};
 const ok=h=>!h.bm&&!h.dead&&!h.dg&&!h.toRoom&&h.buy==null&&h.req==null&&ev('canHunt')(h)&&(h.st=='hunt'&&h.zone<=3||h.st=='walk'&&h.goal=='field');
 const lag={};let mx=0,innT=null;for(let i=0;i<3600;i++){g.tick(.05);const bs=S.bs.st;if(bs!='called'&&bs!='live')break;for(const h of H){if(ok(h)){lag[h.id]=(lag[h.id]||0)+.05;mx=Math.max(mx,lag[h.id])}else lag[h.id]=0}if(innT==null&&inn.bm)innT=i*.05}
 return{at0,mx:+mx.toFixed(2),innT,inn:!!inn.bm,dg:!!dg.bm,bs:S.bs.st,n:H.filter(h=>h.bm).length,tot:H.length,log:S.log.filter(x=>x.includes('nữa về chuẩn bị')).length}});
bad(r.at0.vz&&!r.at0.inn&&!r.at0.dg,tag+' lúc gọi: '+JSON.stringify(r.at0));
bad(r.mx<=5.1,tag+' có thợ săn đủ điều kiện mà vẫn săn quái '+r.mx+' giây');
bad(r.innT!=null&&r.inn,tag+' người nghỉ xong không bị gọi đánh boss');bad(!r.dg,tag+' người trong Ngục bị gọi');
bad(r.log>=1,tag+' Nhật ký không ghi lần gọi thêm');
console.log(tag,JSON.stringify(r));await p.close()}
console.log('ERR',errs);await b.close();process.exit(errs.length?1:0)})();
