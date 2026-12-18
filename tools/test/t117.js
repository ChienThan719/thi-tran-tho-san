// Bảng không nháy khi tự vẽ lại: hiệu ứng hiện dần chỉ chạy lúc mở/chuyển tab (lớp sw tự bỏ), các lần cập nhật sau giữ nguyên độ rõ; chữ thẻ Nhiệm vụ người mới đọc được trên nền kem (cả giao diện tối); danh hiệu trên đầu thợ săn tự căn giữa (Safari lệch với biểu tượng cảm xúc); điện thoại và iPad (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||require('os').tmpdir();const errs=[];
for(const [vw,vh,tag,cs] of [[390,844,'phone','light'],[1024,1366,'ipad','dark']]){const p=await b.newPage({viewport:{width:vw,height:vh},colorScheme:cs});p.on('pageerror',e=>errs.push(tag+': '+e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
await p.evaluate(()=>{const g=__game;g.S.sgOn=false;g.S.askF=false;g.doAct('close');g.doAct('sum','1');g.doAct('close');g.openTab('hunters')});
await p.waitForTimeout(600);
const r=await p.evaluate(()=>new Promise(res=>{const t=document.getElementById('tab');let n=0;const mo=new MutationObserver(()=>n++);mo.observe(t,{childList:true});
 let mn=1;const iv=setInterval(()=>{for(const c of t.children)mn=Math.min(mn,+getComputedStyle(c).opacity)},30);
 setTimeout(()=>{clearInterval(iv);mo.disconnect();
  const q=document.querySelector('.nqc'),lum=c=>{const m=c.match(/\d+(\.\d+)?/g).map(Number);const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(m[0])+.7152*f(m[1])+.0722*f(m[2])};
  let cr=0;if(q){const a=lum(getComputedStyle(q).color),bb=lum(getComputedStyle(q).backgroundColor);cr=(Math.max(a,bb)+.05)/(Math.min(a,bb)+.05);
   const s=q.querySelector('.sub');if(s){const a2=lum(getComputedStyle(s).color);cr=Math.min(cr,(Math.max(a2,bb)+.05)/(Math.min(a2,bb)+.05))}}
  res({n,mn:+mn.toFixed(2),sw:t.classList.contains('sw'),cr:+cr.toFixed(1)})},2500)}));
// danh hiệu căn giữa trên tên bằng cách tự đo (không dựa vào textAlign center — Safari căn sai chữ có biểu tượng cảm xúc)
const tt=await p.evaluate(()=>{const g=__game,h=g.S.hunters[0];h.kills=5000;g.ev('recC=0;recT=0');const tl=g.ev('ttls(S.hunters[0])')[0];if(!tl)return{err:'không có danh hiệu'};
 const c=g.ev('ctx'),o=c.fillText,calls=[];c.fillText=function(t,x,y){if(t===tl[0])calls.push([x,c.textAlign,c.measureText(t).width]);return o.apply(this,arguments)};
 try{g.ev('TTLQ=[S.hunters[0]];drawTtl(0)')}finally{c.fillText=o}const m=calls[calls.length-1];return m?{al:m[1],d:Math.abs(m[0]+m[2]/2-h.x)}:{err:'không vẽ'}});
console.log(tag,'danh hiệu',JSON.stringify(tt));if(tt.err||tt.al!=='left'||tt.d>1)errs.push(tag+' danh hiệu: '+JSON.stringify(tt));
// chuyển tab vẫn có hiệu ứng
const sw=await p.evaluate(()=>{__game.openTab('hall');return document.getElementById('tab').classList.contains('sw')});
await p.waitForTimeout(400);await p.evaluate(()=>__game.openTab('hunters'));await p.waitForTimeout(500);
await p.screenshot({path:O+'/t117_'+tag+'.png'});
console.log(tag,JSON.stringify(r),'sw khi chuyển tab',sw);if(r.n<2||r.mn<.99||r.sw||r.cr<4.5||!sw)errs.push(tag+': '+JSON.stringify(r)+' sw='+sw);await p.close()}
await b.close();console.log('errs',errs.length,errs.join(' | '));if(errs.length)console.log('ERR [t117]');process.exit(errs.length?1:0)})();
