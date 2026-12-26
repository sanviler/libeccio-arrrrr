/* ==== VENTO, CIURMA, PREDE, MAPPE DEL TESORO: le regole proprie di "Arrrrr!!" ==== */
const vento=()=>G&&G.cas&&G.cas.ext.vento;
const VENTI=[['Tramontana','tramontana'],['Grecale','grecale'],['Levante','levante'],['Scirocco','scirocco'],['Ostro','ostro'],['Libeccio','libeccio'],['Ponente','ponente'],['Maestrale','maestrale']];
const FORZE=['','leggero','teso','forte'];
const FOLA=15; /* taglia minima con cui si puo' ancora trattare */
function giraVento(){const c=C(),v=c.ext.vento;let a;do a=rpick([0,1,1,1,2,2,2,3,3,4,5,5,6,7]);while(v&&a===v.a);c.ext.vento={a,f:rpick([1,1,2,2,2,3]),fino:c.t+18+Math.floor(rnd()*13)};}
/* quanto il vento aiuta sulla rotta: 1 in poppa, -1 contro */
const favore=(da,a)=>{const v=vento();if(!v)return 0;const A=CITIES[da],B=CITIES[a],r=Math.atan2(-(B.lat-A.lat),(B.lon-A.lon)*Math.cos(A.lat*Math.PI/180));return Math.cos(angDiff(r,v.a*Math.PI/4+Math.PI/2));};
modifica('viaggio',(n,{da,a})=>{if(!G||!G.cas||!vento())return n;const v=vento(),q=favore(da,a);let h=n*(1-q*(.10+.10*v.f))-(v.a===5&&q>.3?1:0);const m=morale();h+=m>=80?-1:m<30?2:0;return Math.max(2,Math.round(h));});
const testoVento=()=>{const v=vento();return v?`Vento ${FORZE[v.f]} di ${VENTI[v.a][1]}`:'';};

/* ---- morale della ciurma ---- */
const morale=()=>{const m=G&&G.ext.morale;return m===undefined?70:m;};
const umore=d=>{G.ext.morale=clamp(Math.round((morale()+d)*10)/10,0,100);};
const parolaMorale=()=>{const m=morale();return m>=80?'canta':m>=55?'tranquilla':m>=30?'brontola':'affila i coltelli';};
const avvisi=()=>G.ext.avvisi=G.ext.avvisi||[];
quando('carriera',()=>{Object.assign(G.ext,{morale:70,mappa:0,tesoro:null,prede:0,tesori:0,avvisi:[]});});
quando('caso',()=>{C().ext.vento=null;giraVento();C().ext.predeDa={};G.ext.morale=Math.max(60,morale());if(G.ext.tesoro&&!C().cities.includes(G.ext.tesoro.citta))G.ext.tesoro.citta=rpick(C().cities.filter(k=>k!==C().loc));});
quando('migra',()=>{const e=G.ext;if(e.morale===undefined)e.morale=70;e.mappa=e.mappa||0;e.prede=e.prede||0;e.tesori=e.tesori||0;e.avvisi=e.avvisi||[];if(e.tesoro===undefined)e.tesoro=null;if(G.cas){C().ext.predeDa=C().ext.predeDa||{};if(!C().ext.vento)giraVento();}});
quando('tempo',({ore:h,tel})=>{const v=vento();umore(-h*.34);if(v&&C().t>=v.fino&&!C().over){const era=v.a;giraVento();const n=vento();if(n.a===5&&era!==5)tel.push({h:'Si alza il libeccio',x:'Il tuo vento. Le rotte verso nord e verso est si accorciano, e la ciurma si mette a fischiare senza che nessuno lo ordini.'});}});
quando('missione',({ok,squadra,tipo})=>{if(tipo==='duello'||tipo==='scavo')return;umore(ok?squadra?0:1:-6);});
quando('cattura',()=>umore(-8));quando('arresto',()=>umore(6));quando('riposo',()=>umore(10));
quando('fineCaso',({esito})=>umore(esito.win?20:esito.part?8:-10));

/* ---- mappe del tesoro: tre pezzi fanno una mappa ---- */
function pezzo(da){const e=G.ext;if(e.tesoro)return null;e.mappa++;let x;if(e.mappa<3)x=`Un pezzo di mappa del tesoro, ${da}. ${e.mappa===1?'Ne mancano due.':'Ne manca uno.'}`;
  else{e.mappa=0;const c=rpick(C().cities.filter(k=>k!==C().loc));e.tesoro={citta:c,seed:Math.floor(rnd()*1e9)};x=`Il terzo pezzo di mappa, ${da}. I tre bordi combaciano: il tesoro è sepolto vicino ${aCity(c)}. Una croce rossa lo segna sulla carta.`;}
  addLog('caso',x);avvisi().push([e.tesoro?'La mappa è completa':'Un pezzo di mappa',x]);return x;}
quando('prova',({k})=>{if(k==='cassaforte'&&S.mission)S.mission._pezzo=true;});
quando('missione',({tipo,ok,esito,squadra})=>{if(tipo==='infil'&&ok&&!squadra&&esito.found.includes('cassaforte'))pezzo('nel fondo del forziere');});
quando('messaggio',()=>{if(rnd()<.35)pezzo('cucito dentro la busta del messaggio');});

/* ---- azioni in porto ---- */
modifica('ore',(n,{azione})=>({preda:7,scavo:6,festa:5})[azione]??n);
aggiungi('citta',()=>{const c=C(),e=G.ext,L=[],pr=(c.ext.predeDa||{})[c.loc]||0;
  if(e.tesoro&&e.tesoro.citta===c.loc)L.push({id:'scavo',nome:'Scava il tesoro',costo:ore('scavo')+' ore',testo:'La croce rossa è qui. Pala, bussola e la marea che sale.',fai:()=>preMission('scavo')});
  L.push({id:'preda',nome:'Assalta una nave',costo:ore('preda')+' ore',testo:pr>c.t?`Rada vuota. Nuove vele fra ${pr-c.t} ore.`:'Duello col capitano nemico: dobloni, allegria e forse un pezzo di mappa.',off:pr>c.t,fai:()=>preMission('preda')});
  L.push({id:'festa',nome:'Offri da bere alla ciurma',costo:`${ore('festa')} ore, 150 dobloni`,testo:morale()>=95?'Sono già tutti sotto il tavolo.':`Morale ${Math.round(morale())}: la ciurma ${parolaMorale()}. Una serata vale 30 punti.`,off:G.money<150||morale()>=95,fai:festa});return L;});
async function festa(){G.money-=150;umore(30);addTrace(4,'festa');sfx('good');await modal(`<h2>Giro per tutti</h2><p>${rpick(['Il cuoco ha ballato sul tavolo. Il tavolo non ha retto, il cuoco sì.','Hanno cantato la stessa canzone undici volte, ogni volta con un finale diverso.','Brigida ha vinto a dadi la paga di tre marinai. Ne ha resa metà, in bucce di banana.','Un parroco è salito a bordo per protestare. È sceso all’alba con un tatuaggio.'])}</p>`,[{t:tx('comune.avanti'),c:'pri'}]);if(!await spend(ore('festa')))render();}
aggiungi('barra',()=>`<span class="st" title="Morale della ciurma: ${parolaMorale()}">Ciurma <b class="${morale()<30?'red':''}">${Math.round(morale())}</b></span>`);

/* ---- dopo ogni attesa: avvisi in coda, brontolii, ammutinamento ---- */
quando('dopo',async()=>{const e=G.ext;while(avvisi().length){const[h,x]=avvisi().shift();sfx('take');await modal(`<h2>${h}</h2><p>${x}</p>`,[{t:tx('comune.avanti'),c:'pri'}],'tel');}
  if(C().over)return;if(morale()>=30)e.brontola=0;else if(morale()>0&&!e.brontola){e.brontola=1;await modal(`<h2>La ciurma brontola</h2><p>Il morale è a ${Math.round(morale())}. Le vele salgono piano e i viaggi durano due ore di più. A zero si ammutinano: offri da bere, riposa, oppure trova una preda.</p>`,[{t:tx('comune.avanti'),c:'pri'}],'tel bad');}
  if(morale()<=0)return ammutina();});
async function ammutina(){const e=G.ext,q=Math.min(G.money,Math.max(150,Math.round(G.money*.4/10)*10));sfx('spot');
  const r=await modal(`<h2>Ammutinamento!</h2><p>La ciurma ti aspetta sul ponte, braccia conserte. Il nostromo ha già provato il tuo cappello e dice che gli dona.</p><p>Puoi dividere la cassa, oppure riprenderti il cappello con la spada.</p>`,[{t:'Duello col nostromo',c:'pri',v:1},{t:`Dividi ${q} dobloni`,v:0}],'tel bad');
  if(!r){G.money-=q;e.morale=50;await modal(`<h2>Pace fatta</h2><p>${q} dobloni cambiano tasca. Il cappello torna sulla tua testa, un po’ più largo di prima.</p>`,[{t:tx('comune.avanti'),c:'pri'}]);autosave();return;}
  const d=await new Promise(ok=>begin(Duello,{seed:newSeed(),city:C().loc,lvl:clamp(level()*.6,0,4),chi:'Il nostromo',motivo:'ammutina'},ok));
  if(d.ok){e.morale=55;rep(4);await modal(`<h2>Il cappello è tuo</h2><p>Il nostromo finisce in acqua, poi risale e ti stringe la mano. La ciurma applaude entrambi.</p>`,[{t:tx('comune.avanti'),c:'pri'}]);autosave();return;}
  e.morale=40;rep(-10);G.hp=Math.min(G.hp,40);await modal(`<h2>Mezza giornata su uno scoglio</h2><p>Ti lasciano a riflettere in compagnia di un granchio. Poi si accorgono che nessun altro sa leggere le carte e tornano a prenderti.</p>`,[{t:tx('comune.avanti'),c:'pri'}],'tel bad');
  if(G.rep<=0){await dismissed();return true;}return spend(12);}

/* ---- viaggio: il vento si legge prima di partire ---- */
const viaggioCore=travel,FRASE_VIAGGIO=TESTI['ui.travel.4'];
travel=async function(k){const c=C(),da=c.loc;if(k===da)return viaggioCore(k);const q=favore(da,k),x=q>.35?'in poppa, si vola':q<-.35?'contrario, si bordeggia':'di traverso';TESTI['ui.travel.4']=FRASE_VIAGGIO+` ${testoVento()}, ${x}.`;await viaggioCore(k);TESTI['ui.travel.4']=FRASE_VIAGGIO;if(S.flight&&q<-.35)umore(-2);};

/* ---- resa dei conti: chi dirige non si consegna senza incrociare le lame ---- */
const presoCore=arrested;
arrested=async function(i){if(i===BOSS()&&!C().ext.resa){C().ext.resa=1;const p=person(C().members[i]);await modal(`<div style="display:flex;gap:24px"><img alt="Ritratto" src="${portraitURL(p,160)}" style="width:170px;height:204px"><div><h2>«Prima la spada»</h2><p>${p.n} butta giù il lume e sguaina la lama. È finita comunque, la rada è piena di vele amiche. Ma come finisce lo decidete voi due.</p></div></div>`,[{t:'In guardia',c:'pri'}],'tel bad');
    const r=await new Promise(ok=>begin(Duello,{seed:newSeed(),city:C().loc,lvl:clamp(level()+1,1,5),chi:p.n,persona:p,motivo:'capo'},ok));
    if(r.ok){G.score+=200;G.money+=200;umore(10);await modal(`<h2>Disarmato</h2><p>La lama di ${p.n} vola fuori bordo. La ciurma canterà questo duello per anni, sbagliando i particolari. La cassa della cabina contiene 200 dobloni.</p>`,[{t:tx('comune.avanti'),c:'pri'}]);}
    else{G.hp=Math.min(G.hp,30);await modal(`<h2>Per un soffio</h2><p>Hai la schiena contro l’albero quando la ciurma cala dall’alto e chiude la partita. Nelle canzoni questa strofa la salteranno.</p>`,[{t:tx('comune.avanti'),c:'pri'}]);}}
  return presoCore(i);};

/* ---- guida ---- */
modifica('guida',L=>[...L,`<b>Vento:</b> soffia da una parte precisa, cambia ogni giorno o quasi, e la freccia sulla carta dice dove va. In poppa i viaggi si accorciano, contro si allungano. Quando si alza il libeccio, le rotte a favore guadagnano un’altra ora. Conta anche negli inseguimenti.`,`<b>Ciurma:</b> il morale scende da solo e con gli insuccessi. Sale con le catture, le prede, il riposo e una serata in taverna. Sopra 80 viaggi un’ora più svelto, sotto 30 due ore più piano, a zero si ammutinano.`,`<b>Duello:</b> tieni la lama sulla stessa linea del colpo in arrivo e lo pari. Subito dopo una parata il tuo affondo fa più male. Ogni affondo costa fiato.`,`<b>Tesori:</b> tre pezzi di mappa, da forzieri, prede e messaggi, danno una croce rossa. Vai in quel porto e scava prima che salga la marea.`,`<b>Brigida:</b> la scimmietta ruba da sola la prova più vicina durante un’incursione. Le guardie non la vedono, tu sì.`]);
