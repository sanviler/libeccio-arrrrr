/* ==== MONDO DI ARRRRR!!: porti, ruoli, compagnie, casi. Personaggi e storie inventati per questo gioco.
   I porti esistevano davvero nel 1560; congiure, capitani e compagnie no ==== */
const CITIES={
 lavana:{n:'L’Avana',a:'all’Avana',lon:-82.38,lat:23.13,sky:'forte',hue:24,d:'Le flotte dell’argento si radunano qui. Anche chi le conta.'},
 santiago:{n:'Santiago',lon:-75.83,lat:20.02,sky:'monti',hue:12,d:'Una baia a collo di bottiglia: entrare è facile, uscire si paga.'},
 vega:{n:'La Vega',lon:-76.95,lat:17.95,sky:'monti',hue:200,d:'Giamaica, pochi coloni e molte capre. Nessuno fa domande, tranne le capre.'},
 santodomingo:{n:'Santo Domingo',lon:-69.9,lat:18.47,sky:'chiesa',hue:36,d:'La più vecchia delle città nuove. I segreti qui hanno già i nipoti.'},
 sanjuan:{n:'San Juan',lon:-66.1,lat:18.46,sky:'forte',hue:330,d:'Mura spesse, sentinelle annoiate e un vento che ruba i cappelli.'},
 cartagena:{n:'Cartagena',lon:-75.5,lat:10.4,sky:'forte',hue:18,d:'Smeraldi, zanzare e notai. Le zanzare sono le più oneste.'},
 nombre:{n:'Nombre de Dios',lon:-79.47,lat:9.58,sky:'palafitte',hue:160,d:'Una fila di baracche tra giungla e mare. Una volta l’anno ci passa tutto l’argento del Perù.'},
 veracruz:{n:'Veracruz',lon:-96.13,lat:19.2,sky:'vulcano',hue:6,d:'Un’isola di mattoni, un molo di catene e, in fondo, un vulcano con la neve in testa.'},
 campeche:{n:'Campeche',lon:-90.53,lat:19.85,sky:'piramide',hue:42,d:'Legno da tinta sulla spiaggia e pietre antichissime tra gli alberi.'},
 trujillo:{n:'Trujillo',lon:-85.95,lat:15.92,sky:'monti',hue:140,d:'Montagne verdi che cadono in acqua e un cannone che non spara da anni.'},
 hacha:{n:'Río de la Hacha',lon:-72.9,lat:11.55,sky:'palafitte',hue:46,d:'Pescatori di perle, sabbia rossa e un esattore con troppi anelli.'},
 margarita:{n:'Margarita',lon:-63.9,lat:11.03,sky:'chiesa',hue:300,d:'L’isola delle perle. Quelle vere sono finite, quelle false si vendono benissimo.'}
};

/* una persona della congiura per ogni fase, piu' chi tiene il timone */
const ROLES={
 cassiere:{n:'Usuraio',ph:'Oro',d:'Presta dobloni a chi non può renderli e poi chiede favori.',e:'Compra il silenzio: gli informatori costano 100 in più.'},
 falsario:{n:'Falsario',ph:'Carte false',d:'Patenti, sigilli, testamenti. La firma del re gli viene meglio che al re.',e:'Semina prove false: più indizi incerti mentono.'},
 corriere:{n:'Contrabbandiere',ph:'Contrabbando',d:'Conosce ogni insenatura e nessun doganiere, almeno di nome.',e:'Tiene pronte le scialuppe: i suoi cambiano porto più spesso.'},
 cifrista:{n:'Cartografo',ph:'Mappe',d:'Disegna le secche dove non sono e le tace dove sono.',e:'Cifrari più duri: due lettere note in meno.'},
 armiere:{n:'Cannoniere',ph:'Polvere',d:'Sente poco, perché ha sentito troppo da vicino.',e:'Rinforza i covi: una guardia in più.'},
 tecnico:{n:'Carpentiere',ph:'Trappole',d:'Ripara chiglie di giorno e costruisce tagliole di notte.',e:'Protegge i covi: più pappagalli da guardia e corde a campanelli.'},
 autista:{n:'Pilota',ph:'Rotta',d:'Entra in porto a occhi chiusi. Lo ha fatto, per scommessa.',e:'Addestra gli altri: ti notano prima negli inseguimenti.'},
 talpa:{n:'Spia',f:1,ph:'Tradimento',d:'Beve alla nostra tavola, ride alle nostre battute e prende appunti.',e:'Conosce il nostro Codice: la taglia su di te sale più in fretta.'},
 regista:{n:'Timoniere',ph:'Comando',d:'Decide la rotta di tutti. Nessuno lo ha mai visto sul ponte.'}
};
const TRAITS={
 capelli:{n:'Capelli',v:['neri','castani','biondi','rossi','grigi']},
 occhiali:{n:'Occhio',v:['con benda','senza benda']},
 segno:{n:'Segno',v:['cicatrice','orecchino','tatuaggio','nessun segno']},
 mano:{n:'Mano',v:['destra','sinistra','uncino']},
 vizio:{n:'Mania',v:['acquavite','dadi','tabacco','pappagallo','canzoni']},
 accento:{n:'Accento',v:['castigliano','portoghese','bretone','genovese','gallese']},
 copricapo:{n:'Copricapo',v:['cappello piumato','bandana','testa scoperta']},
 passo:{n:'Passo',v:['svelto','lento','gamba di legno']}
};
const MANO={destra:'la mano destra',sinistra:'la mano sinistra',uncino:'l’uncino'};
const TCLUE={
 capelli:v=>[`Un capello ${{neri:'nero',castani:'castano',biondi:'biondo',rossi:'rosso',grigi:'grigio'}[v]} incastrato nella cera di un sigillo.`,`Il barbiere del porto spazza ancora capelli ${v}.`],
 occhiali:v=>v[0]==='c'?['Una ricevuta del sarto: benda nera per un occhio, seta buona.','Un mozzo ricorda la benda. L’occhio, preferisce dimenticarlo.']:['Ha contato le vele all’orizzonte con tutti e due gli occhi.','Nessuna benda: la lavandaia giura che ha due occhi, e tutti e due cattivi.'],
 segno:v=>({cicatrice:['Il cerusico ricorda i punti: una cicatrice sulla guancia, cucita male.','Un oste parla di una cicatrice in pieno volto.'],orecchino:['Un orafo ha riparato un grosso orecchino d’oro. Pagato in anticipo.','Al buio si vedeva solo un orecchino che brillava.'],tatuaggio:['Dal colletto spuntano le onde di un tatuaggio.','Un vecchio marinaio riconosce il suo ago: un tatuaggio sul collo.'],'nessun segno':['Faccia pulita, nessun segno. Da queste parti è sospetto.','Tre testimoni, stessa risposta: né cicatrici, né ori, né inchiostro.']}[v]),
 mano:v=>v==='uncino'?['Quattro graffi paralleli sul tavolo della taverna: un uncino.','Il bicchiere era bucato. Solo un uncino li tiene così.']:[`Grafia inclinata: firma con la mano ${v}.`,`Il fodero pende dal lato opposto: estrae la spada con la ${v}.`],
 vizio:v=>({acquavite:['Conto aperto da un distillatore, lungo come una gomena.','Tre bottiglie di acquavite vuote, messe in fila per altezza.'],dadi:['Un paio di dadi piombati, consumati agli angoli.','Deve soldi a mezza banchina: sempre per i dadi.'],tabacco:['Cenere di tabacco sul davanzale, ancora tiepida.','La stanza odora di tabacco fino al soffitto.'],pappagallo:['Piume verdi sul mantello e un becco segnato sul pane.','In camera ripeteva tutto due volte. Una delle voci era di un pappagallo.'],canzoni:['Il vicino di branda conosce ormai tutte le strofe, anche quelle brutte.','Fischiava una canzone di mare, stonando sempre la stessa nota.']}[v]),
 copricapo:v=>({'cappello piumato':['Una piuma rossa nel fango, da cappello costoso.','Si è chinato per passare la porta: la piuma del cappello toccava la trave.'],bandana:['Una bandana stesa ad asciugare, annodata alla marinara.','L’oste ricorda una bandana e nessuna mancia.'],'testa scoperta':['Sole a picco, eppure girava a testa scoperta.','Scottature sulla fronte: niente cappello, niente bandana.']}[v]),
 passo:v=>v==='gamba di legno'?['Orme nella sabbia: un piede, un buco, un piede, un buco.','Toc, passo, toc: tutta la locanda conosce quella gamba di legno.']:[`Impronte sulla battigia: passo ${v}.`,`Il guardiano riconosce i passi sul pontile: passo ${v}.`],
 accento:v=>[`Ha imprecato per un’ora intera: accento ${v}, senza dubbi.`,`Il frate confessore non dovrebbe dirlo, ma l’accento era ${v}.`]
};
/* interrogatorio: la mania dice che cosa fa parlare e che cosa fa chiudere ogni persona */
const TALK={
 acquavite:{ok:'garbo',no:'fretta',x:'Guarda la bottiglia sullo scaffale come si guarda un vecchio amico.'},
 dadi:{ok:'prove',no:'garbo',x:'Studia le tue mani, non il tuo viso. Rispetta solo chi ha qualcosa da mettere sul tavolo.'},
 tabacco:{ok:'fretta',no:'prove',x:'Chiede ogni due minuti se può accendere la pipa. L’attesa lo logora.'},
 pappagallo:{ok:'garbo',no:'prove',x:'Il pappagallo sulla sua spalla ha già cominciato a parlare. Conviene essere gentili con entrambi.'},
 canzoni:{ok:'prove',no:'fretta',x:'Canticchia per prendere tempo, e di strofe ne ha parecchie. Serve un argomento solido.'}};
const TALKS={
 fretta:{n:'Mostra la passerella',hit:['Guarda l’asse, poi l’acqua, poi le pinne. Qualcosa comincia a cedere.','Risponde prima che tu finisca la domanda.'],mid:['Sospira e chiede quanto è profondo.','Dice un nome di nave, poi lo corregge.'],bad:['Si toglie gli stivali con calma. Sa nuotare benissimo.','Ride: la tua fretta gli ha appena detto molto.']},
 prove:{n:'Mostra le carte',hit:['Legge il foglio due volte. La seconda, sottovoce.','Riconosce il proprio sigillo e smette di negare.'],mid:['Tiene il foglio al contrario, ma annuisce.','Ammette solo quello che è già scritto.'],bad:['Mangia l’angolo della lettera e ti fissa.','Davanti alle carte ammutolisce.']},
 garbo:{n:'Offri da bere',hit:['Beve, si asciuga i baffi e comincia dall’inizio.','Al secondo bicchiere siete quasi parenti.'],mid:['Ringrazia. Parla del tempo, ma almeno parla.','Beve piano e concede un dettaglio.'],bad:['Annusa il bicchiere e lo versa a terra.','Prende la gentilezza per debolezza.']}};
const SCHEDA=t=>`capelli ${t.capelli}, ${t.occhiali}, ${t.segno}, ${t.mano==='uncino'?'uncino':'mano '+t.mano}, ${t.vizio}, accento ${t.accento}, ${t.copricapo}, ${t.passo==='gamba di legno'?t.passo:'passo '+t.passo}`;
const NAMES={
 f:['Ines','Catalina','Morgana','Brigida','Zenobia','Perla','Gwen','Isaura','Fiammetta','Beatriz','Maëlle','Nerina','Dolores','Oliva','Rosalba','Tamsin'],
 m:['Baldo','Rodrigo','Yann','Gaspare','Tristão','Owen','Lope','Bastiano','Corentin','Diogo','Ruggero','Emrys','Tello','Oberto','Nuno','Malo'],
 s:['Boccatorta','Tagliavento','Scannapesce','Rompiscoglio','Mangiasale','Senzanome','Malacqua','Frangionda','Squarciavela','Pancacorta','Dentidoro','Fiutavento','Cavalcamare','Ventotorto','Sputafuoco','Gambalesta','Testadura','Pellecotta','Fondobasso','Trovamare','Codaditopo','Catrame','Quattrodita','Occhiolesto','Strozzapane','Sartiame','Mastropece','Pesceluna','Granchio','Tiratardi','Fuggilesto','Contamonete','Scottadito','Malanotte','Bucastiva','Leccancora','Pelapolli','Mezzomarinaio','Zavorra','Ossobuco','Girabussola','Salmastro','Schiumanera','Acquamorta']};

/* campagna: sei casi, un filo che li lega */
const CAMPAIGN=[
 {org:'Compagnia del Sale',op:'Pozzo Amaro',n:5,brief:['Tre equipaggi della Fratellanza hanno fatto scorta d’acqua nella stessa settimana. Nessuno dei tre ha più voglia di cantare.','Qualcuno compra sale a carrettate e non ha un solo pesce da conservare.'],goal:'salare i pozzi di tutte le baie libere e prenderci per sete',end:'I pozzi sono dolci, il sale è finito in mare, dove peraltro stava già. Mamma Burrasca offre da bere: acqua.'},
 {org:'Confraternita dei Falsi Fari',op:'Buonanotte Marinai',n:5,brief:['Sulle scogliere si accendono fuochi dove nessuna carta segna un porto. Le navi li seguono, una volta sola.','C’è chi tiene il conto dei naufragi in anticipo. E c’è un Corsaro che naviga con una nave dipinta come la tua.'],goal:'spostare i fari dei Caraibi e mandare la nostra flotta sugli scogli',end:'I fari sono tornati al loro posto. Uno, per sicurezza, lo abbiamo tenuto noi.'},
 {org:'Banco Montebruno',op:'Doblone di Piombo',n:6,brief:['Il fabbro di Cartagena ha morso la paga e ci ha lasciato un dente: piombo, verniciato d’oro.','Un banco che nessuno ha mai visto presta monete false a ogni governatore, e in cambio chiede soltanto una firma.'],goal:'comprare ogni porto dei Caraibi con monete false',end:'I dobloni di piombo sono diventati ottime zavorre. I governatori, un po’ meno ricchi, sono diventati prudenti.'},
 {org:'Cavalieri della Secca',op:'Catena Lunga',n:6,brief:['Due fonderie lavorano di notte a un’unica catena, e gli anelli sono grandi come botti.','Chi chiude una baia tiene la flotta che c’è dentro. La nostra ci passa l’inverno.'],goal:'chiudere con una catena la baia dove la Fratellanza ripara le navi',end:'La catena adesso regge l’insegna di quattordici taverne. Ognuna sostiene di avere l’anello originale.'},
 {org:'Corte dei Naufraghi',op:'Notte dei Tizzoni',n:7,brief:['Sono sparite trenta botti di pece e tutti i gatti di bordo. I topi lo sanno sempre prima di noi.','I Naufraghi non hanno più una nave, e hanno deciso che non deve averla nessuno.'],goal:'incendiare in una sola notte ogni nave pirata alla fonda',end:'Le navi galleggiano ancora. I gatti sono tornati, grassi e senza una spiegazione.'},
 {org:'Casa Senzavento',op:'Bonaccia',n:8,brief:['Sale, fari, piombo, catene, fuoco: ogni conto pagato porta la stessa firma, una vela sgonfia.','Casa Senzavento vuole un mare immobile, dove ogni nave chiede il permesso per muoversi. Il Corsaro lavora per loro. Forse da sempre.'],goal:'far firmare a dodici governatori la stessa condanna e chiudere per sempre il mare libero',end:'La vela sgonfia di Casa Senzavento è appesa in taverna. Ogni tanto, senza finestre aperte, si gonfia da sola.'}
];
const FREE_ORGS=['Compagnia dell’Alga Nera','Fratelli Zavorra e Figli','La Quinta Ancora','Gilda dei Becchini di Mare','Casa Barracuda','I Creditori del Diavolo','Ordine della Lisca'];
const FREE_OPS=[['Pesce Spada','rubare la nave ammiraglia di Mamma Burrasca'],['Ultima Botte','affondare ogni carico di acquavite dei Caraibi'],['Vela Stracciata','comprare i velai e lasciarci senza vele'],['Messa Cantata','far saltare la santabarbara della Fratellanza'],['Pappagallo Muto','rubare il libro del Codice e pubblicarne i segreti'],['Coda di Balena','vendere le nostre rotte al miglior offerente']];

const AGENTS=[
 {id:'nives',n:'Nerea Codagatta',g:'f',d:'Ex ladra di campanili. Cammina sulle travi, mai sulle assi.',sk:{ombra:3,volante:1,segnali:2,cifra:1},look:{capelli:'neri',occhiali:'senza benda',segno:'orecchino',copricapo:'bandana'}},
 {id:'tancredi',n:'Tano Mezzavela',g:'m',d:'Ha perso quattro navi e un occhio, sempre di poco e sempre in velocità.',sk:{ombra:1,volante:3,segnali:1,cifra:2},look:{capelli:'castani',occhiali:'con benda',segno:'cicatrice',copricapo:'cappello piumato'}},
 {id:'dalila',n:'Dalila Contastelle',g:'f',d:'Figlia di un cartografo. Legge le stelle, le lanterne e i bugiardi.',sk:{ombra:1,volante:1,segnali:3,cifra:2},look:{capelli:'rossi',occhiali:'senza benda',segno:'nessun segno',copricapo:'cappello piumato'}}
];
const SKILLS={ombra:{n:'Lama',d:'Passi più silenziosi, scassi più rapidi, dardi in più e più forza nei duelli'},volante:{n:'Vela',d:'Nave più agile e meno riconoscibile'},segnali:{n:'Cannocchiale',d:'Mira più larga sulle lanterne, ronde più lente'},cifra:{n:'Cifra',d:'Più lettere già note nei messaggi'}};
const GEAR={
 dardi:{n:'Cerbottana',s:'Dardi',c:60,max:12,d:'Dardi con l’erba del sonno. Un soffio, un pisolino. Click sinistro.'},
 fumo:{n:'Pignatte di fumo',s:'Fumo',c:120,max:4,inizio:1,d:'Una nuvola che blocca la vista. Tasto 1.'},
 esca:{n:'Dobloni di piombo',s:'Monete',c:90,max:4,inizio:2,d:'Tintinnano dove vuoi tu. Nessuna guardia resiste. Tasto 2.'},
 emp:{n:'Fischietto del Libeccio',s:'Raffica',c:180,max:3,inizio:1,d:'Chiama una raffica: spegne le candele, zittisce i pappagalli e allenta le corde per 12 secondi. Tasto 3.'},
 benda:{n:'Fiaschette',s:'Fiasca',c:100,max:3,inizio:1,d:'Acquavite sulle ferite: 40 punti salute. Tasto 4.'}};
const DIFF=[
 {n:'Mozzo',d:'Mare calmo e guardie mezze addormentate.',iv:56,guard:-1,see:.75,dmg:.6,sig:1.3,keys:7,rep:.7,auto:true},
 {n:'Marinaio',d:'L’esperienza consigliata.',iv:44,guard:0,see:1,dmg:1,sig:1,keys:5,rep:1,auto:true},
 {n:'Nostromo',d:'Meno ore, occhi più attenti. I sospetti li escludi tu.',iv:36,guard:1,see:1.2,dmg:1.25,sig:.85,keys:3,rep:1.2,auto:false},
 {n:'Leggenda',d:'Per chi mangia scogli a colazione.',iv:30,guard:2,see:1.4,dmg:1.6,sig:.72,keys:2,rep:1.4,auto:false}];
const RANKS=['Mozzo','Marinaio','Gabbiere','Nostromo','Capitano','Vento di Libeccio'];
const HIDE={magazzino:['Magazzino','Deposito','Cantina'],villa:['Palazzo','Residenza','Tenuta'],ufficio:['Dogana','Capitaneria','Fortino'],nave:['Galeone','Caravella','Brigantino']};
const HIDE2={magazzino:['delle Botti','del Cordaio','dei Tre Topi','della Pece','del Guercio'],villa:['dei Coralli','delle Buganvillee','del Governatore','delle Scimmie','dei Mercanti'],ufficio:['della Regina','del Molo Vecchio','dei Sigilli','della Lanterna','di San Telmo'],nave:['Santa Pazienza','Donna Isabella','Tre Fratelli','Gallo Cieco','Buona Speranza']};

/* frasi dei messaggi cifrati: maiuscole, senza accenti ne' apostrofi */
const MSGT={
 capelli:v=>`HA I CAPELLI ${v}`,
 occhiali:v=>v[0]==='c'?'PORTA UNA BENDA SULL OCCHIO':'NON PORTA NESSUNA BENDA',
 segno:v=>v==='nessun segno'?'NON HA NESSUN SEGNO SUL VOLTO':v==='orecchino'?'PORTA UN ORECCHINO D ORO':v==='cicatrice'?'HA UNA CICATRICE IN FACCIA':'HA UN TATUAGGIO SUL COLLO',
 mano:v=>v==='uncino'?'HA UN UNCINO AL POSTO DELLA MANO':`TIENE LA SPADA CON LA ${v}`,
 vizio:v=>({acquavite:'NON RINUNCIA MAI ALL ACQUAVITE',dadi:'PERDE SEMPRE AI DADI',tabacco:'FUMA TABACCO GIORNO E NOTTE',pappagallo:'GIRA CON UN PAPPAGALLO',canzoni:'CANTA CANZONI DI MARE'})[v],
 accento:v=>`PARLA CON ACCENTO ${v}`,
 copricapo:v=>v==='testa scoperta'?'GIRA SEMPRE A TESTA SCOPERTA':v==='bandana'?'PORTA SEMPRE LA BANDANA':'HA UN CAPPELLO CON LA PIUMA',
 passo:v=>v==='gamba di legno'?'HA UNA GAMBA DI LEGNO':`HA IL PASSO ${v}`};
const MSG_INIZIO=['CORPO DI MILLE BALENE','AI FRATELLI IN ASCOLTO','LEGGI E POI MANGIA QUESTO FOGLIO','DAL PONTE DI COMANDO'];
const MSG_FINE=['SALPIAMO CON LA MAREA','CHI TRADISCE BALLA SULLA PASSERELLA','PORTATE ACQUAVITE','IL VENTO GIRA PRESTO','BRUCIATE LE MAPPE'];
