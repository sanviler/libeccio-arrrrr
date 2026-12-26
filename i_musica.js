/* ==== MUSICA E SUONI: concertina, violino, cetra e piedi sul ponte. Melodie originali in 6/8, la dorico ==== */
/* ogni nota: [semitoni MIDI, durata in ottavi]; 0 = pausa. Otto battute per strofa */
const ARIA_A=[[69,2],[76,1],[74,2],[72,1], [71,2],[74,1],[67,3], [69,1],[71,1],[72,1],[74,2],[76,1], [79,2],[78,1],[76,3], [78,2],[76,1],[74,2],[71,1], [72,2],[71,1],[69,2],[64,1], [67,1],[69,1],[71,1],[74,2],[71,1], [69,4],[0,2]];
const ARIA_B=[[76,3],[79,3], [78,2],[76,1],[74,3], [72,2],[74,1],[76,2],[69,1], [71,4],[0,2], [77,3],[81,3], [79,2],[76,1],[72,3], [74,2],[76,1],[74,2],[71,1], [69,5],[0,1]];
const ACC_A=[[45,[57,60,64]],[43,[55,59,62]],[45,[57,60,64]],[40,[55,59,64]],[38,[57,62,66]],[45,[57,60,64]],[43,[55,59,62]],[45,[57,60,64]]];
const ACC_B=[[48,[55,60,64]],[43,[55,59,62]],[45,[57,60,64]],[40,[55,59,64]],[41,[57,60,65]],[48,[55,60,64]],[43,[55,59,62]],[45,[57,60,64]]];
const indice=L=>{const o={};let p=0;for(const[n,d]of L){if(n)o[p]=[n,d];p+=d;}return o;};
const IA=indice(ARIA_A),IB=indice(ARIA_B);
Audio_.beat=function(s,t,d){
  const M=this.mus,m=this.mode,bar=Math.floor(s/6),k=s%6,R=Math.random,b8=bar%8,str=Math.floor(bar/8)%4,inB=str===2,[root,ch]=(inB?ACC_B:ACC_A)[b8],nota=(inB?IB:IA)[b8*6+k];
  const basso=(n,g=.34,l=.4)=>{this.tone(mid(n),t,l,{type:'triangle',g,out:M,lp:620});this.tone(mid(n)*2,t,.06,{g:g*.2,out:M});};
  const piede=(g=.4)=>{this.tone(105,t,.15,{to:44,g,out:M});this.hiss(t,.05,{f:260,type:'lowpass',g:g*.5,out:M});};
  const mani=(g=.1)=>{this.hiss(t,.07,{f:1500,g,q:1.2,out:M});this.hiss(t+.012,.05,{f:2300,g:g*.6,q:1,out:M});};
  const cembalo=g=>this.hiss(t,.06,{f:7600,g,q:1.6,out:M});
  const cetra=(n,g=.08,l=.9)=>{this.tone(mid(n),t,l,{type:'triangle',g,a:.003,out:M,rev:1,lp:2400});this.tone(mid(n)*2,t,l*.35,{type:'sawtooth',g:g*.16,a:.003,out:M,lp:3000});};
  const conc=(n,l,g=.05)=>{for(const x of[-8,8])this.tone(mid(n),t,l,{type:'square',g:g*.5,a:.03,out:M,rev:1,lp:1700,det:x});this.tone(mid(n),t,l,{type:'triangle',g:g*.8,a:.03,out:M});};
  const viola=(n,l,g=.045)=>{this.tone(mid(n),t,l,{type:'sawtooth',g,a:.035,out:M,rev:1,lp:2600});this.tone(mid(n)*1.004,t,l,{type:'sawtooth',g:g*.5,a:.05,out:M,lp:2200});};
  const coro=(n,l,g=.05)=>{for(const x of[-14,0,13])this.tone(mid(n),t,l,{type:'sawtooth',g:g*.4,a:.09,out:M,rev:1,lp:760,det:x});};
  if(m==='menu'||m==='desk'){const D=m==='desk';
    if(k===0){basso(root,D?.24:.34);if(!D)piede(.3);}if(k===3){basso(root+7,D?.18:.26,.3);if(!D&&bar>=4)mani(.09);}
    if(k%3)cetra(ch[k%3===1?0:1+bar%2],D?.045:.05,.5);else cetra(ch[2],D?.04:.045,.7);
    if(!D&&bar>=8)cembalo(k%3===0?.05:.022);
    if(D){if(str===1||str===2){if(nota)(str===1?cetra:conc)(nota[0]-(str===1?0:12),str===1?.075:nota[1]*d*.95,str===1?1.2:.032);}}
    else if(bar>=4&&nota){const l=nota[1]*d*1.02;if(str%2)viola(nota[0],l,.045);else conc(nota[0],l,.06);if(str===2)coro(nota[0]-12,l*1.1,.07);}
  }else if(m==='stealth'){
    if(k===0&&bar%2===0){this.tone(mid(33),t,d*12,{type:'sawtooth',g:.07,a:.9,out:M,lp:210});this.tone(mid(40),t,d*12,{type:'triangle',g:.045,a:1.2,out:M,rev:1});}
    if(k===0)basso(root-12,.3,.3);if(k===3&&bar%2)basso(root-5,.2,.25);if(k===2||k===5)this.hiss(t,.03,{f:3800,g:.018,q:3,out:M});
    if(R()<.13)cetra(rpickM([69,71,72,76,78,81]),.04,2);if(bar%8===7&&k===3)this.tone(mid(57),t,1.4,{type:'sawtooth',g:.02,a:.4,out:M,lp:900,rev:1,to:mid(56)});
  }else if(m==='alert'){const q=s%12,B=Math.floor(s/12)%4;
    if(q===0||q===6)piede(.6);if(q===4||q===10)piede(.32);if(q===3||q===9)mani(.17);cembalo(q%2?.014:.034);if(q%3===0)basso([33,33,36,35][B]+(q===9?12:0),.34,.16);
    if(q===0||q===3||q===6||q===8)for(const n of[[57,60],[57,60],[60,64],[59,62]][B])this.tone(mid(n),t,.13,{type:'sawtooth',g:.03,out:M,lp:1900,rev:1});
    const f=[81,80,81,84,83,81, 80,81,83,81,80,76][q];if(B%2&&q%2===0)viola(f,d*1.9,.035);
  }else if(m==='drive'){
    if(k===0){piede(.46);basso(root,.34,.2);}if(k===3){mani(.14);basso(root+(bar%2?12:7),.26,.18);}cembalo(k%3?.018:.045);if(k===2||k===5)for(const n of ch)cetra(n,.026,.25);
    if(nota&&bar>=2){const l=nota[1]*d*.98;(str%2?conc:viola)(nota[0],l,str%2?.055:.05);if(str===2&&k===0)coro(root+12,d*5,.05);}
  }else if(m==='radio'){
    if(k===0&&bar%3===0){this.tone(mid(33),t,d*17,{type:'triangle',g:.12,a:1.6,out:M,lp:260});this.tone(mid(45+(bar%2?7:3)),t,d*16,{type:'triangle',g:.03,a:2.4,out:M,rev:1});}if(k===3&&R()<.3)cetra(rpickM([69,72,74,76]),.03,2.6);
  }else if(m==='win'){
    if(k===0){piede(.42);basso(root,.34);}if(k===3){mani(.16);basso(root+7,.26);}cembalo(k%3?.02:.05);if(nota){const l=nota[1]*d;conc(nota[0],l,.055);viola(nota[0]+12,l,.02);coro(nota[0]-12,l,.08);}
  }else if(m==='lose'){if(k===0&&bar%2===0){basso([33,29,31,28][(bar/2)%4],.34,2.4);for(const n of[[57,60,64],[53,57,60],[55,59,62],[52,56,59]][(bar/2)%4])this.tone(mid(n),t,d*11,{type:'triangle',g:.04,a:.4,out:M,rev:1});}if(nota&&k===0)viola(nota[0]-12,d*5,.03);}
};
const rpickM=a=>a[Math.floor(Math.random()*a.length)];
const boato=(v=1)=>{const c=Audio_.ctx;if(!c)return;const t=c.currentTime+.001;Audio_.tone(74,t,.9,{to:26,g:.8*v});Audio_.hiss(t,.75,{f:1100,to:90,type:'lowpass',g:.75*v,rev:1});Audio_.hiss(t,.05,{f:2600,g:.3*v});};
const cannone=()=>{boato(.7);setTimeout(()=>boato(.55),110);};
const suoniCore=Audio_.play;
Audio_.play=function(n,v=1){const c=this.ctx;if(!c)return;const t=c.currentTime+.001,T=(...a)=>this.tone(...a),N=(...a)=>this.hiss(...a);
  const campana=(x,g=.12)=>{for(const[r,q]of[[1,1],[2.76,.5],[5.4,.25]])T(880*r,x,1.1/r+.25,{g:g*q,a:.002,rev:1});};
  switch(n){
    case'good':[69,76,78,81].forEach((m,i)=>{T(mid(m),t+i*.08,.5,{type:'square',g:.04,lp:2000,rev:1});T(mid(m),t+i*.08,.6,{type:'triangle',g:.1});});campana(t+.34,.07);return;
    case'dart':N(t,.13,{f:900,to:3200,g:.26,q:1.4});return;
    case'shot':N(t,.26,{f:2200,to:160,type:'lowpass',g:.8*v,rev:1});T(130,t,.16,{to:36,g:.5*v});N(t+.03,.4,{f:500,g:.12*v});return;
    case'door':T(210,t,.2,{type:'sawtooth',g:.035*v,to:290,lp:900,a:.05});N(t,.14,{f:420,to:700,g:.09*v,q:2,a:.04});return;
    case'alarm':campana(t,.09);campana(t+.2,.06);return;
    case'spot':campana(t,.16);campana(t+.13,.14);T(110,t,.5,{g:.4,to:55});return;
    case'emp':N(t,1.5,{f:380,to:1700,g:.55,q:1.1,a:.3,rev:1});N(t+.35,1.3,{f:1300,to:320,g:.3,q:.8,a:.2});T(1568,t,.3,{g:.07,to:2093});return;
    case'decoy':[0,.09,.2,.27].forEach((x,i)=>T(2300+i%2*620,t+x,.13,{type:'triangle',g:.07,rev:1}));return;
    case'crash':N(t,.4,{f:900,to:140,type:'lowpass',g:.7*v});T(80,t,.28,{to:32,g:.5*v});for(let i=0;i<3;i++)N(t+.05+i*.06,.04,{f:700+i*240,g:.22*v,q:4});return;
    case'horn':T(mid(50),t,.6,{type:'sawtooth',g:.045*v,lp:620,a:.06});T(mid(57),t,.6,{type:'sawtooth',g:.025*v,lp:620,a:.08});return;
    case'telex':for(let i=0;i<4;i++)N(t+i*.09,.07,{f:1200+i*300,g:.1,q:.8,a:.02});T(620,t+.38,.12,{type:'square',g:.03,to:900,lp:2000});T(760,t+.52,.14,{type:'square',g:.03,to:520,lp:2000});return;
    case'raid':boato(1);return;
    case'lame':T(2100+Math.random()*700,t,.2,{type:'triangle',g:.12*v,to:1700,rev:1});T(3300,t,.12,{type:'square',g:.03*v});N(t,.05,{f:5200,g:.16*v});return;
    case'fendente':N(t,.13,{f:700,to:2400,g:.2*v,q:1.3,a:.03});return;
    case'pala':N(t,.2,{f:900,to:300,g:.34,q:.7,a:.02});T(120,t+.05,.12,{to:70,g:.2});return;}
  suoniCore.call(this,n,v);};
/* niente motori e niente pioggia: acqua sotto la prua e risacca */
Audio_.engine=function(id,speed,vol){const L=this.loop('eng'+id,(c,g)=>{const s=c.createBufferSource(),f=c.createBiquadFilter();s.buffer=this.noise;s.loop=true;f.type='lowpass';f.frequency.value=300;s.connect(f);f.connect(g);s.start();return{src:[s],f};});if(!L)return;const t=this.ctx.currentTime;L.f.frequency.setTargetAtTime(220+speed*2.6,t,.15);L.g.gain.setTargetAtTime(vol*(.4+speed/260),t,.15);};
Audio_.rain=function(v){const L=this.loop('rain',(c,g)=>{const s=c.createBufferSource(),f=c.createBiquadFilter();s.buffer=this.noise;s.loop=true;f.type='bandpass';f.frequency.value=520;f.Q.value=.5;s.connect(f);f.connect(g);s.start();return{src:[s]};});if(L){const t=this.ctx.currentTime;L.g.gain.setTargetAtTime(v?v*(1.5+Math.sin(t*.8)):0,t,.4);}};
