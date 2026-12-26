/* ==== RITRATTI: i volti del core, sui manifesti di taglia, con bende, piume, bandane, orecchini, uncini, pipe e pappagalli ==== */
portrait=function(t,g,seed,size=160,bare=false){
  const key=[JSON.stringify(t),g,seed,size,bare].join();if(PCACHE[key])return PCACHE[key];
  const cv=document.createElement('canvas');cv.width=size;cv.height=size*1.2;const c=cv.getContext('2d');c.scale(size/100,size/100);
  const r=new RNG(seed),f=g==='f';
  const bgs=[['#f0d79c','#c99a55'],['#ecd3a2','#bd8a4e'],['#f3dfae','#cfa565'],['#e8c88c','#b98548']];const bg=r.pick(bgs);
  const gr=c.createLinearGradient(0,0,100,120);gr.addColorStop(0,bg[0]);gr.addColorStop(1,bg[1]);c.fillStyle=gr;if(!bare)c.fillRect(0,0,100,120);
  if(!bare){c.globalAlpha=.22;c.strokeStyle='#6e3a1c';c.lineWidth=1;for(let i=0;i<22;i++){const a=i/22*TAU;c.beginPath();c.moveTo(50+Math.cos(a)*34,50+Math.sin(a)*34);c.lineTo(50+Math.cos(a)*90,50+Math.sin(a)*90);c.stroke();}c.globalAlpha=1;} /* raggi del manifesto */
  const skin=r.pick([['#e8bd97','#b57f5d'],['#d9a67c','#9c6a48'],['#c08a5f','#83573a'],['#f0cfae','#c1916f'],['#9a6844','#66412a']]);
  const hc={neri:['#1d1b22','#3b3846'],castani:['#4d2f1f','#7a4e33'],biondi:['#c99a45','#ecca7d'],rossi:['#97381d','#cf6636'],grigi:['#8b9094','#c5c9ca']}[t.capelli];
  const fw=(f?21:23)+r.range(-2,2.5),fh=29+r.range(-2,3),cx=50,cy=54,jaw=f?.52:.7+r.range(-.08,.12),style=r.int(0,3);
  const coat=r.pick(['#8e2f26','#1f5a5e','#6b4423','#3f2a4a','#2f4a2a','#a8762a']);
  /* capelli dietro */
  c.fillStyle=hc[0];if(f){c.beginPath();if(style===0)c.ellipse(cx,cy+6,fw+8,fh+14,0,0,TAU);else if(style===1)c.ellipse(cx,cy-2,fw+7,fh+4,0,0,TAU);else if(style===2){c.ellipse(cx,cy-6,fw+5,fh,0,0,TAU);c.ellipse(cx+13,cy-33,11,10,0,0,TAU);}else{c.ellipse(cx,cy-3,fw+9,fh+3,0,0,TAU);c.rect(cx-fw-7,cy,fw*2+14,20);}c.fill();}
  /* collo, spalle */
  c.fillStyle=skin[1];c.fillRect(cx-9,cy+20,18,24);
  c.fillStyle=coat;c.beginPath();c.moveTo(4,120);c.quadraticCurveTo(10,95,36,90);c.lineTo(50,104);c.lineTo(64,90);c.quadraticCurveTo(90,95,96,120);c.fill();
  c.fillStyle='rgba(255,255,255,.1)';c.beginPath();c.moveTo(36,90);c.lineTo(50,120);c.lineTo(34,112);c.lineTo(26,95);c.fill();c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.moveTo(64,90);c.lineTo(50,120);c.lineTo(68,112);c.lineTo(74,95);c.fill();
  c.fillStyle='#f1e4c6';c.beginPath();c.moveTo(39,89);c.lineTo(50,112);c.lineTo(61,89);c.lineTo(50,95);c.fill();c.strokeStyle='#4a2a18';c.lineWidth=5;c.beginPath();c.moveTo(80,92);c.lineTo(38,120);c.stroke();c.strokeStyle='#e0b050';c.lineWidth=1;c.strokeRect(58,103,7,6);
  /* volto */
  const face=()=>{c.beginPath();c.moveTo(cx-fw,cy-8);c.bezierCurveTo(cx-fw,cy-fh-6,cx+fw,cy-fh-6,cx+fw,cy-8);c.bezierCurveTo(cx+fw,cy+14,cx+fw*jaw,cy+fh,cx,cy+fh);c.bezierCurveTo(cx-fw*jaw,cy+fh,cx-fw,cy+14,cx-fw,cy-8);c.closePath();};
  c.fillStyle=skin[1];c.beginPath();c.ellipse(cx-fw,cy+1,4,7,0,0,TAU);c.ellipse(cx+fw,cy+1,4,7,0,0,TAU);c.fill();
  face();c.fillStyle=skin[0];c.fill();
  c.save();face();c.clip();c.fillStyle=skin[1];c.globalAlpha=.75;c.beginPath();c.moveTo(cx+3,cy-40);c.lineTo(cx+7,cy-8);c.lineTo(cx+12,cy+4);c.lineTo(cx+5,cy+9);c.lineTo(cx+8,cy+40);c.lineTo(90,cy+40);c.lineTo(90,cy-40);c.fill();c.globalAlpha=1;
  if(!f&&r.chance(.45)){c.fillStyle=hc[0];c.globalAlpha=.5;c.beginPath();c.ellipse(cx,cy+22,fw*.95,14,0,0,TAU);c.fill();c.globalAlpha=1;}c.restore();
  /* tatuaggio sul collo */
  if(t.segno==='tatuaggio'){c.strokeStyle='#1d4a52';c.lineWidth=1.7;c.beginPath();c.moveTo(cx-8,cy+40);c.bezierCurveTo(cx-1,cy+30,cx-9,cy+31,cx-3,cy+36);c.bezierCurveTo(cx+2,cy+41,cx+4,cy+31,cx+8,cy+34);c.stroke();c.beginPath();c.arc(cx-5,cy+35,1.6,0,TAU);c.fillStyle='#1d4a52';c.fill();}
  /* occhi */
  const ey=cy-1,ex=9.5+r.range(-.8,1),lid=r.range(.2,.55),iris=r.pick(['#3a2a1c','#3d5a4c','#3c5870','#5a4326']);
  for(const s of[-1,1]){const x=cx+s*ex;c.fillStyle='#f1e8da';c.beginPath();c.ellipse(x,ey,5,3,0,0,TAU);c.fill();c.fillStyle=iris;c.beginPath();c.arc(x+.6,ey,2.6,0,TAU);c.fill();c.fillStyle='#0d0d10';c.beginPath();c.arc(x+.6,ey,1.3,0,TAU);c.fill();c.fillStyle='#fff';c.fillRect(x-.6,ey-1.6,1,1);
    c.fillStyle=s<0?skin[0]:skin[1];c.beginPath();c.ellipse(x,ey-3.2,5.8,3*lid+1.2,0,0,TAU);c.fill();c.strokeStyle='#241712';c.lineWidth=f?1.5:.9;c.beginPath();c.moveTo(x-5.2,ey-.4);c.quadraticCurveTo(x,ey-3.3+lid,x+5.2,ey-.4);c.stroke();
    c.strokeStyle=hc[0];c.lineWidth=f?1.6:2.9;c.beginPath();const br=r.range(-1.2,1.6);c.moveTo(x-s*6,ey-7-br*.3);c.quadraticCurveTo(x,ey-10,x+s*6.5,ey-7.4+br);c.stroke();}
  /* naso e bocca */
  c.strokeStyle=skin[1];c.lineWidth=1.8;const nl=r.range(8,12);c.beginPath();c.moveTo(cx+1,ey+1);c.lineTo(cx+3.2,ey+nl);c.lineTo(cx-2.6,ey+nl+1);c.stroke();
  const my=cy+17+r.range(-1,1),mw=6+r.range(0,3),cur=r.range(-1.4,1.8);if(f){c.fillStyle='#a33a36';c.beginPath();c.moveTo(cx-mw,my);c.quadraticCurveTo(cx-2,my-3.4,cx,my-2);c.quadraticCurveTo(cx+2,my-3.4,cx+mw,my);c.quadraticCurveTo(cx,my+4.4,cx-mw,my);c.fill();}
  c.strokeStyle='#5d2c22';c.lineWidth=1.2;c.beginPath();c.moveTo(cx-mw,my);c.quadraticCurveTo(cx,my+cur,cx+mw,my);c.stroke();
  if(!f&&r.chance(.35)){c.fillStyle=hc[0];c.beginPath();c.moveTo(cx-10,my-2);c.quadraticCurveTo(cx,my-9,cx+10,my-2);c.quadraticCurveTo(cx,my-4,cx-10,my-2);c.fill();}
  /* segno */
  if(t.segno==='cicatrice'){c.strokeStyle='#8f3b32';c.lineWidth=1.8;c.beginPath();c.moveTo(cx-17,cy+3);c.lineTo(cx-10,cy+17);c.stroke();c.lineWidth=1;for(let i=1;i<4;i++){const x=cx-17+i*1.8,y=cy+3+i*3.5;c.beginPath();c.moveTo(x-2.4,y+1.2);c.lineTo(x+2.4,y-1.2);c.stroke();}}
  
  /* capelli davanti */
  c.fillStyle=hc[0];c.beginPath();const top=cy-fh-5;
  if(f){if(style%2){c.moveTo(cx-fw-3,cy+2);c.bezierCurveTo(cx-fw-6,top-6,cx+fw+6,top-6,cx+fw+3,cy+2);c.quadraticCurveTo(cx+fw-1,cy-19,cx+4,cy-20);c.quadraticCurveTo(cx-fw+3,cy-18,cx-fw-3,cy+2);}else{c.moveTo(cx-fw-3,cy+6);c.bezierCurveTo(cx-fw-7,top-7,cx+fw+7,top-7,cx+fw+3,cy+6);c.quadraticCurveTo(cx+fw+1,cy-15,cx-8,cy-23);c.quadraticCurveTo(cx-fw+1,cy-14,cx-fw-3,cy+6);}}
  else if(style===0){c.moveTo(cx-fw-1,cy-6);c.bezierCurveTo(cx-fw-3,top-4,cx+fw+3,top-4,cx+fw+1,cy-6);c.quadraticCurveTo(cx+fw-3,cy-20,cx,cy-19);c.quadraticCurveTo(cx-fw+3,cy-20,cx-fw-1,cy-6);}
  else if(style===1){c.moveTo(cx-fw-1,cy-4);c.bezierCurveTo(cx-fw-5,top-9,cx+fw+7,top-7,cx+fw+1,cy-4);c.quadraticCurveTo(cx+fw-1,cy-16,cx+12,cy-21);c.quadraticCurveTo(cx-6,cy-14,cx-fw+3,cy-19);c.closePath();}
  else if(style===2){c.moveTo(cx-fw-1,cy-3);c.quadraticCurveTo(cx-fw-4,cy-22,cx-fw+5,cy-23);c.lineTo(cx-fw+3,cy-10);c.closePath();c.moveTo(cx+fw+1,cy-3);c.quadraticCurveTo(cx+fw+4,cy-22,cx+fw-5,cy-23);c.lineTo(cx+fw-3,cy-10);c.closePath();}
  else{c.moveTo(cx-fw-1,cy-6);for(let i=0;i<=8;i++){const a=Math.PI+i/8*Math.PI;c.lineTo(cx+Math.cos(a)*(fw+4+(i%2)*3),cy-13+Math.sin(a)*(fh-10+(i%2)*4));}c.lineTo(cx+fw+1,cy-6);c.quadraticCurveTo(cx+fw-3,cy-19,cx,cy-18);c.quadraticCurveTo(cx-fw+3,cy-19,cx-fw-1,cy-6);}
  c.fill();c.save();c.clip();c.strokeStyle=hc[1];c.lineWidth=1.3;c.globalAlpha=.8;if(style!==2||f)for(let i=0;i<4;i++){c.beginPath();c.arc(cx-5,cy-10,fh-7+i*1.6,Math.PI*1.12+i*.05,Math.PI*1.42-i*.03);c.stroke();}c.globalAlpha=1;c.restore();
  if(t.segno==='orecchino'){c.strokeStyle='#ffc53d';c.lineWidth=2.4;c.beginPath();c.arc(cx-fw-1,cy+12,5,0,TAU);c.stroke();c.fillStyle='#fff3c4';c.fillRect(cx-fw-5,cy+10,1.6,1.6);}
  /* copricapo */
  if(t.copricapo==='bandana'){const q=r.pick(['#c93a2a','#1f7f7a','#d78a1f','#6b3f8a']);c.fillStyle=q;c.beginPath();c.moveTo(cx-fw-3,cy-13);c.bezierCurveTo(cx-fw-3,cy-fh-14,cx+fw+3,cy-fh-14,cx+fw+3,cy-13);c.quadraticCurveTo(cx,cy-24,cx-fw-3,cy-13);c.fill();c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.moveTo(cx-fw-3,cy-13);c.quadraticCurveTo(cx,cy-24,cx+fw+3,cy-13);c.lineTo(cx+fw+2,cy-17);c.quadraticCurveTo(cx,cy-28,cx-fw-2,cy-17);c.fill();
    c.fillStyle=q;c.beginPath();c.arc(cx+fw+4,cy-14,3.4,0,TAU);c.moveTo(cx+fw+4,cy-14);c.lineTo(cx+fw+17,cy-8);c.lineTo(cx+fw+12,cy-3);c.fill();c.beginPath();c.moveTo(cx+fw+3,cy-13);c.lineTo(cx+fw+10,cy+6);c.lineTo(cx+fw+4,cy+5);c.fill();c.fillStyle='rgba(255,240,210,.75)';for(const[a,b]of[[-13,-24],[-4,-31],[6,-26],[14,-23],[-2,-38],[9,-36]]){c.beginPath();c.arc(cx+a,cy+b+3,1.5,0,TAU);c.fill();}}
  if(t.copricapo==='cappello piumato'){const q=r.pick(['#33201a','#5a1f1c','#22343a','#4a3418']),p=r.pick(['#ea4a33','#f8ead0','#3cc4ae','#ffb52e']);c.strokeStyle=p;c.lineCap='round';for(let i=0;i<9;i++){const u=i/8,x=cx+14+u*27,y=cy-fh-7-Math.sin(u*2.6)*13+u*9;c.lineWidth=5.6-u*2.6;c.beginPath();c.moveTo(x-3,y+3);c.lineTo(x+4,y-4);c.stroke();}
    c.fillStyle=q;c.beginPath();c.moveTo(cx-18,cy-20);c.bezierCurveTo(cx-19,cy-fh-20,cx+19,cy-fh-22,cx+19,cy-20);c.fill();c.beginPath();c.moveTo(cx-fw-17,cy-20);c.quadraticCurveTo(cx-fw-6,cy-32,cx-16,cy-25);c.quadraticCurveTo(cx,cy-21,cx+16,cy-25);c.quadraticCurveTo(cx+fw+8,cy-33,cx+fw+18,cy-19);c.quadraticCurveTo(cx,cy-7,cx-fw-17,cy-20);c.fill();c.fillStyle='#d9a03a';c.beginPath();c.moveTo(cx-18.5,cy-29);c.quadraticCurveTo(cx,cy-24,cx+18.5,cy-30);c.lineTo(cx+19,cy-25);c.quadraticCurveTo(cx,cy-19,cx-18.5,cy-24);c.fill();c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.moveTo(cx-fw-15,cy-19);c.quadraticCurveTo(cx,cy-9,cx+fw+16,cy-18);c.quadraticCurveTo(cx,cy-4,cx-fw-15,cy-19);c.fill();}
  /* benda sull'occhio */
  if(t.occhiali&&t.occhiali[0]==='c'){const s=r.chance(.5)?1:-1,x=cx+s*ex;c.strokeStyle='#17100f';c.lineWidth=2.2;c.beginPath();c.moveTo(cx-s*(fw-1),cy-19);c.lineTo(x,ey-3);c.lineTo(cx+s*fw,ey-1);c.stroke();c.fillStyle='#17100f';c.beginPath();c.moveTo(x-8,ey-5);c.quadraticCurveTo(x,ey-8,x+8,ey-5);c.quadraticCurveTo(x+7,ey+6,x,ey+7.5);c.quadraticCurveTo(x-7,ey+6,x-8,ey-5);c.fill();c.fillStyle='rgba(255,255,255,.16)';c.fillRect(x-4,ey-3.5,5,1.6);}
  /* manie e uncini in mostra */
  if(t.vizio==='tabacco'){c.strokeStyle='#5a3218';c.lineWidth=2.6;c.beginPath();c.moveTo(cx-4,my+1);c.lineTo(cx-19,my+8);c.stroke();c.fillStyle='#7a4422';c.beginPath();c.roundRect(cx-25,my+1,8,11,2);c.fill();c.strokeStyle='rgba(90,60,40,.45)';c.lineWidth=2;c.beginPath();c.moveTo(cx-21,my-1);c.bezierCurveTo(cx-28,my-11,cx-14,my-16,cx-23,my-27);c.stroke();}
  if(t.vizio==='pappagallo')pappagallo(c,87,80,.62,1);
  if(t.mano==='uncino'){c.fillStyle='#5a3a22';c.beginPath();c.roundRect(5,104,15,18,3);c.fill();c.strokeStyle='#6d7478';c.lineWidth=5;c.beginPath();c.moveTo(12.5,104);c.lineTo(12.5,95);c.arc(18.5,91,6.5,Math.PI*.8,Math.PI*2.15);c.stroke();c.strokeStyle='#dfe6e6';c.lineWidth=2;c.stroke();}
  if(!bare)c.globalAlpha=.08;if(!bare)for(let i=0;i<500;i++){c.fillStyle=i%2?'#000':'#fff';c.fillRect(r.next()*100,r.next()*120,.8,.8);}c.globalAlpha=1;
  if(!bare){c.strokeStyle='#7a4422';c.lineWidth=2;c.strokeRect(3,3,94,114);c.fillStyle='rgba(110,58,28,.22)';for(let i=0;i<5;i++){c.beginPath();c.arc(r.range(0,100),r.pick([0,120]),r.range(5,13),0,TAU);c.fill();}}
  return PCACHE[key]=cv;
};
