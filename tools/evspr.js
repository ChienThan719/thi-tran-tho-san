// Vẽ hình động quái sự kiện (Đợt BR): Người Tuyết Lạc, Lân Con Nghịch Ngợm, Thỏ Đèn Lồng.
// Hình tự vẽ bằng code (nguyên bản, không dùng tài nguyên ngoài). Mỗi khung 32×32, hàng 0 = đứng (4 khung), hàng 1 = tấn công (4 khung), quay mặt sang phải.
// Chạy: node tools/evspr.js [thư mục xem thử] → ghi khối SPR.m.snowman/lion/rabbit vào cuối game/sprites.js và khối PETX (thú cưng theo mùa, Đợt BW) vào cuối game/pets.js (thay khối cũ nếu có).
const fs=require('fs'),zlib=require('zlib'),path=require('path');
let FW=32,FH=32,COLS=4,ROWS=2;
function hex(c){const n=parseInt(c.slice(1),16);return[n>>16&255,n>>8&255,n&255,255]}
function frame(){const g=new Array(FW*FH).fill(null);const P={
 px(x,y,c){x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<FW&&y<FH)g[y*FW+x]=c},
 rect(x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)P.px(x+i,y+j,c)},
 ell(cx,cy,rx,ry,c,sh,hl){for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const dx=(x-cx)/(rx+.35),dy=(y-cy)/(ry+.35);if(dx*dx+dy*dy<=1){let col=c;if(sh&&dx+dy>.75)col=sh;if(hl&&dx+dy<-.95)col=hl;P.px(x,y,col)}}},
 line(x0,y0,x1,y1,c){x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;for(;;){P.px(x0,y0,c);if(x0==x1&&y0==y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}},
 g};return P}
// viền tối quanh hình
function outline(g,c='#1c1626'){const o=g.slice();for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){if(g[y*FW+x])continue;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X>=0&&Y>=0&&X<FW&&Y<FH&&g[Y*FW+X]&&g[Y*FW+X]!=='#ffffff00'){o[y*FW+x]=c;break}}}return o}

// ---------- Người Tuyết Lạc ----------
function snowman(P,f,atk){const W='#f4f8ff',Sh='#c3d3ea',Hl='#ffffff',b=atk?0:[0,1,1,0][f],sq=atk?0:[0,0,1,0][f];
 // tay que (sau thân)
 const arm=(x0,y0,x1,y1)=>{P.line(x0,y0,x1,y1,'#7a4a24');P.px(x1,y1-1,'#7a4a24')};
 arm(11,15+b,6,11+b);
 P.ell(16,24+b,8,6-sq*.5,W,Sh,Hl);P.ell(16,15+b,5.5,4.5,W,Sh,Hl);P.ell(16,8+b,4.5,4,W,Sh,Hl);
 // nút than
 P.px(16,14+b,'#2a2630');P.px(16,17+b,'#2a2630');P.px(16,22+b,'#2a2630');
 // mắt, mũi cà rốt
 const bl=!atk&&f==2;if(bl){P.px(14,7+b,'#2a2630');P.px(15,7+b,'#2a2630');P.px(17,7+b,'#2a2630');P.px(18,7+b,'#2a2630')}else{P.px(14,7+b,'#2a2630');P.px(18,7+b,'#2a2630')}
 P.px(19,9+b,'#f08a24');P.px(20,9+b,'#f08a24');P.px(21,9+b,'#d8681a');P.px(16,10+b,'#2a2630');P.px(17,10+b,'#2a2630');
 // khăn đỏ
 P.rect(12,11+b,9,2,'#d8262f');P.rect(12,12+b,9,1,'#a81c24');P.rect(13,13+b,2,4,'#d8262f');P.px(13,16+b,'#a81c24');P.px(14,16+b,'#a81c24');
 // mũ chóp đen + dải xanh
 P.rect(13,1+b,7,4,'#2c2838');P.rect(13,3+b,7,1,'#2f8f5a');P.rect(11,5+b,11,1,'#3a3548');P.px(14,1+b,'#4a4560');
 // tay phải + quả cầu tuyết
 if(!atk)arm(21,15+b,26,11+b-(f==1||f==2?1:0));
 else{const A=[[24,7],[25,5],[27,11],[27,13]][f];arm(21,14,A[0],A[1]);if(f<2)P.ell(A[0]+1,A[1]-2,2,2,W,Sh);else P.ell(A[0]+2+(f-2)*2,A[1]-1,2,2,W,Sh)}
}
// ---------- Lân Con Nghịch Ngợm ----------
function lion(P,f,atk){const R='#d8262f',Rd='#a81c24',G='#ffcf3f',Gd='#d9a21f',Wf='#fff4e0',b=atk?[0,-1,-2,-1][f]:[0,1,1,0][f],lx=atk?[0,2,3,1][f]:0,mo=atk?(f==1||f==2):f==3;
 // thân vải (phía sau, bên trái) với vảy vàng
 P.ell(9,18,8,6,R,Rd);for(const[x,y]of[[6,16],[10,15],[8,19],[12,19],[5,20]])P.px(x,y+(f%2),G);
 P.ell(3,15,2,2,G,Gd);P.px(1,13,Wf);P.px(2,12,Wf);// đuôi xù
 // 4 chân quần vàng
 const lg=atk?0:f%2;for(const[x,o]of[[4,lg],[8,-lg],[13,lg],[17,-lg]]){P.rect(x,24,2,4+o,G);P.rect(x,28+o,3,1,'#2a2630')}
 // đầu lân
 const hx=19+lx,hy=11+b;P.ell(hx,hy,8,7.5,R,Rd,'#ff5a4f');
 // bờm lông trắng dưới cằm
 for(let i=-6;i<=6;i+=2)P.rect(hx+i,hy+6,2,2+(i&2?1:0),Wf);
 // trán vàng + sừng
 P.ell(hx,hy-4,5,2.5,G,Gd);P.rect(hx-1,hy-10,2,3,G);P.px(hx,hy-11,'#fff');
 // mắt to
 const bl=!atk&&f==2;for(const ex of[hx-3,hx+3]){if(bl){P.rect(ex-1,hy-1,3,1,'#2a2630')}else{P.ell(ex,hy,2.2,2,'#ffffff');P.rect(ex,hy-1,2,2,'#2a2630');P.px(ex,hy-1,'#ffffff')}P.rect(ex-2,hy-3,5,1,G)}
 // mũi + miệng
 P.rect(hx+5,hy+1,3,2,G);if(mo){P.rect(hx-2,hy+3,7,3,'#5a0f18');P.rect(hx-2,hy+3,7,1,'#ffffff');P.px(hx+1,hy+5,'#ff7a8a')}else P.rect(hx-2,hy+3,7,1,Rd);
 // tai
 P.ell(hx-7,hy-5,2,2,G,Gd);P.ell(hx+6,hy-6,2,2,G,Gd);
}
// ---------- Thỏ Đèn Lồng ----------
function rabbit(P,f,atk){const W='#f7f4f2',Sh='#d6cdd2',Pk='#ffb3c1',b=atk?[0,-2,-4,-1][f]:0,ear=!atk&&f==2?1:0,sw=atk?[0,1,2,-1][f]:[0,1,0,-1][f];
 // thân
 P.ell(13,23+b,7.5,6,W,Sh);P.ell(6,25+b,2.5,2.5,'#ffffff',Sh);// đuôi bông
 // chân
 P.ell(10,29+b,3,1.4,W,Sh);P.ell(17,29+b,3,1.4,W,Sh);
 // đầu
 P.ell(17,14+b,5.5,5,W,Sh);
 // tai (một tai cụp nhẹ khi động đậy)
 P.rect(14,3+b+ear,2,8-ear,W);P.rect(15,4+b+ear,1,6-ear,Pk);P.rect(18,2+b,2,9,W);P.rect(19,3+b,1,7,Pk);P.px(14,3+b+ear,Sh);
 // mắt, má, mũi
 if(!atk&&f==2)P.rect(18,13+b,2,1,'#2a2630');else{P.px(19,13+b,'#2a2630');P.px(19,12+b,'#c0392b')}
 P.px(21,15+b,'#ff7a8a');P.px(17,16+b,Pk);P.px(18,16+b,Pk);
 // tay cầm que + đèn lồng
 P.ell(20,21+b,2,1.6,W,Sh);const tx=25+sw,ty=10+b;P.line(21,20+b,tx,ty,'#7a4a24');P.line(tx,ty,tx,ty+3,'#5a3a1a');
 const lx=tx,ly=ty+8;P.rect(lx-2,ly-5,5,1,'#c0392b');P.ell(lx,ly,3.5,4,'#ff8f2a','#d8681a');P.ell(lx,ly,1.5,2.2,'#ffe28a');P.rect(lx-2,ly+4,5,1,'#c0392b');P.px(lx,ly+5,'#ffcf3f');P.px(lx,ly+6,'#ffcf3f');
}
function sheet(fn){const W=FW*COLS,H=FH*ROWS,buf=Buffer.alloc(W*H*4);for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const P=frame();fn(P,c,r==1);const g=outline(P.g);for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){const v=g[y*FW+x];if(!v)continue;const[a,b2,cc,d]=hex(v),i=((r*FH+y)*W+c*FW+x)*4;buf[i]=a;buf[i+1]=b2;buf[i+2]=cc;buf[i+3]=d}}return png(W,H,buf)}
function png(w,h,rgba){const crcT=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;crcT[n]=c>>>0}const crc=b=>{let c=0xffffffff;for(const x of b)c=crcT[(c^x)&255]^(c>>>8);return(c^0xffffffff)>>>0};
 const ch=(t,d)=>{const l=Buffer.alloc(4);l.writeUInt32BE(d.length);const td=Buffer.concat([Buffer.from(t),d]),c=Buffer.alloc(4);c.writeUInt32BE(crc(td));return Buffer.concat([l,td,c])};
 const ih=Buffer.alloc(13);ih.writeUInt32BE(w,0);ih.writeUInt32BE(h,4);ih[8]=8;ih[9]=6;const raw=Buffer.alloc((w*4+1)*h);for(let y=0;y<h;y++){raw[y*(w*4+1)]=0;rgba.copy(raw,y*(w*4+1)+1,y*w*4,(y+1)*w*4)}
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch('IHDR',ih),ch('IDAT',zlib.deflateSync(raw,{level:9})),ch('IEND',Buffer.alloc(0))])}
const L=[['snowman',snowman,1.65,31],['lion',lion,1.65,30],['rabbit',rabbit,1.65,31]],out=process.argv[2];
const idle=[[0,0],[0,1],[0,2],[0,3]],atk=[[1,0],[1,1],[1,2],[1,3]];let js='// --- Quái sự kiện (Đợt BR, tự vẽ bằng tools/evspr.js) ---\n';
for(const[k,fn,sc,oy]of L){const b=sheet(fn);if(out)fs.writeFileSync(path.join(out,k+'.png'),b);js+=`SPR.m.${k}=${JSON.stringify({src:'data:image/png;base64,'+b.toString('base64'),fw:FW,fh:FH,idle,atk,sc,oy})};\n`}
js+='// --- hết quái sự kiện ---\n';
const F=path.join(__dirname,'../game/sprites.js');let s=fs.readFileSync(F,'utf8');const a=s.indexOf('// --- Quái sự kiện'),e=s.indexOf('// --- hết quái sự kiện ---\n');
if(a>=0&&e>a)s=s.slice(0,a)+js+s.slice(e+'// --- hết quái sự kiện ---\n'.length);else s=s.replace(/\n?$/,'\n')+js;fs.writeFileSync(F,s);console.log('sprites.js +',js.length,'ký tự');

// ---------- Thú cưng theo mùa (Đợt BW): khung 24×24, 4 khung đi, mỗi con một hàng ----------
function pen(P,f){const B='#23232e',Bh='#3a3a4a',Wb='#f4f6fb',O='#f29a2a',b=[0,1,0,1][f],l=[0,1,0,-1][f];
 P.rect(8+l,22,3,2,O);P.rect(13-l,22,3,2,O);P.ell(12,15+b,5.5,7,B,null,Bh);P.ell(13,16+b,3.5,5.2,Wb,'#d5dae6');
 P.ell(7,15+b+(f%2),1.4,3.5,B);P.ell(17,15+b-(f%2),1.2,3.2,B);P.px(14,10+b,'#ffffff');P.px(15,10+b,'#1a1a22');P.rect(16,11+b,3,1,O);P.px(17,12+b,'#d8681a');
 P.rect(8,12+b,9,1,'#d8262f');P.rect(8,13+b,2,3,'#d8262f');// khăn
 P.rect(9,5+b,6,2,'#d8262f');P.rect(10,3+b,4,2,'#d8262f');P.px(14,2+b,'#d8262f');P.rect(8,7+b,8,1,'#ffffff');P.px(15,1+b,'#ffffff')}// mũ Noel
function lxc(P,f){const C='#f0a040',Cd='#c97a24',Wt='#fff4e0',b=[0,1,0,1][f],l=[1,0,-1,0][f];
 for(const[x,o]of[[6,l],[9,-l],[13,l],[16,-l]])P.rect(x,20+Math.max(0,o),2,3-Math.max(0,o),Cd);
 P.ell(11,17+b,6.5,4,C,Cd);P.ell(12,19+b,3,1.8,Wt);for(const x of[8,11,14])P.rect(x,14+b,1,2,Cd);
 P.line(5,17+b,2,12+b+(f%2),C);P.px(2,11+b+(f%2),Cd);// đuôi
 P.ell(17,12+b,4.2,4,C,Cd);P.ell(18,14+b,2.4,1.6,Wt);P.line(14,9+b,15,6+b,C);P.line(15,6+b,16,9+b,C);P.line(18,8+b,20,5+b,C);P.line(20,5+b,21,9+b,C);P.px(15,8+b,'#ff9aa8');P.px(20,7+b,'#ff9aa8');
 P.px(19,11+b,'#2a2630');P.px(16,11+b,'#2a2630');P.px(18,13+b,'#ff7a8a');
 P.rect(14,15+b,5,1,'#d8262f');P.px(16,16+b,'#ffcf3f');// vòng cổ đỏ chuông vàng
 P.rect(20,13+b,4,5,'#d8262f');P.rect(21,15+b,2,1,'#ffcf3f')}// bao lì xì ngậm
function dth(P,f){const W='#f7f4f2',Sh='#d6cdd2',Pk='#ffb3c1',b=[0,-2,0,-1][f];
 P.ell(11,19+b,5.5,3.8,W,Sh);P.ell(6,19+b,1.6,1.6,'#ffffff',Sh);P.ell(9,22,2,1,W,Sh);P.ell(14,22,2,1,W,Sh);
 P.ell(15,14+b,3.8,3.4,W,Sh);P.rect(13,6+b,2,6,W);P.px(14,7+b,Pk);P.px(14,8+b,Pk);P.rect(16,5+b,2,7,W);P.px(17,6+b,Pk);P.px(17,7+b,Pk);P.px(17,8+b,Pk);
 P.px(17,13+b,'#2a2630');P.px(19,15+b,'#ff7a8a');P.px(16,15+b,Pk);
 const sx=[0,1,0,-1][f];P.line(12,15+b,8+sx,8+b,'#7a4a24');const lx=8+sx,ly=11+b;P.rect(lx-1,ly-3,3,1,'#c0392b');P.ell(lx,ly,2.3,2.6,'#ff8f2a','#d8681a');P.px(lx,ly,'#ffe28a');P.rect(lx-1,ly+3,3,1,'#c0392b')}
{FW=24;FH=24;const LP=[['pen',pen],['lxc',lxc],['dth',dth]],W=FW*4,H=(FH+1)*LP.length,buf=Buffer.alloc(W*H*4),f={};
 LP.forEach(([k,fn],ri)=>{const y0=ri*(FH+1);f[k]=[y0,FW,FH,4];for(let c=0;c<4;c++){const P=frame();fn(P,c);const g=outline(P.g);for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){const v=g[y*FW+x];if(!v)continue;const[a2,b2,c2,d2]=hex(v),i=((y0+y)*W+c*FW+x)*4;buf[i]=a2;buf[i+1]=b2;buf[i+2]=c2;buf[i+3]=d2}}});
 const b=png(W,H,buf);if(out)fs.writeFileSync(path.join(out,'petx.png'),b);
 const js2='// --- Thú cưng theo mùa (Đợt BW, tự vẽ bằng tools/evspr.js) ---\nwindow.PETX='+JSON.stringify({src:'data:image/png;base64,'+b.toString('base64'),f})+';\n// --- hết thú cưng theo mùa ---\n';
 const F2=path.join(__dirname,'../game/pets.js');let s2=fs.readFileSync(F2,'utf8');const a2=s2.indexOf('// --- Thú cưng theo mùa'),e2=s2.indexOf('// --- hết thú cưng theo mùa ---\n');
 if(a2>=0&&e2>a2)s2=s2.slice(0,a2)+js2+s2.slice(e2+'// --- hết thú cưng theo mùa ---\n'.length);else s2=s2.replace(/\n?$/,'\n')+js2;fs.writeFileSync(F2,s2);console.log('pets.js +',js2.length,'ký tự')}
