// Bảng tin làng: công trình mới, 3 yêu cầu (giao nguyên liệu / săn quái / săn mạnh), thưởng 300×hệ số vàng + 10–30 đá (20% vật phẩm), chỗ trống 10 phút, bỏ miễn phí 1 lần/giờ, 10 Uy tín = rương (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={};S.gems=999;S.hall=5;g.doAct('sum','10');g.doAct('close');
 const V=g.ev('vqEnsure()');o.n=V.q.length;o.bld=!!g.ev('BLD.board');
 // ép 3 loại
 V.q[0]={k:'mat',z:0,mi:0,v:0,c:0,key:g.ev("mkey(0,0,0,tierNow())"),n:20,g:300,gm:15};V.q[1]={k:'hunt',z:0,mi:1,v:1,c:0,n:50,g:300,gm:20,it:'ups'};V.q[2]={k:'str',z:0,mi:0,v:2,c:0,n:3,g:300,gm:10};
 const kill=g.ev('kill'),h=S.hunters[0];
 const mk=(type,mi)=>({z:0,mi,type,x:100,y:100,sz:1,hp:0,dm:{}});
 o.okBefore=g.ev('vqOk')(V.q[0]);S.mat[V.q[0].key]=25;o.okMat=g.ev('vqOk')(V.q[0]);
 for(let i=0;i<49;i++)kill(h,mk(0,1));o.hunt49=V.q[1].c;kill(h,mk(0,0));o.wrongSp=V.q[1].c;kill(h,mk(0,1));o.hunt=V.q[1].c;
 kill(h,mk(1,0));o.str1=V.q[2].c;kill(h,mk(2,0));o.ldNoCount=V.q[2].c;kill(h,mk(1,0));kill(h,mk(1,0));o.str=V.q[2].c;
 {const L={k:'str',ld:1,z:0,mi:0,v:0,c:0,n:2,g:1,gm:1};V.q.push(L);kill(h,mk(1,0));o.ldElite=L.c;kill(h,mk(2,0));o.ldLd=L.c;V.q.pop()}
 const g0=S.gold,gm0=S.gems,u0=S.it.ups||0,mk0=V.q[0].key;g.doAct('vqd','0');o.matLeft=S.mat[mk0];o.gold=S.gold-g0;o.gem=S.gems-gm0;o.empty=!!V.q[0].e;o.emptyMin=Math.round((V.q[0].e-Date.now())/6e4);
 g.doAct('vqd','1');o.ups=(S.it.ups||0)-u0;g.doAct('vqd','2');o.rep=V.rep;
 V.q[0].e=Date.now()-1;g.ev('vqEnsure()');o.refill=!V.q[0].e;
 const old=JSON.stringify(V.q[0]);V.q[1].e=Date.now()+99999;g.doAct('vqr','0');o.armOnly=JSON.stringify(V.q[0])==old;g.doAct('vqr','0');o.rejected=JSON.stringify(V.q[0])!=old;const o2=JSON.stringify(V.q[0]);g.doAct('vqr','0');g.doAct('vqr','0');o.rejLimit=JSON.stringify(V.q[0])==o2;
 const cr=S.cry,bk=S.it.bkH||0;V.rep=9;V.q[2]={k:'str',z:0,mi:0,v:2,c:3,n:3,g:1,gm:1};g.doAct('vqd','2');o.chest=[S.cry-cr,(S.it.bkH||0)-bk];
 // sinh ngẫu nhiên
 const ks={mat:0,hunt:0,str:0},rg={};let it=0,gmOk=true,ldN=0;for(let i=0;i<3000;i++){const q=g.ev('vqNew()');ks[q.k]++;const t=q.k+(q.ld?'L':'');rg[t]=rg[t]||[99,0];rg[t][0]=Math.min(rg[t][0],q.n);rg[t][1]=Math.max(rg[t][1],q.n);if(q.ld)ldN++;if(q.it)it++;if(q.gm<10||q.gm>30)gmOk=false}o.kinds=ks;o.ranges=rg;o.ldPct=Math.round(ldN/ks.str*100);o.itPct=Math.round(it/30);o.gmOk=gmOk;o.g300=g.ev('vqNew()').g==Math.round(300*g.ev('dm()'));
 for(let i=0;i<3;i++)if(V.q[i].e)V.q[i]=g.ev('vqNew()');V.q[0]={k:'hunt',z:0,mi:1,v:3,c:12,n:50,g:300,gm:20,it:'tp'};
 g.openTab('board',1);return o});
await p.waitForTimeout(500);await p.screenshot({path:O+'/board_'+tag+'.png'});
await p.evaluate(()=>{const g=__game;g.doAct('close');const B=g.ev('BLD.board');const c=g.cam();c.x=1300+B.x;c.y=700+B.y-40;c.z=1.6;g.ev('follow=null')});await p.waitForTimeout(400);await p.screenshot({path:O+'/boardmap_'+tag+'.png'});
console.log(tag,JSON.stringify(r));await p.close()}
console.log('ERR',errs);await b.close()})();
