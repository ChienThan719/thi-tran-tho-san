// Chuyện dân làng: mỗi người 3 phần (yêu cầu 📖, loại cố định theo truyện, số lượng ×1,5, vẫn có thưởng thường); xong 3 phần +150 💎, +1 Pha lê, +1 Bùa bảo hộ; xong rồi thì về yêu cầu thường; không có 2 phần cùng lúc của một người (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={},E=s=>g.ev(s);S.gems=999;S.hall=5;g.doAct('sum','10');g.doAct('close');
 S.vq=null;const V=E('vqEnsure')();const VQS=E('VQS');
 o.init=V.q.every(q=>q.sc===0||V.q.filter(x=>x.v==q.v).length>1);
 let ok=1,typ=1,mul=1;V.q=[];for(let i=0;i<300;i++){const q=E('vqNew')();if(q.sc!==0)ok=0;if(q.k!=VQS[q.v][0][0])typ=0;if(q.k=='hunt'&&q.n<45)mul=0;if(q.k=='mat'&&q.n<15)mul=0}o.allStory=ok;o.typ=typ;o.mul=mul;
 // không trùng: v0 đang có phần mở
 V.st={1:3,2:3,3:3,4:3,5:3,6:3};V.q=[{k:'mat',v:0,sc:0,n:1,c:0,z:0,mi:0,key:'x',g:1,gm:1}];let dup=0;for(let i=0;i<100;i++){const q=E('vqNew')();if(q.v==0&&q.sc!=null)dup++}o.dup=dup;
 // hoàn thành chuỗi của v=3
 V.st={};const g0=S.gems,c0=S.cry,p0=S.it.prot||0;let gm=0;
 for(let s=0;s<3;s++){V.q[0]={k:'hunt',z:0,mi:0,v:3,c:99,n:5,sc:s,g:1,gm:7};gm+=7;E('vqDone')(0)}
 o.st3=V.st[3];o.gems=S.gems-g0-gm;o.cry=S.cry-c0;o.prot=(S.it.prot||0)-p0;o.log=S.log[0].includes('Đàn dê');
 V.st={0:3,1:3,2:3,3:3,4:3,5:3,6:3};let ns=1;for(let i=0;i<100;i++)if(E('vqNew')().sc!=null)ns=0;o.after=ns;
 // giao diện
 V.st={0:1,3:3};V.q=[E('vqNew')(),E('vqNew')(),E('vqNew')()];V.q[0]=Object.assign(V.q[0],{v:0,sc:1,k:'hunt',n:60,c:12});return o});
await p.evaluate(()=>{__game.openTab('board')});await p.waitForTimeout(500);
const ui=await p.evaluate(()=>{const t=document.body.innerText;return{st:t.includes('Mùi bánh thơm quá'),prog:t.includes('Chuyện 2/3'),sum:document.querySelectorAll('.vqst span').length}});
await p.screenshot({path:O+'/t82_'+tag+'.png'});
console.log(tag,JSON.stringify({...r,...ui}));
const bad=[];if(!r.allStory||!r.typ||!r.mul)bad.push('new');if(r.dup)bad.push('dup');if(r.st3!=3||r.gems!=150||r.cry!=1||r.prot!=1||!r.log)bad.push('done');if(!r.after)bad.push('after');if(!ui.st||!ui.prog||ui.sum!=7)bad.push('ui');
if(bad.length)console.log('ERR ['+bad.join(',')+']');await p.close()}
if(errs.length)console.log('Error',errs);await b.close()})();
