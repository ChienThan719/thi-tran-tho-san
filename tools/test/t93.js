// Đợt BH: ảnh nền cắt mảnh, bỏ mảnh trống, trần bộ nhớ BGM (iPad dpr 2 + điện thoại dpr 3)
const{chromium}=require('playwright');let errs=0;const bad=(c,m)=>{if(!c){errs++;console.log('LỖI',m)}};
(async()=>{const b=await chromium.launch();for(const[vw,vh,dsf,tag]of[[1024,1366,2,'ipad'],[390,844,3,'phone']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:dsf});p.on('pageerror',e=>{errs++;console.log('pageerror',e.message)});
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(1000);
const o=await p.evaluate(async()=>{const g=__game,W=t=>new Promise(r=>setTimeout(r,t)),o={};g.S.gems=999;g.doAct('sum','10');g.doAct('close');
 const mem=()=>g.ev('bgMem()')/1e6;let pk=0;const c=g.cam();
 for(const z of[1.4,1,.6,.4,.25])for(const s of[0,1,2,3]){g.setScene(s,1);c.z=z;for(let i=0;i<6;i++){await W(100);pk=Math.max(pk,mem())}}
 for(const s of[4,5]){g.setScene(s,1);await W(400);pk=Math.max(pk,mem())}g.setScene(0,1);await W(300);
 o.peak=Math.round(pk);const B=g.ev('bgs');o.keys=Object.keys(B).length;o.tiled=Object.values(B).every(x=>Array.isArray(x.tl)&&x.tl.length>1);
 // mảnh trống đã bị bỏ: ít hơn số mảnh của cả khung
 o.skip=Object.values(B).some(x=>{const W0=Math.max(...x.tl.map(t=>t[0]+t[2].width)),H0=Math.max(...x.tl.map(t=>t[1]+t[2].height));return x.tl.length<Math.ceil(W0/512)*Math.ceil(H0/512)});
 // cảnh đang xem có ảnh nền (giữa màn không phải màu đen nền)
 c.z=1;await W(400);g.ev('draw(0)');const cv=document.querySelector('canvas'),d=cv.getContext('2d').getImageData(cv.width/2-50,cv.height/2-50,100,100).data;let lit=0;for(let i=0;i<d.length;i+=4)if(d[i]+d[i+1]+d[i+2]>60)lit++;o.lit=lit>2000;
 // để lâu không xem thì giải phóng
 g.ev('for(const K in bgU)bgU[K]-=40000;draw.ev=0');await W(300);o.idle=Object.keys(g.ev('bgs')).length;o.ik=Object.keys(g.ev('bgs')).join();o.vis=g.ev('[0,1,3,2].filter(s=>{const c=cam(),cw=cv.clientWidth,ch=cv.clientHeight,V=[c.x-cw/2/c.z,c.y-ch/2/c.z,c.x+cw/2/c.z,c.y+ch/2/c.z];return OFF[s][0]-DMX<V[2]&&OFF[s][0]+2*DA+DMX>V[0]&&OFF[s][1]-DMT<V[3]&&OFF[s][1]+2*DB+DMB>V[1]}).length');return o});
console.log(tag,JSON.stringify(o));bad(o.peak<=80,tag+' bộ nhớ ảnh nền '+o.peak+'MB > 80');bad(o.tiled&&o.skip,tag+' chưa cắt mảnh / chưa bỏ mảnh trống');bad(o.lit,tag+' không thấy ảnh nền');bad(o.idle<=o.vis&&o.idle<o.keys,tag+' không giải phóng khi rảnh '+o.ik);await p.close()}
await b.close();console.log('errs',errs);process.exit(errs?1:0)})();
