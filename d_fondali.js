/* ==== FONDALI: titolo, carta nautica, dodici porti, cabina ==== */
const cieloSera=(ctx,h,cols)=>{const g=ctx.createLinearGradient(0,0,0,h);cols.forEach(([k,c])=>g.addColorStop(k,c));ctx.fillStyle=g;ctx.fillRect(0,0,W,h);};
function sole(ctx,x,y,r,t,cols=['#fff2b8','#ffb347']){const g=ctx.createRadialGradient(x,y,r*.4,x,y,r*4.2);g.addColorStop(0,'rgba(255,214,120,.55)');g.addColorStop(1,'rgba(255,150,70,0)');ctx.fillStyle=g;ctx.fillRect(x-r*4.3,y-r*4.3,r*8.6,r*8.6);const q=ctx.createLinearGradient(0,y-r,0,y+r);q.addColorStop(0,cols[0]);q.addColorStop(1,cols[1]);ctx.fillStyle=q;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();}
/* nuvole a strati, illuminate da sotto */
function nuvole(ctx,t,n,y0,dy,chiara,scura){for(let i=0;i<n;i++){const w=130+(i*73%150),x=((i*263+t*(3+i%4*2))%(W+700))-350,y=y0+(i*47%dy);for(const[c,o]of[[chiara,5],[scura,0]]){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y+o,w,9+i%3*4,0,0,TAU);ctx.ellipse(x+w*.35,y-9+o,w*.5,11,0,0,TAU);ctx.ellipse(x-w*.4,y-6+o,w*.38,8,0,0,TAU);ctx.fill();}}}

drawTitle=function(ctx,t){
  cieloSera(ctx,440,[[0,'#241042'],[.38,'#7a1f5c'],[.7,'#e2563a'],[.92,'#ffb347'],[1,'#ffd98a']]);
  ctx.fillStyle='#ffe9c0';for(let i=0;i<46;i++){ctx.globalAlpha=.2+.35*Math.abs(Math.sin(t*.7+i));ctx.fillRect((i*173)%W,(i*67)%150,1.6,1.6);}ctx.globalAlpha=1;
  const sx=930;sole(ctx,sx,404,84,t);nuvole(ctx,t,9,120,230,'rgba(255,170,90,.38)','rgba(92,24,72,.5)');
  /* isole lontane */
  ctx.fillStyle='#8a2f4e';ctx.beginPath();ctx.moveTo(1010,432);[[1060,404],[1110,392],[1150,366],[1190,384],[1240,372],[1290,398],[1290,432]].forEach(p=>ctx.lineTo(...p));ctx.fill();
  ctx.fillStyle='#5e1f45';ctx.beginPath();ctx.moveTo(0,434);[[0,352],[60,330],[120,346],[190,318],[260,352],[340,376],[420,404],[520,434]].forEach(p=>ctx.lineTo(...p));ctx.fill();
  MARE=['#c2573f','#0a2f3f'];seaBand(ctx,430,t,'rgba(255,214,150,.20)',[{x:sx,w:120,c:'#ffd27a',a:.8},{x:sx,w:44,c:'#fff0bd',a:.7},{x:200,w:9,c:'#ffb52e'}]);MARE=['#17898a','#07343f'];
  gabbiani(ctx,t,6,'rgba(40,10,30,.75)',150,150);
  veliero(ctx,900,548,1.02,t,{scafo:'#1c0a14',vela:'#4a1830',luce:'#ff8a42'});
  /* riflesso e schiuma sotto lo scafo */
  ctx.fillStyle='rgba(20,8,20,.5)';ctx.beginPath();ctx.ellipse(900,562,176,13,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba(255,220,170,.4)';ctx.lineWidth=2;for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(900,562+i*7,165+i*22+Math.sin(t+i)*6,7+i*3,0,0,Math.PI);ctx.stroke();}
  /* riva in primo piano: palme, forziere e il pappagallo che sa troppo */
  ctx.fillStyle='#14070f';ctx.beginPath();ctx.moveTo(0,H);ctx.lineTo(0,610);ctx.bezierCurveTo(180,640,320,672,520,690);ctx.bezierCurveTo(760,712,960,668,1110,640);ctx.bezierCurveTo(1190,626,1250,610,1280,604);ctx.lineTo(1280,H);ctx.fill();
  palma(ctx,1236,626,330,-.2,'#14070f',t);palma(ctx,1180,640,220,.24,'#14070f',t+2);palma(ctx,26,626,300,.12,'#14070f',t+1);
  ctx.fillStyle='#14070f';ctx.fillRect(1064,600,9,64);ctx.fillRect(1040,598,58,8);pappagallo(ctx,1066,574,.92,t,Math.max(0,Math.sin(t*3))*(t%9<2?1:0));
  if(t%9<2.2){ctx.fillStyle='rgba(248,234,208,.95)';ctx.beginPath();ctx.roundRect(960,508,92,34,10);ctx.moveTo(1040,540);ctx.lineTo(1056,552);ctx.lineTo(1024,540);ctx.fill();ctx.fillStyle='#3a1a10';ctx.font='400 22px "Bodoni Moda"';ctx.textAlign='center';ctx.fillText('Arrrrr!',1006,532);ctx.textAlign='left';}
  drops(ctx,t,70,.2);vignette(ctx,.5);
};

/* ---- carta nautica ---- */
buildMap=function(){
  const cv=document.createElement('canvas');cv.width=W*1.5;cv.height=H*1.5;const c=cv.getContext('2d'),r=new RNG(1560);c.scale(1.5,1.5);
  const g=c.createRadialGradient(640,340,80,640,360,820);g.addColorStop(0,'#cfd8b0');g.addColorStop(.6,'#b9c79c');g.addColorStop(1,'#a58f5c');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(let i=0;i<46;i++){const x=r.range(0,W),y=r.range(0,H),s=r.range(20,110),q=c.createRadialGradient(x,y,2,x,y,s);q.addColorStop(0,`rgba(130,84,36,${r.range(.03,.10)})`);q.addColorStop(1,'rgba(130,84,36,0)');c.fillStyle=q;c.fillRect(x-s,y-s,s*2,s*2);}
  /* linee di rombo */
  const rx=MX(-71.6),ry=MY(14.7);c.strokeStyle='rgba(120,60,30,.16)';c.lineWidth=1;for(let i=0;i<32;i++){const a=i/32*TAU;c.beginPath();c.moveTo(rx,ry);c.lineTo(rx+Math.cos(a)*1500,ry+Math.sin(a)*1500);c.stroke();}
  const p=new Path2D();for(const[,a]of COAST){for(let i=0;i<a.length;i+=2){const x=MX(a[i]/100),y=MY(a[i+1]/100);i?p.lineTo(x,y):p.moveTo(x,y);}p.closePath();}
  c.lineJoin='round';for(const[w,s]of[[34,'rgba(40,120,120,.10)'],[20,'rgba(40,120,120,.14)'],[9,'rgba(40,110,110,.22)']]){c.strokeStyle=s;c.lineWidth=w;c.stroke(p);}
  c.save();c.shadowColor='rgba(70,30,10,.5)';c.shadowBlur=10;c.shadowOffsetY=4;c.fillStyle='#e6c27e';c.fill(p,'evenodd');c.restore();
  c.save();c.clip(p,'evenodd');const l=c.createLinearGradient(0,0,0,H);l.addColorStop(0,'#e9c986');l.addColorStop(1,'#d8a65c');c.fillStyle=l;c.fillRect(0,0,W,H);
  /* monti e palmette disegnati a penna */
  for(let i=0;i<230;i++){const x=r.range(0,W),y=r.range(0,H);c.strokeStyle='rgba(100,52,22,.5)';c.fillStyle='rgba(120,70,30,.18)';c.lineWidth=1.2;if(r.chance(.55)){const s=r.range(6,13);c.beginPath();c.moveTo(x-s,y);c.lineTo(x,y-s*1.2);c.lineTo(x+s,y);c.stroke();c.beginPath();c.moveTo(x,y-s*1.2);c.lineTo(x+s,y);c.lineTo(x+s*.2,y);c.fill();}else{c.beginPath();c.moveTo(x,y);c.lineTo(x+1.5,y-9);for(let k=-2;k<=2;k++){c.moveTo(x+1.5,y-9);c.quadraticCurveTo(x+1.5+k*3,y-12,x+1.5+k*4,y-7+Math.abs(k));}c.stroke();}}
  c.restore();c.strokeStyle='#6e3a1c';c.lineWidth=1.7;c.stroke(p);
  /* rosa dei venti */
  for(let i=0;i<16;i++){const a=i/16*TAU-Math.PI/2,L=i%4===0?52:i%2===0?36:22,b=.2;c.fillStyle=i===10?'#c93a2a':i%2?'#8a5226':'#3a1a10';c.beginPath();c.moveTo(rx,ry);c.lineTo(rx+Math.cos(a-b)*L*.32,ry+Math.sin(a-b)*L*.32);c.lineTo(rx+Math.cos(a)*L,ry+Math.sin(a)*L);c.fill();c.globalAlpha=.55;c.beginPath();c.moveTo(rx,ry);c.lineTo(rx+Math.cos(a+b)*L*.32,ry+Math.sin(a+b)*L*.32);c.lineTo(rx+Math.cos(a)*L,ry+Math.sin(a)*L);c.fill();c.globalAlpha=1;}
  c.strokeStyle='#6e3a1c';c.lineWidth=1.5;c.beginPath();c.arc(rx,ry,57,0,TAU);c.stroke();
  /* mostro marino nell'Atlantico */
  c.save();c.translate(MX(-64.6),MY(24.6));c.strokeStyle='#2f6a62';c.fillStyle='#5f9a86';c.lineWidth=2;for(const[x,s]of[[0,26],[52,20],[96,14]]){c.beginPath();c.moveTo(x-s,0);c.bezierCurveTo(x-s,-s*1.9,x+s,-s*1.9,x+s,0);c.lineTo(x+s*.45,0);c.bezierCurveTo(x+s*.4,-s*.95,x-s*.4,-s*.95,x-s*.45,0);c.closePath();c.fill();c.stroke();}
  c.beginPath();c.moveTo(-34,0);c.bezierCurveTo(-34,-30,-46,-52,-66,-52);c.quadraticCurveTo(-92,-52,-96,-38);c.lineTo(-76,-36);c.lineTo(-94,-29);c.quadraticCurveTo(-60,-22,-54,0);c.closePath();c.fill();c.stroke();c.fillStyle='#3a1a10';c.beginPath();c.arc(-72,-44,3,0,TAU);c.fill();c.strokeStyle='rgba(47,106,98,.6)';for(let i=0;i<5;i++){c.beginPath();c.arc(-60+i*42,5,13,Math.PI*1.15,Math.PI*1.85);c.stroke();}c.restore();
  veliero(c,MX(-92.6),MY(25.1),.24,0,{scafo:'#5a2c14',vela:'#efdcae',luce:'#fff3cf',bandiera:'#3a1a10',teschio:'#5a2c14',finestre:'#e6c27e'});
  c.textAlign='center';const T=(s,lo,la,a=0,z=26)=>{c.save();c.translate(MX(lo),MY(la));c.rotate(a);c.font=`400 ${z}px "Bodoni Moda",serif`;c.fillStyle='rgba(90,40,18,.72)';c.fillText(s,0,0);c.restore();};
  T(tx('scenery.buildMap.1'),-79.5,14.2,.04,34);T(tx('scenery.buildMap.2'),-90.6,23.4,0,28);T(tx('scenery.buildMap.3'),-70.4,25.8,0,30);T(tx('scenery.buildMap.4'),-59.9,15.2,1.35,16);T(tx('scenery.buildMap.5'),-68.4,8.6,0,24);T(tx('scenery.buildMap.6'),-91,9.6,0,24);T(tx('scenery.buildMap.7'),-75.4,24.6,.6,15);
  /* bordo della carta */
  c.strokeStyle='#6e3a1c';c.lineWidth=2;c.strokeRect(10,10,W-20,H-20);c.lineWidth=6;c.setLineDash([26,26]);c.strokeRect(16,16,W-32,H-32);c.setLineDash([]);
  const v=c.createRadialGradient(640,360,360,640,360,860);v.addColorStop(0,'rgba(60,25,8,0)');v.addColorStop(1,'rgba(60,25,8,.62)');c.fillStyle=v;c.fillRect(0,0,W,H);mapCache=cv;
};
/* la mappa ha un proprio disegno: nave in viaggio, vento che soffia sulla carta, croce del tesoro */
const scenaCore=paintAll;
paintAll=function(t){if(S.mission||!(S.flight||S.scr==='mappa'))return scenaCore(t);if(!mapCache)buildMap();const q=cv.width/W;
  ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.fillStyle='#2b1812';ctx.fillRect(0,0,cv.width,cv.height);
  if(COMPACT){const d=cv.width/View.w,v=View.map;ctx.setTransform(v.k*d,0,0,v.k*d,v.x*d,v.y*d);}else ctx.setTransform(q,0,0,q,0,0);ctx.drawImage(mapCache,0,0,W,H);
  const V=vento();if(V&&Opt.fx){const a=V.a*Math.PI/4+Math.PI/2,dx=Math.cos(a),dy=Math.sin(a);ctx.save();ctx.beginPath();ctx.rect(0,0,W,H);ctx.clip();ctx.lineWidth=1.6;for(let i=0;i<26;i++){const u=(t*(.10+V.f*.05)+i*.137)%1,L=60+V.f*22,x=((i*389)%1500)-110+dx*(u-.5)*420,y=((i*211)%900)-90+dy*(u-.5)*420;ctx.strokeStyle=`rgba(255,250,228,${.55*Math.sin(u*Math.PI)})`;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+dx*L*.5-dy*7,y+dy*L*.5+dx*7,x+dx*L,y+dy*L);ctx.stroke();}ctx.restore();}
  if(V){const X=864,Y=434,a=V.a*Math.PI/4+Math.PI/2,L=50+V.f*8,z=COMPACT?1.5:1;ctx.save();ctx.translate(X,Y);ctx.scale(z,z);ctx.rotate(a);ctx.fillStyle='#c21f14';ctx.strokeStyle='#f3dfae';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(L,0);ctx.lineTo(L-26,-15);ctx.lineTo(L-21,-5);ctx.lineTo(-L+14,-5);ctx.lineTo(-L,-13);ctx.lineTo(-L+7,0);ctx.lineTo(-L,13);ctx.lineTo(-L+14,5);ctx.lineTo(L-21,5);ctx.lineTo(L-26,15);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore();ctx.fillStyle='#8a1a10';ctx.textAlign='left';ctx.font=`400 ${COMPACT?44:27}px "Bodoni Moda"`;ctx.fillText(VENTI[V.a][0],X+(COMPACT?122:88),Y-2);if(!COMPACT){ctx.font='500 18px "Barlow"';ctx.fillText(FORZE[V.f],X+88,Y+21);}}
  const T=G&&G.ext&&G.ext.tesoro;if(T&&C().cities.includes(T.citta)){const x=MX(CITIES[T.citta].lon)+26,y=MY(CITIES[T.citta].lat)-22,s=8+Math.sin(t*3)*1.5;ctx.strokeStyle='#c21f14';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-s,y-s);ctx.lineTo(x+s,y+s);ctx.moveTo(x+s,y-s);ctx.lineTo(x-s,y+s);ctx.stroke();}
  if(S.flight){const f=S.flight,A=CITIES[f.a],B=CITIES[f.b],x0=MX(A.lon),y0=MY(A.lat),x1=MX(B.lon),y1=MY(B.lat),mx=(x0+x1)/2,my=(y0+y1)/2-dist(x0,y0,x1,y1)*.16,k=smooth(clamp((performance.now()-(f.s||(f.s=performance.now())))/1150,0,1)),P=u=>[(1-u)*(1-u)*x0+2*u*(1-u)*mx+u*u*x1,(1-u)*(1-u)*y0+2*u*(1-u)*my+u*u*y1];
    ctx.strokeStyle='#c21f14';ctx.lineWidth=4;ctx.lineCap='butt';ctx.setLineDash([10,8]);ctx.beginPath();for(let i=0;i<=40;i++)ctx.lineTo(...P(k*i/40));ctx.stroke();ctx.setLineDash([]);const p=P(k);veliero(ctx,p[0],p[1]+10,.2,t*3,{dir:x1<x0?-1:1,scafo:'#3a1a10',vela:'#c93a2a',luce:'#ff8a5a',teschio:'#f8ead0'});}
  else if(G){const c=C(),p=(t%2.4)/2.4;ctx.strokeStyle=`rgba(194,31,20,${1-p})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(MX(CITIES[c.loc].lon),MY(CITIES[c.loc].lat)-12,10+p*34,0,TAU);ctx.stroke();}};

/* ---- porti ---- */
const cielo=h=>({alto:`hsl(${h>100&&h<260?250:275},52%,17%)`,medio:`hsl(${h>100&&h<260?h+18:h+340},56%,38%)`,basso:`hsl(${h},86%,64%)`,mare:`hsl(${h>100&&h<260?186:178},62%,30%)`,ombra:h>100&&h<260?[24,46,66]:[74,26,52]});
buildSky=function(id){
  if(skyC[id])return skyC[id];const ct=CITIES[id],r=new RNG(hash(id)),Z=cielo(ct.hue),lay=[],lights=[],om=(k,a=1)=>`rgba(${Z.ombra.map(v=>Math.round(v*k)).join()},${a})`;
  for(let L=0;L<3;L++){const cv=document.createElement('canvas');cv.width=1360;cv.height=460;const c=cv.getContext('2d'),B=[330,395,450][L];
    const fin=(x,y,w,h,p=.4)=>{for(let yy=y+8;yy<y+h-8;yy+=15)for(let xx=x+6;xx<x+w-7;xx+=13)if(r.chance(p)){c.fillStyle=r.pick(['#ffcf6a','#ffb040','#ffe3a0']);c.fillRect(xx,yy,5,7);if(r.chance(.12))lights.push({x:xx-40,w:7,c:'#ffb52e',a:.4});}};
    const casa=(x,y,w,h,col,tetto)=>{c.fillStyle=col;c.fillRect(x,y,w,h);c.fillStyle=tetto;c.beginPath();c.moveTo(x-5,y+2);c.lineTo(x+7,y-13);c.lineTo(x+w-7,y-13);c.lineTo(x+w+5,y+2);c.fill();c.fillStyle='rgba(255,190,110,.13)';c.fillRect(x,y,4,h);fin(x,y+2,w,h);};
    if(L===0){ /* monti lontani */
      const col=om(1.55);c.fillStyle=col;c.beginPath();c.moveTo(0,460);const am=ct.sky==='monti'?150:ct.sky==='vulcano'?60:ct.sky==='palafitte'?85:55;for(let x=0;x<=1360;x+=20)c.lineTo(x,B-20-am*(.5+.5*Math.sin(x*.0052+ct.lon))*(.7+.3*Math.sin(x*.021+ct.lat))-r.range(0,am*.08));c.lineTo(1360,460);c.fill();
      if(ct.sky==='vulcano'){c.beginPath();c.moveTo(330,B);c.quadraticCurveTo(490,B-100,560,B-262);c.lineTo(604,B-262);c.quadraticCurveTo(680,B-100,860,B);c.fill();c.fillStyle='rgba(255,236,220,.85)';c.beginPath();c.moveTo(560,B-262);c.lineTo(604,B-262);c.lineTo(632,B-196);c.lineTo(612,B-210);c.lineTo(594,B-184);c.lineTo(576,B-212);c.lineTo(552,B-190);c.lineTo(536,B-200);c.fill();}
      if(ct.sky==="piramide"){c.fillStyle=om(1.25);c.save();c.beginPath();for(let i=0;i<8;i++){const w=66+i*30;c.rect(590-w/2,B-182+i*25,w,26);}c.fill();c.fillRect(568,B-208,44,28);c.fillStyle=om(.8);c.fillRect(583,B-200,14,20);c.fillRect(580,B-182,20,200);c.restore();}}
    else if(L===1){ /* paese */
      const muri=['#e9cfa0','#e0b98c','#d99a78','#cfd3b4','#d8a8a0'].map(x=>x),sc=(hex,k)=>{const n=parseInt(hex.slice(1),16),q=[n>>16,n>>8&255,n&255].map((v,i)=>Math.round(lerp(v,Z.ombra[i],k)));return`rgb(${q})`;};
      if(ct.sky==='palafitte'){for(let x=20;x<1340;x+=r.range(70,120)){const w=r.range(48,74),h=r.range(30,42),y=B-52-h;c.fillStyle=om(.7);for(let k=0;k<4;k++)c.fillRect(x+4+k*(w-10)/3,y+h,4,70);c.fillStyle=sc('#a8794a',.45);c.fillRect(x,y,w,h);c.fillStyle=sc('#c9a050',.5);c.beginPath();c.moveTo(x-11,y+4);c.lineTo(x+w/2,y-34);c.lineTo(x+w+11,y+4);c.fill();fin(x,y,w,h,.45);}
        c.fillStyle=om(.7);c.fillRect(0,B-50,1360,6);}
      else{for(const f of[0,1])for(let x=-10;x<1360;){const w=r.range(40,78),h=r.range(36,72)+(f?0:34),y=B-h-(ct.sky==='monti'?26*Math.sin(x/210)+16:6);casa(x,y,w,h+60,sc(r.pick(muri),f?.42:.62),sc('#b04a2c',f?.4:.62));x+=w+r.range(-3,f?24:4);}}
      if(ct.sky==='chiesa'){const x=520,q=sc('#ecd2a4',.34);c.fillStyle=q;c.fillRect(x,B-132,150,150);c.fillRect(x-34,B-206,46,220);c.fillRect(x+138,B-172,40,190);c.fillStyle=sc('#b04a2c',.38);c.beginPath();c.arc(x+75,B-132,46,Math.PI,0);c.fill();for(const[a,w,y]of[[x-38,54,B-206],[x+134,48,B-172]]){c.beginPath();c.moveTo(a,y);c.lineTo(a+w/2,y-34);c.lineTo(a+w,y);c.fill();c.fillRect(a+w/2-1.5,y-52,3,20);c.fillRect(a+w/2-7,y-46,14,3);}c.fillStyle=om(.5);for(const[a,y]of[[x-20,B-190],[x+150,B-156]]){c.beginPath();c.arc(a+8,y+9,9,Math.PI,0);c.rect(a-1,y+9,18,17);c.fill();}c.beginPath();c.arc(x+75,B-46,17,Math.PI,0);c.rect(x+58,B-46,34,60);c.fill();c.fillStyle='#ffcf6a';c.beginPath();c.arc(x+75,B-98,11,0,TAU);c.fill();}
      if(ct.sky==='forte'||ct.sky==='vulcano'){const x=440,q=sc('#cdaa78',.4),mer=(a,b,y)=>{for(let i=a;i<b-8;i+=20)c.fillRect(i,y-11,12,12);};c.fillStyle=q;c.beginPath();c.moveTo(x,B+30);c.lineTo(x+22,B-104);c.lineTo(x+316,B-104);c.lineTo(x+338,B+30);c.fill();mer(x+22,x+318,B-104);c.fillRect(x+118,B-182,92,90);mer(x+118,x+210,B-182);for(const a of[x+6,x+290]){c.beginPath();c.moveTo(a,B+30);c.lineTo(a+7,B-138);c.lineTo(a+39,B-138);c.lineTo(a+46,B+30);c.fill();c.fillStyle=sc('#b04a2c',.4);c.beginPath();c.arc(a+23,B-138,17,Math.PI,0);c.fill();c.fillStyle=q;}
        c.fillStyle='rgba(255,190,110,.14)';c.fillRect(x+118,B-182,6,90);c.fillStyle=om(.45);for(let i=0;i<6;i++)c.fillRect(x+64+i*40,B-62,17,13);c.beginPath();c.arc(x+164,B-10,20,Math.PI,0);c.rect(x+144,B-10,40,40);c.fill();c.strokeStyle=om(.5);c.lineWidth=3;c.beginPath();c.moveTo(x+164,B-182);c.lineTo(x+164,B-246);c.stroke();c.fillStyle='#d8432c';c.beginPath();c.moveTo(x+166,B-245);c.quadraticCurveTo(x+190,B-252,x+212,B-238);c.lineTo(x+212,B-216);c.quadraticCurveTo(x+190,B-228,x+166,B-222);c.fill();fin(x+122,B-172,84,60,.5);}
    }else{ /* riva, molo, palme */
      c.fillStyle=om(.42);c.beginPath();c.moveTo(0,460);c.lineTo(0,B-24);for(let x=0;x<=1360;x+=40)c.lineTo(x,B-15-8*Math.sin(x*.011+ct.lat)-r.range(0,5));c.lineTo(1360,460);c.fill();
      for(let i=0;i<9;i++){const x=40+i*158+r.range(-46,46);if(x>450&&x<800&&r.chance(.5))continue;palma(c,x,B-12,r.range(105,205),r.range(-.24,.24),om(.38),i);}
      c.fillStyle=om(.3);c.fillRect(300,B-14,520,9);for(let i=0;i<14;i++)c.fillRect(306+i*38,B-14,6,40);for(let i=0;i<6;i++){const x=r.range(330,790);r.chance(.5)?c.fillRect(x,B-34,22,21):(c.beginPath(),c.ellipse(x,B-26,11,13,0,0,TAU),c.fill());}
      for(const x of[318,560,800]){c.fillStyle=om(.3);c.fillRect(x,B-66,4,54);const g=c.createRadialGradient(x+2,B-68,2,x+2,B-68,34);g.addColorStop(0,'rgba(255,200,100,.9)');g.addColorStop(1,'rgba(255,180,80,0)');c.fillStyle=g;c.fillRect(x-34,B-104,72,72);c.fillStyle='#ffe3a0';c.fillRect(x-2,B-73,8,10);lights.push({x:x-40,w:13,c:'#ffb52e',a:.55});}}
    lay.push(cv);}
  return skyC[id]={lay,lights:lights.slice(0,24),hue:ct.hue,Z};
};
drawCity=function(ctx,id,t){const s=buildSky(id),Z=s.Z,px=TOUCH?0:(Input.mx/W-.5),r=new RNG(hash(id)+3);
  cieloSera(ctx,480,[[0,Z.alto],[.5,Z.medio],[1,Z.basso]]);ctx.fillStyle='#ffe9c0';for(let i=0;i<30;i++){ctx.globalAlpha=.16+.3*Math.abs(Math.sin(t*.7+i));ctx.fillRect((i*173)%W,(i*67)%130,1.6,1.6);}ctx.globalAlpha=1;
  sole(ctx,(stretto()?640:330+r.next()*330)-px*6,340,42,t);nuvole(ctx,t,6,80,170,'rgba(255,205,150,.20)',`rgba(${Z.ombra.join()},.34)`);gabbiani(ctx,t,5,`rgba(${Z.ombra.map(v=>v>>1).join()},.8)`,110,130);
  ctx.drawImage(s.lay[0],-40-px*8,60);const m=ctx.createLinearGradient(0,280,0,480);m.addColorStop(0,`hsla(${s.hue},80%,62%,0)`);m.addColorStop(1,`hsla(${s.hue},80%,62%,.34)`);ctx.fillStyle=m;ctx.fillRect(0,280,W,200);
  ctx.drawImage(s.lay[1],-40-px*24,68);ctx.drawImage(s.lay[2],-40-px*40,76);
  MARE=[Z.mare,'#06262f'];seaBand(ctx,516,t,'rgba(255,230,190,.16)',s.lights);MARE=['#17898a','#07343f'];
  /* la tua nave e' alla fonda; se c'e' il Corsaro, ce n'e' una identica */
  const o={scafo:'#1a0a10',vela:'#8f2a24',luce:'#ff9a5a',teschio:'#f8ead0'},qui=G&&G.cas&&rival()&&rival().city===id,x=stretto()?600:210;veliero(ctx,x,640,stretto()?.62:.72,t,o);if(qui)veliero(ctx,stretto()?800:560,590,.5,t+3,o);
  ctx.strokeStyle='rgba(255,235,200,.3)';ctx.lineWidth=2;for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(x,648+i*7,118+i*18,5+i*2,0,0,Math.PI);ctx.stroke();}
  drops(ctx,t,50,.16);vignette(ctx,.55);};
/* cabina del capitano: assi, finestre di poppa, lanterna che dondola */
let cabinaC=null;
drawDesk=function(ctx,t){if(!cabinaC){const k=cabinaC=document.createElement('canvas');k.width=1280;k.height=720;const c=k.getContext('2d'),r=new RNG(12);const g=c.createLinearGradient(0,0,0,720);g.addColorStop(0,'#3a2014');g.addColorStop(1,'#1f100b');c.fillStyle=g;c.fillRect(0,0,1280,720);
    for(let y=0;y<720;y+=48){c.fillStyle=`rgba(${r.chance(.5)?'255,190,120':'0,0,0'},${r.range(.02,.06)})`;c.fillRect(0,y,1280,47);c.fillStyle='rgba(0,0,0,.4)';c.fillRect(0,y+46,1280,2);for(let i=0;i<16;i++){c.strokeStyle='rgba(0,0,0,.12)';c.beginPath();const x=r.range(0,1280),q=y+r.range(6,42);c.moveTo(x,q);c.quadraticCurveTo(x+60,q+r.range(-4,4),x+r.range(90,200),q);c.stroke();}const x=r.range(0,1280);c.fillStyle='rgba(0,0,0,.4)';c.fillRect(x,y,2,46);c.fillStyle='rgba(255,200,130,.2)';c.fillRect(x-9,y+8,3,3);c.fillRect(x+8,y+36,3,3);}}
  const w=(W/1280),h=(H/720);ctx.drawImage(cabinaC,0,0,W,H);const x=W*.5+Math.sin(t*.8)*60*w,g=ctx.createRadialGradient(x,90*h,10,x,140*h,620*w);g.addColorStop(0,'rgba(255,180,80,.30)');g.addColorStop(1,'rgba(255,150,60,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);vignette(ctx,.7);};
