// ==== pixel background (LPC) ====
const ES=.85;let BAI=null;
function bgaReady(cb){if(!BAI){BAI=new Image();BAI.src=BGA.src}if(BAI.complete)cb();else BAI.onload=cb}
function spr(g,n,x,y,k,ax,ay,flip){const r=BGA.r[n];if(!r)return;k=k||ES;ax=ax==null?.5:ax;ay=ay==null?1:ay;
 if(flip){g.save();g.translate(x,y);g.scale(-1,1);g.drawImage(BAI,r[0],r[1],r[2],r[3],-r[2]*k*ax,-r[3]*k*ay,r[2]*k,r[3]*k);g.restore()}
 else g.drawImage(BAI,r[0],r[1],r[2],r[3],x-r[2]*k*ax,y-r[3]*k*ay,r[2]*k,r[3]*k)}
function sprH(n){const r=BGA.r[n];return r?r[3]*ES:0}
function buildPix(g,sc,w,h,r,W){
 const RR=(a,b)=>a+r()*(b-a),pick=a=>a[Math.floor(r()*a.length)];g.imageSmoothingEnabled=false;
 const fill=(n,x0,y0,x1,y1)=>{const t=32*ES;for(let y=y0;y<y1;y+=t)for(let x=x0;x<x1;x+=t)spr(g,'f_'+n,x,y,ES,0,0)};
 const blob=(n,x,y,s)=>spr(g,'x_'+n,x,y,(s||1)*ES,.5,.5);
 const blobs=(n,cnt,x0,y0,x1,y1,s0,s1,ok)=>{for(let i=0;i<cnt;i++){const x=RR(x0,x1),y=RR(y0,y1);if(ok&&!ok(x,y))continue;blob(n,x,y,RR(s0||1,s1||1))}};
 const patch=(n,x,y,rx,ry)=>{const c=Math.max(3,Math.round(rx*ry/900));for(let i=0;i<c;i++){const a=r()*6.28,q=Math.sqrt(r());blob(n,x+Math.cos(a)*rx*q,y+Math.sin(a)*ry*q,RR(.9,1.3))}};
 const road=(n,a,b,wd)=>{const L=Math.hypot(b.x-a.x,b.y-a.y);for(let s=0;s<=L;s+=22){const t=s/L;blob(n,a.x+(b.x-a.x)*t+RR(-4,4),a.y+(b.y-a.y)*t+RR(-4,4),wd||1)}};
 const segD=(x,y,a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy,t=Math.max(0,Math.min(1,((x-a.x)*dx+(y-a.y)*dy)/l));return Math.hypot(x-a.x-t*dx,y-a.y-t*dy)};
 const items=[];const put=(n,x,y,k,fl)=>items.push([y,()=>spr(g,n,x,y,k,.5,1,fl)]);const flush=()=>{items.sort((a,b)=>a[0]-b[0]).forEach(e=>e[1]());items.length=0};
 if(sc==0){const[X0,Y0,X1,Y1]=W.TWALL,F=W.FOUNT,TG=W.TG,BLD=W.BLD;
  fill('Dirt_Dark',0,0,w,h);blobs('Grass_Dead',26,0,0,w,h,1,1.4);blobs('Mud_Brown',30,0,0,w,h,1,1.5);blobs('Earth_Cracked',14,0,0,w,h);
  fill('Dirt_Brown',X0,Y0,X1,Y1);blobs('Dirt_Dark',30,X0,Y0,X1,Y1,1,1.5);blobs('Grass_Dead',16,X0,Y0,X1,Y1);blobs('Dirt_Roots',10,X0,Y0,X1,Y1);blobs('Mudstone_Brown',10,X0,Y0,X1,Y1);
  const segs=[];for(const k in BLD)segs.push([F,W.door(k)]);segs.push([F,{x:w,y:TG.y}]);
  for(const[a,b]of segs)road('Gravel_1',a,b,1.05);
  patch('Stone_Tan',F.x,F.y,150,84);patch('Gravel_1',F.x,F.y,165,95);patch('Stone_Tan',F.x,F.y,130,70);
  const ok=(x,y,d)=>{if(Math.hypot((x-F.x)/190,(y-F.y)/115)<1)return false;for(const k in BLD)if(Math.abs(x-BLD[k].x)<d+70&&y>BLD[k].y-d-60&&y<BLD[k].y+d+50)return false;for(const[a,b]of segs)if(segD(x,y,a,b)<d+14)return false;return true};
  // town decor
  for(let i=0;i<300;i++){const x=RR(X0+30,X1-30),y=RR(Y0+40,Y1-20);if(!ok(x,y,26))continue;const t=r();
   if(t<.10)put(pick(['td0','td2','td3','td5','td8']),x,y,ES*RR(.75,.9),r()<.5);else if(t<.16)put(pick(['ta0','ta1','ta3']),x,y,ES*.8,r()<.5);else if(t<.26)put(pick(['bd0','bd1','bg0']),x,y,ES*.9);else if(t<.31)put(pick(['stone1','stone2','rock1']),x,y,ES);else if(t<.34)put(pick(['grave3','grave4','cross']),x,y,ES*.9);else if(t<.37)put(pick(['barrels','crate','stump','wood']),x,y,ES)}
  for(const[dx,dy]of[[-185,-30],[185,-30],[-185,40],[185,40]])put('lamp',F.x+dx,F.y+dy+4,ES);
  // outside ring: dead forest
  for(let i=0;i<420;i++){const x=RR(-20,w+20),y=RR(-10,h+60);if(x>X0-30&&x<X1+30&&y>Y0-30&&y<Y1+40)continue;if(x>X1-10&&Math.abs(y-TG.y)<70)continue;const t=r();
   put(t<.55?pick(['td0','td1','td2','td3','td4','td5','td6','td7','td8','td9']):t<.75?pick(['ta0','ta1','ta2','ta3']):t<.85?pick(['bd0','bd1']):pick(['stone1','stone2','rock1','grave2']),x,y,ES*RR(.8,1),r()<.5)}
  flush();
  // broken wall
  const wt='#7d7a72',wf='#57544e',wd='#3d3a35',T=22,FH=16;
  const hw=(x0,x1,y)=>{let x=x0;while(x<x1){const seg=RR(90,220),gap=r()<.35?RR(18,40):0,e=Math.min(x1,x+seg);g.fillStyle=wf;g.fillRect(x,y+T/2,e-x,FH);g.fillStyle=wt;g.fillRect(x,y-T/2,e-x,T);g.fillStyle=wd;for(let xx=x;xx<e;xx+=24)g.fillRect(xx,y+T/2,2,FH);g.fillStyle='#8f8b82';for(let xx=x+4;xx<e-8;xx+=18)if(r()<.7)g.fillRect(xx,y-T/2-RR(3,7),10,7);
    if(gap){for(let j=0;j<4;j++)spr(g,pick(['stone1','stone2','rock1']),e+gap*RR(.1,.9),y+RR(-6,14),ES*RR(.6,.9))}x=e+gap}};
  const vw=(x,y0,y1)=>{let y=y0;while(y<y1){const seg=RR(90,200),gap=r()<.3?RR(18,36):0,e=Math.min(y1,y+seg);g.fillStyle=wf;g.fillRect(x-T/2,e,T,FH*.5);g.fillStyle=wt;g.fillRect(x-T/2,y,T,e-y);g.fillStyle=wd;g.fillRect(x+T/2-3,y,3,e-y);g.fillStyle='#8f8b82';for(let yy=y+6;yy<e-6;yy+=18)if(r()<.7)g.fillRect(x-T/2-5,yy,7,10);
    if(gap){for(let j=0;j<3;j++)spr(g,pick(['stone1','stone2','rock1']),x+RR(-14,14),e+gap*RR(.2,1),ES*RR(.6,.9))}y=e+gap}};
  hw(X0-T/2,X1+T/2,Y0);vw(X0,Y0,Y1);vw(X1,Y0,TG.y-60);vw(X1,TG.y+60,Y1);hw(X0-T/2,X1+T/2,Y1);
  for(const s of[-1,1]){const y=TG.y+s*62;g.fillStyle='#0004';g.fillRect(X1-22,y+22,48,10);g.fillStyle=wf;g.fillRect(X1-22,y-6,44,30);g.fillStyle=wt;g.fillRect(X1-22,y-30,44,26);g.fillStyle='#8f8b82';for(let i=0;i<4;i++)g.fillRect(X1-22+i*12,y-38,8,9);spr(g,'banner',X1,y+6,ES*.8)}
 }else if(sc<4){const zi=sc-1;
  const P=[];let px=0,py=W.ZE.y;for(let i=0;i<14;i++){P.push({x:px,y:py});px+=RR(80,110);py=Math.max(140,Math.min(h-140,py+RR(-70,70)))}
  const onP=(x,y,d)=>P.some((p,i)=>i&&segD(x,y,P[i-1],p)<d),cl=(x,y)=>Math.hypot((x-w*.56)/(w*.4),(y-h*.52)/(h*.38))<1;
  const ZB=[['Grass_Dark',['Grass',10],['Dirt_Roots',16],['Mud_Brown',10],'Dirt_Brown'],['Mud_Brown',['Dirt_Dark',34],['Grass_Dead',12],['Mudstone_Brown',8],'Mudstone_Brown'],['Rock_Black',['Rock_Dark',40],['Dirt_Dark',14],['Hole_Black',3],'Mudstone_Gray']][zi];
  fill(ZB[0],0,0,w,h);for(let j=1;j<4;j++)blobs(ZB[j][0],ZB[j][1],0,0,w,h,1,1.6);
  if(zi==0){blobs('Grass_Dead',10,0,0,w,h)}
  if(zi==1){for(let i=0;i<16;i++){const x=RR(60,w-40),y=RR(60,h-40);if(onP(x,y,90))continue;patch('Water_Green',x,y,RR(30,60),RR(16,30))}}
  if(zi==2){for(let i=0;i<11;i++){const x=RR(60,w-40),y=RR(80,h-40);if(onP(x,y,90))continue;patch('Lava',x,y,RR(24,50),RR(14,26))}blobs('Hole_Black',6,0,0,w,h,1,1,(x,y)=>!onP(x,y,70)&&!cl(x,y))}
  for(let i=1;i<P.length;i++)road(ZB[4],P[i-1],P[i],1.15);
  const T0=[['tg0','tg1','tg2','tg3','ta0','ta1','ta2','td3'],['td0','td1','td2','td3','td4','td5','td6','td7','td8','td9'],['tb0','tb2','tb5','tb7']][zi],
   B0=[['bg0','bg1','bd0'],['skel','stone1','stone2','td9'],['stone1','stone2','rock1']][zi],
   D0=[['stone1','stone2','pillar','rock1','cart'],['grave1','grave2','grave3','grave4','cross','tomb','coffin','skel','angel'],['rock1','stone1','stone2','skel','obelisk']][zi];
  for(let i=0;i<(zi==2?340:380);i++){const x=RR(-20,w+20),y=RR(-10,h+60);if(onP(x,y,34))continue;const t=r(),inC=cl(x,y);
   if(t<(inC?.03:.28))put(pick(T0),x,y,ES*RR(.75,1),r()<.5);else if(t<.40)put(pick(B0),x,y,ES*RR(.8,1));else if(t<(inC?.44:.46))put(pick(D0),x,y,ES*RR(.85,1),r()<.5)}
  flush();
  if(zi==2){g.save();for(let i=0;i<16;i++){let x=RR(40,w-60),y=RR(60,h-40);if(onP(x,y,40))continue;g.strokeStyle='#ff8a3d';g.lineWidth=2;g.shadowColor='#ff6a00';g.shadowBlur=8;g.beginPath();g.moveTo(x,y);for(let s=0;s<5;s++){x+=8+r()*14;y+=r()*16-8;g.lineTo(x,y)}g.stroke()}g.restore()}
  // sign
  spr(g,'banner',70,W.ZE.y-12,ES*.9);g.fillStyle='#3b2a1ee6';g.fillRect(36,W.ZE.y-74,72,18);g.fillStyle='#fff3d6';g.font='800 12px Nunito,sans-serif';g.fillText('Thị trấn',48,W.ZE.y-61);
 }else{fill('Rock_Black',0,0,w,h);blobs('Rock_Dark',40,0,0,w,h,1,1.6);blobs('Water_Purple',14,0,0,w,h,1,1.5,(x,y)=>Math.hypot((x-w/2)/380,(y-h*.55)/230)>1);blobs('Hole_Black',8,0,0,w,h,1,1.3,(x,y)=>Math.hypot((x-w/2)/380,(y-h*.55)/230)>1);
  patch('Mudstone_Gray',w/2,h*.55,300,130);patch('Rock_Gray',w/2,h*.55,250,104);
  g.save();g.globalAlpha=.55;g.fillStyle='#1a0f2a';g.fillRect(0,0,w,h);g.restore();
  {const cx=w/2,cy=h*.55;g.save();g.shadowColor='#9fd0ff';g.shadowBlur=14;g.strokeStyle='#bfe4ff';g.lineWidth=4;g.beginPath();g.ellipse(cx,cy,210,88,0,0,7);g.stroke();g.beginPath();for(let i=0;i<=5;i++){const a=-Math.PI/2+i*4*Math.PI/5;i?g.lineTo(cx+Math.cos(a)*205,cy+Math.sin(a)*86):g.moveTo(cx+Math.cos(a)*205,cy+Math.sin(a)*86)}g.stroke();g.restore()}
  g.strokeStyle='#9b6bd6';g.lineWidth=3;g.beginPath();g.ellipse(w/2,h*.55,250,106,0,0,7);g.stroke();
  for(let i=0;i<10;i++){const a=i/10*6.28;put(i%2?'obelisk':'pillar',w/2+Math.cos(a)*310,h*.55+Math.sin(a)*140+20,ES)}
  for(let i=0;i<70;i++){const x=RR(-20,w+20),y=RR(0,h+40);if(Math.hypot((x-w/2)/380,(y-h*.55)/200)<1)continue;put(pick(['crys','gargoyle','td7','tb7','tb5','skel','arch','stone1','stone2','tomb','angel']),x,y,ES*RR(.8,1),r()<.5)}
  flush();
 }
}
// building sprite for town
function drawPixB(g,k,b,T){
 const F=BGA.fx&&BGA.fx[k],r=BGA.r['b_'+k];
 if(F&&r){const s=ES*.92,X=b.x,Y=b.y+24;g.imageSmoothingEnabled=false;
  g.drawImage(BAI,r[0],r[1],r[2],r[3],X-F.a[0]*s,Y-F.a[1]*s,r[2]*s,r[3]*s);
  if(F.glow){g.save();g.globalCompositeOperation='lighter';for(const[x,y,w,h]of F.glow){g.globalAlpha=.22+.12*Math.sin(T*2.3+x*.7)+.06*Math.sin(T*9+y);g.fillStyle='#ffb347';g.fillRect(X+x*s,Y+y*s,w*s,h*s)}g.restore()}
  if(F.fire)for(const[x,y,kk]of F.fire)spr(g,'fire'+(Math.floor(T*8+x)%5+5)%5,X+x*s,Y-y*s+2,ES*kk);
  if(F.smoke)for(const[x,y,c]of F.smoke){const col=c=='p'?'120,220,120':c=='d'?'52,48,46':'150,144,138';for(let i=0;i<6;i++){const p=(T*.3+i/6)%1;g.fillStyle=`rgba(${col},${.45*(1-p)})`;g.beginPath();g.arc(X+x*s+Math.sin(T*1.3+i*2)*3*p+p*10,Y+y*s-p*46,2.5+p*7,0,7);g.fill()}}
  if(F.flag)for(const[x,y,c]of F.flag){const px=X+x*s,py=Y+y*s;g.strokeStyle='#3b2a1e';g.lineWidth=1.5;g.beginPath();g.moveTo(px,py+2);g.lineTo(px,py-18);g.stroke();g.fillStyle=c;g.beginPath();g.moveTo(px,py-18);for(let i=0;i<=6;i++){const u=i/6;g.lineTo(px+u*16,py-18+Math.sin(T*5-u*4)*2*u)}for(let i=6;i>=0;i--){const u=i/6;g.lineTo(px+u*16,py-10+Math.sin(T*5-u*4)*2*u)}g.fill()}
  return}
 if(k=='tree'){spr(g,'tworld',b.x,b.y+30,ES*.62)}
 if(k=='train'){spr(g,'target',b.x-34,b.y+14,ES);spr(g,'target2',b.x+30,b.y+20,ES);spr(g,'hay',b.x,b.y+24,ES*.55);spr(g,'stump',b.x+60,b.y+22,ES)}
 if(k=='altar'){spr(g,'tomb',b.x,b.y+22,ES*.9);spr(g,'crys',b.x,b.y-2,ES*.9)}
}
function drawWell(g,F,T){spr(g,'well',F.x,F.y+22,ES*1.05)}
