/* regole proprie di "Arrrrr!!": vento, morale, mappe, duello, scavo, scimmietta, vecchi salvataggi. node prove/meccaniche.js */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});const er=[];p.on('pageerror',e=>er.push(e.stack));p.on('console',m=>m.type()==='error'&&er.push(m.text()));
await p.goto('file://'+require('path').join(__dirname,'../docs/Arrrrr.html'));await p.waitForTimeout(400);
const R=await p.evaluate(async()=>{window.__manual=true;const R=[],ok=(n,v,x='')=>R.push((v?'ok   ':'NO   ')+n+' '+x);const z=(n=30)=>new Promise(r=>setTimeout(r,n));
 const click=async t=>{for(let i=0;i<60;i++){const e=[...document.querySelectorAll('.dlg button')].find(x=>x.innerText.includes(t));if(e){e.click();await z(5);return true;}await z(10);}return false;};
 newCareer('nives',1,'campagna');ok('stato iniziale',morale()===70&&vento()&&G.gear.scimmia===1);
 /* vento */
 let v=C().ext.vento,min=99,max=0,asim=0;for(const a of C().cities)for(const c of C().cities)if(a!==c)for(let k=0;k<8;k++){C().ext.vento={a:k,f:3,fino:1e9};const h=travelHours(a,c),h2=travelHours(c,a);min=Math.min(min,h);max=Math.max(max,h);if(h!==h2)asim++;}ok('viaggi fra 2 e 16 ore',min>=2&&max<=16,min+'..'+max);ok('il vento conta',asim>50,asim);
 C().ext.vento={a:0,f:2,fino:0};advance(1);ok('il vento gira',vento().a!==0&&vento().fino>C().t);
 /* est e ovest: Levante spinge a ovest */
 const est=Object.keys(CITIES).sort((a,b)=>CITIES[b].lon-CITIES[a].lon)[0],ov=Object.keys(CITIES).sort((a,b)=>CITIES[a].lon-CITIES[b].lon)[0];C().ext.vento={a:2,f:2,fino:1e9};ok('levante spinge verso ovest',favore(est,ov)>.6&&favore(ov,est)<-.6);C().ext.vento={a:5,f:2,fino:1e9};ok('libeccio spinge verso est e nord',favore(ov,est)>.2);
 /* mappe */
 G.ext.avvisi=[];pezzo('a');pezzo('b');pezzo('c');ok('tre pezzi, una mappa',G.ext.tesoro&&C().cities.includes(G.ext.tesoro.citta)&&G.ext.avvisi.length===3&&pezzo('d')===null);G.ext.avvisi=[];
 G.ext.tesoro.citta='nessuna';newCase();ok('nuovo caso: il tesoro resta raggiungibile',C().cities.includes(G.ext.tesoro.citta));
 /* porto */
 G.money=2000;C().loc=G.ext.tesoro.citta;go('citta');ok('azioni in porto',['xscavo','xpreda','xfesta'].every(a=>document.querySelector(`[data-a=${a}]`)));ok('morale in barra',document.querySelector('#top').innerText.includes('Ciurma'));
 G.ext.morale=40;festa();await click('Avanti');await z();while(MOD.classList.contains('v')){document.querySelector('.bt button').click();await z();}ok('festa',morale()>60&&G.money<=1850+250,morale()+' '+G.money);
 /* ammutinamento, scelta della cassa */
 G.ext.morale=0;G.ext.avvisi=[];const m0=G.money,am=ammutina();await click('Dividi');await click('Avanti');await am;ok('ammutinamento pagato',morale()===50&&G.money<m0);
 /* salvataggio senza campi */
 const s=JSON.parse(JSON.stringify(G));G=s;G.ext={};G.cas.ext={};delete G.gear.scimmia;migrate();ok('migrazione',morale()===70&&vento()&&G.gear.scimmia===1&&G.ext.avvisi);go('citta');
 /* duello: giocatore attento, distratto, a caso */
 const duello=(lvl,diff,sk,mente,seed)=>{G.diff=diff;G.sk.ombra=sk;let r=null;S.mission=Duello;Duello.start({seed,lvl,chi:'x'},q=>r=q);let vis=-1,ril=0;for(let i=0;i<60*90&&!r;i++){const L=Duello.lui,A=Duello.io;Input.pressed={};if(L.st==='carica'){if(vis!==L.ln){vis=L.ln;ril=mente.ri*(.8+Math.random()*.5);}ril-=1/60;if(ril<=0&&A.g!==L.ln&&Math.random()<mente.acc)Input.pressed['Digit'+(L.ln+1)]=true;}else vis=-1;if((L.st==='stordito'||mente.foga&&Math.random()<mente.foga/60&&L.g!==A.g&&L.st==='guardia')&&A.cd<=0&&A.fi>=22)Input.pressed.Space=true;Duello.update(1/60);}S.mission=null;return r;};
 const prova=(l,d,k,m)=>{let w=0,hp=0;for(let i=0;i<30;i++){const r=duello(l,d,k,m,i*77+3);if(r&&r.ok){w++;hp+=r.hp;}}return `${Math.round(w/.3)}%`;};
 const buono={ri:.33,acc:.9,foga:.8},medio={ri:.45,acc:.5,foga:.8},caso={ri:0,acc:.012,foga:2.5},pesta={ri:9,acc:0,foga:9};
 for(const[n,m]of[['attento',buono],['medio',medio],['a caso',caso],['solo affondi',pesta]])R.push(`     duello ${n}: `+[[0,0],[1,1],[2.5,1],[4,2],[5,3]].map(([l,d])=>`liv ${l} diff ${d}: ${prova(l,d,2,m)}`).join(', '));
 /* scavo: chi segue la mappa la trova */
 let tr=0,tmax=0,fuori=0;for(let i=0;i<60;i++){let r=null;S.mission=Scavo;Scavo.start({seed:i*991+7,city:C().loc},q=>r=q);const M=Scavo,s0=M.segni[0],tappe=[[s0.x,s0.y]];let x=s0.x,y=s0.y;for(const[n,d]of M.via){x+=n*d[1]*PASSO;y+=n*d[2]*PASSO;tappe.push([x,y]);}if(dist(x,y,M.x,M.y)>1)fuori++;for(let j=0;j<60*85&&!r;j++){Input.keys={};Input.pressed={};const q=tappe[0];if(q){const dx=q[0]-M.P.x,dy=q[1]-M.P.y;if(Math.abs(dx)<5&&Math.abs(dy)<5)tappe.shift();if(dx>4)Input.keys.KeyD=true;if(dx<-4)Input.keys.KeyA=true;if(dy>4)Input.keys.KeyS=true;if(dy<-4)Input.keys.KeyW=true;}else Input.pressed.KeyE=true;M.update(1/60);if(M.over&&!M._t){M._t=M.t;}}if(r&&r.ok)tr++;tmax=Math.max(tmax,M._t||99);M._t=0;}S.mission=null;Input.reset();ok('scavo riuscito seguendo la mappa',tr===60&&!fuori,tr+'/60, al massimo '+tmax.toFixed(0)+' s');
 /* scimmietta */
 let ru=0,te=0;for(let i=0;i<20;i++){G.gear.scimmia=1;S.mission=Infil;Infil.start({seed:i*31+5,theme:['villa','nave','ufficio','magazzino'][i%4],name:'x',lvl:1,target:null},()=>{});Infil.G=[];Infil.cams=[];G.gear.scimmia--;GEAR.scimmia.usa(Infil);if(!Infil.scim)continue;te++;for(let j=0;j<60*20&&Infil.scim;j++){Infil.P.inv=9;step(1/60);}if(Infil.B.obj.filter(o=>o.done).length===1&&!Infil.scim)ru++;}S.mission=null;ok('Brigida ruba e torna',te>8&&ru===te,ru+'/'+te);
 /* bordate */
 S.mission=Drive;Drive.start({seed:4,city:C().loc,mode:'fuga',lvl:0},()=>{});const n0=Drive.pur.length;for(let q=0;q<2;q++){const c=Drive.pur[0];c.salvo=0;c.stun=5;c.vx=c.vy=0;c.x=Drive.P.x+70;c.y=Drive.P.y;Drive.P.a=-Math.PI/2;Drive.P.vx=Drive.P.vy=0;Drive.ric=0;Input.pressed.KeyQ=true;for(let i=0;i<30;i++)step(1/60);}for(let i=0;i<130;i++)step(1/60);ok('due bordate affondano',Drive.pur.length===n0-1,n0+' -> '+Drive.pur.length);S.mission=null;
 /* testi della guida e finestre delle missioni */
 howTo();ok('guida',/Brigida/.test(MOD.innerText)&&!/undefined/.test(MOD.innerText));modalDone(0);for(const k of['preda','scavo','pedina','foto','radio']){preMission(k);await z(5);ok('finestra '+k,!/undefined|squadra/.test(MOD.innerText));modalDone(MOD.querySelectorAll('.bt button').length-1);await z(5);}
 return R;});
console.log(R.join('\n'));console.log(er.length?er.slice(0,4):'nessun errore');await b.close();process.exit(er.length||R.some(x=>x.startsWith('NO'))?1:0);})();
