/* La Ruota del Tempo GDR - il compendio (dati). tentativimarvelz.forumfree.it
   Flussi, talenti, classi e origini seguono l'impianto del gioco di ruolo ufficiale della Ruota del Tempo
   (d20, Wizards of the Coast, 2001), semplificato per il forum: livelli, numeri e descrizioni sono scritti
   e adattati per questo gioco. La Ruota del Tempo e' un'opera di Robert Jordan: gioco amatoriale senza
   scopo di lucro, personaggi originali. Codice di Skylark. */
window.RDT_DATA = window.RDT_DATA || {};
(function () {
  var A = "1 azione", R = "1 round", M = "1 minuto", IS = "Istantaneo", CO = "Concentrazione";
  /* flussi: nome, nome inglese, livello, affinita', talento, tempo, gittata, durata, descrizione, note */
  function F(n, en, lv, af, ta, ct, r, du, ds, tg) { return { n: n, it: en, lv: lv, af: af, ta: ta, ct: ct, r: r, du: du, ds: ds, tg: tg || "" }; }
  window.RDT_DATA.flussi = { items: [
    /* livello 0: i primi flussi delle novizie */
    F("Luce", "Light", 0, "Fuoco · Aria", "Elementalismo", A, "Personale", "Concentrazione", "Una sfera di luce fredda sopra il palmo o sospesa vicino a chi incanala. Non scalda, non brucia, e si spegne quando la mente si distrae.", "primo flusso delle novizie"),
    F("Accendere", "Create Fire", 0, "Fuoco", "Elementalismo", A, "3 metri", IS, "Fa nascere una fiamma su uno stoppino, nella legna o su un oggetto che può bruciare. Non serve contro una persona."),
    F("Riscaldare", "Heat", 0, "Fuoco", "Elementalismo", A, "Contatto", "10 minuti", "Scalda l’acqua di una tazza, un mantello bagnato, le mani gelate. Usato male, scotta."),
    F("Trovare l’acqua", "Locate Water", 0, "Acqua · Terra", "Elementalismo", "1 minuto", "1 chilometro", IS, "Indica la direzione dell’acqua più vicina, in superficie o sotto terra. Le Sapienti lo usano nel Deserto."),
    F("Pulire", "Cleanse", 0, "Acqua · Aria", "Elementalismo", A, "Contatto", IS, "Toglie polvere, fango e macchie da un abito o da una stanza piccola. Nella Torre lo si impara prima di tutto il resto, perché le novizie puliscono."),
    F("Suono", "Amplify", 0, "Aria", "Elementalismo", A, "Personale", "Concentrazione", "La voce arriva lontano, chiara, sopra il rumore di una folla o di una battaglia."),
    /* livello 1 */
    F("Braccia d’Aria", "Arms of Air", 1, "Aria", "Elementalismo", A, "15 metri", "Concentrazione", "Fili d’Aria spostano un oggetto, aprono una porta, sorreggono chi cade. Contro una persona: tiro di Forza per liberarsi.", "versatile"),
    F("Legare", "Bind", 1, "Aria", "Elementalismo", A, "15 metri", "Concentrazione", "Fili d’Aria stretti attorno a braccia e gambe: il bersaglio resta immobile finché chi incanala tiene il flusso o non viene legato a sua volta. Chi non incanala non vede nulla.", "il classico"),
    F("Imbavagliare", "Gag", 1, "Aria", "Elementalismo", A, "15 metri", "Concentrazione", "Un tampone d’Aria in bocca: niente grida, niente ordini, niente parole che contano."),
    F("Scrutare", "Delve", 1, "Spirito · Acqua · Aria · Terra · Fuoco", "Guarigione", "1 minuto", "Contatto", IS, "Si capisce che cosa non va in un corpo: una febbre, una ferita interna, un veleno, la stanchezza. Le Gialle lo fanno meglio di tutte.", "prima di ogni Guarigione"),
    F("Origliare", "Eavesdrop", 1, "Aria", "Elementalismo", A, "30 metri", "Concentrazione", "Un flusso d’Aria porta all’orecchio le parole dette in un’altra stanza. Un flusso di protezione lo blocca."),
    F("Nebbia", "Fog", 1, "Acqua · Aria", "Elementalismo", A, "60 metri", "10 minuti", "Una nebbia fitta si alza dal suolo o dall’acqua e nasconde chi c’è dentro."),
    F("Avvertimento", "Ward against People", 1, "Spirito · Aria", "Protezione", "1 minuto", "Una stanza", "8 ore", "Chi incanala sente quando qualcuno attraversa la soglia protetta. Le Aes Sedai in viaggio lo tessono attorno alla tenda."),
    /* livello 2 */
    F("Specchio delle Nebbie", "Mirror of Mists", 2, "Aria · Fuoco · Spirito", "Illusione", A, "Personale", "1 ora", "Cambia il modo in cui gli altri vedono chi incanala: più alto, più temibile, con un altro volto. Non inganna chi tocca, e non inganna chi vede i flussi.", "le Verdi lo amano"),
    F("Lama di Fuoco", "Blade of Fire", 2, "Fuoco", "Elementalismo", A, "Personale", "Concentrazione", "Una lama di fuoco nella mano vuota. Taglia come una spada e brucia ciò che tocca."),
    F("Indurire l’Aria", "Harden Air", 2, "Aria", "Elementalismo", A, "15 metri", "Concentrazione", "Un muro, una lastra, una scala d’Aria solida come il vetro. Si può stare in piedi sopra, si può fermare una carica."),
    F("Guarigione lieve", "Heal (lesser)", 2, "Spirito · Acqua · Aria", "Guarigione", R, "Contatto", IS, "Chiude ferite e lividi, spegne una febbre. Restituisce punti ferita al prezzo della stanchezza di chi viene guarito: si ha fame e sonno.", "costa al paziente"),
    F("Avvertimento contro l’Ombra", "Ward against Shadowspawn", 2, "Spirito · Fuoco", "Protezione", "10 minuti", "Un accampamento", "Fino all’alba", "Una barriera che la Progenie dell’Ombra sente come un dolore: i Trolloc girano al largo, i Myrddraal esitano."),
    F("Sentire la Progenie", "Sense Shadowspawn", 2, "Spirito", "Protezione", A, "1 chilometro", "1 ora", "Un brivido avverte che Trolloc, Svaniti o Draghkar sono vicini. I Custodi legati lo sentono attraverso il legame."),
    /* livello 3 */
    F("Scudo", "Shield", 3, "Spirito", "Protezione", A, "15 metri", "Concentrazione", "Si taglia via un altro incanalatore dalla Fonte. Uno scudo tessuto da più donne, o da una molto forte, non si rompe. Annodato, resta anche senza concentrazione.", "il più temuto"),
    F("Fulmine", "Call Lightning", 3, "Aria · Fuoco", "Elementalismo", R, "150 metri", IS, "Il cielo si apre e un fulmine cade dove si vuole. Più facile con il temporale, possibile anche col sereno."),
    F("Palla di fuoco", "Fireball", 3, "Fuoco · Aria", "Elementalismo", A, "60 metri", IS, "Una sfera di fuoco scagliata contro un gruppo di nemici. Per le Aes Sedai vale il giuramento: mai contro chi non è Progenie dell’Ombra o Amico delle Tenebre, salvo per difendersi."),
    F("Scuotere la terra", "Earth Tremor", 3, "Terra", "Canto della Terra", R, "60 metri", IS, "Il suolo trema sotto i piedi di un gruppo: chi è in piedi cade, i muri deboli si crepano."),
    F("Raffica", "Harness the Wind", 3, "Aria", "Danza delle Nuvole", R, "60 metri", "Concentrazione", "Un vento forte e mirato: spinge una nave, spegne un incendio, butta giù dalle mura."),
    F("Il legame del Custode", "Warder Bond", 3, "Spirito", "Congiunzione", "1 ora", "Contatto", "Permanente", "Lega un Custode a un’Aes Sedai: lei sente dove si trova, il suo dolore e le sue emozioni; lui guarisce più in fretta, resiste alla fatica e sente la Progenie dell’Ombra. Si fa solo con il consenso, nella Torre.", "solo staff"),
    /* livello 4 */
    F("Guarigione", "Heal", 4, "Spirito · Acqua · Aria · Terra · Fuoco", "Guarigione", R, "Contatto", IS, "Una ferita grave, una malattia, un veleno: se il paziente è ancora vivo, quasi tutto si può aggiustare. Costa a lui e a chi incanala.", "le Gialle"),
    F("Recidere", "Sever", 4, "Spirito", "Protezione", "1 round", "Contatto", "Permanente", "Taglia per sempre la capacità di incanalare. Sulle donne si dice quietare, sugli uomini domare. La Rossa ne ha fatto un mestiere.", "solo staff"),
    F("Pioggia", "Call Rain", 4, "Acqua · Aria", "Danza delle Nuvole", "10 minuti", "Diversi chilometri", "Alcune ore", "Chiama nuvole e pioggia su una regione arida, o le scaccia. Il Popolo del Mare lo fa meglio di chiunque."),
    F("Muro di fuoco", "Wall of Fire", 4, "Fuoco", "Elementalismo", A, "30 metri", "Concentrazione", "Una barriera di fiamme alta quanto due uomini. Chi la attraversa brucia."),
    /* livelli alti e perduti */
    F("Costrizione", "Compulsion", 5, "Spirito · Aria · Acqua", "Illusione", R, "Contatto", "Variabile", "Piega la volontà di qualcuno. Il terzo dei Tre Giuramenti non lo vieta, ma nella Torre se ne parla come di una cosa sporca.", "proibito in pratica"),
    F("Terremoto", "Earthquake", 6, "Terra · Fuoco", "Canto della Terra", R, "300 metri", IS, "La terra si apre. Mura, ponti e torri crollano. Non lo si vede da secoli."),
    F("Viaggiare", "Travel", 7, "Spirito", "Viaggio", "1 round", "Personale", "Concentrazione", "Un passaggio aperto tra due luoghi. Sapere come si faceva è andato perduto: nel 979 nessuna Aes Sedai sa tessere questo flusso.", "perduto"),
    F("Fuoco malefico", "Balefire", 9, "Fuoco · Spirito", "Fuoco malefico", A, "Vista", IS, "Un filo di fuoco bianco cancella il bersaglio dal Disegno e ne disfa le ultime azioni. Proibito dalla Torre da tremila anni.", "perduto e proibito")
  ] };

  /* talenti e doni */
  window.RDT_DATA.talenti = { groups: [
    { k: "Il Potere Unico", n: "I talenti dei flussi", intro: "Ogni incanalatore ha uno o più talenti: famiglie di flussi che gli riescono naturali. Chi incanala sceglie un talento al primo livello e altri salendo; un flusso fuori dai propri talenti costa di più ed è più incerto.", items: [
      { n: "Elementalismo", w: "Fuoco, Aria, Acqua, Terra", ds: "Il talento più comune: luce, fuoco, fili d’Aria, nebbia, calore. Quasi tutte le novizie partono da qui." },
      { n: "Guarigione", w: "Spirito e tutti e cinque i Poteri", ds: "Scrutare e guarire ferite, malattie, veleni. Richiede pazienza, contatto e una mano ferma.", req: "Tipico dell’Ajah Gialla." },
      { n: "Protezione", w: "Spirito", ds: "Avvertimenti, schermi, scudi. È il talento di chi custodisce: stanze, accampamenti, prigionieri." },
      { n: "Illusione", w: "Spirito · Aria · Fuoco", ds: "Specchio delle Nebbie, travestimenti, luci e voci che non ci sono." },
      { n: "Danza delle Nuvole", w: "Aria · Acqua", ds: "Il tempo atmosferico: vento, pioggia, nebbia, tempeste.", req: "Le Cercavento del Popolo del Mare ne sono maestre." },
      { n: "Canto della Terra", w: "Terra", ds: "Sentire e muovere la terra: trovare metalli, scuotere il suolo, aprire una frana." },
      { n: "Congiunzione", w: "Spirito", ds: "Legami tra persone: il legame del Custode e i circoli, quando più donne uniscono il loro Potere.", req: "Il legame si tesse solo con lo staff." },
      { n: "Viaggio", w: "Spirito", ds: "Perduto da secoli. Lo si studia nei libri della Marrone, ma nessuna sa più come si fa.", req: "Non si può scegliere nel 979." },
      { n: "Fuoco malefico", w: "Fuoco · Spirito", ds: "Perduto e proibito. Esiste solo nei racconti della Guerra dell’Ombra.", req: "Non si può scegliere." }
    ] },
    { k: "Doni rari", n: "I doni", intro: "Doni che non si imparano: si hanno. Al massimo uno per personaggio, e solo con il permesso dello staff.", items: [
      { n: "Profezia", w: "Predire", lim: "Rarissimo", ds: "A volte, senza volerlo, si dice il futuro. Chi parla non ricorda le parole, e le parole si avverano." },
      { n: "Sognare", w: "Sognatore", lim: "Rarissimo", ds: "Sogni che sono presagi da interpretare. Nessuna Aes Sedai vivente ha questo dono, che si sappia." },
      { n: "Camminare nei sogni", w: "Tel’aran’rhiod", lim: "Raro", ds: "Entrare nel Mondo dei Sogni a volontà. Tra le Sapienti Aiel qualcuna lo sa fare; nella Torre nessuna." },
      { n: "Leggere le tracce", w: "Residui", lim: "Raro", ds: "Vedere i residui dei flussi tessuti in un luogo: chi ha incanalato, e che cosa." },
      { n: "Creare", w: "Fare ter’angreal", lim: "Perduto", ds: "Costruire oggetti del Potere. Nessuna lo sa fare da millenni." },
      { n: "Sentire il dono", w: "Riconoscere chi incanala", lim: "Comune tra le Aes Sedai", ds: "Una donna che incanala sente il dono in un’altra donna, e lo sente vicino: per questo le Aes Sedai cercano ragazze nei villaggi." },
      { n: "Fratello dei lupi", w: "Parlare con i lupi", lim: "Leggendario", ds: "Sentire i pensieri dei lupi e farsi sentire. Non c’entra il Potere. Nel 979 nessuno ci crede più.", req: "Solo con lo staff." },
      { n: "Fiutare la violenza", w: "Fiutatore", lim: "Raro", ds: "Sentire l’odore di una violenza passata e seguirla, come un segugio. Lo usano i cacciatori di ladri." }
    ] }
  ] };

  /* classi */
  window.RDT_DATA.classi = { groups: [
    { k: "Classi base", n: "Le classi", intro: "Ogni personaggio comincia con una classe. Si può prenderne un’altra salendo di livello, d’accordo con lo staff.", items: [
      { n: "Algai’d’siswai", w: "Guerriero Aiel", lim: "Solo Aiel", ds: "Lancia, scudo di cuoio e il velo nero alzato prima di uccidere. Corre per giorni nel Deserto e combatte senza spada, perché la spada non la tocca.", req: "PF alti, bonus a Furtività e Sopravvivenza, una società guerriera." },
      { n: "Armigero", w: "Soldato, guardia, mercenario", ds: "Chi vive di armi: soldati di Andor, lancieri dei Confini, guardie di carovana, Figli della Luce.", req: "Il miglior attacco, le migliori armature, doti di combattimento a ogni livello pari." },
      { n: "Iniziata", w: "Incanalatrice addestrata", lim: "Sa incanalare", ds: "Chi ha imparato il Potere in una scuola: novizie e Ammesse della Torre, apprendiste delle Sapienti, Cercavento del Popolo del Mare.", req: "Più flussi conosciuti, migliore controllo, talenti in più." },
      { n: "Selvatica", w: "Incanalatrice senza scuola", lim: "Sa incanalare", ds: "Ha imparato da sola, spesso senza saperlo: guarisce le capre del villaggio, sente il tempo che cambia. Ha un blocco che le impedisce di incanalare se non in certe condizioni.", req: "Meno flussi, più forza grezza. Il blocco va scelto con lo staff." },
      { n: "Nobile", w: "Casate, corti, intrighi", ds: "Nato per comandare o per servire chi comanda. A Cairhien gioca al Gioco delle Casate da quando sa parlare.", req: "Reputazione, ricchezza, abilità sociali; un seguito." },
      { n: "Viandante", w: "Ladro, menestrello, mercante, spia", ds: "Chi vive di ingegno e di strada: borseggiatori di Tear, mercanti, menestrelli, informatori.", req: "Molte abilità, colpo alle spalle, fortuna." },
      { n: "Boscaiolo", w: "Cacciatore, guida, esploratore", ds: "Chi conosce i boschi e le colline: arcieri dei Fiumi Gemelli, battitori dei Confini, cacciatori.", req: "Arco, tracce, sopravvivenza; nemico prescelto." }
    ] },
    { k: "Classi di prestigio", n: "Le classi di prestigio", intro: "Si entra in una classe di prestigio quando la storia del personaggio lo porta lì: una prova, un giuramento, un maestro. Sempre con lo staff.", items: [
      { n: "Aes Sedai", w: "Ha superato la prova dell’Ammessa e giurato i Tre Giuramenti", lim: "Iniziata, la Torre", ds: "Sceglie un’Ajah, non può mentire, non usa il Potere come arma se non contro l’Ombra o per difendersi. Porta l’anello del Grande Serpente e lo scialle con la frangia del colore della sua Ajah." },
      { n: "Custode", w: "Il guerriero legato a un’Aes Sedai", lim: "Armigero o Boscaiolo, un legame", ds: "Combatte, sorveglia, sente la sua Aes Sedai attraverso il legame. Porta il mantello che cambia colore e si confonde con quello che c’è dietro." },
      { n: "Maestro di spada", w: "Ha sconfitto un altro maestro", lim: "Armigero", ds: "Le forme della spada a un livello che pochi raggiungono: il personaggio può portare una lama con l’airone." },
      { n: "Comandante", w: "Guida uomini in battaglia", lim: "Armigero o Nobile", ds: "Capitani della Guardia della Regina, generali di Cairhien, condottieri dei Confini." },
      { n: "Menestrello", w: "Storie, musica e notizie", lim: "Viandante", ds: "Il mantello di toppe colorate, l’arpa e il flauto, un repertorio che va dalle saghe alle barzellette. E ascolta tutto." },
      { n: "Cacciatore di ladri", w: "Trova ciò che è stato rubato", lim: "Viandante o Boscaiolo", ds: "A pagamento, per conto di chiunque. Alcuni hanno il dono di fiutare la violenza." },
      { n: "Sapiente", w: "Le donne che guidano gli Aiel", lim: "Aiel, Iniziata o Selvatica", ds: "Non tutte incanalano, tutte comandano. Alcune camminano nei sogni." },
      { n: "Cercavento", w: "Le incanalatrici del Popolo del Mare", lim: "Atha’an Miere, Iniziata", ds: "Comandano il vento e le onde per la loro nave. Non dicono a nessuno, soprattutto alla Torre, quante sono." }
    ] }
  ] };

  /* origini */
  window.RDT_DATA.origini = { groups: [
    { k: "Tar Valon e le Terre dell’Ovest", n: "I popoli delle terre di mezzo", items: [
      { n: "Tar Valon", w: "Ponti bianchi e occhi della Torre", ds: "Chi è nato sull’Isola parla con le Aes Sedai come altri con il fornaio. Mercanti, servitori della Torre, soldati della Guardia della Torre.", req: "Lingua: comune; conosce la Torre e la città." },
      { n: "Andor e i Fiumi Gemelli", w: "Il regno del Leone Bianco", ds: "Caemlyn ha la Regina, la Guardia della Regina e un’alleanza antica con la Torre. Più a ovest, i Fiumi Gemelli: arcieri, pastori e lana, gente testarda.", req: "Bonus a una tra Artigianato, Cavalcare o Sopravvivenza; arco lungo dei Fiumi Gemelli." },
      { n: "Cairhien", w: "Il Gioco delle Casate", ds: "Piccoli di statura, vestiti scuri con le strisce dei colori di casa sul petto, maniere perfette e coltelli nascosti. Ogni gesto è una mossa.", req: "Bonus a Intuizione e Raggirare; Daes Dae’mar." },
      { n: "Tear", w: "La Pietra e i Sommi Signori", ds: "I Sommi Signori comandano dalla Pietra; il popolo lavora, paga e tace. Incanalare è vietato per legge.", req: "Bonus a Intimidire o Commerciare." },
      { n: "Illian", w: "I Nove e l’Assemblea", ds: "Porto ricco, Consiglio dei Nove, un re che regna e un’Assemblea che discute. I Compagni del re sono soldati scelti.", req: "Bonus a Diplomazia o Navigare." },
      { n: "Amadicia e Ghealdan", w: "La Luce dei Figli", ds: "Ad Amador i Figli della Luce contano più del re. Incanalare è un crimine, e per molti le Aes Sedai sono streghe.", req: "Chi viene da qui guarda le Aes Sedai con sospetto, o le teme." },
      { n: "Altara e Murandy", w: "Coltelli e orgoglio", ds: "A Ebou Dar si porta il coltello alla cintura e lo si usa nei duelli. Nel Murandy ogni signore si crede re, e tutti litigano con Andor.", req: "Bonus a Raggirare o all’uso del coltello." },
      { n: "Arad Doman e Tarabon", w: "Mercanti e veli", ds: "Le donne del Domani hanno fama di saper piegare un uomo con un sorriso; i Tarabonesi portano veli e guardano a Tanchico. Tra i due, la Piana di Almoth.", req: "Bonus a Commerciare o Persuasione." }
    ] },
    { k: "Ai confini del mondo", n: "Popoli di frontiera", items: [
      { n: "Marche di Confine", w: "Shienar, Arafel, Kandor, Saldaea", ds: "Sulla Macchia si combatte da tremila anni. I Confinari dormono con la spada vicino al letto e ricordano il Malkier caduto.", req: "Bonus a Combattimento e Sopravvivenza; conosce la Progenie dell’Ombra." },
      { n: "Aiel", w: "Il popolo del Deserto", ds: "Dodici clan, le società guerriere, il ji’e’toh che regola onore e obbligo. Dopo la Guerra Aiel sono tornati oltre la Dorsale del Drago, ma non tutti.", req: "Bonus a Furtività, Sopravvivenza, Resistenza; un clan e una setta (o le Sapienti)." },
      { n: "Popolo del Mare", w: "Atha’an Miere", ds: "Vivono sulle navi, con gli orecchini, le catenelle e i piedi nudi sul ponte. Contrattano come respirano.", req: "Bonus a Navigare, Equilibrio, Commerciare." },
      { n: "Ogier", w: "Gli stedding", ds: "Alti il doppio di un uomo, lenti a decidere, cantori del legno e costruttori di città. Vivono secoli e si ammalano se stanno troppo lontani da uno stedding.", req: "Solo con lo staff. Forza e Costituzione alte, Destrezza bassa." },
      { n: "Popolo Viaggiante", w: "Tuatha’an, la Via della Foglia", ds: "Carri dipinti, musica e la promessa di non fare violenza a nessuno, mai. Gli Aiel non li toccano, e non ne parlano.", req: "Non possono essere guerrieri." }
    ] }
  ] };

  /* l'Ombra: nome, nome inglese, minaccia 1-5, natura, taglia, dove, descrizione, nel gioco */
  function O(n, en, cl, ca, sz, ha, ds, no) { return { n: n, en: en, cl: cl, ca: ca, sz: sz, ha: ha, ds: ds, no: no || "" }; }
  window.RDT_DATA.ombra = { items: [
    O("Trolloc", "Trolloc", 2, "Progenie dell’Ombra", "Grande", "La Macchia, a ondate oltre i Confini", "Metà uomo e metà bestia: muso da lupo, da capra o da cinghiale, zanne e zoccoli. Combatte in branchi divisi in pugni, mangia tutto, anche i caduti.", "Uno da solo è un problema per un soldato; un pugno è un problema per un villaggio."),
    O("Myrddraal", "Myrddraal, Svanito", 4, "Progenie dell’Ombra", "Media", "Ovunque l’Ombra mandi i suoi", "Pelle bianca come un verme, nessun occhio, un mantello nero che non si muove col vento. Il suo sguardo paralizza di paura; le sue lame lasciano ferite che non si chiudono.", "Guida i Trolloc. Muore lentamente: si agita anche dopo il colpo mortale."),
    O("Draghkar", "Draghkar", 4, "Progenie dell’Ombra", "Media", "Il cielo notturno", "Bellissimo e alato, con la pelle pallida. Canta: chi lo sente va verso di lui. Poi bacia, e il bacio prende l’anima e la vita.", "Rari. Mandati per uccidere una persona precisa."),
    O("Segugio Nero", "Darkhound", 4, "Progenie dell’Ombra", "Media", "Notti di caccia senza luna", "Cani grossi come pony che lasciano impronte nella pietra. La loro bava avvelena, il loro sangue scioglie il metallo. Solo l’alba o un colpo fortunato li ferma.", "Cacciano in muta, inseguendo una preda scelta."),
    O("Uomo Grigio", "Grey Man", 5, "Anima venduta", "Media", "Dovunque ci sia un bersaglio", "Un assassino che ha dato la propria anima all’Ombra. Nessuno lo nota: lo sguardo scivola via da lui, anche quando è accanto. Si capisce che c’era quando il bersaglio è morto.", "Usati contro Aes Sedai, re, e chi conta davvero."),
    O("Verme", "Worm, Jumara", 5, "Creatura della Macchia", "Enorme", "Le valli della Macchia", "Un verme lungo come un villaggio che si muove sotto il terreno marcio. Neanche i Myrddraal lo avvicinano volentieri.", "Solo in eventi dello staff."),
    O("Le cose della Macchia", "Blight creatures", 3, "Creatura della Macchia", "Varia", "La Macchia", "Alberi che afferrano, rampicanti che pungono, insetti grossi come un pugno, bestie senza nome. Nella Macchia è vivo tutto, e tutto vuole mangiare.", "Ogni giorno nella Macchia è un tiro di Sopravvivenza."),
    O("Mashadar", "Mashadar", 5, "Il male di Shadar Logoth", "Immenso", "Shadar Logoth, di notte", "Una nebbia argentea che scorre per le strade morte della città. Se tocca qualcuno, lo uccide.", "Non si combatte: si scappa, prima che faccia buio."),
    O("Il Vento Nero", "Machin Shin", 5, "Il male delle Vie", "Immenso", "Le Vie degli Ogier", "Qualcosa che vive nelle Vie da quando sono state contaminate. Si sente arrivare come un vento e voci che sussurrano. Prende la mente.", "Chi entra nelle Vie lo fa a suo rischio."),
    O("Amico delle Tenebre", "Darkfriend", 2, "Umano", "Media", "Ovunque, anche nella Torre", "Gente normale che ha giurato al Tenebroso: un fornaio, una nobile, un soldato. Si riconoscono con segni e parole d’ordine. Sono più di quanti si creda.", "Un buon antagonista da giocata: nessuno sa chi è.")
  ] };

  /* il mercato: botteghe e prezzi (1 corona d'oro = 10 marchi d'argento = 100 penny d'argento = 1000 penny di rame) */
  window.RDT_DATA.mercato = {
    intro: "Le monete di Tar Valon valgono ovunque, quelle di Andor quasi ovunque. Per semplicità: una corona d’oro vale dieci marchi d’argento, un marco dieci penny d’argento, un penny d’argento dieci penny di rame. Gli acquisti si fanno giocando: si entra in bottega, si contratta, si paga.",
    shops: [
      { n: "Il Mercato del Ponte", where: "Tar Valon · L’Isola", f: "65123572", ds: "Bancarelle e botteghe ai piedi di un ponte bianco: tutto quello che arriva sull’Erinin passa di qui.", items: [["Pane, formaggio e vino per un giorno", "5 penny d’argento"], ["Mantello di lana buona", "2 marchi d’argento"], ["Stivali da viaggio", "3 marchi d’argento"], ["Lanterna e olio", "8 penny d’argento"], ["Carta, inchiostro e penne", "1 marco d’argento"], ["Una lettera portata fino a Caemlyn", "5 penny d’argento", "con il corriere"]] },
      { n: "L’armaiolo della Guardia", where: "Tar Valon · vicino alle caserme", f: "65123572", ds: "Fabbro e armaiolo che lavora per la Guardia della Torre, e per chi paga bene.", items: [["Pugnale", "1 marco d’argento"], ["Spada", "1 corona d’oro"], ["Spada con l’airone", "Non è in vendita", "si conquista"], ["Arco lungo dei Fiumi Gemelli", "6 marchi d’argento"], ["Lancia e scudo", "4 marchi d’argento"], ["Giaco di maglia", "4 corone d’oro"], ["Corazza a piastre", "15 corone d’oro"]] },
      { n: "Le stalle della Porta", where: "Tar Valon · oltre i ponti", f: "65123572", ds: "Cavalli da sella, da tiro e da guerra, con l’allevatore che ti racconta la discendenza fino alla trisavola.", items: [["Pony o mulo", "3 corone d’oro"], ["Cavallo da sella", "8 corone d’oro"], ["Cavallo da guerra", "30 corone d’oro", "addestrato"], ["Sella e finimenti", "2 corone d’oro"], ["Stallo e biada per una notte", "3 penny d’argento"]] },
      { n: "La locanda", where: "Ogni città, ogni strada", f: "65123574", ds: "Dalla Benedizione della Regina di Caemlyn all’ultima stamberga di frontiera: un letto, un piatto, le chiacchiere.", items: [["Pasto caldo", "2 penny d’argento"], ["Boccale di birra o di vino", "1 penny d’argento"], ["Letto in camera comune", "3 penny d’argento"], ["Stanza tutta per sé", "1 marco d’argento"], ["Bagno caldo", "2 penny d’argento"]] },
      { n: "Erbe e rimedi", where: "Le Sapienze dei villaggi", f: "65123574", ds: "In ogni villaggio c’è una Sapienza, la donna che cura e consiglia. Le erbe costano poco; i consigli, a volte, molto.", items: [["Tè di radice di pecora contro la febbre", "5 penny di rame"], ["Unguento per le ferite", "3 penny d’argento"], ["Erbe per dormire", "2 penny d’argento"], ["Antidoto comune", "1 marco d’argento", "non funziona su tutto"]] },
      { n: "I magazzini del Popolo del Mare", where: "I porti del Mare delle Tempeste", f: "65123583", ds: "Seta, avorio, spezie e cose che vengono da posti di cui nessuno sa il nome. Il prezzo lo decide il Maestro delle Merci, dopo ore di trattativa.", items: [["Seta (un abito)", "5 corone d’oro"], ["Porcellana del Popolo del Mare", "10 corone d’oro e oltre"], ["Spezie di Shara", "2 corone d’oro la libbra"], ["Passaggio su una nave, per giorno", "2 marchi d’argento"], ["Cuendillar", "Inestimabile", "e quasi mai in vendita"]] }
    ],
    rules: [
      "Gli acquisti si giocano: si apre una discussione nel luogo della bottega, si contratta con il personaggio dello staff o con un altro giocatore, si paga. Lo staff aggiorna il Borsellino nella scheda.",
      "All’inizio ogni personaggio ha il denaro della sua classe e della sua origine (vedi il capitolo sulla creazione del personaggio).",
      "Oggetti del Potere (angreal, ter’angreal, sa’angreal) non si comprano: si trovano, si ricevono, si rubano. Sempre con lo staff."
    ]
  };

  /* l'Antico Idioma: le parole si accendono al passaggio nei messaggi */
  window.RDT_DATA.antico = [
    ["Aes Sedai", "servitrici di tutti"], ["Tarmon Gai’don", "l’Ultima Battaglia"], ["Tel’aran’rhiod", "il Mondo dei Sogni, il mondo che non si vede"],
    ["Algai’d’siswai", "i combattenti della lancia"], ["Far Dareis Mai", "le Fanciulle della Lancia"], ["Daes Dae’mar", "il Gioco delle Casate"],
    ["ji’e’toh", "onore e obbligo"], ["toh", "obbligo, debito d’onore"], ["gai’shain", "votati alla pace: prigionieri Aiel che servono per un anno e un giorno"],
    ["saidar", "la metà femminile della Fonte Vera"], ["saidin", "la metà maschile della Fonte Vera, contaminata dal Tenebroso"],
    ["angreal", "oggetto che permette di incanalare più Potere"], ["sa’angreal", "angreal molto più potente"], ["ter’angreal", "oggetto del Potere con un effetto preciso"],
    ["ta’veren", "chi piega il Disegno intorno a sé"], ["Shadar Logoth", "il luogo dove aspetta l’Ombra"], ["Car’a’carn", "il capo dei capi"],
    ["Carai an Caldazar", "per l’onore dell’Aquila Rossa"], ["Al Ellisande", "per la Rosa del Sole"], ["Tai’shar Malkier", "vero sangue del Malkier"],
    ["Dovie’andi se tovya sagain", "è tempo di lanciare i dadi"], ["mashiara", "amata, e perduta"], ["cuendillar", "pietra del cuore: niente la spezza"],
    ["Tuatha’an", "il Popolo Viaggiante"], ["Atha’an Miere", "il Popolo del Mare"], ["Avendesora", "l’Albero della Vita"], ["Myrddraal", "Svanito"],
    ["Ba’alzamon", "il Cuore delle Tenebre"], ["Shayol Ghul", "la montagna della prigione del Tenebroso"]
  ];
})();
