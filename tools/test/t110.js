// Nền 3 khu săn trung cổ - tận thế: hình Jungle Ruins trong atlas và ghi nguồn, dựng nền Rừng/Đầm/Núi Lửa không lỗi, mép ô vẫn trong suốt; ảnh điện thoại và iPad (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||require('os').tmpdir();const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>errs.push(tag+': '+e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);
const o=await p.evaluate(()=>{const g=__game,S=g.S;S.sgOn=false;S.askF=false;S.seaOff=true;S.gems=999;S.hall=5;g.doAct('sum','10');g.doAct('close');
 return{spr:['jcol','jcolb','jarch','jfl1','jfl2','jfl3','jfl4','jrb1','jrb2','jst1','jst2','jwall'].every(k=>BGA.r[k]),cred:BGA.cred.some(c=>/Jungle Ruins/.test(c[0]))}});
o.sc=[];for(const sc of [1,2,3]){await p.evaluate(sc=>{const g=__game;g.ev('for(const k in bgs)delete bgs[k]');g.setScene(sc,1);g.doAct('close')},sc);await p.waitForTimeout(1500);
 o.sc.push(await p.evaluate(()=>{const B=__game.ev('bgs');const k=Object.keys(B).find(k=>B[k]&&B[k].tl&&B[k].tl.length);if(!k)return 'không có nền';let op=0,tr=0;for(const[x,y,c]of B[k].tl.slice(0,40)){const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;for(let i=3;i<d.length;i+=4*97){if(d[i]>200)op++;else if(d[i]<10)tr++}}return op>1000&&tr>0?'ok':'op '+op+' tr '+tr}));
 await p.screenshot({path:O+'/t110_'+tag+'_'+sc+'.png'})}
console.log(tag,JSON.stringify(o));if(!o.spr||!o.cred||o.sc.some(s=>s!='ok'))errs.push(tag+': '+JSON.stringify(o));await p.close()}
await b.close();console.log('errs',errs.length,errs.join(' | '));if(errs.length)console.log('ERR [t110]');process.exit(errs.length?1:0)})();
