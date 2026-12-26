/* ==== INCURSIONE: palazzi, stive e dogane di legno; pappagalli da guardia, corde a campanelli, scimmietta ladra ==== */
Object.assign(THEME,{
 magazzino:{fl:['#6b4a2e','#624329'],wall:'#24140d',top:'#4a2d1b',face:'#9a6b3f',pat:'parquet',big:'casse'},
 villa:{fl:['#b5653f','#a85a37'],wall:'#2a1712',top:'#6e4a34',face:'#ecd2a4',pat:'piastrelle',big:'salotto'},
 ufficio:{fl:['#8d8469','#81785f'],wall:'#231a14',top:'#5a4a38',face:'#cdb088',pat:'piastrelle',big:'scrivanie'},
 nave:{fl:['#7d522f','#734a2a'],wall:'#1e100a',top:'#57331d',face:'#8f5a30',pat:'parquet',big:'casse'}});
const piantaCore=Infil.paint;
Infil.paint=function(){const cv=piantaCore.call(this),c=cv.getContext('2d'),B=this.B;
  const box=(x,y,w,h,top,side,hh)=>{c.fillStyle=side;c.beginPath();c.roundRect(x,y,w,h,4);c.fill();c.fillStyle=top;c.beginPath();c.roundRect(x,y-2,w,h-hh,4);c.fill();c.fillStyle='rgba(255,230,180,.16)';c.fillRect(x+3,y-1,w-6,2);};
  for(const f of B.items){const x=f.x*TS+3,y=f.y*TS+3,w=f.w*TS-6,h=f.h*TS-6;
    switch(f.k){
      case'schedario':box(x,y,w,h,'#8a4a24','#4a2412',16);c.fillStyle='#d9a03a';c.fillRect(x+5,y-1,4,h);c.fillRect(x+w-9,y-1,4,h);c.fillStyle='#f3e3b8';c.save();c.translate(x+17,y+7);c.rotate(-.2);c.fillRect(-8,-5,14,9);c.restore();c.fillStyle='#ffcf5a';c.fillRect(x+13,y+h-16,8,8);break;
      case'terminale':box(x,y,w,h,'#7a4a28','#38200f',8);c.fillStyle='#ecd6a0';c.fillRect(x+3,y+1,28,18);c.strokeStyle='#2f8a80';c.lineWidth=1.5;c.beginPath();c.moveTo(x+6,y+13);c.quadraticCurveTo(x+13,y+2,x+18,y+10);c.quadraticCurveTo(x+23,y+17,x+28,y+5);c.stroke();c.strokeStyle='#c21f14';c.lineWidth=2;c.beginPath();c.moveTo(x+20,y+5);c.lineTo(x+25,y+10);c.moveTo(x+25,y+5);c.lineTo(x+20,y+10);c.stroke();break;
      case'cassaforte':box(x,y,w,h,'#6e3a1c','#3a1c0c',17);c.strokeStyle='#ffc53d';c.lineWidth=3;c.strokeRect(x+2,y,w-4,h-4);c.fillStyle='#ffc53d';c.fillRect(x+12,y+h-18,10,11);c.fillStyle='#3a1c0c';c.beginPath();c.arc(x+17,y+h-14,2,0,TAU);c.fill();for(let i=0;i<4;i++){c.fillStyle='#ffe07a';c.beginPath();c.arc(x+7+i*7,y+5+i%2*2,3,0,TAU);c.fill();}break;
      case'microfilm':box(x,y,w,h,'#5e3a20','#2e1a0d',16);for(let i=0;i<4;i++){c.fillStyle=['#ecd6a0','#dcbb7c','#f3e3b8','#d5ae6a'][i];c.beginPath();c.roundRect(x+3+i*7.5,y+3-i%2*3,6,24,3);c.fill();c.fillStyle='#b5361f';c.fillRect(x+3+i*7.5,y+13,6,3);}break;
      case'telefono':box(x,y,w,h,'#7a4a28','#38200f',8);c.fillStyle='#7c2f28';c.fillRect(x+4,y+2,26,18);c.fillStyle='#f3e3b8';c.fillRect(x+6,y+3,10.5,15);c.fillRect(x+17.5,y+3,10.5,15);c.fillStyle='#8a6a4a';for(let i=0;i<4;i++){c.fillRect(x+8,y+5+i*3,7,1);c.fillRect(x+19,y+5+i*3,7,1);}c.strokeStyle='#f8ead0';c.lineWidth=2;c.beginPath();c.moveTo(x+24,y+15);c.lineTo(x+32,y-1);c.stroke();break;
      case'quadro':box(x+1,y+2,w-2,h,'#5a3a22','#2a180d',6);c.fillStyle='#a8743c';c.beginPath();c.arc(x+17,y+14,11,0,TAU);c.fill();c.strokeStyle='#e8cf98';c.lineWidth=2;for(const q of[3,6,9]){c.beginPath();c.arc(x+17,y+14,q,0,TAU);c.stroke();}c.strokeStyle='#2a180d';c.lineWidth=3;c.beginPath();c.moveTo(x+4,y+6);c.lineTo(x+30,y+22);c.moveTo(x+30,y+6);c.lineTo(x+4,y+22);c.stroke();break;
      case'scrivania':box(x,y,w,h,'#94602f','#3f2410',8);c.fillStyle='#f3e3b8';c.save();c.translate(x+18,y+11);c.rotate(-.12);c.fillRect(-8,-6,17,12);c.restore();c.fillStyle='#e9dcc0';c.fillRect(x+w-20,y+3,5,10);c.fillStyle='#ffb52e';c.beginPath();c.ellipse(x+w-17.5,y,2.6,4.6,0,0,TAU);c.fill();c.strokeStyle='#f8ead0';c.lineWidth=2;c.beginPath();c.moveTo(x+38,y+14);c.lineTo(x+48,y);c.stroke();break;
      case'tavolo':c.fillStyle='#94602f';c.fillRect(x+4,y+2,w-8,20);c.fillStyle='#d9d2c0';c.beginPath();c.arc(x+18,y+11,7,0,TAU);c.fill();c.fillStyle='#d8752c';c.beginPath();c.arc(x+18,y+11,4,0,TAU);c.fill();c.fillStyle='#3f7a4a';c.fillRect(x+w-22,y+3,6,15);c.fillStyle='#c93a2a';c.beginPath();c.arc(x+w-34,y+13,3.6,0,TAU);c.fill();break;}}
  return cv;};
/* gente vista dall'alto: cappelli, elmi e bandane */
const uomoCore=Infil.man;
Infil.man=function(c,o,col,kind){
  if(kind==='gu')col=o.st==='caccia'?['#a8281a','#6e1810','#d8a578','#8f979a']:['#8a6a2a','#5e4518','#d8a578','#8f979a'];
  if(kind==='me')col=['#8f2a24','#5c1916','#e0b48e','#2a1610'];
  if(kind==='civ'&&o===this.target)col=['#6b3f8a','#48295e','#d8a578','#3a2016'];
  uomoCore.call(this,c,o,col,kind);if(o.sl>0||o.st==='ko'||kind==='civ')return;c.save();c.translate(o.x*TS,o.y*TS);c.rotate(o.a);
  if(kind==='gu'){c.fillStyle='#9aa3a6';c.beginPath();c.ellipse(0,0,12.5,8,0,0,TAU);c.fill();c.fillStyle='#c9d0d0';c.beginPath();c.ellipse(0,0,7,6.5,0,0,TAU);c.fill();c.fillStyle='#727a7e';c.fillRect(-9,-1.3,18,2.6);c.fillStyle='#ea4a33';c.beginPath();c.arc(-9,0,3,0,TAU);c.fill();}
  else{c.fillStyle='#2f1a12';c.beginPath();c.moveTo(15,0);c.quadraticCurveTo(2,-17,-11,-12);c.quadraticCurveTo(-16,0,-11,12);c.quadraticCurveTo(2,17,15,0);c.fill();c.strokeStyle='#d9a03a';c.lineWidth=1.6;c.stroke();c.fillStyle='#46281a';c.beginPath();c.arc(-2,0,7,0,TAU);c.fill();c.strokeStyle='#ea4a33';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(-3,-8);c.quadraticCurveTo(-14,-14,-19,-6);c.stroke();}
  c.restore();};
/* il core disegna laser e telecamere: durante il disegno li mettiamo via e al loro posto vanno corde e pappagalli */
const disegnoInfil=Infil.draw;
Infil.draw=function(ctx){const D=this.B.doors.filter(d=>d.laser!==undefined),K=this.cams;this._corde=D.map(d=>[d,d.laser]);this._pap=K;for(const d of D)delete d.laser;this.cams=[];
  const rimetti=()=>{for(const[d,l]of this._corde)d.laser=l;this.cams=K;};this._rimetti=rimetti;try{disegnoInfil.call(this,ctx);}finally{rimetti();}};
quando('scena',({M,ctx,vede})=>{const P=M._pap||[];ctx.save();ctx.globalCompositeOperation='lighter';if(M.emp<=0)for(const c of P)if(vede(c))M.cone(ctx,c,7,.42,c.see>.3?'#c03a26':'#1f8f6a');ctx.restore();
  for(const c of P)if(vede(c)){const X=c.x*TS,Y=c.y*TS;ctx.strokeStyle='#e0b050';ctx.lineWidth=2;ctx.beginPath();ctx.arc(X,Y-6,15,0,TAU);ctx.stroke();ctx.fillStyle='#5a3820';ctx.fillRect(X-13,Y+7,26,4);ctx.save();ctx.translate(X,Y-3);ctx.scale(Math.cos(c.a)<0?-1:1,1);pappagallo(ctx,0,0,.44,M.emp>0?4.1:M.t,c.see>.3?1:0);ctx.restore();if(c.see>.25&&M.emp<=0){ctx.fillStyle='#ffcf5a';ctx.font='400 17px "Bodoni Moda"';ctx.textAlign='center';ctx.fillText('Cra!',X,Y-28);}}
  const s=M.scim;if(s){ctx.save();ctx.translate(s.x*TS,s.y*TS);ctx.rotate(s.a);const b=Math.sin(s.walk*2)*4;ctx.strokeStyle='#5a3218';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-8,0);ctx.quadraticCurveTo(-18,-8+b,-22,4+b);ctx.stroke();ctx.fillStyle='#7a4a28';ctx.beginPath();ctx.ellipse(-1,0,9,6.5,0,0,TAU);ctx.fill();ctx.beginPath();ctx.ellipse(6,-7+b*.4,4,2.4,.4,0,TAU);ctx.ellipse(6,7-b*.4,4,2.4,-.4,0,TAU);ctx.fill();ctx.fillStyle='#d8a578';ctx.beginPath();ctx.arc(9,0,5,0,TAU);ctx.fill();ctx.fillStyle='#ea4a33';ctx.beginPath();ctx.arc(7,0,5.2,Math.PI*.5,Math.PI*1.5);ctx.fill();ctx.restore();}});
/* corde sopra il buio, sotto gli indicatori */
const indicatori=Infil.hud;
Infil.hud=function(ctx){this._rimetti&&this._rimetti();const P=this.P;ctx.save();ctx.translate(-this.cx,-this.cy);
  for(const d of this.B.doors)if(d.laser!==undefined&&(dist(P.x,P.y,d.x+.5,d.y+.5)<2||this.los(P.x,P.y,d.x+(d.v?(P.x<d.x?-.2:1.2):.5),d.y+(d.v?.5:(P.y<d.y?-.2:1.2))))){const on=this.beam(d),near=!on&&this.emp<=0&&(!this.B.panel||this.B.panel.on)&&(this.t+d.laser)%3.6>3.1,X=d.x*TS,Y=d.y*TS;
    for(const o of[11,28]){const fl=on?Math.sin(this.t*40+o)*1.2:near?5:13,p=u=>d.v?[X+o+Math.sin(u*Math.PI)*fl,Y+u*TS]:[X+u*TS,Y+o+Math.sin(u*Math.PI)*fl];ctx.strokeStyle=on?'#ff6b50':near?'#ffcf5a':'rgba(205,166,126,.55)';ctx.lineWidth=on?3.2:2.2;ctx.beginPath();for(let i=0;i<=8;i++)ctx.lineTo(...p(i/8));ctx.stroke();for(const u of[.25,.5,.75]){const[a,b]=p(u);ctx.fillStyle=on?'#ffd76a':near?'#e0b050':'#8b6a3a';ctx.beginPath();ctx.arc(a,b+3,3.6,Math.PI,0);ctx.lineTo(a+4.6,b+6);ctx.lineTo(a-4.6,b+6);ctx.fill();}}}
  ctx.restore();return indicatori.call(this,ctx);};

/* ---- scimmietta ladra: ruba da sola la prova piu' vicina ---- */
GEAR.scimmia={n:'Scimmietta Brigida',s:'Brigida',c:150,max:2,inizio:1,d:'Ruba da sola la prova più vicina, passando sotto le porte chiuse. Vuole una banana per ogni furto. Tasto 5.',tasto:'Digit5',usa(M){
  let b=null;for(const o of M.B.obj)if(!o.done){const p=M.path(M.P.x,M.P.y,o.x,o.y+1);if(p&&p.length<=45&&(!b||p.length<b.p.length))b={o,p};}
  if(!b||M.scim){G.gear.scimmia++;M.say(M.scim?'Brigida è già al lavoro.':'Brigida non vede niente da rubare qui vicino.');return;}
  M.scim={x:M.P.x,y:M.P.y,a:0,walk:0,path:b.p,o:b.o,st:'va',t:0};M.say('Brigida è partita. Tieni d’occhio la banana.');verso();}};
const verso=()=>{const c=Audio_.ctx;if(!c)return;const t=c.currentTime;for(let i=0;i<4;i++)Audio_.tone(700+i%2*380,t+i*.09,.08,{type:'square',g:.045,to:1000+i%2*200,lp:3000});};
quando('passo',({tipo,M,dt})=>{if(tipo!=='infil'||M.over||!M.scim)return;const s=M.scim;
  if(s.st==='va'){if(M.go(s,4.4,dt)){s.st='ruba';s.t=1.3;}}
  else if(s.st==='ruba'){s.t-=dt;if(s.t<=0){if(!s.o.done){s.o.done=true;evento('prova',{k:s.o.k,o:s.o,M});const n=M.B.obj.filter(q=>q.done).length;M.say(n===M.need?tx('infil.interact.6'):tx('infil.interact.7',n,M.B.obj.length),4);sfx('take');}verso();s.st='torna';s.path=null;s.t=0;}}
  else{s.t-=dt;if(s.t<=0||!s.path){s.path=M.path(s.x,s.y,M.P.x,M.P.y);s.t=.5;}M.go(s,4.8,dt);if(dist(s.x,s.y,M.P.x,M.P.y)<.8)M.scim=null;}});
quando('inizio',({tipo,M})=>{if(tipo==='infil')M.scim=null;});
