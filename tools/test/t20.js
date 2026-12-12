const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:900,height:600}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(600);
await p.evaluate(()=>{const g=__game;g.S.hall=6;g.S.gems=9999;for(let i=0;i<8;i++)g.doAct('sum','1');g.doAct('close');g.S.D=6;g.S.maxD=6;for(let i=0;i<20*60;i++)g.tick(0.05);
 // place all monster types in zone 2 view (scene 2)
 const S=g.S;g.mons.length=0;});
await p.evaluate(()=>{const g=__game;g.setScene(2);const c=g.cam(2);c.x=600;c.y=380;c.z=1.5});
// inject monsters directly
await p.evaluate(()=>{const g=__game,ms=g.mons;const sp=[['slime',0],['flower',0],['worm',1],['ghost',1],['beetle',2],['golem',2]];sp.forEach(([s,z],i)=>{for(let t=0;t<3;t++)ms.push({z:1,mi:0,type:t,name:s,c:'#fff',s,x:400+i*80,y:260+t*110,mhp:100,hp:80,atk:1,def:1,cd:99,wx:0,wy:0,wt:99,aggro:null,sz:[1,1.4,2][t],anim:i,hit:0,face:1,dm:{},tt:0,tb:null,sw:99,sl:0,slp:0})})});
await p.waitForTimeout(400);await p.screenshot({path:'px_m.png'});
await p.evaluate(()=>{const g=__game;g.mons.length=0;g.doAct('bcall');for(let i=0;i<20*70;i++)g.tick(0.05);g.setScene(4);const c=g.cam(4);c.x=500;c.y=330;c.z=1.4});await p.waitForTimeout(400);await p.screenshot({path:'px_b.png'});
console.log(errs);await b.close()})();
