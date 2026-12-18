// Nền thị trấn trung cổ - tận thế: hình mới trong atlas (cọc gỗ, rào chắn, đá vụn), tông u ám mức 2, nền dựng không lỗi, mép ô vẫn trong suốt; ảnh điện thoại và iPad (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||require('os').tmpdir();const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>errs.push(tag+': '+e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);
const o=await p.evaluate(()=>{const g=__game,S=g.S;S.sgOn=false;S.askF=false;S.seaOff=true;S.gems=999;S.hall=5;g.doAct('sum','10');g.doAct('close');
 const r={};r.spr=['pal','pal2','sbar','rub1','rub2'].every(k=>BGA.r[k]);r.grd=g.ev('TGRD')==2&&g.ev('TGL[2][0]')==.5;
 g.ev('for(const k in bgs)delete bgs[k]');g.setScene(0,1);return r});
await p.waitForTimeout(1500);
o.bg=await p.evaluate(()=>{const g=__game,B=g.ev('bgs');const k=Object.keys(B).find(k=>B[k]&&B[k].tl&&B[k].tl.length);if(!k)return 'không có nền';const t=B[k].tl;let op=0,tr=0;for(const[x,y,c]of t.slice(0,40)){const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;for(let i=3;i<d.length;i+=4*97){if(d[i]>200)op++;else if(d[i]<10)tr++}}return op>1000&&tr>0?'ok':'op '+op+' tr '+tr});
await p.evaluate(()=>{const g=__game;g.ev('follow=null;fly=null');const c=g.cam();c.x=2200;c.y=620;c.z=.7;g.doAct('close')});await p.waitForTimeout(900);await p.screenshot({path:O+'/t109_'+tag+'.png'});
console.log(tag,JSON.stringify(o));if(!o.spr||!o.grd||o.bg!='ok')errs.push(tag+': '+JSON.stringify(o));await p.close()}
await b.close();console.log('errs',errs.length,errs.join(' | '));if(errs.length)console.log('ERR [t109]');process.exit(errs.length?1:0)})();
