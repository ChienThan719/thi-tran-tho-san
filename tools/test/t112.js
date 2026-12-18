// Nhà mới trong làng (Đợt CB): Hội quán/Điện thờ/Học viện từ Castle Mega-Pack, nhà mái rạ khung gỗ, Lò rèn lò nón, Chợ có hàng, Khu tập luyện có lều; công trình phụ (cối xay gió, kho lúa, giàn mỏ) có trong atlas và được đặt trong thị trấn; ghi nguồn; ảnh điện thoại và iPad (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||require('os').tmpdir();const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>errs.push(tag+': '+e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);
const o=await p.evaluate(()=>{const g=__game,S=g.S;S.sgOn=false;S.askF=false;S.seaOff=true;g.doAct('close');const r={};
 const K=['hall','temple','aca','food','eq','shop','tavern','inn','smith','market','train'];
 r.miss=K.filter(k=>!BGA.r['b_'+k]||!BGA.fx[k]||!BGA.fx[k].a);
 r.k=['k_mill','k_silo','k_crane','k_mine'].filter(k=>!BGA.r[k]);
 r.cred=['Castle Mega-Pack','Blacksmith','[LPC] Farm','[LPC] Mine','Thatched-roof','Medieval Village'].filter(k=>!BGA.cred.some(c=>String(c[0]).includes(k)));
 r.size=K.map(k=>BGA.r['b_'+k][3]).every(h=>h<=320);
 // công trình phụ được đặt: dựng cảnh thị trấn, đếm lệnh vẽ sprite k_*
 g.ev("window.__u=new Set();window.__o=spr;spr=function(gg,n,...a){if(String(n).startsWith('k_'))__u.add(n);return __o.call(this,gg,n,...a)}");
 try{g.ev('for(const k in bgs)delete bgs[k]');g.ev('mkBG("T0",0,BGD,DMX,DMT,DMX,DMB)')}finally{g.ev('spr=window.__o')}
 r.used=[...window.__u].sort();
 g.ev('for(const k in bgs)delete bgs[k]');g.setScene(0,1);g.ev('follow=null;fly=null');const c=g.cam(),F=g.ev('OFF[0]');c.x=F[0]+1100;c.y=F[1]+560;c.z=.8;return r});
await p.waitForTimeout(2200);await p.screenshot({path:O+'/t112_'+tag+'.png'});
console.log(tag,JSON.stringify(o));if(o.miss.length||o.k.length||o.cred.length||!o.size||!o.used.includes('k_mill')||!o.used.includes('k_silo')||!o.used.includes('k_crane'))errs.push(tag+': '+JSON.stringify(o));await p.close()}
await b.close();console.log('errs',errs.length,errs.join(' | '));if(errs.length)console.log('ERR [t112]');process.exit(errs.length?1:0)})();
