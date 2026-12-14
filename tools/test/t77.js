// Vũ khí bậc 6: rèn bằng 4 Lõi Boss cùng loại + gấp đôi nguyên liệu vũ khí bậc 5; công gấp đôi bậc 5; 20 dòng độc nhất (5 nghề × 4 loại lõi), giá trị theo phẩm chất (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={},E=s=>g.ev(s);S.gems=999;S.hall=5;g.doAct('sum','10');g.doAct('close');
 o.closed=!E('w6Open()');S.D=6;S.maxD=6;S.bl=S.bl||{};S.bl.smith=5;o.open=E('w6Open()');
 const give=c=>{for(const[k,n]of E('w6Rc')(c)){if(k.includes('|'))S.mat[k]=(S.mat[k]||0)+n;else S.it[k]=(S.it[k]||0)+n}};
 give(0);o.ok=E('w6Ok')(0);o.okOther=E('w6Ok')(1);const inv0=S.inv.length;const it=E('craft6')(0,'war');o.made=S.inv.length-inv0;o.cores=S.it.wc0;o.okAfter=E('w6Ok')(0);
 o.tier=it.tier;o.name=E('iname')(it);o.mainX=+(it.v/(E('MAIN').wpn[1][2]*Math.pow(2,5)*E('QL')[it.q][1])).toFixed(2);o.uIn=it.u>=20&&it.u<=40;
 // phẩm chất cao thì dòng mạnh: trung bình u theo q
 const byQ={};for(let i=0;i<600;i++){give(3);const x=E('craft6')(3,'ass');(byQ[x.q]=byQ[x.q]||[]).push(x.u)}o.uByQ=Object.fromEntries(Object.entries(byQ).map(([q,a])=>[q,+(a.reduce((s,v)=>s+v,0)/a.length).toFixed(1)]));o.uRange=Object.values(byQ).flat().every(v=>v>=5&&v<=10);
 S.inv=S.inv.slice(0,inv0+1);
 // chuẩn bị thợ săn
 let ci=0;const M=E('mons'),H=S.hunters,mk=(cls,c,u)=>{for(let i=M.length-1;i>=0;i--)if(M[i]._t)M.splice(i,1);const h=H[ci++%H.length];h.brn=null;h.shd=0;h.nxC=0;h.cls=cls;h.sk=[1,1,1];h.j2=null;h.j3=null;h.eq=h.eq||{};h.eq.wpn={id:9e5+Math.random(),slot:'wpn',cls,z:2,tier:6,q:2,v:1000,p:1,subs:[],wc:c,u};g.recalc(h);h.hp=h.mx.hp;h.dead=false;h.st='hunt';h.zone=0;h.sc=1;h.x=300;h.y=300;h.eva=0;h.inv=0;h.rs=null;return h};
 const mon=(x,y,hp)=>{const m={_t:1,z:0,mi:0,type:0,x,y,sz:1,hp:hp||1e9,mhp:hp||1e9,dm:{},def:0,atk:100,cd:9,anim:0,hit:0,face:1,wx:0,wy:0,wt:0,sw:10,sl:0,slp:0,tt:0};M.push(m);return m};
 const rnd=Math.random,fix=v=>{Math.random=()=>v},un=()=>{Math.random=rnd};
 const t={};
 {const h=mk('war',0,30);const a=E('atkE')(h);h.hp=h.mx.hp*.2;t.war0=+(E('atkE')(h)/a).toFixed(2)}
 {const h=mk('war',1,20),m=mon(320,300),m2=mon(330,310);fix(0);E('uqAtk')(h,m);un();t.war1=m2.hp<m2.mhp}
 {const h=mk('war',2,15);t.war2=+E('uCd')(h).toFixed(2)}
 {const h=mk('war',3,20),m=mon(320,300);E('uqAtk')(h,m);const d=m.brn&&m.brn.d,ex=E('atkE')(h)*.2;const hp=m.hp;E('burnT')(m,1.01);t.war3=Math.abs(d-ex)<1&&m.hp<hp}
 {const h=mk('kni',0,20),m=mon(320,300);h.eva=0;fix(.99);E('hurt')(h,m);un();t.kni0=m.hp<m.mhp}
 {const h=mk('kni',1,10),h2=mk('arc',-1,0);h2.x=h.x+40;t.kni1=+E('uqGuard')(h2).toFixed(2);h2.x=h.x+500;t.kni1far=E('uqGuard')(h2)}
 {const h=mk('kni',2,10),h2=mk('arc',-1,0);h2.x=h.x+50;h2.hp=h2.mx.hp*.5;E('uqTick')(h,10.1);t.kni2=+(h2.hp/h2.mx.hp).toFixed(2)}
 {const h=mk('kni',3,20),m=mon(320,300);fix(.99);E('hurt')(h,m);un();t.kni3=!!m.brn&&Math.abs(m.brn.d-h.def*.2)<1}
 {const h=mk('arc',0,25),m=mon(320,300),m2=mon(360,300);fix(0);E('uqAtk')(h,m);un();t.arc0=m2.hp<m2.mhp}
 {const h=mk('arc',1,15);t.arc1=+E('uDrop')(h).toFixed(2)}
 {const h=mk('arc',2,60),m=mon(320,300);h.tgt=m;const L=E('lat').length;E('uqTick')(h,8.1);t.arc2=E('lat').length-L}
 {const h=mk('arc',3,20),m=mon(320,300),m2=mon(350,300);fix(0);E('uqAtk')(h,m);un();t.arc3=m2.hp<m2.mhp}
 {const h=mk('mag',0,20);E('uqTick')(h,0.1);t.mag0=Math.round(h.shd/h.mx.hp*100);const m=mon(320,300);m.atk=1;const hp=h.hp;fix(.99);E('hurt')(h,m);un();t.mag0abs=h.hp==hp&&h.shd<h.mx.hp*.2}
 {const h=mk('mag',1,20),m=mon(320,300,1000);m.hp=500;t.mag1=+E('uqM')(h,m).toFixed(2)}
 {const h=mk('mag',2,20),m=mon(320,300);const L=E('lat').length;fix(0);E('uqHit')(h,m,false,1,0);un();t.mag2=E('lat').length-L}
 {const h=mk('mag',3,15),m=mon(320,300);E('uqHit')(h,m,false,1,0);t.mag3=!!m.brn}
 {const h=mk('ass',0,15);const e=h.eva;h.eq.wpn.wc=-1;g.recalc(h);const e0=h.eva;h.eq.wpn.wc=0;g.recalc(h);t.ass0eva=+(h.eva-e0).toFixed(1);const m=mon(320,300);h.eva=100;E('hurt')(h,m);t.ass0next=E('uqC')(h,m)===true&&!h.nxC}
 {const h=mk('ass',1,30),m=mon(320,300,1000);m.hp=200;t.ass1=+E('uqM')(h,m).toFixed(2);m.hp=900;t.ass1hi=E('uqM')(h,m)}
 {const h=mk('ass',2,80),m=mon(320,300);t.ass2=E('uqC')(h,m)&&E('uqCd')(h,m)==80;m.dm[h.id]=5;t.ass2after=!E('uqC')(h,m)}
 {const h=mk('ass',3,8),m=mon(320,300);for(let i=0;i<5;i++)E('uqHit')(h,m,true,1,0);t.ass3=m.brn.k}
 o.fx=t;
 for(let i=M.length-1;i>=0;i--)if(M[i]._t)M.splice(i,1);
 // bảng chế tạo
 {const x=S.inv[inv0];const q0=x.q;E('qrSet')(x,null,4);o.qReroll=x.u>=E('UQ').war[0][1]+(E('UQ').war[0][2]-E('UQ').war[0][1])*.8-0.5;E('qrSet')(x,null,q0)}
 S.it.wc2=4;give(2);S.it.wc2=4;
 return o});
await p.evaluate(()=>{const g=__game;g.doAct('forge');g.doAct('fcat','wpn');g.doAct('ftier','6')});await p.waitForTimeout(500);await p.screenshot({path:O+'/w6_'+tag+'.png'});
await p.evaluate(()=>{const g=__game,S=g.S;const it=S.inv.find(x=>x.wc!=null);g.doAct('cclose');g.doAct('idet',String(it.id))});await p.waitForTimeout(400);await p.screenshot({path:O+'/w6item_'+tag+'.png'});
console.log(tag,JSON.stringify(r));await p.close()}
console.log('ERR',errs);await b.close()})();
