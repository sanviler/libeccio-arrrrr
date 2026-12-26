/* ==== TINTE E MATTONI GRAFICI ====
   I riquadri delle missioni del core sono blu notte: qui diventano legno scuro, senza toccare il core */
const TINTE={'rgba(8,18,23,.86)':'rgba(43,22,14,.88)','rgba(8,18,23,.88)':'rgba(43,22,14,.92)','rgba(8,18,23,.84)':'rgba(43,22,14,.82)','rgba(6,13,17,.9)':'rgba(43,22,14,.94)','rgba(6,13,17,.8)':'rgba(43,22,14,.85)',
 '#22343b':'#5a3820','#4c666e':'#8b6238','#1a2b32':'#3a2114','#3a525b':'#6b4a2c','#8c7a48':'#d59a45','#070f13':'#120806','rgba(5,13,17,.62)':'rgba(30,10,20,.42)'};
{const d=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'fillStyle');
 if(d&&d.set)Object.defineProperty(ctx,'fillStyle',{configurable:true,get(){return d.get.call(this);},set(v){d.set.call(this,typeof v==='string'&&TINTE[v]||v);}});}
MARE=['#17898a','#07343f'];
/* telefono in verticale: si vede solo una fetta del disegno */
const stretto=()=>COMPACT&&View.h>View.w;
/* al posto della pioggia del core: spruzzi dorati nella luce radente */
drops=function(ctx,t,n=60,a=.16){if(!Opt.fx)return;ctx.save();ctx.fillStyle='#ffd98a';for(let i=0;i<n*.4;i++){const x=((i*97.3+t*(14+i%7*5))%(W+60))-30,y=H*(.2+.8*((i*.618)%1))+Math.sin(t*1.3+i)*9;ctx.globalAlpha=a*1.6*(.4+.6*Math.abs(Math.sin(t*1.7+i*2)));ctx.fillRect(x,y,1.8,1.8);}ctx.restore();};
/* palma: tronco curvo e ciuffo che si muove col vento */
function palma(c,x,y,h,lean=.2,col='#160b12',t=0,tr=col){
  const tx1=x+lean*h,ty=y-h;c.save();c.strokeStyle=tr;c.lineCap='round';
  for(let i=0;i<7;i++){const u=i/7,v=(i+1.15)/7,q=k=>[x+(tx1-x)*k*k,y-h*k];c.lineWidth=Math.max(1.5,h*.052*(1-u*.45));c.beginPath();c.moveTo(...q(u));c.lineTo(...q(Math.min(1,v)));c.stroke();}
  c.fillStyle=col;const L=h*.46;for(let i=0;i<9;i++){const a=-Math.PI/2+(i-4)*.52+Math.sin(t*1.2+i)*.05,dx=Math.cos(a)*L,dy=Math.sin(a)*L*.55+L*.34*Math.abs(i-4)/2.4;
    const mx=tx1+dx*.55,my=ty+dy*.5-L*.24;c.beginPath();c.moveTo(tx1,ty);c.quadraticCurveTo(mx,my-L*.09,tx1+dx,ty+dy);c.quadraticCurveTo(mx,my+L*.13,tx1,ty);c.fill();}
  c.beginPath();c.arc(tx1-h*.02,ty+h*.03,h*.03,0,TAU);c.arc(tx1+h*.035,ty+h*.035,h*.028,0,TAU);c.fill();c.restore();}
/* il nostro teschio: cappello storto e un occhio che strizza */
function teschio(c,x,y,s,col='#f8ead0',fondo='#1b0f0e',cappello='#ea4a33'){c.save();c.translate(x,y);c.scale(s,s);
  c.strokeStyle=col;c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(-25,15);c.lineTo(25,34);c.moveTo(25,15);c.lineTo(-25,34);c.stroke();c.fillStyle=col;for(const[a,b]of[[-27,13],[27,13],[-27,36],[27,36]]){c.beginPath();c.arc(a,b-3,4,0,TAU);c.arc(a,b+3,4,0,TAU);c.fill();}
  c.beginPath();c.ellipse(0,0,20,18,0,0,TAU);c.fill();c.beginPath();c.roundRect(-11,10,22,14,4);c.fill();
  c.fillStyle=fondo;c.beginPath();c.ellipse(-7.5,2,5.4,6,0,0,TAU);c.fill();c.strokeStyle=fondo;c.lineWidth=2.6;c.beginPath();c.moveTo(3,3);c.quadraticCurveTo(8,-1.5,13,3);c.stroke();c.beginPath();c.moveTo(0,8);c.lineTo(-2.6,12.5);c.lineTo(2.6,12.5);c.fill();c.lineWidth=1.8;for(let i=-1;i<2;i++){c.beginPath();c.moveTo(i*5,17);c.lineTo(i*5,23);c.stroke();}
  c.rotate(-.12);c.fillStyle=cappello;c.beginPath();c.moveTo(-31,-8);c.quadraticCurveTo(-20,-17,-14,-14);c.bezierCurveTo(-14,-34,14,-36,15,-14);c.quadraticCurveTo(23,-16,32,-9);c.quadraticCurveTo(0,-4,-31,-8);c.fill();c.fillStyle=fondo;c.fillRect(-14.5,-16.5,29,3.6);
  c.strokeStyle=col;c.lineWidth=3;c.beginPath();c.moveTo(13,-17);c.bezierCurveTo(22,-34,34,-32,36,-24);c.stroke();c.restore();}
/* veliero di profilo; origine al centro della linea d'acqua. o: scafo, vela, luce, bandiera, vento */
function veliero(c,x,y,s,t=0,o={}){
  const S0=o.scafo||'#1a0c10',V=o.vela||'#3a1a26',L=o.luce||'#ff9a4a',dir=o.dir||1;c.save();c.translate(x,y+Math.sin(t*.9+x)*3*s);c.rotate(Math.sin(t*.7+x)*.012);c.scale(s*dir,s);
  c.strokeStyle=S0;c.lineCap='round';const al=[[-92,-250],[8,-292],[104,-236]];
  c.lineWidth=2;c.beginPath();for(const[mx,my]of al){c.moveTo(mx,my+20);c.lineTo(mx-46,-52);c.moveTo(mx,my+20);c.lineTo(mx+46,-52);}c.moveTo(-92,-230);c.lineTo(8,-270);c.lineTo(104,-216);c.lineTo(232,-96);c.stroke();
  for(const[mx,my]of al){c.lineWidth=8;c.beginPath();c.moveTo(mx,-40);c.lineTo(mx,my);c.stroke();}
  c.lineWidth=6;c.beginPath();c.moveTo(150,-62);c.lineTo(236,-98);c.stroke();
  const gonfio=1+Math.sin(t*1.1)*.05,vela=(mx,y0,y1,w0,w1)=>{const b=22*gonfio;const g=c.createLinearGradient(mx-w1,0,mx+w1+b,0);g.addColorStop(0,V);g.addColorStop(.75,V);g.addColorStop(1,L);c.fillStyle=g;c.beginPath();c.moveTo(mx-w0,y0);c.lineTo(mx+w0,y0);c.quadraticCurveTo(mx+w0+b+8,(y0+y1)/2,mx+w1,y1);c.quadraticCurveTo(mx+b,y1-15,mx-w1,y1);c.quadraticCurveTo(mx-w0+b-4,(y0+y1)/2,mx-w0,y0);c.fill();c.strokeStyle=S0;c.lineWidth=4.5;c.beginPath();c.moveTo(mx-w0-6,y0);c.lineTo(mx+w0+6,y0);c.stroke();
    c.strokeStyle='rgba(0,0,0,.16)';c.lineWidth=1.5;for(let i=1;i<4;i++){const u=i/4;c.beginPath();c.moveTo(lerp(mx-w0,mx+w0,u),y0);c.quadraticCurveTo(lerp(mx-w0,mx+w0,u)+b,(y0+y1)/2,lerp(mx-w1,mx+w1,u),y1-9);c.stroke();}};
  vela(8,-262,-200,26,36);vela(8,-192,-92,40,54);vela(104,-210,-158,22,32);vela(104,-150,-80,34,44);
  c.fillStyle=V;c.beginPath();c.moveTo(-136,-96);c.lineTo(-58,-236);c.quadraticCurveTo(-34,-150,-60,-84);c.quadraticCurveTo(-96,-78,-136,-96);c.fill();c.strokeStyle=S0;c.lineWidth=4;c.beginPath();c.moveTo(-142,-88);c.lineTo(-54,-244);c.stroke();
  if(o.teschio!==false)teschio(c,14,-140,.62,o.teschio||'#e8c9a0',V,S0);
  /* scafo */
  c.fillStyle=S0;c.beginPath();c.moveTo(-176,-118);c.lineTo(-112,-108);c.lineTo(-108,-66);c.lineTo(88,-54);c.lineTo(92,-76);c.lineTo(160,-80);c.quadraticCurveTo(150,-20,112,8);c.lineTo(-138,8);c.quadraticCurveTo(-162,-40,-176,-118);c.fill();
  c.strokeStyle=L;c.globalAlpha=.55;c.lineWidth=2.5;c.beginPath();c.moveTo(-160,-52);c.quadraticCurveTo(0,-30,146,-52);c.stroke();c.globalAlpha=1;
  c.fillStyle=o.finestre||'#ffcf6a';for(let i=0;i<3;i++)c.fillRect(-160+i*16,-92+i*1.5,9,13);for(let i=0;i<6;i++){c.fillStyle='#000';c.fillRect(-92+i*32,-34+Math.abs(i-2.5)*-1.4,14,11);c.fillStyle=o.finestre||'#ffcf6a';c.globalAlpha=.55;c.fillRect(-90+i*32,-32+Math.abs(i-2.5)*-1.4,10,3);c.globalAlpha=1;}
  c.fillStyle='#ffcf6a';c.beginPath();c.arc(-182,-128,6,0,TAU);c.fill();
  /* bandiera */
  const bx=8,by=-292;c.fillStyle=o.bandiera||'#0d0608';c.beginPath();c.moveTo(bx,by);for(let i=0;i<=8;i++)c.lineTo(bx+i*8,by+Math.sin(t*5+i*.8)*i*.7);for(let i=8;i>=0;i--)c.lineTo(bx+i*8,by+30+Math.sin(t*5+i*.8)*i*.7);c.fill();c.restore();}
function gabbiani(ctx,t,n,col,y0=90,dy=130){ctx.strokeStyle=col;ctx.lineWidth=2;ctx.lineCap='round';for(let i=0;i<n;i++){const x=((i*287+t*(16+i*3))%(W+160))-80,y=y0+(i*61%dy)+Math.sin(t*.8+i)*12,f=Math.sin(t*(4+i%3)+i)*5,s=.6+(i%3)*.35;ctx.beginPath();ctx.moveTo(x-11*s,y-f*s);ctx.quadraticCurveTo(x-4*s,y-5*s,x,y);ctx.quadraticCurveTo(x+4*s,y-5*s,x+11*s,y-f*s);ctx.stroke();}}
/* pappagallo, di profilo; becco verso destra */
function pappagallo(c,x,y,s,t=0,apre=0){c.save();c.translate(x,y);c.scale(s,s);const m=Math.sin(t*2)*1.5;
  c.fillStyle='#1c7f5a';c.beginPath();c.moveTo(-8,18);c.lineTo(-20,58);c.lineTo(-8,54);c.lineTo(4,20);c.fill();c.fillStyle='#2f6fd0';c.beginPath();c.moveTo(-5,20);c.lineTo(-12,62);c.lineTo(-3,48);c.fill();
  c.fillStyle='#2fae6a';c.beginPath();c.ellipse(0,2,15,24,.18,0,TAU);c.fill();c.fillStyle='#ffb52e';c.beginPath();c.ellipse(6,4,8,16,.15,0,TAU);c.fill();c.fillStyle='#1c7f5a';c.beginPath();c.ellipse(-6,5,8,19,.24,0,TAU);c.fill();c.fillStyle='#ea4a33';c.beginPath();c.ellipse(-8,-3,5,8,.24,0,TAU);c.fill();
  c.translate(5,-23+m*.4);c.rotate(m*.05);c.fillStyle='#ea4a33';c.beginPath();c.arc(0,0,13,0,TAU);c.fill();c.fillStyle='#f8ead0';c.beginPath();c.ellipse(5,0,6.5,7,0,0,TAU);c.fill();
  c.fillStyle='#1b0f0e';c.beginPath();if(t%4.2>4.05)c.rect(3,-2,6,1.5);else c.arc(6,-1.5,2.6,0,TAU);c.fill();c.fillStyle='#fff';c.fillRect(6.4,-3,1.2,1.2);
  c.fillStyle='#3a2a22';c.beginPath();c.moveTo(10,-6);c.quadraticCurveTo(24,-4,18,10);c.quadraticCurveTo(15,2,10,3);c.fill();c.beginPath();c.moveTo(9,4);c.lineTo(15,6+apre*5);c.lineTo(9,8+apre*3);c.fill();c.restore();}
