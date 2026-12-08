/* =====================================================================
   RELICARIUM GDR · motore della skin (v2, "Arcana")
   relicariumprove.forumfree.it · l'Europa di oggi, reliquie e Numi.
   Notte (l'archivio a mezzanotte) e Giorno (pergamena e noce).
   Il motore (registro dei personaggi, "Con chi entri?", turni, taccuino,
   archivio, bollettino) deriva dai forum precedenti di Skylark;
   identita', testata con l'astrolabio, bacheca del caso, Lumiscopio, carta d'Europa,
   le sette chiavi, fascicolo con la tessera, compendio a carte, capitoli,
   tiri Forged in the Dark e orologi sono nuovi.
   Codice di Skylark, tutti i diritti riservati.
   ===================================================================== */
(function () {
  "use strict";
  var d = document, H = d.documentElement;
  if (window.REL && window.REL.ready) return;
  var I = (window.REL = window.REL || {});
  /* il compendio (rel-data.js) arriva solo quando serve */
  var DATA_SRC = (function () { var s = d.currentScript && d.currentScript.src; return s ? s.replace(/rel(\.min)?\.js(\?.*)?$/, "rel-data$1.js") : ""; })();
  var DATA_P = null;
  function needData() {
    if (window.REL_DATA && window.REL_DATA.numi) return Promise.resolve(window.REL_DATA);
    if (DATA_P) return DATA_P;
    DATA_P = new Promise(function (res) {
      if (!DATA_SRC) return res(window.REL_DATA || {});
      var s = d.createElement("script");
      s.src = DATA_SRC;
      s.onload = function () { res(window.REL_DATA || {}); };
      s.onerror = function () { DATA_P = null; res(window.REL_DATA || {}); };
      d.head.appendChild(s);
    });
    return DATA_P;
  }
  function idle(fn, wait) {
    setTimeout(function () { (window.requestIdleCallback || function (f) { return setTimeout(f, 1); })(fn, { timeout: 4000 }); }, wait || 0);
  }

  /* ---------- configurazione ---------- */
  var S = {
    bacheca: "65097464", presentazioni: "65097465", alleanze: "65097466", manuale: "65123565",
    schedario: "65123566", approvate: "65123567", revisione: "65123568", prestavolti: "65123569",
    cercasi: "65123570", png: "", cimitero: "", platonici: "", romantici: "", famiglia: "", nemici: "",
    chiacchiere: "65123588", giochi: "65123589", concluse: "65123590"
  };
  var PH = function (id, w) {
    return "https://images.unsplash.com/photo-" + id + "?w=" + (w || 1400) + "&q=60&auto=format&fit=crop";
  };
  /* luoghi di gioco: id -> [zona, foto Unsplash, riga, longitudine, latitudine, nome sulla carta] */
  var PLACES = {
    "65123571": ["venezia", "1728506972831-193841eb2961", "L’archivio segreto dell’Ordine, sotto le fondamenta: sale di studio, depositi di reliquie, la palestra e la sala delle mappe.", 12.338, 45.434, "Il Relicarium"],
    "65123572": ["venezia", "1712060950750-63181fec4bf7", "Calli, campi, palazzi e canali. Turisti, Biennale, nebbia d’inverno, e occhi alle finestre sbagliate.", 12.32, 45.44, "Venezia"],
    "65123573": ["venezia", "1551278670-c4b5b9aa37b8", "Murano e le fornaci, Torcello abbandonata, Poveglia chiusa al pubblico, e i fondali.", 12.42, 45.49, "La Laguna"],
    "65123574": ["sudovest", "1782408597812-348e988fd2f0", "Catacombe, cantieri della metro che trovano sempre qualcosa, musei, Firenze, Napoli sotterranea.", 12.5, 41.9, "Roma"],
    "65123575": ["sudovest", "1598537691169-9fdc5e2a9d8e", "Le catacombe, le aste di Drouot, la Bibliothèque, i castelli della Loira e le grotte dipinte.", 2.35, 48.86, "Parigi"],
    "65123576": ["sudovest", "1491156855053-9cdff72c7f85", "Musei, case d’aste di St James’s, la vecchia Edimburgo e pietre in cerchio nelle brughiere.", -0.12, 51.5, "Londra"],
    "65123577": ["sudovest", "1667571134624-9a17aba9d6c6", "Toledo e le sue spade, Barcellona, Granada, Lisbona e i porti delle caravelle.", -4.02, 39.86, "Toledo"],
    "65123578": ["sudovest", "1687711590276-e4793db3c191", "Berlino, i castelli di Baviera, i ghiacciai svizzeri, i canali di Amsterdam e banche che custodiscono più di quanto dicono.", 11.58, 48.14, "Monaco"],
    "65123579": ["sudovest", "1645046370274-44d26299757a", "Atene, Creta, Delfi, isole e relitti: qui le reliquie sono più vecchie dei nomi che portano.", 23.73, 37.98, "Atene"],
    "65123580": ["nordest", "1553713822-6b472e98ef99", "Praga dei golem e degli alchimisti, Vienna delle aste, Cracovia e le miniere di sale.", 14.42, 50.08, "Praga"],
    "65123581": ["nordest", "1778595066773-44db20c0ec85", "Transilvania, monasteri sulle rocce, Belgrado e Sarajevo: foreste dove i Numi non hanno mai smesso di svegliarsi.", 25.6, 45.65, "Transilvania"],
    "65123582": ["nordest", "1664825381616-5cb8397fd9b1", "Oslo, i fiordi, le tombe vichinghe, la Lapponia e l’Islanda dei vulcani.", 10.75, 59.91, "Oslo"],
    "65123583": ["nordest", "1621165398199-3eaccda1fc6c", "Il Gran Bazar, le cisterne bizantine e il mercato dove una reliquia si compra, si vende e si ruba.", 28.98, 41.01, "Istanbul"],
    "65123584": ["oltre", "1615811648503-479d06197ff3", "Il Cairo, Petra, Kyoto, Cusco: quando una traccia porta fuori dall’Europa.", 33.6, 34.4, "Verso il mondo"],
    "65123585": ["oltre", "1779678300273-6bbbd67493f4", "Luoghi senza indirizzo: santuari sepolti, città sommerse, i Sette Reliquiari.", 17.6, 36.6, "?"],
    "65123586": ["oltre", "1612133344617-e731b9dc2824", "Il mondo da cui vengono i Numi. Pochi lo hanno visto, e quasi nessuno ne parla bene.", null, null, ""],
    "65123587": ["oltre", "1453828423292-392a660a502f", "Flashback e missioni passate: prima del Relicarium, prima della reliquia.", null, null, ""]
  };
  var AREAS = {
    venezia: { n: "Venezia", s: "Il Relicarium, la città e la laguna", cat: "c65123571", img: "1712060950750-63181fec4bf7", num: "I", c: "#1d6b73" },
    sudovest: { n: "Europa del Sud e dell’Ovest", s: "Da Roma a Londra, da Toledo alle Alpi, fino ad Atene", cat: "c65123574", img: "1782408597812-348e988fd2f0", num: "II", c: "#b23a2e" },
    nordest: { n: "Europa del Nord e dell’Est", s: "Da Praga ai Carpazi, dai fiordi a Istanbul", cat: "c65123580", img: "1553713822-6b472e98ef99", num: "III", c: "#2e5b8c" },
    oltre: { n: "Oltre le mappe", s: "Il mondo, le rovine perdute, l’Altrove e i ricordi", cat: "c65123584", img: "1779678300273-6bbbd67493f4", num: "IV", c: "#8a6a1f" }
  };
  /* sezioni fuori dal gioco: foto e riga */
  var OFF = {
    "65097464": ["1590966237968-8ef11924362d", "Dispacci dell’Ordine, eventi e assenze."],
    "65097465": ["1519692958672-ee66611a9f40", "Posa lo zaino e presentati."],
    "65097466": ["1609587415882-97552f39c6c2", "Ponti verso gli altri forum."],
    "65123565": ["1603135732005-33be5acd8f92", "Il mondo, le regole, il sistema: da leggere prima della prima missione."],
    "65123566": ["1655722725332-9925c96dd627", "Ogni Cercatore ha un fascicolo."],
    "65123567": ["1646568779353-b9d2b903b3e1", "Fascicoli con il timbro dello staff: si parte."],
    "65123568": ["1779447178676-69f733bbccb9", "Fascicoli in attesa del timbro."],
    "65123569": ["1617643049077-7e2e755c8b8c", "Un volto per ogni Cercatore."],
    "65123570": ["1539635278303-d4002c07eae3", "Squadre, compagni di viaggio, rivali e vecchi debiti."],
    "65123588": ["1559607734-3484564973ae", "Fuori dal personaggio, davanti a un caffè."],
    "65123589": ["1547638375-ebf04735d792", "Giochi, sondaggi e contest."],
    "65123590": ["1549964336-67d7d7d74ac2", "Le missioni finite, negli schedari del Relicarium."]
  };
  var SHEETS = {}; SHEETS[S.approvate] = "approvata"; SHEETS[S.revisione] = "revisione"; SHEETS[S.schedario] = "revisione";
  var CERCASI = [S.cercasi];
  /* le sette vocazioni (i libretti del gioco) */
  var HOUSES = {
    legatore: { n: "Legatore", m: "Chi parla con i Numi", v: "Sente i Numi prima di vederli e li convince a restare. Lega più spiriti di chiunque e li tiene calmi quando tutto brucia.", c: "#1d6b73", az: "Legare ●●, Sondare ●" },
    invocatore: { n: "Invocatore", m: "Chi li chiama in battaglia", v: "Invoca i Numi in campo aperto e intreccia Formule una dopo l’altra. Il più pericoloso della squadra, e il più stanco a fine giornata.", c: "#b23a2e", az: "Invocare ●●, Combattere ●" },
    guardia: { n: "Guardia", m: "Chi resta in piedi", v: "Scudo, muro e ultimo uomo sul ponte. Protegge la squadra, regge i colpi e non si sposta.", c: "#c4862a", az: "Combattere ●●, Forzare ●" },
    scassinatore: { n: "Scassinatore", m: "Chi entra dove non si entra", v: "Serrature, allarmi, teche blindate e caveau di banca. Se una reliquia è chiusa a chiave, è già sua.", c: "#56636f", az: "Armeggiare ●●, Furtività ●" },
    erudito: { n: "Erudito", m: "Chi sa leggere i sigilli", v: "Lingue morte, codici, archivi, storia dell’arte. Trova la reliquia sulla carta prima che gli altri la trovino sul terreno.", c: "#7a5230", az: "Decifrare ●●, Studiare ●" },
    mediatore: { n: "Mediatore", m: "Chi tratta con tutti", v: "Aste, salotti, mercati neri e polizie di mezza Europa. Ha un contatto in ogni città e un debito in quasi tutte.", c: "#7b3f6e", az: "Convincere ●●, Ingannare ●" },
    navigatore: { n: "Navigatore", m: "Chi trova la strada", v: "Mappe, tracce, treni notturni, montagne e mari. Porta la squadra dove deve andare, e soprattutto la riporta indietro.", c: "#3f7a4a", az: "Destreggiarsi ●●, Sondare ●" }
  };
  I.S = S; I.PH = PH; I.PLACES = PLACES; I.AREAS = AREAS; I.OFF = OFF; I.SHEETS = SHEETS; I.CERCASI = CERCASI; I.HOUSES = HOUSES;
  I.YEARS = 0; /* si gioca nell'anno reale */
  I.PGMAX = 6;

  /* ---------- utilita' ---------- */
  function q(s, r) { return (r || d).querySelector(s); }
  function qa(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function el(tag, cls, html) {
    var e = d.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function txt(e) { return e ? (e.textContent || "").replace(/\s+/g, " ").trim() : ""; }
  var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
  function fold(s) { return String(s || "").toLowerCase().normalize("NFD").replace(MARKS, "").trim(); }
  function slug(s) { return fold(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function ls(k, v) {
    try {
      if (arguments.length < 2) return JSON.parse(localStorage.getItem("rel:" + k) || "null");
      if (v == null) localStorage.removeItem("rel:" + k);
      else localStorage.setItem("rel:" + k, JSON.stringify(v));
    } catch (e) { return null; }
  }
  function ss(k, v) {
    try {
      if (arguments.length < 2) return JSON.parse(sessionStorage.getItem("rel:" + k) || "null");
      if (v == null) sessionStorage.removeItem("rel:" + k);
      else sessionStorage.setItem("rel:" + k, JSON.stringify(v));
    } catch (e) { return null; }
  }
  function param(k, url) {
    var m = String(url || location.search).match(new RegExp("[?&]" + k + "=([^&#]*)", "i"));
    return m ? decodeURIComponent(m[1]) : "";
  }
  function safe(fn, name) {
    try { fn(); } catch (e) { if (window.console) console.warn("[Relicarium] " + (name || "") + ":", e); }
  }
  function api(u) {
    return fetch(u + (u.indexOf("?") > -1 ? "&" : "?") + "cookie=1", { credentials: "same-origin" }).then(function (r) {
      if (!r.ok) throw new Error("api " + r.status);
      return r.json();
    });
  }
  function getDoc(u) {
    return fetch(u, { credentials: "same-origin" }).then(function (r) { return r.arrayBuffer(); }).then(function (b) {
      var t = new TextDecoder("windows-1252").decode(b);
      return new DOMParser().parseFromString(t, "text/html");
    });
  }
  function unHtml(h) {
    var s = String(h || "")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<a [^>]*href="([^"]+)"[^>]*>[\s\S]*?<\/a>/gi, function (m, u) { return u.replace(/&amp;/g, "&"); })
      .replace(/<img [^>]*src="([^"]+)"[^>]*>/gi, " $1 ")
      .replace(/<\/(p|div|li)>/gi, "\n")
      .replace(/<[^>]+>/g, "");
    var t = d.createElement("textarea");
    t.innerHTML = s;
    return t.value;
  }
  function ago(ms) {
    var s = Math.max(0, (Date.now() - ms) / 1000);
    if (s < 60) return "adesso";
    if (s < 3600) return Math.floor(s / 60) + " min fa";
    if (s < 86400) return Math.floor(s / 3600) + " h fa";
    var g = Math.floor(s / 86400);
    return g === 1 ? "ieri" : g + " giorni fa";
  }
  function parseWhen(str) {
    var low = String(str || "").toLowerCase(), now = new Date(), day = null;
    var tm = low.match(/(\d{1,2}):(\d{2})/), dm = low.match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
    if (/oggi|today/.test(low)) day = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    else if (/ieri|yesterday/.test(low)) day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
    else if (dm) day = new Date(+dm[3] < 100 ? 2000 + +dm[3] : +dm[3], +dm[2] - 1, +dm[1]);
    if (!day) return 0;
    if (tm) day.setHours(+tm[1], +tm[2]);
    return day.getTime();
  }
  function myId() {
    var a = q(".menuwrap .left > li:first-child > a[class*=user]") || q(".menuwrap a[class^=user]");
    var m = a ? a.className.match(/user(\d+)/) : null;
    return m ? m[1] : "";
  }
  function isStaff() { return /(^|\s)(admin|g1|g2)(\s|$)/.test(d.body.className); }
  function fid() {
    var m = d.body.className.match(/(?:^|\s)f(\d{6,})/);
    return m ? m[1] : param("f");
  }
  function tid() {
    var m = d.body.className.match(/(?:^|\s)t(\d{6,})/);
    return m ? m[1] : param("t");
  }
  function isGame(f) { return !!PLACES[String(f || "")]; }
  function areaOf(f) { var p = PLACES[String(f || "")]; return p ? p[0] : ""; }
  function houseKey(v) {
    var k = fold(v).replace(/^(vocazione|libretto)\s+/, "").split(/[\s,(]/)[0];
    return HOUSES[k] ? k : "";
  }
  function roman(n) {
    var r = "", v = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
    v.forEach(function (p) { while (n >= p[0]) { r += p[1]; n -= p[0]; } });
    return r;
  }

  /* data di gioco: si gioca oggi, nel giorno e nell'anno reali */
  var MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  var GIORNI = ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"];
  function icDate() {
    var n = new Date(), y = n.getFullYear() - I.YEARS;
    if (I.YEAR) y = +I.YEAR;
    var t = new Date(n.getTime());
    return { d: t, day: GIORNI[t.getDay()], n: t.getDate(), m: MESI[t.getMonth()], y: y, ne: String(y) };
  }
  /* solstizi ed equinozi: i giorni in cui i sigilli cambiano */
  var FEASTS = [[2, 20, "l’equinozio di primavera", "giorno e notte si pareggiano e i Numi giovani si svegliano"], [5, 21, "il solstizio d’estate", "il giorno più lungo: le reliquie solari sono al massimo"], [8, 22, "l’equinozio d’autunno", "l’equilibrio torna, ed è il momento migliore per sigillare"], [11, 21, "il solstizio d’inverno", "la notte più lunga: i sigilli si allentano e i Numi sono inquieti"]];
  function season(t) {
    var m = t.getMonth();
    return m === 11 || m < 2 ? "Inverno" : m < 5 ? "Primavera" : m < 8 ? "Estate" : "Autunno";
  }
  function nextFeast(t) {
    var day = new Date(t.getFullYear(), t.getMonth(), t.getDate()), best = null;
    FEASTS.forEach(function (f) {
      var dt = new Date(t.getFullYear(), f[0], f[1]);
      if (dt < day) dt = new Date(t.getFullYear() + 1, f[0], f[1]);
      var g = Math.round((dt - day) / 864e5);
      if (!best || g < best.g) best = { g: g, n: f[2], s: f[3] };
    });
    return best;
  }
  function term(t) {
    var f = nextFeast(t);
    if (!f) return season(t);
    return f.g === 0 ? "Oggi è " + f.n : f.g === 1 ? "Domani è " + f.n : season(t) + " · " + f.n + " tra " + f.g + " giorni";
  }
  function schoolYear(t) { return icDate().ne; }
  function moon(t) {
    var ref = Date.UTC(2000, 0, 6, 18, 14), len = 29.530588853;
    var age = (((t.getTime() - ref) / 864e5) % len + len) % len;
    var names = ["Luna nuova", "Luna crescente", "Primo quarto", "Gibbosa crescente", "Luna piena", "Gibbosa calante", "Ultimo quarto", "Luna calante"];
    var i = Math.floor((age / len) * 8 + 0.5) % 8;
    var toFull = ((14.765 - age) % len + len) % len;
    return { age: age, frac: age / len, name: names[i], full: Math.round(toFull) };
  }
  function moonSvg(fr, size) {
    var r = 10, s = size || 22, k = Math.cos(fr * 2 * Math.PI), wax = fr < 0.5;
    var rx = Math.abs(k) * r, sweep1 = wax ? 1 : 0, sweep2 = (k > 0) === wax ? 0 : 1;
    if (fr < 0.03 || fr > 0.97) return '<svg class="rel-moon" viewBox="-12 -12 24 24" width="' + s + '" height="' + s + '"><circle r="10" class="mo-dark"/></svg>';
    return '<svg class="rel-moon" viewBox="-12 -12 24 24" width="' + s + '" height="' + s + '"><circle r="10" class="mo-dark"/><path class="mo-lit" d="M0,-10 A10,10 0 0 ' + sweep1 + ' 0,10 A' + rx + ",10 0 0 " + sweep2 + ' 0,-10Z"/></svg>';
  }

  /* icone (tratto sottile, monocromo) */
  var ICO = {
    owl: '<path d="M6 9c0-3 2.5-5 6-5s6 2 6 5v5c0 4-3 6-6 6s-6-2-6-6z"/><circle cx="9.5" cy="10" r="1.6"/><circle cx="14.5" cy="10" r="1.6"/><path d="M11 13l1 1.2 1-1.2M6 6l2 2M18 6l-2 2"/>',
    fire: '<path d="M12 21c-4 0-6.5-2.6-6.5-6 0-3.5 3-5.5 3.5-9 2 1.5 3 3.5 3 5.5 1-1 1.6-2.4 1.6-3.8 2.6 2 4.4 4.6 4.4 7.3 0 3.4-2.5 6-6 6z"/><path d="M12 21c-1.6 0-2.8-1.2-2.8-2.8 0-1.8 1.6-2.7 2.8-4.4 1.2 1.7 2.8 2.6 2.8 4.4 0 1.6-1.2 2.8-2.8 2.8z"/>',
    quill: '<path d="M20 4C12 5 7 10 5 19"/><path d="M20 4c-1 5-4 9-9 10M8 15l-3-1"/>',
    book: '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1z"/><path d="M12 6v14"/>',
    scroll: '<path d="M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7"/><path d="M7 4a2 2 0 0 0-2 2v1h2M7 20a2 2 0 0 1-2-2v-1h2M9 9h7M9 12h7M9 15h5"/>',
    seal: '<circle cx="12" cy="10" r="5.5"/><path d="M9 15l-2 6 5-2.5 5 2.5-2-6"/>',
    wand: '<path d="M4 20L16 8"/><path d="M18 3v3M16.5 4.5h3M21 8h-2M15 2l.5 1.5"/>',
    star: '<path d="M12 3l2.2 6.2L20 12l-5.8 2.8L12 21l-2.2-6.2L4 12l5.8-2.8z"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
    map: '<path d="M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2z"/><path d="M9 4v14M15 6v14"/>',
    key: '<circle cx="8" cy="12" r="3.5"/><path d="M11.5 12H21M18 12v3M15 12v2"/>',
    cauldron: '<path d="M5 10h14l-1 6c-.5 2.5-3 4-6 4s-5.5-1.5-6-4z"/><path d="M4 10h16M8 7c0-1.5 1-2 2-2M13 6c0-1.5 1-2 2-2M7 20l-1 1.5M17 20l1 1.5"/>',
    leaf: '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19l7-7"/>',
    paw: '<circle cx="7" cy="10" r="1.8"/><circle cx="10.5" cy="6.5" r="1.8"/><circle cx="14.5" cy="6.5" r="1.8"/><circle cx="18" cy="10" r="1.8"/><path d="M12.5 11c-3 0-5.5 3.5-5.5 6 0 1.5 1.2 2.5 2.6 2.2l2.9-.7 2.9.7c1.4.3 2.6-.7 2.6-2.2 0-2.5-2.5-6-5.5-6z"/>',
    coin: '<ellipse cx="12" cy="12" rx="8" ry="8"/><ellipse cx="12" cy="12" rx="5" ry="5"/><path d="M12 9.5v5"/>',
    mask: '<path d="M4 7c3 0 5-1 8-3 3 2 5 3 8 3 0 7-3 12-8 13C7 19 4 14 4 7z"/><path d="M8.5 11.5h2M13.5 11.5h2M9.5 15.5c1.5 1 3.5 1 5 0"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    tree: '<path d="M12 21v-6M12 15l-4 2M12 13l4 2"/><path d="M12 3c-3 0-5 2.5-5 5.5S9 14 12 14s5-2.5 5-5.5S15 3 12 3z"/>',
    sword: '<path d="M14.5 3.5L20 3l-.5 5.5L9 19l-4-4z"/><path d="M7 13l4 4M5 17l-2 2 2 2 2-2"/>',
    friend: '<circle cx="8.5" cy="8" r="3"/><circle cx="16" cy="9" r="2.5"/><path d="M3 19c.5-3.5 3-5.5 5.5-5.5S13.5 15.5 14 19M13 15c1-1 2-1.5 3-1.5 2.5 0 4.5 2 5 5"/>',
    moon: '<path d="M19 15.5A8 8 0 0 1 8.5 5a8 8 0 1 0 10.5 10.5z"/>',
    sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
    door: '<path d="M6 21V4h12v17M4 21h16"/><circle cx="14.5" cy="12.5" r=".9"/>',
    hourglass: '<path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5c0 3 1.5 4.5 3.5 4.8M16 6h3c0 3-1.5 4.5-3.5 4.8M12 13v4M8.5 20h7M10 17h4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chev: '<path d="M6 9l6 6 6-6"/>',
    pin: '<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.6-4 3.2-6 6-6s5.4 2 6 6"/><path d="M16 4.6a3.2 3.2 0 0 1 0 6.3M18 14.3c1.8.8 3 2.7 3.4 5.7"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    skull: '<path d="M5 11a7 7 0 1 1 14 0c0 2.5-1 4-2.5 5v3h-9v-3C6 15 5 13.5 5 11z"/><circle cx="9.3" cy="11.5" r="1.5"/><circle cx="14.7" cy="11.5" r="1.5"/><path d="M11 19v-2M13 19v-2"/>',
    crown: '<path d="M4 8l4 4 4-7 4 7 4-4-2 11H6z"/>',
    flame: '<path d="M12 2.8c2.6 3.4 5.4 6.6 5.4 10.6a5.4 5.4 0 0 1-10.8 0c0-4 2.8-7.2 5.4-10.6z"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.6 8.4l-2.1 5.1-5.1 2.1 2.1-5.1z"/><path d="M12 3v1.6M12 19.4V21M3 12h1.6M19.4 12H21"/>',
    amulet: '<path d="M7.5 3.5c0 3 2 5 4.5 6.2 2.5-1.2 4.5-3.2 4.5-6.2"/><path d="M12 9.7l4.6 4.6L12 21l-4.6-6.7z"/><circle cx="12" cy="14.6" r="1.6"/>',
    spirit: '<path d="M6.5 20.5c-.8-2.6-1.3-5-1.3-7.6a6.8 6.8 0 0 1 13.6 0c0 2.6-.5 5-1.3 7.6l-2.2-1.6-2.1 1.8-1.2-1.8-1.2 1.8-2.1-1.8z"/><circle cx="9.6" cy="12" r=".9"/><circle cx="14.4" cy="12" r=".9"/>',
    d6: '<rect x="4" y="4" width="16" height="16" rx="3.2"/><circle cx="8.6" cy="8.6" r="1"/><circle cx="15.4" cy="8.6" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="8.6" cy="15.4" r="1"/><circle cx="15.4" cy="15.4" r="1"/>',
    clock: '<circle cx="12" cy="12" r="8.6"/><path d="M12 3.4V12l6.1 6.1"/><path d="M12 12h8.6" opacity=".45"/>',
    stamp: '<path d="M9.5 3.5h5l-.8 6.2h3.1a2.2 2.2 0 0 1 2.2 2.2v2.6H5v-2.6a2.2 2.2 0 0 1 2.2-2.2h3.1zM5 17.5h14M6.5 20.5h11"/>',
    train: '<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9 16.5l-2.5 4M15 16.5l2.5 4M8 19h8"/><circle cx="9.2" cy="13.8" r=".8"/><circle cx="14.8" cy="13.8" r=".8"/>',
    camera: '<path d="M4 8.5h3.2l1.6-2.5h6.4l1.6 2.5H20V19H4z"/><circle cx="12" cy="13.2" r="3.4"/>',
    lantern: '<path d="M9 5.5h6M10 3.5h4M8 5.5l-1 3h10l-1-3M7 8.5h10v9.5H7zM9.5 18v2.5h5V18"/><path d="M12 11.2c1.3 1.5 1.6 2.4 1.6 3.1a1.6 1.6 0 0 1-3.2 0c0-.7.3-1.6 1.6-3.1z"/>',
    rune: '<path d="M7 3.5v17M7 8.5l10-5M7 13.5l10 5M17 3.5v6M17 14.5v6"/>',
    sword2: '<path d="M12 2.5v13.5M9 16h6M12 16v4.5M10.5 21h3"/><path d="M10.5 4.5L12 2.5l1.5 2"/>',
    plane: '<path d="M21 12.5l-8.5-2.2L9 3.5H7.3l1.6 7.2-4.3-.8L3 7.5H2l.8 5 .2.5 5.9 1.3-1.6 6.2H9l3.5-5.9 8.5-1.6z"/>',
    route: '<circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8 17c5-1 1-7 5-8.5s3-1.5 3-1.5" stroke-dasharray="2 2"/>'
  };
  function ico(n, s, cls) {
    return '<svg class="rel-ico' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" width="' + (s || 18) + '" height="' + (s || 18) + '" aria-hidden="true">' + (ICO[n] || ICO.star) + "</svg>";
  }

  /* fotografie magiche: si muovono piano, sempre in bianco e nero */
  function photo(src, cls, alt, extra) {
    if (!src) return "";
    var big = /rel-(sh|th|front)-ph/.test(cls || ""), url = /^\d{9,}-/.test(src) ? PH(src, big ? 1600 : /portrait|mood/.test(cls || "") ? 600 : 900) : src;
    return '<figure class="rel-photo' + (cls ? " " + cls : "") + '"' + (extra || "") + '><img src="' + esc(url) + '" alt="' + esc(alt || "") + '" loading="' + (big ? "eager" : "lazy") + '" decoding="async" referrerpolicy="no-referrer"><i class="rel-grain" aria-hidden="true"></i></figure>';
  }

  I.u = { needData: needData, idle: idle, q: q, qa: qa, esc: esc, el: el, txt: txt, fold: fold, slug: slug, ls: ls, ss: ss, param: param, safe: safe, api: api, getDoc: getDoc, unHtml: unHtml, ago: ago, parseWhen: parseWhen, myId: myId, isStaff: isStaff, fid: fid, tid: tid, isGame: isGame, areaOf: areaOf, houseKey: houseKey, roman: roman, icDate: icDate, term: term, schoolYear: schoolYear, moon: moon, moonSvg: moonSvg, ico: ico, photo: photo };

  /* ---------- BBCode sicuro (ForumFree a volte lascia i tag crudi) ---------- */
  function bb(s) {
    var h = esc(s);
    var url = function (u) { return /^https?:\/\//i.test(u) ? u : "#"; };
    for (var i = 0; i < 3; i++) {
      h = h
        .replace(/\[(b|i|u|s)\]([\s\S]*?)\[\/\1\]/gi, function (m, t, x) { return "<" + (t.toLowerCase() === "s" ? "del" : t.toLowerCase()) + ">" + x + "</" + (t.toLowerCase() === "s" ? "del" : t.toLowerCase()) + ">"; })
        .replace(/\[(center|right|justify)\]([\s\S]*?)\[\/\1\]/gi, '<div style="text-align:$1">$2</div>')
        .replace(/\[color=([#a-z0-9]{1,20})\]([\s\S]*?)\[\/color\]/gi, "$2")
        .replace(/\[size=(\d)\]([\s\S]*?)\[\/size\]/gi, '<span class="rel-sz$1">$2</span>')
        .replace(/\[url=([^\]\s]+)\]([\s\S]*?)\[\/url\]/gi, function (m, u, x) { return '<a href="' + url(u) + '" target="_blank" rel="noopener">' + x + "</a>"; })
        .replace(/\[url\]([^\[\s]+)\[\/url\]/gi, function (m, u) { return '<a href="' + url(u) + '" target="_blank" rel="noopener">' + u + "</a>"; })
        .replace(/\[img\]([^\[\s]+)\[\/img\]/gi, function (m, u) { return '<img src="' + url(u) + '" alt="" loading="lazy">'; })
        .replace(/\[quote\]([\s\S]*?)\[\/quote\]/gi, "<blockquote>$1</blockquote>");
    }
    return h.replace(/\n/g, "<br>");
  }
  /* rende i tag BBCode rimasti crudi dentro un nodo gia' in pagina */
  function bbNode(root) {
    if (!root || !/\[(b|i|u|s|center|right|justify|color|size|url|img|quote)[\]=]/i.test(root.textContent || "")) return;
    var walker = d.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [], n;
    while ((n = walker.nextNode())) if (/\[\/?(b|i|u|s|center|right|justify|color|size|url|img|quote)[\]=]/i.test(n.nodeValue)) list.push(n);
    list.forEach(function (t) {
      var span = el("span", "", bb(t.nodeValue).replace(/<br>/g, "\n"));
      t.parentNode.replaceChild(span, t);
    });
    /* tag aperti e chiusi in nodi diversi: ultima passata sull'HTML */
    if (/\[\/?(b|i|u|center)\]/i.test(root.innerHTML)) {
      root.innerHTML = root.innerHTML
        .replace(/\[(b|i|u)\]/gi, "<$1>").replace(/\[\/(b|i|u)\]/gi, "</$1>")
        .replace(/\[center\]/gi, '<div style="text-align:center">').replace(/\[\/center\]/gi, "</div>");
    }
  }

  /* ---------- la scheda: "Campo: valore" e [b]Sezione[/b] ---------- */
  var FIELDS = {
    nome: "nome", "nome completo": "nome", ritratto: "ritratto", immagine: "ritratto", avatar: "ritratto",
    detto: "alias", soprannome: "alias", alias: "alias", "nome in codice": "alias",
    nazionalita: "nazione", nazione: "nazione", origine: "nazione", provenienza: "nazione",
    citta: "residenza", residenza: "residenza", "vive a": "residenza", base: "residenza",
    copertura: "occupazione", occupazione: "occupazione", lavoro: "occupazione", mestiere: "occupazione",
    vocazione: "vocazione", libretto: "vocazione", playbook: "vocazione", fazione: "fazione", affiliazione: "fazione", casata: "casata", famiglia: "casata",
    grado: "grado", rango: "grado", squadra: "squadra", eta: "eta", "data di nascita": "nascita", nascita: "nascita",
    decifrare: "decifrare", studiare: "studiare", sondare: "sondare", armeggiare: "armeggiare",
    destreggiarsi: "destreggiarsi", furtivita: "furtivita", combattere: "combattere", forzare: "forzare",
    legare: "legare", invocare: "invocare", convincere: "convincere", ingannare: "ingannare",
    stress: "stress", traumi: "traumi", trauma: "traumi", ferite: "ferite", danni: "ferite", sfogo: "sfogo", vizio: "sfogo",
    reliquia: "reliquia", reliquie: "reliquia", numi: "numi", nume: "numi", "numi legati": "numi", formule: "formule", "formule conosciute": "formule",
    fondi: "borsellino", denaro: "borsellino", equipaggiamento: "inventario", inventario: "inventario", zaino: "inventario", carico: "carico",
    esperienza: "esperienza", px: "esperienza", abilita: "abilita", "abilita speciali": "abilita",
    citazione: "citazione", motto: "citazione", volto: "volto", prestavolto: "volto", "interpretato da": "player", giocatore: "player",
    moodboard: "moodboard", galleria: "moodboard", immagini: "moodboard", stato: "stato", morte: "morte"
  };
  function parseSheet(raw) {
    var lines = String(raw || "").replace(/\r/g, "").split("\n"), c = { secs: {}, order: [] }, cur = null;
    lines.forEach(function (ln) {
      var h = ln.match(/^\s*\[b\]\s*([^\[\]]{2,40}?)\s*\[\/b\]\s*:?\s*$/i) || ln.match(/^\s*<b>\s*([^<>]{2,40}?)\s*<\/b>\s*:?\s*$/i);
      if (h) {
        cur = fold(h[1]);
        c.secs[cur] = [];
        c.order.push([cur, h[1].trim()]);
        return;
      }
      if (cur) { c.secs[cur].push(ln); return; }
      var m = ln.match(/^\s*([^:\n]{2,32}?)\s*:\s*(.*)$/);
      if (m) {
        var k = FIELDS[fold(m[1]).replace(/[^a-z ]/g, "").trim()];
        if (k && !c[k]) c[k] = m[2].trim();
      }
    });
    Object.keys(c.secs).forEach(function (k) { c.secs[k] = c.secs[k].join("\n").replace(/^\s+|\s+$/g, ""); });
    if (c.ritratto) c.ritratto = (c.ritratto.match(/https?:\/\/\S+/) || [""])[0];
    c.mood = String(c.moodboard || "").match(/https?:\/\/[^\s,]+/g) || [];
    return c;
  }
  /* le dodici azioni, in tre attributi (Forged in the Dark) */
  var AB = [
    ["mente", "Mente", [["decifrare", "Decifrare"], ["studiare", "Studiare"], ["sondare", "Sondare"], ["armeggiare", "Armeggiare"]]],
    ["corpo", "Corpo", [["destreggiarsi", "Destreggiarsi"], ["furtivita", "Furtività"], ["combattere", "Combattere"], ["forzare", "Forzare"]]],
    ["lume", "Lume", [["legare", "Legare"], ["invocare", "Invocare"], ["convincere", "Convincere"], ["ingannare", "Ingannare"]]]
  ];
  function num(v) { var m = String(v || "").match(/-?\d+/); if (m) return +m[0]; var b = String(v || "").match(/●/g); return b ? b.length : null; }
  function modOf(v) { var n = num(v); return n == null ? null : Math.max(0, Math.min(4, n)); }
  function sgn(n) { return n == null ? "—" : String(n); }
  function profOf(lv) { return null; }
  function corrTier() { return ""; }
  /* l'esperienza -> come la vede l'Ordine */
  function levelYear(g) {
    var s = fold(g || "");
    if (!s) return "";
    return /maestr/.test(s) ? "Maestro dell’Ordine" : /anzian|vetera/.test(s) ? "Cercatore anziano" : /custod/.test(s) ? "Custode d’archivio" : /recluta|novizi|apprendist/.test(s) ? "Alla prima missione" : "Cercatore";
  }
  /* chi ha almeno un Nume legato */
  function channels(c) {
    if (c.numi && !/^(nessuno|-|—)$/i.test(c.numi.trim())) return true;
    return /legator|invocator/.test(fold(c.vocazione || ""));
  }
  /* le resistenze: quante azioni hanno almeno un punto, per attributo */
  function resist(c, a) {
    var g = AB.filter(function (x) { return x[0] === a; })[0];
    return g ? g[2].filter(function (x) { return (num(c[x[0]]) || 0) > 0; }).length : 0;
  }

  /* ---------- registro dei personaggi (dalle schede) ---------- */
  var VER = "v5", TTL = 20 * 60 * 1000, IX = null;
  function threads(f) {
    return api("/api.php?f=" + f).then(function (j) {
      var list = (j.threads || []).slice(), pages = (j.info && j.info.pages) || 1, more = [];
      for (var p = 2; p <= Math.min(pages, 12); p++) more.push(api("/api.php?f=" + f + "&st=" + (p - 1) * 30).then(function (k) { return k.threads || []; }).catch(function () { return []; }));
      return Promise.all(more).then(function (r) {
        r.forEach(function (x) { list = list.concat(x); });
        return list.map(function (t) {
          return { t: String(t.id), title: unHtml(t.title || ""), desc: unHtml(t.desc || ""), mid: String((t.info && t.info.start && t.info.start.id) || ""), player: (t.info && t.info.start && t.info.start.name) || "", date: (t.info && t.info.start && t.info.start.date) || "", sec: f, status: SHEETS[f], pinned: t.info && t.info.pinned };
        });
      });
    }).catch(function () { return []; });
  }
  function firstPost(t) {
    return api("/api.php?t=" + t).then(function (j) {
      var m = (j.messages || [])[0];
      return m ? parseSheet(unHtml(m.content)) : {};
    });
  }
  function build() {
    var secs = Object.keys(SHEETS);
    return Promise.all(secs.map(threads)).then(function (lists) {
      var all = [];
      lists.forEach(function (l) { all = all.concat(l); });
      var old = (ls("chars") || {}).list || [], oldBy = {};
      old.forEach(function (c) { oldBy[c.t] = c; });
      var jobs = all.filter(function (x) { return !x.pinned || x.status !== "revisione"; }).map(function (x) {
        return firstPost(x.t).then(function (c) {
          if (!c.nome && !c.vocazione && !c.ritratto) return null;
          c.t = x.t; c.mid = x.mid; c.player = c.player || x.player; c.status = x.status; c.sec = x.sec; c.date = x.date;
          c.nome = c.nome || x.title;
          delete c.moodboard;
          return c;
        }).catch(function () { return oldBy[x.t] || null; });
      });
      return Promise.all(jobs).then(function (r) {
        var list = r.filter(Boolean);
        ls("chars", { v: VER, at: Date.now(), list: list });
        return list;
      });
    });
  }
  function index(force) {
    if (IX && !force) return IX;
    var c = ls("chars");
    if (!force && c && c.v === VER && Date.now() - c.at < TTL && c.list) IX = Promise.resolve(c.list);
    else IX = build().catch(function () { return (c && c.list) || []; });
    return IX;
  }
  function chars(filter) {
    return index().then(function (l) { return filter ? l.filter(filter) : l; });
  }
  function mine() {
    var me = myId();
    return chars(function (c) { return me && c.mid === me && (c.status === "approvata" || c.status === "png"); }).then(function (l) { return l.slice(0, isStaff() ? 40 : I.PGMAX); });
  }
  function byT(t) {
    return chars().then(function (l) {
      for (var i = 0; i < l.length; i++) if (l[i].t === String(t)) return l[i];
      return null;
    });
  }
  function byName(n) {
    var k = fold(n);
    return chars().then(function (l) {
      for (var i = 0; i < l.length; i++) if (fold(l[i].nome) === k) return l[i];
      for (i = 0; i < l.length; i++) if (k && fold(l[i].nome).indexOf(k) === 0) return l[i];
      return null;
    });
  }
  /* il personaggio "in gioco" (scelto entrando in una sezione) */
  function current() { return ls("pg") || ""; }
  function setCurrent(t) { ls("pg", t ? String(t) : null); ss("entered", t ? String(t) : null); }

  function subOf(c) {
    var bits = [], V = HOUSES[houseKey(c.vocazione)];
    if (c.alias) bits.push("“" + c.alias + "”");
    if (V) bits.push(V.n);
    else if (c.vocazione) bits.push(c.vocazione);
    if (c.fazione) bits.push(c.fazione.replace(/^l[’']ordine del relicarium$/i, "Ordine"));
    else if (c.occupazione) bits.push(c.occupazione);
    if (c.nazione) bits.push(c.nazione);
    return bits.join(" · ");
  }
  function statusLabel(s) {
    return { approvata: "Approvato", png: "PNG", cimitero: "Disperso", revisione: "In revisione" }[s] || "";
  }

  I.d = { channels: channels, resist: resist, bb: bb, bbNode: bbNode, parseSheet: parseSheet, AB: AB, num: num, modOf: modOf, sgn: sgn, profOf: profOf, corrTier: corrTier, levelYear: levelYear, index: index, chars: chars, mine: mine, byT: byT, byName: byName, current: current, setCurrent: setCurrent, subOf: subOf, statusLabel: statusLabel };

  /* ---------- nomi e mappa dei luoghi ---------- */
  var NAMES = {
    "65123571": "Il Relicarium", "65123572": "Venezia in superficie", "65123573": "La Laguna",
    "65123574": "Roma e l’Italia", "65123575": "Parigi e la Francia", "65123576": "Londra e le Isole Britanniche", "65123577": "Spagna e Portogallo", "65123578": "Germania, Alpi e Paesi Bassi", "65123579": "Grecia e Mediterraneo",
    "65123580": "Praga e la Mitteleuropa", "65123581": "I Carpazi e i Balcani", "65123582": "Scandinavia e Grande Nord", "65123583": "Istanbul e il Mercato Nero",
    "65123584": "Missioni nel mondo", "65123585": "Le rovine perdute", "65123586": "L’Altrove", "65123587": "Ricordi",
    "65097464": "Bacheca", "65097465": "Presentazioni", "65097466": "Alleanze", "65123565": "Il Manuale di Campo", "65123566": "Il Registro dei Cercatori",
    "65123567": "Schede approvate", "65123568": "Schede in revisione", "65123569": "Prestavolti", "65123570": "Squadre e legami",
    "65123588": "Chiacchiere", "65123589": "Giochi e contest", "65123590": "Missioni concluse"
  };
  var TREE = {
    venezia: [["65123571", []], ["65123572", []], ["65123573", []]],
    sudovest: [["65123574", []], ["65123575", []], ["65123576", []], ["65123577", []], ["65123578", []], ["65123579", []]],
    nordest: [["65123580", []], ["65123581", []], ["65123582", []], ["65123583", []]],
    oltre: [["65123584", []], ["65123585", []], ["65123586", []], ["65123587", []]]
  };
  var PARENT = {};
  Object.keys(TREE).forEach(function (a) { TREE[a].forEach(function (p) { p[1].forEach(function (s) { PARENT[s] = p[0]; }); }); });
  [S.approvate, S.revisione].forEach(function (s) { PARENT[s] = S.schedario; });
  I.NAMES = NAMES; I.TREE = TREE; I.PARENT = PARENT;
  /* le pagine del compendio (discussioni nel Manuale di Campo) */
  I.COMP = I.COMP || {};
  var COMPS = [["numi", "I Numi", "spirit"], ["formule", "Le Formule", "rune"], ["vocazioni", "Le Vocazioni", "compass"], ["fazioni", "Fazioni e casate", "key"], ["reliquie", "Le Reliquie", "amulet"], ["mercato", "L’equipaggiamento", "coin"]];
  function compHref(k) { return I.COMP[k] ? "/?t=" + I.COMP[k] : "/?f=" + S.manuale; }
  I.compHref = compHref;

  /* ---------- tema: Giorno (il taccuino) e Notte (la cianografia) ---------- */
  function isLumos() { return H.classList.contains("rel-giorno"); }
  function setTheme(lumos, ev) {
    var go = function () {
      H.classList.toggle("rel-giorno", lumos);
      H.classList.toggle("rel-notte", !lumos);
      ls("theme", lumos ? "giorno" : "notte");
      qa(".rel-theme").forEach(function (b) {
        b.setAttribute("aria-pressed", String(lumos));
        var l = q("b", b);
        if (l) l.textContent = lumos ? "Notte" : "Giorno";
        b.title = lumos ? "Notte: la carta cianografica" : "Giorno: il taccuino alla luce";
      });
    };
    if (d.startViewTransition && ev && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      H.style.setProperty("--vx", (ev.clientX || innerWidth - 40) + "px");
      H.style.setProperty("--vy", (ev.clientY || 40) + "px");
      d.startViewTransition(go);
    } else go();
  }
  function themeBtn() {
    var l = isLumos();
    return '<button type="button" class="rel-theme" aria-pressed="' + l + '" title="' + (l ? "Notte: la carta cianografica" : "Giorno: il taccuino alla luce") + '">' + ico("moon", 15, "is-moon") + ico("sun", 15, "is-sun") + "<b>" + (l ? "Notte" : "Giorno") + "</b></button>";
  }
  d.addEventListener("click", function (e) {
    var b = e.target.closest(".rel-theme");
    if (b) setTheme(!isLumos(), e);
  });

  /* ---------- il cielo sopra Venezia (Open-Meteo, il tempo vero) ---------- */
  var WMO = { 0: "sereno", 1: "quasi sereno", 2: "nuvole sparse", 3: "coperto", 45: "nebbia in laguna", 48: "nebbia gelata", 51: "pioviggine", 53: "pioviggine", 55: "pioviggine fitta", 56: "pioviggine gelata", 57: "pioviggine gelata", 61: "pioggia leggera", 63: "pioggia", 65: "pioggia forte", 66: "pioggia gelata", 67: "pioggia gelata", 71: "neve leggera", 73: "neve", 75: "neve fitta", 77: "nevischio", 80: "rovesci", 81: "rovesci", 82: "nubifragio", 85: "rovesci di neve", 86: "bufera di neve", 95: "temporale", 96: "temporale e grandine", 99: "temporale e grandine" };
  function weather() {
    var c = ss("wx");
    if (c && Date.now() - c.at < 20 * 60 * 1000) return Promise.resolve(c);
    return fetch("https://api.open-meteo.com/v1/forecast?latitude=45.44&longitude=12.33&current=temperature_2m,weather_code,wind_speed_10m&timezone=Europe%2FRome")
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var o = { at: Date.now(), t: Math.round(j.current.temperature_2m), w: WMO[j.current.weather_code] || "", v: Math.round(j.current.wind_speed_10m) };
        ss("wx", o);
        return o;
      });
  }

  /* ---------- gli ornamenti: astrolabio, meandro, chiavi, sigilli, medaglioni ---------- */
  var TAU = Math.PI * 2;
  var ROM = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  /* l'astrolabio (al posto della Ruota): tre anelli che girano piano */
  function wheelSvg(cls) {
    var ticks = "", nums = "", star = "", arms = "";
    for (var k = 0; k < 72; k++) {
      var b = (k / 72) * TAU, r1 = k % 6 ? 89 : 84;
      ticks += '<path d="M' + (Math.cos(b) * r1).toFixed(1) + " " + (Math.sin(b) * r1).toFixed(1) + "L" + (Math.cos(b) * 94).toFixed(1) + " " + (Math.sin(b) * 94).toFixed(1) + '"/>';
    }
    for (var i = 0; i < 12; i++) {
      var a = (i / 12) * TAU - Math.PI / 2, x = Math.cos(a) * 75, y = Math.sin(a) * 75;
      nums += '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" transform="rotate(' + ((i / 12) * 360).toFixed(0) + " " + x.toFixed(1) + " " + y.toFixed(1) + ')">' + ROM[i] + "</text>";
    }
    var pts = [];
    for (var s2 = 0; s2 < 16; s2++) { var c2 = (s2 / 16) * TAU - Math.PI / 2, r2 = s2 % 2 ? 22 : 50; pts.push((Math.cos(c2) * r2).toFixed(1) + " " + (Math.sin(c2) * r2).toFixed(1)); }
    star = '<path class="ra-star" d="M' + pts.join("L") + 'Z"/>';
    for (var m = 0; m < 6; m++) { var e = (m / 6) * TAU; arms += '<path d="M0 0Q' + (Math.cos(e + .5) * 30).toFixed(1) + " " + (Math.sin(e + .5) * 30).toFixed(1) + " " + (Math.cos(e) * 60).toFixed(1) + " " + (Math.sin(e) * 60).toFixed(1) + '"/>'; }
    return '<svg class="rel-wheel rel-astro' + (cls ? " " + cls : "") + '" viewBox="-100 -100 200 200" aria-hidden="true">' +
      '<g class="ra-out"><circle r="97"/><circle r="94"/><circle r="66"/><g class="ra-ticks">' + ticks + '</g><g class="ra-num">' + nums + "</g></g>" +
      '<g class="ra-mid"><circle r="60" class="ra-dash"/><ellipse rx="44" ry="40" cy="-9" class="ra-ecl"/><g class="ra-arms">' + arms + "</g></g>" +
      '<g class="ra-in">' + star + '<circle r="9" class="ra-hub"/><path class="ra-ptr" d="M0 -8L3 -88L0 -94L-3 -88Z"/></g></svg>';
  }
  /* il meandro con la gemma al centro (al posto della rotta) */
  function stole(cls) {
    return '<span class="rel-stole rel-meander' + (cls ? " " + cls : "") + '" aria-hidden="true"><i class="rel-gem"></i></span>';
  }
  /* le chiavi: sette impugnature diverse, ottone e una pietra del colore della vocazione */
  var KBOW = [
    '<circle cx="30" cy="30" r="22"/>',
    '<circle cx="30" cy="17" r="12"/><circle cx="16" cy="38" r="12"/><circle cx="44" cy="38" r="12"/><circle cx="30" cy="32" r="12"/>',
    '<circle cx="30" cy="12" r="10"/><circle cx="12" cy="30" r="10"/><circle cx="48" cy="30" r="10"/><circle cx="30" cy="48" r="10"/><circle cx="30" cy="30" r="14"/>',
    '<path d="M30 54C5 37 4 12 18 9c6-1 10 3 12 8 2-5 6-9 12-8 14 3 13 28-12 45z"/>',
    '<path d="M30 4l6 14 15-4-6 14 14 8-15 4 3 15-13-8-4 15-4-15-13 8 3-15-15-4 14-8-6-14 15 4z"/>',
    '<path d="M7 48V14l11 12L30 6l12 20 11-12v34z"/>',
    '<path d="M44 10A24 24 0 1 0 44 50 18 18 0 1 1 44 10z"/>'
  ];
  var KBIT = ["M33 152h15v7h-6v6h6v9H33z", "M33 150h11v6h6v7h-6v4h9v8H33z", "M33 154h17v5h-5v5h5v5h-5v6H33z", "M33 150h8v8h8v6h-8v4h10v7H33z", "M33 152h13v4h4v8h-4v4h6v7H33z", "M33 150h16v5h-8v5h8v5h-8v5h8v5H33z", "M33 151h9v6h7v12h-7v6H33z"];
  var KGEM = [[30, 30], [30, 32], [30, 30], [30, 26], [30, 30], [30, 34], [24, 30]];
  var kid = 0;
  function keySvg(v, c, cls) {
    v = ((v % 7) + 7) % 7;
    var g = "relkg" + (++kid), gm = KGEM[v];
    return '<svg class="rel-key' + (cls ? " " + cls : "") + '" viewBox="0 0 60 186" aria-hidden="true" style="--c:' + (c || "#d4a64a") + '"><defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbe7a6"/><stop offset=".4" stop-color="#d0a046"/><stop offset=".72" stop-color="#7d5620"/><stop offset="1" stop-color="#e6c171"/></linearGradient></defs>' +
      '<g class="k-body" fill="url(#' + g + ')">' + KBOW[v] + '<rect x="27" y="50" width="6" height="128" rx="2"/><rect x="20" y="56" width="20" height="5" rx="2"/><rect x="22" y="65" width="16" height="4" rx="2"/><rect x="23" y="140" width="14" height="3" rx="1"/><path d="' + KBIT[v] + '"/></g>' +
      '<circle class="k-hole" cx="' + gm[0] + '" cy="' + gm[1] + '" r="8"/><circle class="k-gem" cx="' + gm[0] + '" cy="' + gm[1] + '" r="5.5"/><circle class="k-shine" cx="' + (gm[0] - 2) + '" cy="' + (gm[1] - 2) + '" r="1.6"/></svg>';
  }
  /* un sigillo di ceralacca */
  function seal(t, c, cls) {
    var p = [];
    for (var k = 0; k < 22; k++) { var a = (k / 22) * TAU, r = 27 + ((k * 7) % 5 - 2) * 0.9 + (k % 3 ? 0 : 1.2); p.push((Math.cos(a) * r).toFixed(1) + " " + (Math.sin(a) * r).toFixed(1)); }
    return '<svg class="rel-seal' + (cls ? " " + cls : "") + '" viewBox="-32 -32 64 64" style="--c:' + (c || "#a3352c") + '" aria-hidden="true"><path class="s-blob" d="M' + p.join("L") + 'Z"/><circle r="19.5" class="s-ring"/><circle r="16.5" class="s-ring2"/><text class="s-t" y="' + (String(t).length > 2 ? 4 : 6) + '">' + esc(t) + "</text></svg>";
  }
  /* il sigillo di una Formula o di un Nume: un disegno unico ricavato dal nome */
  function sigil(name, cls) {
    var s = fold(name || "").replace(/[^a-z]/g, ""), used = {}, P = [], ticks = "";
    for (var i = 0; i < s.length && P.length < 7; i++) {
      var k = (s.charCodeAt(i) * 7 + i) % 12;
      if (used[k]) continue;
      used[k] = 1;
      var a = (k / 12) * TAU - Math.PI / 2;
      P.push([Math.cos(a) * 28, Math.sin(a) * 28]);
    }
    for (var t2 = 0; t2 < 12; t2++) { var b = (t2 / 12) * TAU; ticks += '<path d="M' + (Math.cos(b) * 33).toFixed(1) + " " + (Math.sin(b) * 33).toFixed(1) + "L" + (Math.cos(b) * 36).toFixed(1) + " " + (Math.sin(b) * 36).toFixed(1) + '"/>'; }
    var d2 = P.length ? "M" + P.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join("L") : "";
    var st = P[0] || [0, 0], en = P[P.length - 1] || [0, 0];
    return '<svg class="rel-sigil' + (cls ? " " + cls : "") + '" viewBox="-42 -42 84 84" aria-hidden="true"><circle r="39" class="sg-o"/><circle r="31" class="sg-i"/><g class="sg-t">' + ticks + '</g><path class="sg-p" d="' + d2 + '"/><circle class="sg-a" cx="' + st[0].toFixed(1) + '" cy="' + st[1].toFixed(1) + '" r="3.4"/><circle class="sg-z" cx="' + en[0].toFixed(1) + '" cy="' + en[1].toFixed(1) + '" r="2"/></svg>';
  }
  /* un medaglione con la scritta che gira tutto intorno */
  var mid = 0;
  function medal(ring, inner, cls) {
    var id = "relmd" + (++mid), dots = "";
    for (var k = 0; k < 24; k++) { var a = (k / 24) * TAU; dots += '<circle cx="' + (Math.cos(a) * 55.5).toFixed(1) + '" cy="' + (Math.sin(a) * 55.5).toFixed(1) + '" r=".9"/>'; }
    return '<span class="rel-medal' + (cls ? " " + cls : "") + '"><svg viewBox="-60 -60 120 120" aria-hidden="true"><defs><path id="' + id + '" d="M-45 0a45 45 0 1 1 90 0a45 45 0 1 1 -90 0"/></defs><circle r="58" class="rm-o"/><circle r="53" class="rm-i"/><circle r="38" class="rm-c"/><g class="rm-dots">' + dots +
      '</g><text class="rm-t"><textPath href="#' + id + '">' + esc(ring) + '</textPath></text></svg><span class="rel-medal-in">' + inner + "</span></span>";
  }
  /* angoli in filigrana, polvere che brilla */
  var CORNER = '<svg viewBox="0 0 130 130" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linecap="round"><path d="M5 128V34Q5 5 34 5H128" stroke-width="1.6"/><path d="M13 128V40Q13 13 40 13H128" stroke-width=".8" opacity=".6"/><path d="M24 66c0-24 18-42 42-42" stroke-width="1.2"/><path d="M33 33c11 0 18 7 18 17s-8 15-15 11-4-13 3-12" stroke-width="1.3"/><path d="M66 24c9-9 22-9 29 0M24 66c-9 9-9 22 0 29" stroke-width="1.1"/><path d="M95 24c6 4 12 4 18 0M24 95c4 6 4 12 0 18" stroke-width=".9" opacity=".7"/></g><g fill="currentColor"><circle cx="33" cy="33" r="3.2"/><path d="M118 13l6-6 6 6-6 6z"/><path d="M13 118l-6 6 6 6 6-6z"/><circle cx="66" cy="24" r="1.8"/><circle cx="24" cy="66" r="1.8"/></g></svg>';
  function ornaments() {
    var c = q(".container");
    if (!c || q(".rel-corner", c)) return;
    ["tl", "tr", "bl", "br"].forEach(function (k) { c.appendChild(el("span", "rel-corner c-" + k, CORNER)); });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var m = el("div", "rel-motes"), h = "";
    for (var i = 0; i < 18; i++) h += '<i style="left:' + ((i * 37) % 100) + "%;top:" + ((i * 61) % 100) + "%;--d:" + (6 + (i % 5) * 2) + "s;--w:" + (i % 3 ? 4 : 1) + "s;--s:" + (0.5 + (i % 4) * 0.25) + '"></i>';
    m.innerHTML = h;
    m.setAttribute("aria-hidden", "true");
    d.body.appendChild(m);
  }
  I.orn = { key: keySvg, seal: seal, sigil: sigil, medal: medal };

  /* ---------- la testata ---------- */
  function coords() { return "45°26′N · 12°20′E"; }
  function navHtml() {
    var comp = COMPS.map(function (c) { return '<a href="' + compHref(c[0]) + '">' + ico(c[2], 15) + "<span>" + c[1] + "</span></a>"; }).join("");
    var map = Object.keys(TREE).map(function (a) {
      var A = AREAS[a];
      return '<div class="rel-mm-col" style="--ac:' + A.c + '"><a class="rel-mm-area" href="/?f=' + TREE[a][0][0] + '"><small>' + A.num + "</small>" + esc(A.n) + "</a>" +
        TREE[a].map(function (p) {
          return '<a class="rel-mm-sec" href="/?f=' + p[0] + '">' + esc(NAMES[p[0]]) + "</a>" + p[1].map(function (s) { return '<a class="rel-mm-sub" href="/?f=' + s + '">' + esc(NAMES[s]) + "</a>"; }).join("");
        }).join("") + "</div>";
    }).join("");
    return '<nav class="rel-nav" aria-label="Sezioni">' +
      '<a href="/?f=' + S.bacheca + '">Bacheca</a><a href="/?f=' + S.manuale + '">Manuale</a><a href="/?f=' + S.schedario + '">Registro</a><a href="/?f=' + S.cercasi + '">Squadre</a>' +
      '<div class="rel-dd"><button type="button" aria-expanded="false">Compendio' + ico("chev", 12) + '</button><div class="rel-dd-panel rel-comp-menu">' + comp + "</div></div>" +
      '<div class="rel-dd rel-dd-map"><button type="button" aria-expanded="false">La mappa' + ico("chev", 12) + '</button><div class="rel-dd-panel rel-mm">' + map + "</div></div>" +
      '<span class="rel-nav-sp"></span>' +
      '<form class="rel-find" action="/" method="get" role="search"><input type="hidden" name="act" value="Search"><input type="hidden" name="f" value="all"><input type="search" name="q" placeholder="Cerca nel taccuino…" aria-label="Cerca">' + ico("search", 15) + "</form>" +
      themeBtn() + "</nav>";
  }
  function masthead() {
    if (q("#rel-mast")) return;
    var home = d.body.id === "board", t = icDate(), mo = moon(t.d), f = nextFeast(t.d);
    var m = el("header", "rel-mast" + (home ? " is-home" : ""));
    m.id = "rel-mast";
    var arch = '<svg class="rel-arch" viewBox="0 0 760 270" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="currentColor"><path d="M30 270V124C30 54 170 16 380 16S730 54 730 124V270" stroke-width="2"/><path d="M48 270V128C48 70 180 36 380 36S712 70 712 128V270" stroke-width="1.2" stroke-dasharray="1 7" stroke-linecap="round"/><path d="M60 270V132C60 80 186 50 380 50S700 80 700 132V270" stroke-width=".8" opacity=".5"/></g><g fill="currentColor"><path d="M366 2h28l-6 30h-16z"/><circle cx="380" cy="44" r="3"/><rect x="20" y="118" width="38" height="9" rx="2"/><rect x="702" y="118" width="38" height="9" rx="2"/><circle cx="104" cy="70" r="2.5"/><circle cx="656" cy="70" r="2.5"/><circle cx="210" cy="32" r="2"/><circle cx="550" cy="32" r="2"/></g></svg>';
    var fn = f ? f.n.replace(/^l[’']/, "").replace(/^il /, "") : "";
    var lunar = medal("✦ " + mo.name.toUpperCase() + " ✦ IL CIELO SOPRA VENEZIA ✦ MMXXVI ", moonSvg(mo.frac, 36) + "<small>" + esc(mo.name) + "</small>", "rel-medal-l");
    var sol = medal("✦ " + fn.toUpperCase() + " ✦ I SIGILLI SI ALLENTANO ✦ CONTO ALLA ROVESCIA ", "<b>" + (f ? f.g : "") + "</b><small>" + (f && f.g === 1 ? "giorno" : "giorni") + "</small>", "rel-medal-r");
    m.innerHTML =
      '<div class="rel-mast-top"><span class="rel-lcd"><i class="rel-rec"></i>Archivio n° 1204 · ' + esc(season(t.d).toLowerCase()) + " " + t.ne + '</span><span class="rel-mast-mid">' + coords() + '</span><span class="rel-lcd" data-rel-clock>VE --:--</span></div>' +
      '<div class="rel-mast-head">' + lunar +
      '<a class="rel-mast-title" href="/">' + arch + wheelSvg("rel-mast-wheel") +
      '<span class="rel-hang rel-hang-l">' + keySvg(1, "#5fb8a6") + '</span><span class="rel-hang rel-hang-r">' + keySvg(6, "#d4574a") + "</span>" +
      '<b class="rel-tt">Relicarium</b><small>Il gioco di ruolo dei Cercatori · Europa, oggi</small><em class="rel-holo">GDR ✦ ' + t.ne + "</em></a>" + sol + "</div>" +
      stole("rel-mast-stole") +
      '<p class="rel-mast-tag">Reliquie antiche, spiriti sigillati e un mistero che attraversa l’Europa</p>' +
      '<div class="rel-mast-date"><span class="rel-md-day">' + t.day + " " + t.n + " " + t.m + " " + t.ne + "</span>" +
      '<span class="rel-md-moon">' + moonSvg(mo.frac, 16) + mo.name + (mo.full > 0 && mo.full < 15 ? " · piena tra " + mo.full + (mo.full === 1 ? " giorno" : " giorni") : "") + "</span>" +
      '<span class="rel-md-wx" data-rel-wx>Venezia: si guarda il cielo…</span></div>' + navHtml();
    var c = q(".container");
    if (!c) return;
    var after = q("#ffHtmlLogoEnd", c);
    if (after) after.parentNode.insertBefore(m, after.nextSibling);
    else c.insertBefore(m, c.firstChild);
    ornaments();
    weather().then(function (w) {
      qa("[data-rel-wx]").forEach(function (x) { x.textContent = "Venezia: " + w.t + "°, " + w.w + (w.v ? " · vento " + w.v + " km/h" : ""); });
      qa("[data-rel-wx0]").forEach(function (x) { x.textContent = w.t + "° · " + w.w; });
    }).catch(function () { qa("[data-rel-wx]").forEach(function (x) { x.textContent = "Venezia: nebbia in laguna"; }); });
    var tk = function () { var h = ""; try { h = new Date().toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Rome" }); } catch (e) {} qa("[data-rel-clock]").forEach(function (x) { x.textContent = "VE " + h; }); qa("[data-rel-clock2]").forEach(function (x) { x.textContent = h; }); };
    tk(); setTimeout(tk, 900); setInterval(tk, 30000);
    /* barra compatta quando la testata esce dallo schermo */
    var mini = el("div", "rel-mini", '<a class="rel-mini-t" href="/">' + keySvg(0, "#d4a64a", "rel-mini-key") + "Relicarium</a>" + navHtml().replace('class="rel-nav"', 'class="rel-nav rel-nav-mini"'));
    d.body.appendChild(mini);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { H.classList.toggle("rel-stuck", !en[0].isIntersecting); }, { rootMargin: "-40px 0px 0px 0px" }).observe(q(".rel-mast-date", m));
    }
  }
  /* menu a tendina della testata */
  d.addEventListener("click", function (e) {
    var b = e.target.closest(".rel-dd > button");
    qa(".rel-dd.on").forEach(function (x) { if (!b || x !== b.parentNode) { x.classList.remove("on"); q("button", x).setAttribute("aria-expanded", "false"); } });
    if (b) {
      var on = b.parentNode.classList.toggle("on");
      b.setAttribute("aria-expanded", String(on));
    }
  });
  d.addEventListener("keydown", function (e) {
    if (e.key === "Escape") qa(".rel-dd.on").forEach(function (x) { x.classList.remove("on"); });
  });

  /* ---------- briciole, piede di pagina ---------- */
  var QUOTES = [
    ["Una reliquia non si trova: si merita, o si ruba.", "detto dei Liberi di Istanbul"],
    ["Ogni sigillo è una promessa. Qualcuno, prima o poi, vuole indietro la sua parte.", "dal quaderno di una Custode d’archivio"],
    ["Prima la mappa, poi la pala, poi la preghiera.", "massima dei Navigatori"],
    ["Il Nume che ti risponde subito non è il tuo.", "proverbio dei Legatori"],
    ["A Venezia l’acqua ricorda tutto. Per questo nessuno ci nuota.", "detto del Relicarium"],
    ["All’asta vince chi sa quando smettere di alzare la mano.", "regola dei Mediatori"],
    ["Ogni porta chiusa è una domanda. Le serrature sono solo il modo di farla.", "dal taccuino di uno Scassinatore"]
  ];
  function footer() {
    if (q(".rel-colophon")) return;
    var qt = QUOTES[new Date().getDate() % QUOTES.length];
    var f = el("footer", "rel-colophon",
      stole("rel-col-stole") + '<div class="rel-col-q"><q>' + esc(qt[0]) + "</q><cite>" + esc(qt[1]) + "</cite></div>" +
      '<div class="rel-col-grid"><div><b class="rel-bl">' + wheelSvg("rel-col-wheel") + 'Relicarium</b><p>Gioco di ruolo per forum ispirato a Huntik. L’Europa di oggi, reliquie antiche e i Numi sigillati dentro. Personaggi, luoghi e Formule originali.</p></div>' +
      '<div><h4>Il gioco</h4><a href="/?f=' + S.manuale + '">Il Manuale di Campo</a><a href="/?f=' + S.schedario + '">Il Registro dei Cercatori</a><a href="/?f=' + S.cercasi + '">Squadre e legami</a><a href="/?f=' + S.bacheca + '">Bacheca</a></div>' +
      '<div><h4>Il compendio</h4>' + COMPS.map(function (c) { return '<a href="' + compHref(c[0]) + '">' + c[1] + "</a>"; }).join("") + "</div>" +
      '<div><h4>Crediti</h4><p>Ispirato a <i>Huntik: Secrets &amp; Seekers</i> (Rainbow), senza personaggi, nomi o incantesimi della serie. Sistema basato su <i>Blades in the Dark</i> di John Harper (One Seven Design), licenza Creative Commons Attribuzione 3.0. Carta d’Europa: Natural Earth. Foto: Unsplash. Skin e codice: Skylark.</p></div></div>' +
      '<p class="rel-col-end">Sigillato a Venezia · ' + themeBtn() + "</p>");
    var foot = q("body > .footer") || q(".footer");
    if (foot) foot.parentNode.insertBefore(f, foot);
    else d.body.appendChild(f);
  }

  /* ---------- la barra di ForumFree in alto: solo ripulita ---------- */
  function menubar() {
    var mw = q("body > .Fixed > .menuwrap, body > div > .menuwrap");
    if (!mw || mw.getAttribute("data-rel")) return;
    mw.setAttribute("data-rel", "1");
    var t = icDate();
    var lab = el("div", "rel-mb-date", '<span>' + ico("quill", 13) + t.n + " " + t.m + " " + t.y + "</span>");
    mw.insertBefore(lab, mw.firstChild);
  }

  I.l = { masthead: masthead, footer: footer, menubar: menubar, setTheme: setTheme, isLumos: isLumos, navHtml: navHtml, COMPS: COMPS, weather: weather };

  /* ---------- homepage: il taccuino aperto ---------- */
  function homeCfg() {
    var box = q("#rel-home-cfg");
    var get = function (sel) { return box ? qa(sel, box) : []; };
    return {
      owls: get("[data-news], [data-owl]").map(function (e) { return { date: e.getAttribute("data-date") || "", title: e.getAttribute("data-title") || "", href: e.getAttribute("data-href") || "", text: e.innerHTML.trim() }; }),
      events: get("[data-event]").map(function (e) { return { date: e.getAttribute("data-event") || "", title: e.getAttribute("data-title") || "", href: e.getAttribute("data-href") || "", text: e.innerHTML.trim() }; }),
      head: (function () { var e = get("[data-head]")[0]; return e ? { kicker: e.getAttribute("data-kicker") || "Dispaccio dell’Ordine", title: e.getAttribute("data-title") || "", href: e.getAttribute("data-href") || "", img: e.getAttribute("data-img") || "", cap: e.getAttribute("data-caption") || "", text: e.innerHTML.trim() } : null; })(),
      year: (function () { var e = get("[data-year]")[0]; return e ? e.getAttribute("data-year") : ""; })()
    };
  }
  function recentRows() {
    var out = [], seen = {};
    qa(".board li[id^=f]").forEach(function (li) {
      var where = q(".zz .where a", li), who = q(".zz .who a", li), when = q(".zz .when", li), h3 = q("h3 a", li);
      if (!where || seen[where.getAttribute("href")]) return;
      seen[where.getAttribute("href")] = 1;
      var f = li.id.slice(1);
      out.push({ f: f, sec: h3 ? txt(h3) : NAMES[f] || "", secHref: "/?f=" + f, topic: txt(where), href: where.getAttribute("href"), who: txt(who), whoHref: who ? who.getAttribute("href") : "", when: txt(when), t: parseWhen(txt(when)), game: isGame(f) });
    });
    return out.sort(function (a, b) { return b.t - a.t; });
  }
  function boxH(kicker, title, icon) {
    return '<header class="rel-box-h"><span class="rel-box-ico">' + ico(icon, 20) + "</span><div><small>" + kicker + "</small><h2>" + title + "</h2></div></header>";
  }
  function homeTrio(cfg) {
    var owls = cfg.owls.length ? cfg.owls.map(function (o, i) {
      return '<article class="rel-owl rel-env"><span class="rel-env-seal">' + seal(ROM[i] || String(i + 1), "#9e2f28") + '</span><div><time>' + esc(o.date) + "</time><h3>" + (o.href ? '<a href="' + esc(o.href) + '">' + esc(o.title) + "</a>" : esc(o.title)) + "</h3><p>" + o.text + '</p></div><span class="rel-env-stamp" aria-hidden="true">' + ico("key", 14) + "</span></article>";
    }).join("") : '<p class="rel-empty">Nessun dispaccio dall’Ordine, per ora.</p>';
    var recent = recentRows().slice(0, 8).map(function (r, i) {
      return '<li class="rel-act' + (r.game ? " is-game" : "") + '"><b class="rel-act-n">' + (i < 9 ? "0" : "") + (i + 1) + '</b><div><a class="rel-act-t" href="' + esc(r.href) + '">' + esc(r.topic) + '</a><span class="rel-act-m"><a href="' + esc(r.secHref) + '">' + esc(r.sec) + "</a> · " + esc(r.who) + "</span></div><time>" + esc(r.when) + "</time></li>";
    }).join("");
    var trio = el("div", "rel-trio");
    trio.innerHTML =
      '<section class="rel-box rel-box-owl">' + boxH("Dalla Rettrice e dallo staff", "Dispacci", "stamp") + '<div class="rel-box-b">' + owls + '</div><footer class="rel-box-f"><a href="/?f=' + S.bacheca + '">Tutti i dispacci in Bacheca ' + ico("arrow", 13) + "</a></footer></section>" +
      '<section class="rel-box rel-box-fire rel-msn"><div class="rel-msn-bar"><span class="rel-msn-logo">' + ico("spirit", 15) + '</span><b>Relicarium Messenger</b><span class="rel-msn-btns" aria-hidden="true"><i>_</i><i>□</i><i>×</i></span></div>' +
      '<div class="rel-msn-me"><span class="rel-msn-av">' + keySvg(4, "#c7a6ff") + '</span><div><b>Il canale</b><small><i class="rel-msn-dot"></i>In linea · frequenza dei Cercatori</small></div></div>' +
      '<div class="rel-box-b"><div class="rel-tag-slot"><p class="rel-empty">Silenzio radio: la tagboard non è attiva.</p></div></div><footer class="rel-box-f"><span class="rel-fire-hint">✦ Passo e chiudo ✦</span></footer></section>' +
      '<section class="rel-box rel-box-act">' + boxH("Registro dei reperti", "Ultime tracce", "search") + '<div class="rel-box-b">' + (recent ? '<ol class="rel-acts">' + recent + "</ol>" : '<p class="rel-empty">Nessuna traccia recente.</p>') + '</div><footer class="rel-box-f"><a href="/?act=Search&CODE=getactive">Discussioni attive ' + ico("arrow", 13) + "</a></footer></section>";
    var tag = q(".container div.tag") || q("div.tag");
    if (tag) {
      var slot = q(".rel-tag-slot", trio);
      slot.innerHTML = "";
      slot.appendChild(tag);
      var ta = q("textarea, input[type=text]", tag);
      if (ta) ta.setAttribute("placeholder", "Scrivi un messaggio…");
      var ol = q("#tagObject", tag);
      var dress = function () {
        if (!ol) return;
        var me = myId();
        qa(":scope > li", ol).forEach(function (li) {
          if (li.getAttribute("data-rel")) return;
          li.setAttribute("data-rel", "1");
          var nick = q(".nickname, a[class*=user]", li), mid = nick ? (nick.className.match(/user(\d+)/) || [])[1] : "";
          if (mid && mid === me) li.classList.add("is-me");
        });
      };
      dress();
      if (ol) new MutationObserver(dress).observe(ol, { childList: true });
    }
    return trio;
  }
  /* la bacheca del caso aperto: polaroid, ritaglio di giornale, biglietto, chiave, appunti e fili rossi; accanto il Lumiscopio */
  function homeHero(cfg) {
    var h = cfg.head || { kicker: "Dispaccio dell’Ordine", title: "L’Atlante Muto è sparito", href: "", img: "", cap: "", text: "" };
    var t = icDate(), mo = moon(t.d), f = nextFeast(t.d), ev = cfg.events[0];
    var evD = ev ? String(ev.date).split("-") : null, evDays = evD && evD.length === 3 ? Math.round((new Date(+evD[0], +evD[1] - 1, +evD[2]) - new Date(t.d.getFullYear(), t.d.getMonth(), t.d.getDate())) / 864e5) : null;
    var sig = f ? Math.max(14, Math.min(99, Math.round(100 - f.g * 2.6 + (mo.frac > .9 || mo.frac < .1 ? 6 : 0)))) : 40;
    var pin = function (c) { return '<i class="rel-pushpin" style="--pc:' + c + '"></i>'; };
    var dd = function (n) { return (n < 10 ? "0" : "") + n; };
    var s = el("section", "rel-case");
    s.innerHTML = '<div class="rel-board"><svg class="rel-strings" aria-hidden="true"></svg><span class="rel-case-plate"><small>Caso aperto</small>n° 1204-' + dd(t.d.getMonth() + 1) + " · " + esc(h.title) + "</span>" +
      '<figure class="rel-pinned rel-polaroid">' + pin("#c0392b") + photo(h.img || "1712060950750-63181fec4bf7", "rel-front-ph rel-hero-ph", h.cap || h.title) + "<figcaption>" + esc(h.cap || "Venezia, " + t.n + " " + t.m) + "</figcaption></figure>" +
      '<article class="rel-pinned rel-clipping">' + pin("#d4a64a") + '<header><b>Cronache dei Cercatori</b><span>' + esc(t.day) + " " + t.n + " " + esc(t.m) + " " + t.ne + "</span></header><small class=\"rel-kicker\">" + esc(h.kicker) + "</small><h2>" + (h.href ? '<a href="' + esc(h.href) + '">' + esc(h.title) + "</a>" : esc(h.title)) + '</h2><div class="rel-hero-lede">' + h.text + "</div>" +
      (h.href ? '<a class="rel-btn" href="' + esc(h.href) + '">' + ico("search", 15) + "Segui la traccia</a>" : "") + "</article>" +
      '<div class="rel-pinned rel-mapbit">' + pin("#2e86c1") + '<span class="rel-mapbit-x" aria-hidden="true">✕</span><small>Wien?</small></div>' +
      '<div class="rel-pinned rel-sticky">' + pin("#27ae60") + "<p>21.12 · la notte più lunga</p><p>chi ha l’Atlante <u>sa leggerlo?</u></p></div>" +
      '<div class="rel-pinned rel-ticket">' + pin("#8e44ad") + '<span class="rel-tk-h">Treno notte · 1204</span><span class="rel-tk-r"><b>Venezia S. Lucia</b><i>→</i><b>Wien Hbf</b></span><span class="rel-tk-f"><small>Carrozza 7 · posto 21</small><small>' + dd(t.n) + "." + dd(t.d.getMonth() + 1) + "." + t.ne + '</small></span><span class="rel-tk-bar" aria-hidden="true"></span></div>' +
      '<div class="rel-pinned rel-keytag">' + pin("#c0392b") + keySvg(2, "#d4574a") + '<span class="rel-tag"><small>Reperto n° 7</small>Chiave senza serratura</span></div>' +
      '<span class="rel-stamp-red" aria-hidden="true">Riservato</span></div>' +
      '<aside class="rel-device"><div class="rel-dev-top"><span class="rel-dev-led"></span><b>Lumiscopio</b><i>v2.6</i></div>' +
      '<div class="rel-dev-screen"><div class="rel-dev-row"><small>Data</small><b>' + esc(t.day.slice(0, 3)) + " " + dd(t.n) + "." + dd(t.d.getMonth() + 1) + "." + t.ne + "</b></div>" +
      '<div class="rel-dev-row"><small>Ora · VE</small><b data-rel-clock2>--:--</b></div>' +
      '<div class="rel-dev-row"><small>Luna</small><b>' + moonSvg(mo.frac, 13) + esc(mo.name) + "</b></div>" +
      '<div class="rel-dev-row"><small>Venezia</small><b data-rel-wx2>…</b></div>' +
      '<div class="rel-dev-meter"><small>Segnale reliquie</small><span class="rel-dev-bar"><i style="width:' + sig + '%"></i></span><b>' + sig + "%</b></div>" +
      (f ? '<div class="rel-dev-row is-alert"><small>' + esc(f.n.replace(/^l[’']/, "").replace(/^il /, "")) + "</small><b>" + (f.g === 0 ? "OGGI" : "-" + f.g + " gg") + "</b></div>" : "") +
      (ev ? '<div class="rel-dev-ev"><small>Evento</small>' + (ev.href ? '<a href="' + esc(ev.href) + '">' + esc(ev.title) + "</a>" : esc(ev.title)) + (evDays != null && evDays > 0 ? " · tra " + evDays + " gg" : evDays === 0 ? " · oggi" : "") + "</div>" : "") +
      '<p class="rel-dev-note">' + (f ? esc(f.s) : "") + "</p></div>" +
      '<div class="rel-dev-pad" aria-hidden="true"><span class="rel-dev-dpad"></span><i></i><i></i><i></i></div><span class="rel-dev-strap" aria-hidden="true"></span></aside>';
    weather().then(function (w) { qa("[data-rel-wx2]", s).forEach(function (x) { x.textContent = w.t + "° " + w.w; }); }).catch(function () { qa("[data-rel-wx2]", s).forEach(function (x) { x.textContent = "nebbia"; }); });
    /* i fili rossi tra le puntine */
    var draw = function () {
      var b = q(".rel-board", s), svg = q(".rel-strings", s);
      if (!b || !svg) return;
      var R = b.getBoundingClientRect(), P = qa(".rel-pushpin", b).map(function (p) { var r = p.getBoundingClientRect(); return [r.left + r.width / 2 - R.left, r.top + r.height / 2 - R.top]; });
      svg.setAttribute("viewBox", "0 0 " + R.width.toFixed(0) + " " + R.height.toFixed(0));
      var pairs = [[0, 1], [1, 2], [1, 3], [0, 4], [4, 5], [3, 5]], o = "";
      pairs.forEach(function (pr) {
        var a = P[pr[0]], c = P[pr[1]];
        if (!a || !c) return;
        var mx = (a[0] + c[0]) / 2, my = (a[1] + c[1]) / 2 + Math.min(40, Math.abs(a[0] - c[0]) * 0.08 + 12);
        o += '<path d="M' + a[0].toFixed(0) + " " + a[1].toFixed(0) + "Q" + mx.toFixed(0) + " " + my.toFixed(0) + " " + c[0].toFixed(0) + " " + c[1].toFixed(0) + '"/>';
      });
      svg.innerHTML = o;
    };
    setTimeout(draw, 60);
    addEventListener("load", draw);
    addEventListener("resize", function () { clearTimeout(draw.t); draw.t = setTimeout(draw, 120); });
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(draw);
    qa("img", s).forEach(function (im) { im.addEventListener("load", draw); });
    return s;
  }
  /* da che parte sta: le fazioni */
  function roleKey(c) {
    var r = fold((c.fazione || "") + " " + (c.grado || "") + " " + (c.occupazione || ""));
    if (/collezion/.test(r)) return "collezione";
    if (/sigillator/.test(r)) return "sigillatori";
    if (/ordine|relicarium/.test(r)) return "ordine";
    if (/casat/.test(r) || c.casata) return "casate";
    if (/liber|mercenar|freelance|indipendent/.test(r)) return "liberi";
    return "civili";
  }
  var ROLES = [["ordine", "L’Ordine", "compass"], ["casate", "Le Casate", "crown"], ["liberi", "I Liberi", "route"], ["collezione", "La Collezione", "coin"], ["sigillatori", "I Sigillatori", "seal"], ["civili", "Senza bandiera", "users"]];
  function homeAjah() {
    var s = el("section", "rel-ajah rel-vocs");
    s.innerHTML = '<header class="rel-sec-h"><small class="rel-kicker">Chi parte in missione</small><h2>Le sette chiavi</h2><p>Ogni vocazione apre una porta diversa. Passa sopra a una chiave per leggerne il cartellino.</p></header>' +
      '<div class="rel-keyrail"><span class="rel-rail" aria-hidden="true"></span><div class="rel-ajah-g">' + Object.keys(HOUSES).map(function (k, i) {
        var A = HOUSES[k];
        return '<article class="rel-aj h-' + k + '" style="--c:' + A.c + ';--i:' + i + '" tabindex="0"><span class="rel-hook" aria-hidden="true"></span><span class="rel-aj-key">' + keySvg(i, A.c) + '</span><div class="rel-aj-tag"><b class="rel-aj-n" data-aj="' + k + '">·</b><h3>' + esc(A.n) + "</h3><small>" + esc(A.m) + "</small><p>" + esc(A.v) + '</p><p class="rel-aj-az">' + esc(A.az) + "</p></div></article>";
      }).join("") + "</div></div>" +
      '<div class="rel-census" data-rel-census><p class="rel-empty">Si contano i fascicoli…</p></div>';
    var SC = { ordine: "#2a6f8f", casate: "#7b3f6e", liberi: "#5a6b3a", collezione: "#1d1d1d", sigillatori: "#6b6b6b", civili: "#8a6a1f" };
    I.d.chars().then(function (l) {
      var live = l.filter(function (c) { return c.status === "approvata" || c.status === "png"; });
      var by = {}, rb = {};
      live.forEach(function (c) { var k = houseKey(c.vocazione); if (k) by[k] = (by[k] || 0) + 1; var r = roleKey(c); rb[r] = (rb[r] || 0) + 1; });
      qa("[data-aj]", s).forEach(function (b) { var n = by[b.getAttribute("data-aj")] || 0; b.textContent = n; b.title = n + (n === 1 ? " Cercatore" : " Cercatori"); });
      var chan = live.filter(function (c) { return channels(c); }).length;
      q("[data-rel-census]", s).innerHTML = '<p class="rel-cen-big"><b>' + live.length + "</b> Cercatori in servizio · <b>" + chan + "</b> con un Nume legato</p>" +
        '<dl class="rel-cen">' + ROLES.map(function (r) { return '<div class="rel-cen-s">' + seal(String(rb[r[0]] || 0), SC[r[0]]) + "<dt>" + r[1] + "</dt></div>"; }).join("") + "</dl>" +
        '<p class="rel-cen-foot">' + l.filter(function (c) { return c.status === "revisione"; }).length + ' fascicoli in revisione · <a href="/?f=' + S.schedario + '">Il Registro dei Cercatori</a></p>';
    });
    return s;
  }
  /* ---------- la carta d'Europa (confini da Natural Earth, pubblico dominio) ---------- */
  var EUROPE = "M582 824L580 833L582 845L590 852L589 859L583 863L582 872L574 886L571 884L571 877L561 868L559 855L561 836L563 827L560 823L559 814L567 800L568 806L573 803L576 811L581 813L582 824ZM993 845L1017 840L1021 848L1028 853L1024 859L1034 869L1029 878L1036 885L1044 890L1045 909L1038 910L1031 894L1031 890L1023 890L1018 882L1014 883L1007 875L994 868L996 855L993 845ZM517 649L516 661L506 661L510 667L504 685L500 689L485 690L476 696L461 694L435 687L431 677L414 682L412 688L401 684L392 683L384 678L386 671L386 666L391 665L400 672L403 665L418 666L431 661L440 662L445 668L447 663L444 645L451 641L457 628L470 637L480 626L487 624L501 632L509 631L517 636L516 640L517 649ZM1018 882L1023 890L1031 890L1031 894L1038 910L1026 906L1017 894L1014 883L1018 882ZM1060 841L1068 843L1071 836L1082 825L1091 839L1100 859L1109 860L1114 868L1099 870L1096 892L1093 902L1087 908L1087 922L1083 923L1072 909L1078 895L1073 887L1066 889L1045 909L1044 890L1036 885L1029 878L1034 869L1024 859L1028 853L1021 848L1017 840L1022 836L1035 844L1045 846L1047 842L1038 827L1043 823L1048 824L1060 841ZM273 560L287 562L303 556L314 568L324 575L322 594L318 595L316 610L300 598L291 600L270 576L262 575L259 565L273 560ZM619 757L624 769L631 767L645 771L671 773L680 766L701 759L714 769L724 772L715 784L708 803L714 819L699 816L681 824L680 838L664 841L652 831L637 839L624 838L623 820L614 811L617 807L615 803L618 795L625 786L616 774L614 764L619 757ZM554 740L560 740L556 752L564 763L562 776L554 780L548 786L546 801L530 791L523 779L508 763L496 741L499 730L506 736L510 730L518 730L533 734L546 734L554 740ZM634 489L651 489L670 478L674 463L689 454L687 441L717 426L736 433L739 440L748 436L766 443L767 456L764 464L775 482L782 487L781 492L793 497L798 504L791 510L777 509L773 512L778 521L782 539L767 541L761 547L760 561L753 558L737 559L732 553L725 558L719 554L705 553L685 546L667 544L653 545L643 552L634 553L634 541L629 528L639 523L639 511L634 501L634 489ZM386 666L386 671L384 678L392 683L401 684L399 695L391 700L378 696L374 707L366 708L363 704L353 713L344 715L336 709L330 696L322 701L322 688L335 673L335 666L343 668L348 663L363 664L366 658L386 666ZM799 1010L803 1003L815 1004L832 995L820 1007L821 1012L819 1011L812 1014L810 1009L807 1009L802 1012L799 1010ZM821 1012L822 1015L803 1026L794 1022L790 1011L799 1010L802 1012L807 1009L810 1009L812 1014L819 1011L821 1012ZM517 636L509 631L501 632L487 624L480 626L470 637L457 628L447 617L438 610L433 590L446 584L452 577L465 572L470 566L474 569L482 567L491 575L504 578L503 586L513 591L516 584L528 587L529 596L543 598L551 611L546 611L543 616L539 618L538 624L534 625L534 628L528 631L520 630L517 636ZM391 459L392 470L410 476L410 486L428 481L438 473L458 484L466 493L471 507L466 514L472 524L477 539L475 549L482 567L474 569L470 566L465 572L452 577L446 584L433 590L438 610L447 617L457 628L451 641L444 645L447 663L445 668L440 662L431 661L418 666L403 665L400 672L391 665L386 666L366 658L363 664L348 663L350 644L359 625L333 619L325 612L326 600L322 594L324 575L321 546L332 546L336 535L341 510L338 501L341 495L356 493L359 499L371 486L367 475L367 459L380 463L391 459ZM441 441L430 464L411 448L409 437L435 428L441 441ZM409 418L405 428L399 425L387 445L391 459L380 463L367 459L359 444L359 416L367 400L383 398L389 390L403 383L403 397L397 406L399 414L409 418ZM429 1334L367 1387L316 1442L290 1454L271 1457L270 1439L251 1427L247 1414L59 1225L59 1185L88 1165L106 1160L121 1153L128 1139L148 1128L149 1107L159 1105L168 1095L191 1090L194 1079L189 1073L183 1044L182 1027L176 1009L193 994L212 989L223 978L240 969L271 964L300 962L309 966L326 955L345 955L352 962L365 960L361 974L364 1001L360 1024L349 1039L350 1060L365 1077L365 1083L376 1094L384 1144L389 1169L390 1182L387 1204L389 1217L386 1232L388 1250L381 1261L391 1282L392 1294L398 1309L407 1304L421 1317L429 1334ZM53 823L54 803L47 791L72 771L94 776L118 776L137 781L151 779L180 780L187 791L220 803L227 797L247 810L268 806L269 823L252 841L229 847L227 856L216 872L209 894L216 910L206 923L202 941L189 946L176 967L136 967L125 977L118 988L110 985L103 976L98 960L81 956L80 947L86 936L89 929L83 920L88 902L80 885L88 883L89 870L92 866L92 844L100 837L95 823L85 822L82 825L71 825L67 812L59 816L53 823ZM648 381L651 364L644 368L633 358L631 342L654 334L676 330L696 335L714 334L717 339L704 355L709 381L702 390L687 390L664 376L648 381ZM725 68L722 87L750 106L733 127L754 158L742 182L758 203L751 221L777 240L770 254L716 305L683 308L652 318L623 324L612 309L595 299L599 272L590 247L599 231L615 213L656 183L668 177L666 166L641 153L635 142L635 99L607 80L583 67L594 59L614 74L637 72L656 79L673 67L682 47L710 37L732 48L725 68ZM385 815L379 837L371 831L367 812L370 802L382 791L385 815ZM278 587L291 600L300 598L316 610L320 613L325 612L333 619L359 625L350 644L348 663L343 668L335 666L335 673L322 688L322 701L330 696L336 709L336 717L341 727L335 735L339 757L349 760L347 772L331 788L296 781L270 790L268 806L247 810L227 797L220 803L187 791L180 780L190 763L193 708L175 679L161 665L134 654L132 634L155 628L185 635L180 604L197 615L238 594L244 571L259 565L262 575L270 576L278 587ZM113 471L104 490L90 484L79 484L83 470L79 455L94 454L113 471ZM161 357L142 387L160 384L179 384L175 406L159 431L177 433L194 469L207 473L223 516L244 521L242 539L233 547L240 561L224 576L200 576L170 583L161 578L150 591L133 588L121 598L111 593L137 564L153 558L125 553L120 542L139 533L129 518L133 500L159 503L162 487L149 469L128 464L124 457L130 444L124 437L115 450L113 423L104 409L111 380L125 358L139 360L161 357ZM956 832L959 821L955 802L944 791L934 788L928 780L930 776L945 781L971 786L996 799L999 804L1010 800L1026 806L1032 817L1043 823L1038 827L1047 842L1045 846L1035 844L1022 836L1017 840L993 845L975 831L956 832ZM637 994L647 1004L661 1002L674 1004L674 1009L684 1006L682 1014L656 1016L656 1012L634 1006L637 994ZM689 832L684 849L680 852L659 849L638 856L650 872L641 876L631 876L622 862L618 868L622 885L631 898L625 904L634 916L643 925L644 940L627 933L632 947L621 950L628 974L616 975L601 963L595 941L591 922L575 893L574 886L582 872L583 863L589 859L590 852L601 849L608 843L618 844L621 839L637 839L652 831L664 841L680 838L681 824L689 832ZM551 711L555 722L561 730L554 740L546 734L533 734L518 730L510 730L506 736L499 730L496 741L508 763L523 779L530 791L546 801L544 806L527 796L517 786L500 778L485 757L489 755L481 743L480 734L469 730L463 742L458 732L459 723L472 723L475 719L481 723L488 724L488 716L494 713L496 702L510 694L529 710L544 715L551 711ZM504 685L510 667L506 661L516 661L517 649L533 660L548 656L550 651L557 650L565 645L567 647L576 644L580 637L586 636L605 644L609 641L619 649L620 656L609 662L590 700L575 705L564 704L544 715L529 710L510 694L507 685L504 685ZM104 490L107 510L93 534L61 551L36 547L51 518L41 489L79 455L83 470L79 484L90 484L104 490ZM1177 953L1193 948L1206 932L1218 932L1225 927L1238 930L1258 944L1272 947L1292 972L1306 973L1307 996L1295 1051L1303 1055L1295 1070L1301 1092L1303 1110L1316 1115L1318 1132L1301 1158L1310 1172L1317 1189L1334 1201L1335 1226L1343 1230L1345 1243L1319 1257L1312 1290L1259 1275L1239 1271L1232 1237L1223 1232L1209 1237L1191 1251L1170 1241L1151 1220L1134 1212L1122 1186L1109 1149L1100 1153L1088 1144L1082 1155L1072 1140L1072 1126L1066 1126L1069 1105L1060 1084L1038 1069L1025 1043L1029 1021L1038 1011L1037 995L1025 987L1014 954L1004 931L1008 923L1002 891L1014 883L1017 894L1026 906L1038 910L1045 909L1066 889L1073 887L1078 895L1072 909L1083 923L1087 922L1093 942L1110 948L1122 962L1148 967L1175 959L1177 953ZM1025 987L1037 995L1038 1011L1029 1021L1025 1043L1038 1069L1060 1084L1069 1105L1066 1126L1072 1126L1072 1140L1082 1155L1059 1151L1046 1178L1013 1176L962 1120L936 1100L914 1093L907 1059L947 1030L953 997L952 976L961 969L971 952L978 948L999 951L1005 958L1014 954L1025 987ZM-45 140L-49 158L-29 177L-52 198L-119 222L-192 209L-175 197L-213 184L-182 178L-183 170L-220 164L-208 146L-181 141L-153 160L-126 145L-104 153L-74 138L-45 140ZM852 1078L849 1086L843 1083L839 1101L843 1104L839 1108L838 1115L846 1112L847 1122L838 1167L826 1119L831 1110L830 1108L835 1095L841 1067L848 1067L849 1062L854 1062L854 1073L852 1078ZM491 924L485 946L488 955L484 969L470 959L461 956L436 941L439 927L460 930L491 924ZM379 841L389 861L387 898L379 896L372 905L365 898L364 865L360 849L370 850L379 841ZM435 687L461 694L459 708L463 720L449 716L434 726L435 739L433 747L439 761L456 775L465 798L485 821L499 821L503 827L498 832L527 851L542 865L544 870L541 880L531 867L516 863L508 881L521 891L519 906L511 907L502 931L494 933L494 925L498 910L502 904L490 874L482 870L477 858L465 853L458 842L444 840L430 828L414 810L402 794L396 766L388 763L373 754L365 758L354 770L347 772L349 760L339 757L335 735L341 727L336 717L336 709L344 715L353 713L363 704L366 708L374 707L378 696L391 700L399 695L401 684L412 688L414 682L431 677L435 687ZM849 1086L852 1078L872 1089L907 1059L914 1093L911 1097L875 1111L893 1139L887 1143L884 1153L870 1157L866 1167L858 1175L839 1171L838 1167L847 1122L849 1086ZM585 818L584 824L582 824L581 813L576 811L573 803L576 797L580 795L583 786L586 784L601 801L603 801L599 811L600 813L585 818ZM854 1062L849 1062L848 1067L842 1067L848 1044L857 1024L865 1025L868 1036L858 1047L854 1062ZM479 1351L467 1362L457 1346L429 1334L421 1317L407 1304L398 1309L392 1294L391 1282L381 1261L388 1250L386 1232L389 1217L387 1204L390 1182L389 1169L384 1144L392 1138L394 1126L392 1115L404 1104L410 1095L418 1087L419 1066L440 1075L448 1073L463 1078L487 1090L495 1115L511 1120L536 1132L555 1146L564 1138L572 1126L568 1104L574 1091L587 1078L599 1074L623 1080L629 1092L636 1092L642 1097L659 1100L664 1109L657 1123L660 1135L655 1152L661 1174L661 1431L640 1431L640 1442L498 1336L479 1351ZM620 477L619 470L621 462L613 458L594 453L590 430L611 421L641 423L658 420L661 426L670 428L687 441L689 454L674 463L670 478L651 489L634 489L629 480L620 477ZM322 594L326 600L325 612L320 613L316 610L318 595L322 594ZM590 430L591 409L600 391L617 382L631 403L645 402L648 381L664 376L687 390L702 390L710 396L712 410L717 426L687 441L670 428L661 426L658 420L641 423L611 421L590 430ZM122 993L132 1005L149 1003L168 1009L176 1009L182 1027L183 1044L189 1073L194 1079L191 1090L168 1095L159 1105L149 1107L148 1128L128 1139L121 1153L106 1160L88 1165L59 1185L60 1218L57 1218L57 1233L46 1234L40 1240L32 1240L26 1237L11 1239L5 1261L-1 1263L-9 1298L-34 1328L-40 1367L-47 1379L-49 1389L-90 1391L-89 1378L-82 1371L-76 1356L-77 1347L-71 1327L-61 1310L-55 1305L-50 1289L-50 1274L-44 1257L-32 1247L-20 1218L-11 1207L6 1204L20 1185L29 1178L43 1155L39 1120L48 1082L60 1063L91 1039L108 993L122 993ZM690 647L694 643L706 640L719 649L726 650L734 657L733 666L740 671L742 683L748 690L747 694L750 697L746 699L735 698L733 694L730 696L731 701L723 720L718 723L715 710L717 698L717 686L695 649L690 647ZM582 824L584 824L585 818L596 814L614 811L623 820L624 838L621 839L618 844L608 843L601 849L590 852L582 845L580 833L582 824ZM474 990L472 991L471 987L474 990ZM568 806L567 800L559 814L560 823L556 821L551 812L544 806L548 786L557 777L565 786L577 795L573 803L568 806ZM323 500L338 501L341 510L336 535L332 546L321 546L324 575L314 568L303 556L287 562L273 560L283 552L298 511L323 500ZM717 9L773 29L750 36L770 54L739 65L725 68L732 48L710 37L682 47L673 67L656 79L637 72L614 74L594 59L583 67L572 68L569 86L536 81L531 97L514 97L484 147L456 186L463 196L457 207L439 207L427 233L428 269L440 284L434 316L419 335L411 351L399 334L364 366L340 373L315 359L309 329L303 265L320 247L367 224L402 195L478 102L557 47L596 35L625 36L653 13L685 14L717 9ZM482 567L475 549L477 539L472 524L466 514L471 507L466 493L479 485L529 463L547 467L548 474L565 474L587 477L620 477L629 480L634 489L634 501L639 511L639 523L629 528L634 541L634 553L643 578L641 585L633 589L616 612L621 624L600 612L587 616L579 613L568 619L559 609L552 613L543 598L529 596L528 587L516 584L513 591L503 586L504 578L491 575L482 567ZM53 823L59 816L67 812L71 825L82 825L85 822L95 823L100 837L92 844L92 866L89 870L88 883L80 885L88 902L83 920L89 929L86 936L80 947L81 956L74 963L65 959L55 962L58 940L56 923L48 921L44 910L46 892L53 882L58 854L57 842L54 832L53 823ZM620 656L628 650L639 653L650 653L658 660L664 656L678 653L682 647L690 647L695 649L717 686L717 698L715 710L718 723L726 728L735 723L743 728L743 735L735 741L729 739L724 772L714 769L701 759L680 766L671 773L645 771L631 767L624 769L616 753L620 748L615 744L610 751L599 743L598 731L587 725L585 716L575 705L590 700L609 662L620 656ZM620 477L587 477L565 474L569 462L594 453L613 458L621 462L619 470L620 477ZM2124 -152L2129 -138L2146 -145L2198 -145L2238 -131L2252 -121L2248 -106L2228 -98L2181 -83L2168 -74L2216 -64L2232 -69L2242 -51L2249 -58L2278 -63L2335 -58L2340 -45L2414 -41L2415 -62L2453 -57L2482 -57L2511 -43L2519 -25L2508 -13L2531 9L2559 20L2576 -9L2605 3L2635 -4L2670 4L2683 -4L2712 0L2699 -25L2723 -37L2884 -19L2899 -3L2946 18L3018 13L3054 18L3068 29L3066 49L3088 57L3112 52L3144 51L3178 56L3211 53L3242 78L3265 69L3250 51L3258 39L3315 47L3352 45L3404 58L3429 70L3429 181L3405 193L3382 191L3398 206L3409 229L3417 237L3419 248L3415 255L3382 249L3332 270L3316 274L3262 310L3256 323L3230 304L3184 325L3176 315L3159 327L3135 323L3129 341L3107 368L3108 380L3128 386L3126 426L3109 427L3102 450L3109 462L3078 477L3072 508L3045 515L3040 543L3014 569L3008 550L2990 448L2998 409L3014 393L3014 380L3042 373L3074 339L3105 310L3137 288L3151 249L3130 251L3119 274L3074 304L3059 270L3013 280L2968 326L2983 343L2943 350L2915 353L2917 333L2889 329L2867 343L2812 338L2754 346L2696 400L2627 466L2655 469L2664 487L2682 493L2693 479L2713 481L2738 511L2739 535L2725 563L2723 596L2715 640L2688 681L2682 700L2623 781L2599 797L2588 797L2576 784L2552 804L2550 813L2547 809L2547 794L2556 794L2559 761L2554 737L2569 727L2591 732L2603 705L2609 675L2616 665L2625 640L2596 648L2580 659L2553 659L2546 633L2525 613L2494 604L2487 577L2463 520L2448 509L2421 501L2397 502L2375 507L2360 521L2370 527L2370 543L2360 552L2344 581L2344 593L2319 611L2298 600L2277 603L2267 593L2256 590L2230 610L2207 615L2190 621L2168 617L2151 617L2141 603L2123 590L2105 586L2083 590L2066 595L2040 583L2037 562L2016 555L2000 552L1980 540L1961 569L1968 586L1951 605L1925 598L1907 597L1895 584L1877 584L1861 575L1834 588L1800 612L1774 619L1765 602L1742 606L1734 594L1722 589L1713 573L1703 568L1678 575L1653 559L1643 573L1604 503L1581 481L1587 473L1543 499L1525 500L1527 485L1504 476L1485 482L1480 454L1448 448L1432 459L1387 469L1378 476L1311 486L1303 495L1316 515L1299 522L1302 529L1285 543L1314 562L1310 575L1285 574L1279 582L1256 568L1228 568L1209 580L1149 550L1121 550L1084 580L1082 601L1063 585L1049 615L1054 621L1044 642L1059 661L1072 660L1084 679L1082 693L1091 697L1083 714L1066 718L1048 747L1064 773L1062 792L1082 825L1071 836L1068 843L1060 841L1048 824L1043 823L1032 817L1026 806L1010 800L999 804L996 799L971 786L945 781L930 776L928 780L905 756L885 746L869 729L882 725L897 702L887 691L913 679L913 673L897 678L897 665L907 658L924 656L927 646L923 631L930 617L930 608L903 599L893 600L882 587L868 591L846 581L846 576L840 564L825 562L824 554L828 548L817 532L798 535L793 534L789 540L782 539L778 521L773 512L777 509L791 510L798 504L793 497L781 492L782 487L775 482L764 464L767 456L766 443L748 436L739 440L736 433L717 426L712 410L710 396L702 390L709 381L704 355L717 339L714 334L734 319L716 305L770 254L777 240L751 221L758 203L742 182L754 158L733 127L750 106L722 87L725 68L739 65L770 54L788 44L817 61L866 68L934 99L947 112L949 131L929 145L900 153L820 132L807 135L836 156L838 197L861 205L875 213L878 199L867 187L878 177L921 194L936 187L924 167L966 140L982 141L999 151L1010 132L995 115L1003 99L990 81L1040 90L1050 106L1028 109L1028 125L1042 134L1070 128L1074 111L1174 73L1187 75L1169 92L1192 95L1204 85L1238 84L1264 73L1285 89L1305 71L1286 55L1296 46L1348 54L1373 63L1438 95L1450 80L1432 65L1431 60L1409 57L1415 44L1406 22L1405 13L1438 -12L1450 -37L1463 -43L1510 -35L1514 -20L1497 3L1508 11L1514 31L1510 69L1530 86L1522 104L1487 144L1508 148L1515 138L1534 131L1539 117L1555 104L1544 88L1552 70L1533 67L1529 52L1543 24L1520 1L1552 -17L1547 -37L1556 -38L1566 -22L1559 5L1578 10L1570 -10L1600 -21L1637 -23L1670 -7L1654 -30L1652 -60L1683 -65L1726 -64L1765 -68L1750 -82L1771 -100L1791 -101L1826 -115L1873 -119L1879 -126L1926 -129L1941 -123L1981 -137L2014 -137L2018 -149L2036 -161L2078 -172L2108 -163L2084 -156L2124 -152ZM978 1532L976 1520L970 1512L969 1501L960 1491L950 1468L945 1445L933 1426L925 1421L913 1395L911 1376L912 1359L902 1328L893 1317L884 1312L878 1296L879 1289L874 1275L869 1269L862 1248L842 1207L833 1207L839 1171L858 1175L866 1167L870 1157L884 1153L887 1143L893 1139L875 1111L911 1097L914 1093L936 1100L962 1120L1013 1176L1062 1181L1066 1194L1079 1193L1086 1217L1095 1223L1098 1233L1110 1245L1111 1256L1109 1266L1111 1275L1117 1283L1122 1299L1127 1304L1132 1302L1143 1347L1197 1361L1200 1355L1208 1375L1196 1431L1143 1458L1091 1469L1075 1482L1062 1511L1054 1515L1049 1506L1042 1508L1025 1505L1022 1502L1001 1503L996 1505L989 1498L984 1512L986 1523L978 1532ZM587 725L598 731L599 743L610 751L615 744L620 748L616 753L619 757L614 764L616 774L625 786L618 795L615 803L617 807L614 811L600 813L599 811L603 801L601 801L586 784L583 786L580 795L576 797L577 795L565 786L557 777L562 776L564 763L556 752L560 740L554 740L561 730L555 722L551 711L564 704L575 705L585 716L587 725ZM551 611L552 613L559 609L568 619L579 613L587 616L600 612L617 623L612 630L609 641L605 644L586 636L580 637L576 644L567 647L565 645L557 650L550 651L548 656L533 660L517 649L516 640L520 630L528 631L534 628L534 625L538 624L539 618L543 616L546 611L551 611ZM461 694L476 696L485 690L500 689L504 685L507 685L510 694L496 702L494 713L488 716L488 724L481 723L475 719L472 723L459 722L463 720L459 708L461 694ZM610 160L593 180L596 197L567 219L533 243L520 282L533 302L550 317L533 349L515 355L508 402L498 428L476 425L466 447L445 448L440 422L425 391L411 351L419 335L434 316L440 284L428 269L427 233L439 207L457 207L463 196L456 186L484 147L514 97L531 97L536 81L569 86L572 68L583 67L607 80L635 99L635 142L641 153L610 160ZM519 392L522 394L508 426L507 415L519 392ZM560 376L550 385L550 390L553 391L553 393L548 394L548 397L544 399L541 405L538 406L539 400L537 395L538 392L537 388L548 377L554 377L555 375L560 376ZM587 213L590 213L586 220L584 220L587 213ZM907 1059L872 1089L852 1077L854 1073L854 1062L858 1047L868 1036L865 1025L857 1024L855 1003L860 991L869 979L870 964L876 969L896 961L905 966L920 966L941 956L950 956L971 952L961 969L952 976L953 997L947 1030L907 1059ZM384 1144L376 1094L365 1083L365 1077L350 1060L349 1039L360 1024L364 1001L361 974L365 960L384 949L397 952L396 966L411 956L413 961L404 975L403 988L410 995L407 1019L396 1033L399 1048L408 1048L413 1061L419 1066L418 1087L410 1095L404 1104L392 1115L394 1126L392 1138L384 1144ZM873 838L899 849L920 844L935 847L956 832L975 831L993 845L996 855L994 868L1007 875L1014 883L1002 891L1008 923L1004 931L1014 954L1005 958L999 951L978 948L971 952L950 956L941 956L920 966L905 966L896 961L876 969L870 964L869 979L860 991L853 979L860 968L849 971L834 964L822 980L795 983L780 968L761 967L757 979L745 982L727 967L708 968L697 940L684 925L693 903L682 890L701 863L729 862L736 841L770 845L792 827L813 819L842 818L873 838ZM700 856L685 871L679 858L680 852L684 849L689 832L681 824L699 816L714 819L716 830L732 839L729 846L707 847L700 856ZM782 539L789 540L793 534L798 535L817 532L828 548L824 554L825 562L840 564L846 576L846 581L868 591L882 587L893 600L903 599L930 608L930 617L923 631L927 646L924 656L907 658L897 665L897 678L883 680L871 689L854 690L839 701L840 718L848 725L867 723L863 733L844 738L819 754L809 748L813 735L794 727L797 722L814 713L809 706L781 699L780 689L763 692L757 708L743 728L735 723L726 728L718 723L723 720L731 701L730 696L733 694L735 698L746 699L750 697L747 694L748 690L742 683L740 671L733 666L734 657L726 650L719 649L706 640L694 643L690 647L682 647L678 653L664 656L658 660L650 653L639 653L628 650L620 656L619 649L609 641L612 630L617 623L621 624L616 612L633 589L641 585L643 578L634 553L643 552L653 545L667 544L685 546L705 553L719 554L725 558L732 553L737 559L753 558L760 561L761 547L767 541L782 539ZM849 1086L849 1103L846 1112L838 1115L839 1108L843 1104L839 1101L843 1083L849 1086Z";
  var MAPK = { lon0: -12, lat1: 71.5, cs: Math.cos(50 * Math.PI / 180) };
  MAPK.sc = 1000 / (56 * MAPK.cs);
  function mapXY(lon, lat) { return [(lon - MAPK.lon0) * MAPK.cs * MAPK.sc, (MAPK.lat1 - lat) * MAPK.sc]; }
  /* dove mettere il nome di ogni tappa */
  var PINLAB = { "65123575": "l", "65123576": "l", "65123577": "l", "65123578": "t", "65123584": "l", "65123582": "r", "65123579": "r", "65123585": "l" };
  function mapSvg(last) {
    var grat = "", i;
    for (i = -10; i <= 40; i += 10) { var a = mapXY(i, 72), b = mapXY(i, 33); grat += '<path d="M' + a[0].toFixed(0) + " " + a[1].toFixed(0) + "L" + b[0].toFixed(0) + " " + b[1].toFixed(0) + '"/>'; }
    for (i = 40; i <= 70; i += 10) { var c = mapXY(-12, i), e = mapXY(44, i); grat += '<path d="M' + c[0].toFixed(0) + " " + c[1].toFixed(0) + "L" + e[0].toFixed(0) + " " + e[1].toFixed(0) + '"/>'; }
    var hq = mapXY(12.338, 45.434), routes = "", pins = "";
    Object.keys(PLACES).forEach(function (f) {
      var P = PLACES[f];
      if (P[3] == null || P[0] === "venezia") return;
      var p = mapXY(P[3], P[4]), A = AREAS[P[0]], r = last[f];
      var mx = (hq[0] + p[0]) / 2 + (p[1] - hq[1]) * 0.18, my = (hq[1] + p[1]) / 2 - (p[0] - hq[0]) * 0.18;
      routes += '<path data-f="' + f + '" d="M' + hq[0].toFixed(0) + " " + hq[1].toFixed(0) + "Q" + mx.toFixed(0) + " " + my.toFixed(0) + " " + p[0].toFixed(0) + " " + p[1].toFixed(0) + '"/>';
      var side = PINLAB[f] || "r", lx = side === "l" ? -30 : side === "t" ? 0 : 30, ly = side === "t" ? -32 : 9, anc = side === "l" ? "end" : side === "t" ? "middle" : "start";
      pins += '<a class="rel-pin' + (P[5] === "?" ? " is-q" : "") + (r ? " is-live" : "") + '" href="/?f=' + f + '" data-f="' + f + '" style="--ac:' + A.c + '" transform="translate(' + p[0].toFixed(0) + " " + p[1].toFixed(0) + ')"><title>' + esc(NAMES[f]) + "</title>" +
        '<circle class="rp-halo" r="30"/><g class="rp-seal rel-seal" transform="scale(.62)" style="--c:' + A.c + '">' + seal(P[5] === "?" ? "?" : A.num, A.c).replace(/^<svg[^>]*>|<\/svg>$/g, "") + "</g>" +
        '<text class="rp-l" x="' + lx + '" y="' + ly + '" text-anchor="' + anc + '">' + esc(P[5] === "?" ? "dove?" : P[5]) + "</text></a>";
    });
    var sea = [["Oceanus Atlanticus", -8.6, 50.5, -70], ["Mare Nostrum", 5.2, 38.4, 0], ["Mare Germanicum", 3.4, 56.6, -60], ["Mare Suebicum", 19.4, 58.2, -62], ["Pontus Euxinus", 34.2, 43.3, 0], ["Mare Aegaeum", 25.2, 38.8, -75], ["Mare Tyrrhenum", 11.8, 40.1, -55]].map(function (x) { var p = mapXY(x[1], x[2]); return '<text class="rel-eu-sea-t" x="' + p[0].toFixed(0) + '" y="' + p[1].toFixed(0) + '" transform="rotate(' + x[3] + " " + p[0].toFixed(0) + " " + p[1].toFixed(0) + ')">' + x[0] + "</text>"; }).join("");
    var mon = mapXY(-9.5, 44.2), ship = mapXY(-6.5, 37.2);
    return '<svg class="rel-eu" viewBox="0 40 1000 1000" role="img" aria-label="Carta d’Europa con le zone di gioco"><defs><pattern id="rel-waves" width="34" height="16" patternUnits="userSpaceOnUse"><path d="M0 10q8.5-7 17 0t17 0" class="rel-eu-wave"/></pattern><radialGradient id="rel-eu-vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient></defs>' +
      '<rect class="rel-eu-sea" x="0" y="40" width="1000" height="1000"/><rect x="0" y="40" width="1000" height="1000" fill="url(#rel-waves)" class="rel-eu-waves"/><g class="rel-eu-grat">' + grat + '</g><path class="rel-eu-coast" d="' + EUROPE + '"/><path class="rel-eu-land" d="' + EUROPE + '"/><path class="rel-eu-land2" d="' + EUROPE + '"/>' + sea +
      '<g class="rel-eu-mon" transform="translate(' + mon[0].toFixed(0) + " " + mon[1].toFixed(0) + ')"><path d="M-40 10c10-18 22-18 30 0s20 18 30 0 22-18 30 0"/><path d="M-40 10c-8-6-10-16-2-22 6-4 12 0 10 6"/><circle cx="-39" cy="-8" r="1.6"/><path d="M20 10c4-10 12-14 22-10"/></g>' +
      '<g class="rel-eu-ship" transform="translate(' + ship[0].toFixed(0) + " " + ship[1].toFixed(0) + ')"><path d="M-22 6h44l-8 10h-28z"/><path d="M0 6V-30M0-28l16 18H0M0-26l-14 16H0"/></g>' +
      '<g class="rel-eu-routes">' + routes + "</g>" + pins +
      '<a class="rel-pin rel-pin-hq" href="/?f=65123571" data-f="65123571" transform="translate(' + hq[0].toFixed(0) + " " + hq[1].toFixed(0) + ')"><title>Il Relicarium, Venezia</title><circle class="rp-halo" r="40"/>' + keySvg(0, "#d4574a").replace("<svg ", '<svg x="-14" y="-62" width="28" height="86" ') + '<text class="rp-l rp-hq" x="-34" y="44" text-anchor="end">Venezia · il Relicarium</text></a>' +
      wheelSvg("rel-eu-rose").replace("<svg ", '<svg x="34" y="64" width="150" height="150" ') +
      '<rect x="0" y="40" width="1000" height="1000" fill="url(#rel-eu-vig)" pointer-events="none"/></svg>';
  }
  function homeMap() {
    var last = {};
    recentRows().forEach(function (r) { if (!last[r.f]) last[r.f] = r; });
    var s = el("section", "rel-map");
    s.innerHTML = '<header class="rel-sec-h"><small class="rel-kicker">Dove si gioca</small><h2>La carta dei Cercatori</h2><p>Parti da Venezia, scegli una città e scegli con chi entrare.</p></header>' +
      '<div class="rel-map-g"><div class="rel-map-sheet"><span class="rel-corner-s c-tl"></span><span class="rel-corner-s c-tr"></span><span class="rel-corner-s c-bl"></span><span class="rel-corner-s c-br"></span>' +
      '<div class="rel-cartouche"><small>Tabula Quaesitorum</small><b>Carta dei Cercatori</b><i>Europa · anno ' + icDate().ne + "</i></div>" + mapSvg(last) + '<div class="rel-map-tip" hidden></div></div>' +
      '<div class="rel-areas">' + Object.keys(TREE).map(function (a) {
        var A = AREAS[a];
        return '<article class="rel-area rel-area-' + a + '" style="--ac:' + A.c + '"><header>' + seal(A.num, A.c, "rel-area-seal") + "<div><h3>" + esc(A.n) + "</h3><small>" + esc(A.s) + "</small></div></header><ul>" +
          TREE[a].map(function (p) {
            var r = last[p[0]];
            return '<li data-f="' + p[0] + '"><a href="/?f=' + p[0] + '">' + esc(NAMES[p[0]]) + "</a>" + (r ? '<span class="rel-area-last">' + esc(r.topic) + " · " + esc(r.when) + "</span>" : "") + "</li>";
          }).join("") + "</ul></article>";
      }).join("") + "</div></div>";
    var tip = q(".rel-map-tip", s), sheet = q(".rel-map-sheet", s);
    var hl = function (f, on, ev) {
      qa('[data-f="' + f + '"]', s).forEach(function (x) { x.classList.toggle("on", on); });
      if (!tip) return;
      if (!on || !ev) { tip.hidden = true; return; }
      var P = PLACES[f], r = last[f];
      tip.innerHTML = (P && P[1] ? photo(P[1], "rel-tip-ph", "") : "") + "<b>" + esc(NAMES[f]) + "</b><span>" + esc(P ? P[2] : "") + "</span>" + (r ? "<small>Ultima traccia: " + esc(r.topic) + " · " + esc(r.when) + "</small>" : "<small>Nessuna traccia, per ora.</small>");
      var R = sheet.getBoundingClientRect(), x = ev.clientX - R.left, y = ev.clientY - R.top;
      tip.style.left = Math.min(R.width - 280, Math.max(10, x + 18)) + "px";
      tip.style.top = Math.max(10, Math.min(R.height - 260, y - 30)) + "px";
      tip.hidden = false;
    };
    s.addEventListener("mouseover", function (e) { var t = e.target.closest("[data-f]"); if (t) hl(t.getAttribute("data-f"), true, t.closest("svg.rel-eu") ? e : null); });
    s.addEventListener("mouseout", function (e) { var t = e.target.closest("[data-f]"); if (t && !t.contains(e.relatedTarget)) hl(t.getAttribute("data-f"), false); });
    return s;
  }
  function home() {
    if (d.body.id !== "board" || q(".rel-trio")) return;
    var cfg = homeCfg(), c = q(".container"), mast = q("#rel-mast");
    if (cfg.year) I.YEAR = cfg.year;
    var wrap = el("div", "rel-home");
    wrap.appendChild(homeHero(cfg));
    wrap.appendChild(homeTrio(cfg));
    wrap.appendChild(homeMap());
    wrap.appendChild(homeAjah());
    if (mast && mast.nextSibling) c.insertBefore(wrap, mast.nextSibling);
    else c.insertBefore(wrap, c.firstChild);
    /* l'indice: le categorie di gioco sono gia' sulla mappa */
    var board = q(".board");
    if (board) {
      board.classList.add("rel-index");
      var cats = qa(":scope > li.skin_tbl", board);
      var gameCats = Object.keys(AREAS).map(function (a) { return AREAS[a].cat; });
      cats.forEach(function (li) { if (gameCats.indexOf(li.id) > -1) li.classList.add("rel-cat-game"); });
      var h = el("header", "rel-sec-h rel-index-h", '<small class="rel-kicker">Fuori dalle missioni</small><h2>Il campo base</h2>');
      board.parentNode.insertBefore(h, board);
    }
    /* il riquadro HTML della homepage (configurazione) resta nascosto */
    var cfgBox = q("#rel-home-cfg");
    if (cfgBox) { var tbl = cfgBox.closest("table"); if (tbl && !q(".board", tbl)) tbl.classList.add("rel-hidden"); }
  }

  I.home = home;

  /* ---------- testata della sezione ---------- */
  var CERC_ICO = {}; CERC_ICO[S.platonici] = "friend"; CERC_ICO[S.romantici] = "heart"; CERC_ICO[S.famiglia] = "tree"; CERC_ICO[S.nemici] = "sword";
  function crumbs(f) {
    var out = [], p = PARENT[f];
    var a = areaOf(f);
    if (a) out.push('<a href="/?f=' + TREE[a][0][0] + '">' + esc(AREAS[a].n) + "</a>");
    if (p) out.push('<a href="/?f=' + p + '">' + esc(NAMES[p] || "") + "</a>");
    return out.join('<i class="rel-cr-sep">/</i>');
  }
  function secHead(f, name) {
    var game = isGame(f), pl = PLACES[f], off = OFF[f];
    var img = pl ? pl[1] : off ? off[0] : "", line = pl ? pl[2] : off ? off[1] : "";
    var h = el("header", "rel-sh" + (game ? " is-game" : "") + (img ? " has-ph" : ""));
    h.innerHTML = (img ? photo(img, "rel-sh-ph", name) : "") +
      '<div class="rel-sh-t"><nav class="rel-crumbs">' + (crumbs(f) || '<a href="/">Relicarium</a>') + "</nav>" +
      "<h1>" + esc(name) + "</h1>" + '<p class="rel-sh-desc" data-rel-desc></p>' + (line ? '<p class="rel-sh-line">' + esc(line) + "</p>" : "") + "</div>";
    api("/api.php?f=" + f).then(function (j) {
      var ds = j.info && j.info.desc;
      var p = q("[data-rel-desc]", h);
      if (ds && p) p.innerHTML = esc(unHtml(ds));
    }).catch(function () {});
    return h;
  }
  /* ---------- il personaggio con cui si entra ---------- */
  function pgCard(c, extra) {
    return '<button type="button" class="rel-pick-c" data-t="' + c.t + '">' + (c.ritratto ? photo(c.ritratto, "rel-ph-portrait", c.nome) : '<span class="rel-mono">' + esc(c.nome.charAt(0)) + "</span>") +
      "<b>" + esc(c.nome) + "</b><small>" + esc(subOf(c)) + "</small>" + (extra || "") + "</button>";
  }
  function entryBar(where) {
    if (!myId()) return;
    I.d.mine().then(function (list) {
      if (!list.length) return;
      var cur = I.d.current(), c = null;
      list.forEach(function (x) { if (x.t === cur) c = x; });
      if (!c && list.length === 1) { c = list[0]; I.d.setCurrent(c.t); }
      var bar = q(".rel-entry") || el("div", "rel-entry");
      var name = NAMES[fid()] || "questo luogo";
      bar.innerHTML = c
        ? '<span class="rel-entry-ph">' + (c.ritratto ? photo(c.ritratto, "rel-ph-portrait", c.nome) : "") + '</span><span class="rel-entry-t"><small>Sei in ' + esc(name) + " come</small><b>" + esc(c.nome) + "</b></span>" + (list.length > 1 ? '<button type="button" class="rel-btn rel-btn-ghost" data-rel-pick>Cambia personaggio</button>' : "")
        : '<span class="rel-entry-t"><small>Sei in ' + esc(name) + "</small><b>Con chi entri?</b></span>" + '<button type="button" class="rel-btn" data-rel-pick>Scegli il personaggio</button>';
      if (!bar.parentNode) where.parentNode.insertBefore(bar, where.nextSibling);
      if (!c || (list.length > 1 && !ss("entered"))) picker(list, name);
    });
  }
  function picker(list, name) {
    if (q(".rel-pick")) return;
    var m = el("div", "rel-pick");
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    m.innerHTML = '<div class="rel-pick-in"><button type="button" class="rel-pick-x" aria-label="Chiudi">' + ico("x", 18) + '</button><small class="rel-kicker">' + esc(name || "") + "</small><h2>Con chi entri?</h2><p>Il personaggio scelto firma i tuoi post di gioco finché non lo cambi.</p>" +
      '<div class="rel-pick-list">' + list.map(function (c) { return pgCard(c, c.t === I.d.current() ? '<i class="rel-pick-on">in gioco</i>' : ""); }).join("") + "</div></div>";
    d.body.appendChild(m);
    requestAnimationFrame(function () { m.classList.add("on"); });
    var close = function () { m.classList.remove("on"); setTimeout(function () { m.remove(); }, 250); };
    m.addEventListener("click", function (e) {
      var b = e.target.closest(".rel-pick-c");
      if (b) {
        I.d.setCurrent(b.getAttribute("data-t"));
        close();
        entryBar(q(".rel-sh") || q(".rel-th") || q("#rel-mast"));
        qa("textarea[name=Post]").forEach(function (ta) { stampPg(ta); });
        qa(".rel-who").forEach(function (w) { w.remove(); });
        writeAs();
        return;
      }
      if (e.target === m || e.target.closest(".rel-pick-x")) { ss("entered", "skip"); close(); }
    });
  }
  d.addEventListener("click", function (e) {
    if (e.target.closest("[data-rel-pick]")) I.d.mine().then(function (l) { picker(l, NAMES[fid()] || ""); });
  });

  /* ---------- registro (il Registro dei Cercatori) e gallerie ---------- */
  function regCard(c) {
    var hk = houseKey(c.vocazione);
    return '<a class="rel-rc' + (hk ? " h-" + hk : "") + " st-" + c.status + '" href="/?t=' + c.t + '"' + (hk ? ' style="--c:' + HOUSES[hk].c + '"' : "") + ' data-n="' + esc(fold([c.nome, c.alias, c.player, c.occupazione, c.nazione, c.fazione, c.squadra, c.numi].join(" "))) + '" data-h="' + hk + '" data-s="' + c.status + '" data-r="' + esc(roleKey(c)) + '" data-m="' + (c.mid === myId() ? 1 : 0) + '">' +
      (c.ritratto ? photo(c.ritratto, "rel-ph-portrait", c.nome) : '<span class="rel-mono">' + esc((c.nome || "?").charAt(0)) + "</span>") +
      '<span class="rel-rc-t"><b>' + esc(c.nome) + "</b><small>" + esc(subOf(c)) + "</small>" + (c.status !== "approvata" ? '<i class="rel-chip">' + I.d.statusLabel(c.status) + "</i>" : "") + "</span></a>";
  }
  function registry(host, opts) {
    opts = opts || {};
    var r = el("section", "rel-reg");
    r.innerHTML = '<header class="rel-sec-h"><small class="rel-kicker">' + esc(opts.kicker || "Un fascicolo per ogni Cercatore") + "</small><h2>" + esc(opts.title || "Lo schedario") + "</h2></header>" +
      (opts.filters === false ? "" : '<div class="rel-reg-f"><input type="search" placeholder="Cerca un nome, un giocatore, un Nume, una squadra…" aria-label="Cerca nel registro">' +
        '<div class="rel-chips" data-k="h"><button class="on" data-v="">Ogni vocazione</button>' + Object.keys(HOUSES).map(function (k) { return '<button data-v="' + k + '" style="--c:' + HOUSES[k].c + '">' + HOUSES[k].n + "</button>"; }).join("") + "</div>" +
        '<div class="rel-chips" data-k="r"><button class="on" data-v="">Ogni fazione</button>' + ROLES.map(function (x) { return '<button data-v="' + x[0] + '">' + x[1] + "</button>"; }).join("") + "</div>" +
        '<div class="rel-chips" data-k="s"><button class="on" data-v="">Ogni stato</button><button data-v="approvata">In servizio</button><button data-v="revisione">In revisione</button>' + (myId() ? '<button data-v="mine">I miei</button>' : "") + "</div></div>") +
      '<div class="rel-reg-g"><p class="rel-empty">Si apre lo schedario…</p></div>';
    host.appendChild(r);
    I.d.chars().then(function (l) {
      if (opts.sec) l = l.filter(function (c) { return c.sec === opts.sec; });
      l = l.slice().sort(function (a, b) { return a.nome.localeCompare(b.nome); });
      var g = q(".rel-reg-g", r);
      g.innerHTML = l.length ? l.map(regCard).join("") : '<p class="rel-empty">' + esc(opts.empty || "Lo schedario è ancora vuoto.") + "</p>";
      var st = { h: "", r: "", s: "", n: "" };
      var apply = function () {
        qa(".rel-rc", g).forEach(function (c) {
          var ok = (!st.h || c.getAttribute("data-h") === st.h) && (!st.r || c.getAttribute("data-r") === st.r) &&
            (!st.s || (st.s === "mine" ? c.getAttribute("data-m") === "1" : c.getAttribute("data-s") === st.s)) && (!st.n || c.getAttribute("data-n").indexOf(st.n) > -1);
          c.hidden = !ok;
        });
      };
      r.addEventListener("click", function (e) {
        var b = e.target.closest(".rel-chips button");
        if (!b) return;
        var k = b.parentNode.getAttribute("data-k");
        qa("button", b.parentNode).forEach(function (x) { x.classList.toggle("on", x === b); });
        st[k] = b.getAttribute("data-v");
        apply();
      });
      var inp = q(".rel-reg-f input", r);
      if (inp) inp.addEventListener("input", function () { st.n = fold(inp.value); apply(); });
    });
    return r;
  }
  function overview(host) {
    var o = el("aside", "rel-ov");
    o.innerHTML = '<small class="rel-kicker">Panoramica</small><h3>Lo schedario in cifre</h3><p class="rel-empty">Si contano i fascicoli…</p>';
    host.appendChild(o);
    I.d.chars().then(function (l) {
      var cnt = function (f) { return l.filter(f).length; };
      var live = l.filter(function (c) { return c.status === "approvata"; });
      var aj = Object.keys(HOUSES).map(function (k) { return [HOUSES[k].n, live.filter(function (c) { return houseKey(c.vocazione) === k; }).length, HOUSES[k].c]; });
      var lands = {};
      live.forEach(function (c) { var b = (c.nazione || "Non dichiarata").replace(/\s*\(.*$/, ""); lands[b] = (lands[b] || 0) + 1; });
      var newest = live.slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); }).slice(0, 4);
      var tot = Math.max(1, live.length);
      o.innerHTML = '<small class="rel-kicker">Panoramica</small><h3>Lo schedario in cifre</h3>' +
        '<div class="rel-ov-big"><div><b>' + live.length + "</b><span>approvati</span></div><div><b>" + cnt(function (c) { return c.status === "revisione"; }) + "</b><span>in revisione</span></div><div><b>" + live.filter(function (c) { return channels(c); }).length + "</b><span>con un Nume</span></div><div><b>" + live.filter(function (c) { return c.squadra; }).length + "</b><span>in una squadra</span></div></div>" +
        '<h4>Per vocazione</h4><ul class="rel-bars">' + aj.map(function (h) { return '<li style="--c:' + h[2] + '"><span>' + h[0] + '</span><i style="--w:' + Math.round((h[1] / tot) * 100) + '%"></i><b>' + h[1] + "</b></li>"; }).join("") + "</ul>" +
        '<h4>Per fazione</h4><ul class="rel-bars">' + ROLES.map(function (r) { var n = live.filter(function (c) { return roleKey(c) === r[0]; }).length; return "<li><span>" + r[1] + '</span><i style="--w:' + Math.round((n / tot) * 100) + '%"></i><b>' + n + "</b></li>"; }).join("") + "</ul>" +
        '<h4>Per nazionalità</h4><ul class="rel-bars">' + Object.keys(lands).map(function (b) { return "<li><span>" + esc(b) + '</span><i style="--w:' + Math.round((lands[b] / tot) * 100) + '%"></i><b>' + lands[b] + "</b></li>"; }).join("") + "</ul>" +
        (newest.length ? '<h4>Ultimi timbri</h4><ul class="rel-ov-new">' + newest.map(function (c) { return '<li><a href="/?t=' + c.t + '">' + (c.ritratto ? photo(c.ritratto, "rel-ph-portrait", c.nome) : "") + "<span><b>" + esc(c.nome) + "</b><small>" + esc(subOf(c)) + "</small></span></a></li>"; }).join("") + "</ul>" : "") +
        '<div class="rel-ov-links"><a href="/?f=' + S.prestavolti + '">' + ico("mask", 15) + "Prestavolti</a>" + (I.MODELLO ? '<a href="/?t=' + I.MODELLO + '">' + ico("scroll", 15) + "Modello di scheda</a>" : "") + '<a href="/?act=Post&CODE=00&f=' + S.revisione + '">' + ico("quill", 15) + "Consegna un fascicolo</a></div>";
    });
    return o;
  }

  /* ---------- sottosezioni come cartoline ---------- */
  function subCards() {
    qa(".container > ul.board.List li[id^=f], .container > .board li[id^=f]").forEach(function (li) {
      if (li.getAttribute("data-rel")) return;
      li.setAttribute("data-rel", "1");
      var f = li.id.slice(1), pl = PLACES[f], off = OFF[f];
      var img = pl ? pl[1] : off ? off[0] : "";
      if (CERC_ICO[f]) li.insertAdjacentHTML("afterbegin", '<span class="rel-sub-ico">' + ico(CERC_ICO[f], 34) + "</span>");
      else if (img) li.insertAdjacentHTML("afterbegin", photo(img, "rel-sub-ph", NAMES[f] || ""));
      li.classList.add("rel-sub");
    });
  }
  /* ---------- annunci di Cercasi come piccola pubblicita' ---------- */
  function classifieds() {
    var list = q(".forum ol.big_list");
    if (!list) return;
    list.classList.add("rel-annunci");
    qa(":scope > li", list).forEach(function (li) {
      if (li.getAttribute("data-rel-annuncio")) return;
      li.setAttribute("data-rel-annuncio", "1");
      var a = q(".bb h3 a", li), ds = q(".bb .desc", li), au = q(".xx a", li), wh = q(".zz .when", li), rp = q(".yy .replies em", li);
      if (!a) return;
      var kind = NAMES[fid()] || "Squadre e legami";
      li.innerHTML = '<div class="rel-annuncio" data-href="' + esc(a.getAttribute("href")) + '"><small>' + esc(kind) + '</small><b><a href="' + esc(a.getAttribute("href")) + '">' + esc(txt(a)) + "</a></b>" + (ds ? "<span>" + esc(txt(ds)) + "</span>" : "") +
        "<em>" + (au ? "Rispondere a " + esc(txt(au)) : "") + (rp ? " \u00b7 " + txt(rp) + (txt(rp) === "1" ? " risposta" : " risposte") : "") + "</em>" + (wh ? "<time>" + esc(txt(wh)) + "</time>" : "") + "</div>";
      li.firstChild.style.setProperty("display", "flex", "important");
    });
  }
  d.addEventListener("click", function (e) {
    var c = e.target.closest(".rel-annuncio[data-href]");
    if (c && !e.target.closest("a")) location.href = c.getAttribute("data-href");
  });
  /* ---------- righe delle discussioni ---------- */
  function topicRows() {
    qa(".forum ol.big_list > li").forEach(function (li) {
      if (li.getAttribute("data-rel")) return;
      li.setAttribute("data-rel", "1");
      li.classList.add("rel-tr");
      var zz = q(".zz", li);
      if (zz) {
        var w = q(".when", zz);
        if (w) w.setAttribute("data-ago", (function () { var t = parseWhen(txt(w)); return t ? ago(t) : ""; })());
      }
    });
  }
  function forum() {
    if (d.body.id !== "forum") return;
    var f = fid(), name = NAMES[f] || txt(q("ul.nav li:last-child a")) || "Sezione";
    d.body.classList.add("rel-f-" + (isGame(f) ? "game" : SHEETS[f] ? "sheets" : CERCASI.indexOf(f) > -1 ? "cercasi" : "off"));
    var a = areaOf(f);
    if (a) H.style.setProperty("--ac", AREAS[a].c);
    var mast = q("#rel-mast"), h = secHead(f, name);
    mast.parentNode.insertBefore(h, mast.nextSibling);
    subCards();
    topicRows();
    if (isGame(f)) entryBar(h);
    if (CERCASI.indexOf(f) > -1) classifieds();
    var main = q(".forum");
    if (f === S.manuale && main) {
      var D = {}, n = function (k) { var x = D[k] || {}; return x.items ? x.items.length : x.groups ? x.groups.reduce(function (a, g) { return a + g.items.length; }, 0) : x.shops ? x.shops.length : 0; };
      var lab = { numi: "Numi", formule: "Formule", vocazioni: "vocazioni", fazioni: "voci", reliquie: "reliquie", mercato: "fornitori" };
      var idx = el("section", "rel-comp-idx", '<header class="rel-sec-h"><small class="rel-kicker">Da consultare prima di partire</small><h2>Il Compendio</h2></header><div class="rel-comp-grid">' +
        COMPS.map(function (c) { return '<a class="rel-comp-card" href="' + compHref(c[0]) + '">' + ico(c[2], 34) + "<b>" + c[1] + "</b><small>" + (n(c[0]) ? n(c[0]) + " " + lab[c[0]] : "") + "</small></a>"; }).join("") + "</div>");
      var anchorM = q(".navsub.top") || main;
      anchorM.parentNode.insertBefore(idx, anchorM);
      chapterStrip(idx);
      needData().then(function (DD) {
        D = DD;
        var cards = qa(".rel-comp-card small", idx);
        COMPS.forEach(function (c, i) { if (cards[i] && n(c[0])) cards[i].textContent = n(c[0]) + " " + lab[c[0]]; });
      });
    }
    if (f === S.schedario) {
      d.body.classList.add("rel-schedario");
      var grid = el("div", "rel-sched");
      var col = el("div", "rel-sched-main"), side = el("div", "rel-sched-side");
      grid.appendChild(col); grid.appendChild(side);
      var anchor = q(".container > ul.board.List") || q(".navsub.top") || main;
      if (anchor) anchor.parentNode.insertBefore(grid, anchor);
      var subs = q(".container > ul.board.List");
      if (subs) col.appendChild(subs);
      var howto = el("div", "rel-rev", '<header class="rel-sec-h"><small class="rel-kicker">Come si entra nell’Ordine</small><h2>Consegnare un fascicolo</h2><p>Prenota il volto, copia il modello dal Manuale di Campo e apri una discussione in <a href="/?f=' + S.revisione + '">Schede in revisione</a>. Lo staff la legge, commenta e, quando è pronta, mette il timbro e la sposta tra le approvate.</p></header>');
      col.appendChild(howto);
      if (main && q("ol.big_list > li", main)) [q(".navsub.top"), main, q(".navsub.bottom")].forEach(function (x) { if (x) howto.appendChild(x); });
      registry(col);
      overview(side);
    } else if (f === S.approvate) {
      var host = el("div", "rel-gal-host");
      main.parentNode.insertBefore(host, main);
      registry(host, { sec: f, filters: false, kicker: "Con il timbro dello staff", title: "I Cercatori in servizio", empty: "Ancora nessun fascicolo timbrato." });
      main.classList.add("rel-folded");
    }
  }

  I.forum = forum; I.registry = registry; I.entryBar = entryBar; I.picker = picker;

  /* ---------- la pagina della discussione ---------- */
  var PGRE = /\[pg[:=](\d{5,12})\]/i, PGALL = /\s*\[pg[:=]\d{5,12}\]\s*/gi;
  function bodyCell(post) {
    var tds = qa("table.color td", post);
    if (!tds.length) return q(".color", post);
    var best = tds[0];
    tds.forEach(function (t) { if ((t.textContent || "").length > (best.textContent || "").length || (!best.textContent && t.children.length)) best = t; });
    return best;
  }
  function authorCell(post) { return q("tr.center td.left", post) || q("td.left .details", post); }
  function topicTitle() {
    var i = d.title.lastIndexOf(" - ");
    if (i > 0) return d.title.slice(0, i);
    var t = q(".topic .mback h1") || q(".topic .mback_center h1");
    return t ? txt(t) : d.title;
  }
  function topicHead() {
    var f = fid(), name = NAMES[f] || "", pl = PLACES[f];
    var h = el("header", "rel-th" + (pl ? " has-ph" : ""));
    var desc = q(".topic .mback .mdesc") || q(".topic .mback_center .desc");
    h.innerHTML = (pl ? photo(pl[1], "rel-th-ph", name) : "") + '<div class="rel-th-t"><nav class="rel-crumbs">' + (crumbs(f) ? crumbs(f) + '<i class="rel-cr-sep">/</i>' : "") + '<a href="/?f=' + f + '">' + esc(name || "Sezione") + "</a></nav><h1>" + esc(topicTitle()) + "</h1>" + (desc && txt(desc) ? '<p class="rel-th-desc">' + esc(txt(desc)) + "</p>" : "") + "</div>";
    var mast = q("#rel-mast");
    mast.parentNode.insertBefore(h, mast.nextSibling);
    return h;
  }
  /* il ritratto del personaggio al posto dell'avatar: una fototessera con la graffetta */
  function pgSide(c) {
    var hk = houseKey(c.vocazione), A = HOUSES[hk], st = I.d.num(c.stress);
    return '<div class="rel-pgside' + (hk ? " h-" + hk : "") + '"' + (A ? ' style="--c:' + A.c + '"' : "") + '>' + '<a class="rel-pgside-ph" href="/?t=' + c.t + '">' + (c.ritratto ? photo(c.ritratto, "rel-ph-portrait", c.nome) : '<span class="rel-mono">' + esc(c.nome.charAt(0)) + "</span>") + "</a>" +
      '<a class="rel-pgside-n" href="/?t=' + c.t + '">' + esc(c.nome) + "</a><small>" + esc(subOf(c)) + "</small>" +
      (c.numi || st != null ? '<span class="rel-pgside-lv">' + (c.numi ? ico("spirit", 12) + esc(String(c.numi).split(/\s*[,;]\s*/)[0]) : "") + (st != null ? (c.numi ? " · " : "") + "Stress " + st + "/9" : "") + "</span>" : "") + "</div>";
  }
  function posts() {
    var f = fid(), game = isGame(f), sheetSec = !!SHEETS[f];
    var list = qa(".topic li.post");
    list.forEach(function (post, i) {
      if (post.getAttribute("data-rel")) return;
      post.setAttribute("data-rel", "1");
      var cell = bodyCell(post);
      if (!cell) return;
      var raw = cell.textContent || "";
      var m = raw.match(PGRE);
      if (m) {
        /* togli il codice dal testo */
        var w = d.createTreeWalker(cell, NodeFilter.SHOW_TEXT), n;
        while ((n = w.nextNode())) if (PGRE.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(PGALL, " ");
        post.classList.add("rel-is-pg");
        I.d.byT(m[1]).then(function (c) {
          var side = authorCell(post);
          if (!c || !side) return;
          side.insertAdjacentHTML("afterbegin", pgSide(c));
        });
      }
      var isChap = i === 0 && f === S.manuale && /(^|\s)first(\s|$)/.test(d.body.className) && !/#compendio:|#prestavolti/i.test(raw) && /#capitolo/i.test(raw);
      if (isChap) { post.classList.add("rel-chap-post"); chapter(cell, post); return; }
      bbNode(cell);
      if (game && !m) post.classList.add("rel-no-pg");
      if (game) cell.classList.add("rel-prose");
      /* prima lettera ornata nel primo post di gioco */
      if (i === 0 && !sheetSec) post.classList.add("rel-first");
      if (i === 0 && game && /(^|\s)first(\s|$)/.test(d.body.className)) dropCap(cell);
      if (i === 0 && /(^|\s)first(\s|$)/.test(d.body.className)) post.classList.add("rel-op");
      /* compendio */
      var cm = raw.match(/#compendio:([a-z]+)/i);
      if (cm && I.comp) { post.classList.add("rel-comp-post"); I.comp.render(cm[1].toLowerCase(), cell); }
      /* prestavolti */
      if (/#prestavolti\b/i.test(raw) && i === 0) { post.classList.add("rel-comp-post"); facesPage(cell); }
    });
    if (sheetSec && list[0] && /(^|\s)first(\s|$)/.test(d.body.className)) sheet(list[0]);
  }

  /* capolettera gotico sul primo post di una giocata */
  function dropCap(cell) {
    var w = d.createTreeWalker(cell, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      var m = n.nodeValue.match(/^(\s*)([\u00ab"'\u201c(]*)([A-Za-z\u00c0-\u017f])/);
      if (!m) { if (n.nodeValue.trim()) return; continue; }
      var at = m[1].length + m[2].length, rest = n.splitText(at);
      rest.nodeValue = rest.nodeValue.slice(1);
      var sp = el("span", "rel-drop", m[3]);
      rest.parentNode.insertBefore(sp, rest);
      return;
    }
  }

  /* ---------- la scheda: il fascicolo personale del Cercatore ---------- */
  function para(s) {
    return String(s || "").split(/\n{2,}/).map(function (b) {
      var lines = b.split("\n");
      if (lines.every(function (l) { return /^\s*[-–•]\s+/.test(l) || !l.trim(); })) return "<ul>" + lines.filter(function (l) { return l.trim(); }).map(function (l) { return "<li>" + bb(l.replace(/^\s*[-–•]\s+/, "")).replace(/<br>/g, " ") + "</li>"; }).join("") + "</ul>";
      return "<p>" + bb(b) + "</p>";
    }).join("");
  }
  function chips(v, href) {
    return String(v || "").split(/\s*[,;]\s*/).filter(Boolean).map(function (x) {
      return href ? '<a class="rel-chip" href="' + href + "#q=" + encodeURIComponent(x.replace(/\s*\(.*$/, "")) + '">' + esc(x) + "</a>" : '<i class="rel-chip">' + esc(x) + "</i>";
    }).join("");
  }
  function dots(n, max, cls) {
    var o = "";
    for (var i = 0; i < max; i++) o += '<i class="' + (i < n ? "on" : "") + '"></i>';
    return '<span class="' + (cls || "rel-dots") + '" title="' + n + " su " + max + '">' + o + "</span>";
  }
  /* il registro delle azioni: tre attributi, dodici azioni, le resistenze */
  function actionsHtml(c) {
    return '<div class="rel-acts3">' + AB.map(function (g) {
      var r = resist(c, g[0]);
      return '<div class="rel-attr rel-attr-' + g[0] + '"><header><b>' + g[1] + '</b><small title="Dadi per resistere">resiste con ' + r + "d</small></header>" +
        g[2].map(function (a) { var n = Math.max(0, Math.min(4, I.d.num(c[a[0]]) || 0)); return '<div class="rel-action' + (n ? "" : " is-zero") + '"><span>' + a[1] + "</span>" + dots(n, 4) + "</div>"; }).join("") + "</div>";
    }).join("") + "</div>";
  }
  function trackHtml(c) {
    var st = Math.max(0, Math.min(9, I.d.num(c.stress) || 0)), tr = String(c.traumi || "").split(/\s*[,;]\s*/).filter(function (x) { return x && !/^(nessuno|-|—)$/i.test(x); });
    return '<div class="rel-tracks"><div class="rel-track"><small>Stress</small>' + dots(st, 9, "rel-boxes") + "<b>" + st + "/9</b></div>" +
      '<div class="rel-track"><small>Traumi</small>' + dots(tr.length, 4, "rel-boxes is-trauma") + (tr.length ? '<span class="rel-tags-in">' + tr.map(function (x) { return '<i class="rel-chip is-red">' + esc(x) + "</i>"; }).join("") + "</span>" : "<b>nessuno</b>") + "</div>" +
      (c.ferite ? '<div class="rel-track"><small>Ferite</small><b class="rel-track-t">' + esc(c.ferite) + "</b></div>" : "") +
      (c.sfogo ? '<div class="rel-track"><small>Sfogo</small><b class="rel-track-t">' + esc(c.sfogo) + "</b></div>" : "") +
      (c.esperienza ? '<div class="rel-track"><small>Esperienza</small><b class="rel-track-t">' + esc(c.esperienza) + "</b></div>" : "") + "</div>";
  }
  /* la riga leggibile a macchina, come sui passaporti */
  function mrz(c, no) {
    var n = fold(c.nome || "").toUpperCase().replace(/[^A-Z ]/g, "").trim().split(/\s+/), last = n.length > 1 ? n.pop() : "", first = n.join("<");
    var l1 = ("REL<" + last + "<<" + first + "<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<").slice(0, 36);
    var l2 = (no + "<" + fold(c.vocazione || "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 8) + "<<1204<<VEN<<<<<<<<<<<<<<<<<<<<").slice(0, 36);
    return esc(l1) + "<br>" + esc(l2);
  }
  function sheetHtml(c, t) {
    var hk = houseKey(c.vocazione), A = HOUSES[hk];
    var facts = [["Vocazione", A ? A.n : c.vocazione], ["Fazione", c.fazione], ["Grado", c.grado], ["Squadra", c.squadra], ["Copertura", c.occupazione], ["Casata", c.casata], ["Nazionalità", c.nazione], ["Città", c.residenza], ["Età", c.eta], ["Nascita", c.nascita], ["Volto", c.volto], ["Interpretato da", c.player]]
      .filter(function (x) { return x[1] && !/^da indicare$/i.test(x[1]); });
    if (c.morte || /mort|dispers|defunt/i.test(c.stato || "")) facts.unshift(["Stato", c.morte || c.stato]);
    var sec = c.secs || {}, parts = [], n = 0;
    function part(id, title, kicker, body) { n++; parts.push([id, title, '<section class="rel-ds2-s" id="ds-' + id + '"><header class="rel-ds2-sh"><span class="rel-ds2-n">' + (n < 10 ? "0" : "") + n + "</span><div><small class=\"rel-kicker\">" + kicker + "</small><h3>" + title + "</h3></div></header>" + body + "</section>"]); }
    if (c.citazione) part("motto", "In una frase", "Scritto a matita sulla prima pagina", '<blockquote class="rel-ds2-q">' + esc(c.citazione.replace(/^["“«]|["”»]$/g, "")) + "</blockquote>");
    var hasAct = AB.some(function (g) { return g[2].some(function (a) { return c[a[0]] != null && c[a[0]] !== ""; }); });
    if (hasAct || c.stress) part("azioni", "Azioni e resistenze", "Il sistema: Forged in the Dark", actionsHtml(c) + trackHtml(c) + (c.abilita ? '<div class="rel-tags"><b>Abilità speciali</b>' + chips(c.abilita, compHref("vocazioni")) + "</div>" : ""));
    if (c.numi || c.reliquia || c.formule) {
      part("numi", "Numi, reliquie e Formule", "Ciò che risponde quando chiami",
        '<div class="rel-bond">' + (c.reliquia ? '<p class="rel-relic">' + ico("amulet", 22) + "<span><small>La reliquia</small><b>" + esc(c.reliquia) + "</b></span></p>" : "") +
        (c.numi ? '<div class="rel-tags rel-tags-numi"><b>Numi legati</b>' + chips(c.numi, compHref("numi")) + "</div>" : "") +
        (c.formule ? '<div class="rel-tags"><b>Formule</b>' + chips(c.formule, compHref("formule")) + "</div>" : "") + "</div>");
    }
    var KICK = { aspetto: "Come lo si riconosce", carattere: "Come si comporta", storia: "Da dove viene", legami: "Chi conta, e chi gli deve qualcosa", curiosita: "Appunti a margine" };
    c.order.forEach(function (o) {
      if (!sec[o[0]] || o[0] === "inventario" || o[0] === "equipaggiamento") return;
      part(o[0], esc(o[1]), KICK[o[0]] || "Dal fascicolo", o[0] === "legami" ? bonds(sec[o[0]]) : '<div class="rel-ds2-prose">' + para(sec[o[0]]) + "</div>");
    });
    var eq = sec.inventario || sec.equipaggiamento;
    if (c.borsellino || c.inventario || eq) part("zaino", "Lo zaino", "Fondi ed equipaggiamento",
      '<div class="rel-baule">' + (c.borsellino ? '<p class="rel-purse">' + ico("coin", 18) + "<b>Fondi</b> " + esc(c.borsellino) + "</p>" : "") +
      (c.carico ? '<p class="rel-purse">' + ico("route", 18) + "<b>Carico</b> " + esc(c.carico) + "</p>" : "") +
      (c.inventario ? '<ul class="rel-inv">' + String(c.inventario).split(/\s*[,;]\s*/).filter(Boolean).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "") +
      (eq ? '<div class="rel-ds2-prose">' + para(eq) + "</div>" : "") +
      '<p class="rel-baule-n">Si acquista giocando: <a href="' + compHref("mercato") + '">l’equipaggiamento</a> elenca fornitori e prezzi.</p></div>');
    if (c.mood && c.mood.length) part("mood", "Fotografie", "Incollate in fondo al fascicolo", '<div class="rel-mood">' + c.mood.slice(0, 9).map(function (u) { return photo(u, "rel-mood-ph", ""); }).join("") + "</div>");
    var no = String(t).slice(-5);
    return '<article class="rel-ds rel-ds2' + (hk ? " h-" + hk : "") + " st-" + c.status + '"' + (A ? ' style="--c:' + A.c + '"' : "") + ">" +
      '<header class="rel-ds-h"><span>' + ico("key", 14) + "Ordine del Relicarium · fascicolo personale</span><span>Confidenziale · n° " + no + ' · <i class="rel-stamp">' + (I.d.statusLabel(c.status) || "Approvato") + "</i></span></header>" +
      '<div class="rel-ds2-g"><aside class="rel-ds2-side"><div class="rel-idcard"><span class="rel-clip" aria-hidden="true"></span><div class="rel-id-top"><span>' + ico("key", 13) + "Ordine del Relicarium</span><span>Tessera n° " + no + '</span></div><div class="rel-id-b"><div class="rel-id-ph">' + (c.ritratto ? photo(c.ritratto, "rel-ph-portrait", c.nome) : '<span class="rel-mono">' + esc(c.nome.charAt(0)) + "</span>") + '</div><dl><div><dt>Nome</dt><dd>' + esc(c.nome) + "</dd></div><div><dt>Vocazione</dt><dd>" + esc(A ? A.n : c.vocazione || "—") + "</dd></div><div><dt>Grado</dt><dd>" + esc(c.grado || "Recluta") + '</dd></div><div><dt>Rilasciata a</dt><dd>Venezia</dd></div></dl></div><span class="rel-id-holo" aria-hidden="true">' + keySvg(0, A ? A.c : "#d4a64a") + '</span><p class="rel-id-mrz">' + mrz(c, no) + "</p></div>" + (A ? '<span class="rel-ds-house">' + A.n + "<small>" + esc(A.m) + "</small></span>" : "") +
      '<div class="rel-ds2-id">' + (c.alias ? "<small>detto “" + esc(c.alias) + "”</small>" : "<small>" + (channels(c) ? "Legato a un Nume" : "Cercatore") + "</small>") + "<h2>" + esc(c.nome) + '</h2><p class="rel-ds-sub">' + esc(subOf(c)) + "</p></div>" +
      '<dl class="rel-ds2-facts">' + facts.map(function (x) { return "<div><dt>" + x[0] + "</dt><dd>" + esc(x[1]) + "</dd></div>"; }).join("") + "</dl>" +
      (parts.length > 1 ? '<nav class="rel-ds2-toc" aria-label="Nel fascicolo"><small class="rel-kicker">Nel fascicolo</small>' + parts.map(function (x, i) { return '<a href="#ds-' + x[0] + '"><i>' + (i + 1) + "</i>" + x[1] + "</a>"; }).join("") + "</nav>" : "") +
      "</aside>" + '<div class="rel-ds2-main">' + parts.map(function (x) { return x[2]; }).join("") + "</div></div></article>";
  }
  function bonds(s) {
    var rows = String(s || "").split("\n").filter(function (l) { return l.trim(); });
    return '<ul class="rel-bonds">' + rows.map(function (l) {
      l = l.replace(/^\s*[-–•]\s+/, "");
      var mm = l.match(/^([^:|]{2,40})[:|]\s*(.+)$/), p = mm ? [mm[1], mm[2]] : [l];
      return p.length > 1 ? '<li><b data-bond="' + esc(p[0].trim()) + '">' + esc(p[0].trim()) + "</b><span>" + bb(p.slice(1).join("|").trim()) + "</span></li>" : "<li><span>" + bb(l) + "</span></li>";
    }).join("") + "</ul>";
  }
  function sheet(post) {
    var cell = bodyCell(post);
    if (!cell || q(".rel-ds", post)) return;
    var c = I.d.parseSheet(unHtml(cell.innerHTML.replace(/<(\/?)(?:b|strong)>/gi, "[$1b]")));
    if (!c.nome && !c.vocazione) return;
    var t = tid();
    c.t = t; c.status = SHEETS[fid()] || "approvata";
    c.player = c.player || txt(q(".nick a", post));
    post.classList.add("rel-sheet-post");
    var raw = el("div", "rel-ds-raw");
    while (cell.firstChild) raw.appendChild(cell.firstChild);
    cell.innerHTML = sheetHtml(c, t);
    cell.appendChild(raw);
    cell.addEventListener("click", function (e) {
      var b = e.target.closest(".rel-ds-tabs nav button");
      if (!b) return;
      var k = b.getAttribute("data-k");
      qa(".rel-ds-tabs nav button", cell).forEach(function (x) { x.classList.toggle("on", x === b); });
      qa(".rel-ds-pane", cell).forEach(function (x) { x.classList.toggle("on", x.getAttribute("data-k") === k); });
    });
    /* i legami che hanno una scheda diventano link */
    qa("[data-bond]", cell).forEach(function (b) {
      I.d.byName(b.getAttribute("data-bond")).then(function (x) { if (x) b.innerHTML = '<a href="/?t=' + x.t + '">' + esc(x.nome) + "</a>"; });
    });
  }

  /* ---------- prestavolti: tutti i volti dichiarati nelle schede ---------- */
  function facesPage(cell) {
    var w = d.createTreeWalker(cell, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) if (/#prestavolti/i.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/#prestavolti/gi, "");
    var host = el("section", "rel-faces", '<p class="rel-empty">Si raccolgono i volti…</p>');
    cell.appendChild(host);
    I.d.chars().then(function (l) {
      var rows = l.filter(function (c) { return c.volto && !/^da indicare$/i.test(c.volto) && c.status !== "cimitero"; }).sort(function (a, b) { return a.volto.localeCompare(b.volto); });
      host.innerHTML = '<header class="rel-sec-h"><small class="rel-kicker">Volti già in uso</small><h2>' + rows.length + (rows.length === 1 ? " volto occupato" : " volti occupati") + '</h2></header><input type="search" class="rel-faces-f" placeholder="Cerca un volto…" aria-label="Cerca un volto">' +
        '<ol class="rel-faces-l">' + rows.map(function (c) { return '<li data-n="' + esc(fold(c.volto + " " + c.nome)) + '"><b>' + esc(c.volto) + '</b><span>→ <a href="/?t=' + c.t + '">' + esc(c.nome) + "</a> · " + esc(c.player || "") + "</span></li>"; }).join("") + "</ol>";
      var inp = q(".rel-faces-f", host);
      inp.addEventListener("input", function () { var v = fold(inp.value); qa(".rel-faces-l li", host).forEach(function (li) { li.hidden = v && li.getAttribute("data-n").indexOf(v) < 0; }); });
    });
  }

  /* ---------- "Scrivi come": il codice [pg:N] nei post di gioco ---------- */
  function stampPg(ta) {
    if (!ta || !isGame(fid() || param("f"))) return;
    var cur = I.d.current();
    if (!cur || cur === "skip") return;
    var v = ta.value.replace(/^\s*\[pg[:=]\d+\]\s*\n?/i, "");
    ta.value = "[pg:" + cur + "]\n" + v;
  }
  function writeAs() {
    var f = fid() || param("f");
    if (!isGame(f) || !myId()) return;
    qa("textarea[name=Post]").forEach(function (ta) {
      if (ta.getAttribute("data-rel-who")) { var old = ta.form && q(".rel-who", ta.form); if (old) return; }
      ta.setAttribute("data-rel-who", "1");
      var form = ta.form;
      if (!form) return;
      I.d.mine().then(function (list) {
        if (!list.length || q(".rel-who", form)) return;
        var cur = I.d.current();
        if (!list.some(function (c) { return c.t === cur; })) { cur = list[0].t; I.d.setCurrent(cur); }
        var w = el("div", "rel-who", '<span>' + ico("compass", 15) + 'Scrivi come</span><select aria-label="Personaggio che scrive">' + list.map(function (c) { return '<option value="' + c.t + '"' + (c.t === cur ? " selected" : "") + ">" + esc(c.nome) + "</option>"; }).join("") + "</select><small>Il nome compare al posto del tuo nel post.</small>");
        var anchor = ta.closest("table, .editor, div") || ta;
        anchor.parentNode.insertBefore(w, anchor);
        q("select", w).addEventListener("change", function (e) { I.d.setCurrent(e.target.value); });
        var fix = function () { stampPg(ta); };
        form.addEventListener("submit", fix, true);
        qa("input[type=submit], button[type=submit], input[name=submit_post], input[name=preview]", form).forEach(function (b) {
          b.addEventListener("mousedown", fix, true);
          b.addEventListener("click", fix, true);
          b.addEventListener("keydown", fix, true);
        });
      });
    });
  }
  /* il codice non deve comparire nemmeno mentre si modifica un post */
  function cleanEditor() {
    qa("textarea[name=Post]").forEach(function (ta) {
      if (PGRE.test(ta.value) && isGame(fid() || param("f"))) {
        var m = ta.value.match(PGRE);
        if (m) I.d.setCurrent(m[1]);
      }
    });
  }
  /* acquisti: titolo precompilato dal Mercato */
  function prefill() {
    var h = decodeURIComponent((location.hash || "").replace(/^#/, ""));
    var m = h.match(/^acquisto=(.+)$/);
    if (!m) return;
    var tt = q("input[name=TopicTitle]");
    if (tt && !tt.value) tt.value = "Acquisti: " + m[1];
  }

  function topic() {
    if (d.body.id !== "topic") return;
    d.body.classList.add("rel-t-" + (isGame(fid()) ? "game" : SHEETS[fid()] ? "sheets" : "off"));
    var p0 = q(".topic li.post"), c0 = p0 && bodyCell(p0);
    if (c0 && /#compendio:[a-z]+/i.test(c0.textContent || "")) d.body.classList.add("rel-cp-page");
    topicHead();
    posts();
    var ol = q(".topic ol.List") || q(".topic");
    safe(rolls, "tiri");
    safe(oldTongue, "formule");
    if (ol) new MutationObserver(function () { posts(); rolls(); oldTongue(); }).observe(ol, { childList: true, subtree: false });
    if (isGame(fid())) entryBar(q(".rel-th"));
    writeAs();
  }
  function sendPage() {
    if (!q("textarea[name=Post]") || d.body.id === "topic") return;
    d.body.classList.add("rel-send");
    safe(rolls, "tiri");
    cleanEditor();
    writeAs();
    prefill();
  }
  I.topic = topic; I.sendPage = sendPage;

  /* ---------- il compendio: Numi, Formule, vocazioni, fazioni, reliquie, equipaggiamento ---------- */
  var LV = function (n) { return ["Base", "Avanzata", "Maestra"][n] || "Base"; };
  var THREAT = ["", "Minore", "Comune", "Raro", "Antico", "Primo"];
  var COMPDEF = {
    formule: {
      kicker: "La Lingua dei Sigilli, parola per parola", title: "Le Formule", ico: "rune",
      filters: [["sc", "Scuola"], ["lv", "Livello"]],
      key: function (x) { return { sc: x.sc, lv: LV(x.lv) }; },
      sort: function (a, b) { return a.lv - b.lv || a.sc.localeCompare(b.sc) || a.n.localeCompare(b.n); },
      card: function (x) {
        return '<article class="rel-cp-i rel-cp-f rel-card"><span class="rel-card-num">' + ROM[x.lv] + '</span>' + sigil(x.n, "rel-card-sig") + '<header><h3>' + esc(x.n) + '</h3><span class="rel-cp-it">' + esc(x.it || "") + "</span>" + '<em class="rel-cp-lv">' + LV(x.lv) + "</em></header>" +
          '<p class="rel-cp-af"><i class="rel-af rel-af-' + fold(x.sc).replace(/[^a-z]/g, "") + '">' + esc(x.sc) + "</i></p>" +
          '<dl class="rel-cp-meta"><div><dt>Azione</dt><dd>' + esc(x.az) + "</dd></div><div><dt>Costo</dt><dd>" + esc(x.co || "—") + "</dd></div><div><dt>Durata</dt><dd>" + esc(x.du || "—") + "</dd></div></dl>" +
          "<p>" + esc(x.ds) + "</p>" + (x.tg ? '<p class="rel-cp-tags">' + x.tg.split(",").map(function (t) { return '<i class="rel-chip">' + esc(t.trim()) + "</i>"; }).join("") + "</p>" : "") + "</article>";
      }
    },
    numi: {
      kicker: "Dal bestiario dell’Ordine, aggiornato a matita", title: "I Numi", ico: "spirit",
      filters: [["cl", "Rango"], ["ty", "Natura"]],
      key: function (x) { return { cl: THREAT[x.cl] || "", ty: x.ty }; },
      sort: function (a, b) { return a.cl - b.cl || a.n.localeCompare(b.n); },
      card: function (x) {
        return '<article class="rel-cp-i rel-cp-nume rel-card"><span class="rel-card-num">' + (ROM[(x.cl || 1) - 1]) + '</span>' + sigil(x.n + x.ep, "rel-card-sig") + '<header><h3>' + esc(x.n) + '</h3><span class="rel-cp-it">' + esc(x.ep || "") + '</span><em class="rel-cp-lv rel-cp-x">' + esc(THREAT[x.cl] || "") + "</em></header>" +
          '<p class="rel-threat" title="Rango ' + x.cl + ' su 5">' + "<i></i>".repeat(x.cl || 0) + '<i class="off"></i>'.repeat(5 - (x.cl || 0)) + "</p>" +
          '<dl class="rel-cp-meta"><div><dt>Natura</dt><dd>' + esc(x.ty) + "</dd></div><div><dt>Reliquia</dt><dd>" + esc(x.rel || "—") + "</dd></div><div><dt>Si lega con</dt><dd>" + esc(x.az || "Legare") + "</dd></div></dl>" +
          "<p>" + esc(x.ds) + "</p>" + (x.no ? '<p class="rel-cp-ing"><b>Nel gioco</b> ' + esc(x.no) + "</p>" : "") + "</article>";
      }
    }
  };
  function listView(kind, host, data) {
    var def = COMPDEF[kind];
    var items = data.items.slice().sort(def.sort);
    var keys = items.map(def.key);
    var opts = {};
    def.filters.forEach(function (f) {
      var seen = [];
      keys.forEach(function (k) { if (k[f[0]] && seen.indexOf(k[f[0]]) < 0) seen.push(k[f[0]]); });
      opts[f[0]] = seen;
    });
    host.innerHTML = '<div class="rel-cp-f"><input type="search" placeholder="Cerca per nome o effetto…" aria-label="Cerca">' +
      def.filters.map(function (f) { return '<div class="rel-chips" data-k="' + f[0] + '"><span>' + f[1] + '</span><button class="on" data-v="">Tutti</button>' + opts[f[0]].map(function (v) { return '<button data-v="' + esc(v) + '">' + esc(v) + "</button>"; }).join("") + "</div>"; }).join("") +
      '<p class="rel-cp-count"></p></div><div class="rel-cp-list">' + items.map(function (x, i) { return def.card(x).replace("<article ", '<article data-i="' + i + '" '); }).join("") + "</div>";
    var st = { q: "" }, cards = qa(".rel-cp-list > article", host);
    var txts = items.map(function (x) { return fold([x.n, x.it, x.ep, x.ds, x.sc, x.ty, x.rel, x.az, x.no, x.tg].join(" ")); });
    var apply = function () {
      var n = 0;
      cards.forEach(function (c, i) {
        var k = keys[i], ok = (!st.q || txts[i].indexOf(st.q) > -1);
        def.filters.forEach(function (f) { if (st[f[0]] && k[f[0]] !== st[f[0]]) ok = false; });
        c.hidden = !ok;
        if (ok) n++;
      });
      q(".rel-cp-count", host).textContent = n + " su " + items.length;
    };
    host.addEventListener("click", function (e) {
      var b = e.target.closest(".rel-chips button");
      if (!b) return;
      qa("button", b.parentNode).forEach(function (x) { x.classList.toggle("on", x === b); });
      st[b.parentNode.getAttribute("data-k")] = b.getAttribute("data-v");
      apply();
    });
    var inp = q(".rel-cp-f input", host);
    inp.addEventListener("input", function (e) { st.q = fold(e.target.value); apply(); });
    var hq = (location.hash.match(/#q=([^&]+)/) || [])[1];
    if (hq) { try { hq = decodeURIComponent(hq); } catch (er) {} inp.value = hq; st.q = fold(hq); }
    apply();
  }
  function razzeView(host, data) {
    host.innerHTML = data.groups.map(function (g) {
      return '<section class="rel-cp-g"><header><small class="rel-kicker">' + esc(g.k) + "</small><h3>" + esc(g.n) + "</h3>" + (g.intro ? "<p>" + esc(g.intro) + "</p>" : "") + '</header><div class="rel-cp-list">' +
        g.items.map(function (x) {
          return '<article class="rel-cp-i"><header><h3>' + esc(x.n) + "</h3>" + (x.w ? '<span class="rel-cp-it">' + esc(x.w) + "</span>" : "") + (x.lim ? '<em class="rel-cp-lv">' + esc(x.lim) + "</em>" : "") + "</header><p>" + esc(x.ds) + "</p>" + (x.req ? '<p class="rel-cp-ing"><b>Nel gioco</b> ' + esc(x.req) + "</p>" : "") + "</article>";
        }).join("") + "</div></section>";
    }).join("");
  }
  function mercatoView(host, data) {
    host.innerHTML = '<p class="rel-cp-lead">' + esc(data.intro || "") + "</p>" + '<div class="rel-shops">' + data.shops.map(function (s) {
      var href = "/?act=Post&CODE=00&f=" + s.f + "#acquisto=" + encodeURIComponent(s.n);
      return '<article class="rel-shop"><header><small class="rel-kicker">' + esc(s.where) + "</small><h3>" + esc(s.n) + "</h3><p>" + esc(s.ds) + '</p></header><table class="rel-price"><tbody>' +
        s.items.map(function (x) { return "<tr><th>" + esc(x[0]) + (x[2] ? "<small>" + esc(x[2]) + "</small>" : "") + "</th><td>" + esc(x[1]) + "</td></tr>"; }).join("") +
        '</tbody></table><a class="rel-btn" href="' + href + '">' + ico("door", 15) + "Vai a comprare giocando</a></article>";
    }).join("") + "</div>" + (data.rules ? '<section class="rel-cp-g rel-cp-rules"><header><small class="rel-kicker">Come funziona</small><h3>Fondi e zaino</h3></header>' + data.rules.map(function (r) { return "<p>" + esc(r) + "</p>"; }).join("") + "</section>" : "");
  }
  function render(kind, cell) {
    var wrap = el("section", "rel-cp rel-cp-" + kind);
    var title = { numi: "I Numi", formule: "Le Formule", vocazioni: "Le Vocazioni", fazioni: "Fazioni e casate", reliquie: "Le Reliquie", mercato: "L’equipaggiamento" }[kind] || kind;
    var kick = { vocazioni: "Sette mestieri, sette libretti", fazioni: "Chi cerca, chi compra, chi distrugge", reliquie: "Dagli schedari del Relicarium", mercato: "Fornitori, prezzi e Fondi" }[kind];
    var icon = (COMPS.filter(function (c) { return c[0] === kind; })[0] || [])[2] || "book";
    var w = d.createTreeWalker(cell, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) if (/#compendio:\w+/i.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/#compendio:\w+/gi, "");
    var intro = el("div", "rel-cp-intro");
    while (cell.firstChild) intro.appendChild(cell.firstChild);
    var edit = "";
    if (isStaff()) { var post = cell.closest("li.post"), ed = post && q('a[href*="CODE=08"]', post); if (ed) edit = '<a class="rel-cp-edit" href="' + esc(ed.getAttribute("href")) + '">' + ico("quill", 13) + " Modifica la pagina</a>"; }
    var nav = '<div class="rel-cp-crumbs"><nav class="rel-crumbs"><a href="/?f=' + S.manuale + '">Il Manuale di Campo</a><i class="rel-cr-sep">/</i>Compendio</nav>' + edit + "</div>" +
      '<nav class="rel-cp-tabs" aria-label="Compendio">' + COMPS.map(function (c) { return '<a href="' + compHref(c[0]) + '"' + (c[0] === kind ? ' class="on" aria-current="page"' : "") + ">" + ico(c[2], 15) + c[1] + "</a>"; }).join("") + "</nav>";
    wrap.innerHTML = nav + '<header class="rel-cp-h">' + ico(icon, 40, "rel-cp-ico") + '<small class="rel-kicker">' + esc((COMPDEF[kind] || {}).kicker || kick || "Dal Manuale di Campo") + "</small><h2>" + esc(title) + "</h2>" + stole("rel-cp-stole") + "</header>";
    wrap.appendChild(intro);
    var body = el("div", "rel-cp-body");
    wrap.appendChild(body);
    cell.appendChild(wrap);
    body.innerHTML = '<p class="rel-empty">Si sfoglia il compendio…</p>';
    needData().then(function (D) {
      var data = D[kind];
      if (!data) { body.innerHTML = '<p class="rel-empty">Il compendio non è ancora arrivato.</p>'; return; }
      body.innerHTML = "";
      if (COMPDEF[kind]) listView(kind, body, data);
      else if (kind === "mercato") mercatoView(body, data);
      else if (data.groups) razzeView(body, data);
      d.dispatchEvent(new CustomEvent("rdt:comp"));
    });
  }
  I.comp = { render: render };

  /* =====================================================================
     GLI STRUMENTI
     la barra, i segnalibri, il taccuino con i turni,
     l'archivio (ricerca), il bollettino, il profilo, gli iscritti, la posta
     ===================================================================== */
  ICO.quote = '<path d="M10 7H6.5A2.5 2.5 0 0 0 4 9.5V12h5v5H4M20 7h-3.5A2.5 2.5 0 0 0 14 9.5V12h5v5h-5"/>';
  ICO.trash = '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>';
  ICO.note = '<path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7z"/><path d="M7 3v18M10.5 8h5M10.5 12h5M10.5 16h3M4.5 7h4M4.5 12h4M4.5 17h4"/>';
  ICO.dots = '<circle cx="5.5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18.5" cy="12" r="1.2"/>';
  ICO.flag = '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>';
  ICO.chat = '<path d="M4 5h16v11H9.5L5 20v-4H4z"/><path d="M8 9h8M8 12h5"/>';
  ICO.up = '<path d="M6 15l6-6 6 6"/>';
  ICO.castle = '<path d="M4 21V10h2.5V7H9v3h1.5V4h3v6H15V7h2.5v3H20v11z"/><path d="M10 21v-4a2 2 0 0 1 4 0v4"/>';
  ICO.mail = '<path d="M3.5 6h17v12h-17z"/><path d="M3.5 6l8.5 7 8.5-7"/>';
  ICO.gear = '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>';
  ICO.out = '<path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/>';

  var X = {};
  function xPool(list, n, fn) {
    var i = 0, out = new Array(list.length);
    function next() {
      if (i >= list.length) return Promise.resolve();
      var k = i++;
      return Promise.resolve().then(function () { return fn(list[k], k); }).then(function (r) { out[k] = r; }, function () {}).then(next);
    }
    var ps = [];
    for (var j = 0; j < Math.min(n, list.length); j++) ps.push(next());
    return Promise.all(ps).then(function () { return out; });
  }
  function xAvatar(src, name, cls) {
    var ini = esc(String(name || "?").trim().charAt(0).toUpperCase());
    return '<span class="rel-ava' + (cls ? " " + cls : "") + '">' + (src && !/avatar_nn/.test(src) ? '<img src="' + esc(src) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : "<b>" + ini + "</b>") + "</span>";
  }
  function xDay(t) { return t.day.charAt(0).toUpperCase() + t.day.slice(1) + " " + t.n + " " + t.m + " " + t.y; }

  /* ---------- la barra (al posto del menu di ForumFree) ---------- */
  var XBAR = [
    [/^messenger/i, "stamp", "Posta"],
    [/^discussioni/i, "chat", "Discussioni"],
    [/^notifiche/i, "bell", "Avvisi"],
    [/^amministrazione/i, "crown", "Pannello"],
    [/^moderazione/i, "key", "Moderazione"]
  ];
  var XM = [
    [/invia nuovo messaggio/i, "quill", "Scrivi una lettera"], [/visualizza messaggi/i, "mail", "La tua posta"], [/modifica cartelle/i, "book", "Cartelle"], [/archiviazione/i, "scroll", "Archivio delle lettere"], [/rubrica/i, "users", "Rubrica"], [/blocco note/i, "note", "Appunti"],
    [/discussioni attive/i, "fire", "Discussioni attive"], [/discussioni popolari/i, "star", "Le più lette"], [/^iscrizioni/i, "bell", "Discussioni che segui"], [/centro notifiche/i, "bell", "Centro notifiche"], [/gi\S lette/i, "eye", "Segna tutto come letto"], [/le mie discussioni/i, "quill", "Le mie discussioni"], [/i miei messaggi/i, "scroll", "I miei messaggi"], [/i miei post/i, "chat", "Cronologia dei miei post"], [/newsletter/i, null], [/messaggi del sito/i, "crown", "Messaggi del sito"],
    [/^sito web/i, "gear", "Impostazioni del sito"], [/^grafica/i, "camera", "Grafica"], [/funzioni aggiuntive/i, "star", "Funzioni aggiuntive"],
    [/staff/i, "crown", "Lo staff"], [/online|collegati/i, "eye", "Chi c’è adesso"], [/^utenti$/i, "users", "Utenti"], [/utenti/i, "users", "Gli iscritti"]
  ];
  var XMH = { Posta: "La posta", Discussioni: "Le discussioni", Iscritti: "Gli iscritti", Pannello: "Il pannello", Moderazione: "Moderazione", Altro: "ForumFree" };
  function xMenu(li, label) {
    var ul = q(":scope > ul", li);
    if (!ul) return;
    if (XMH[label] && !q(".rel-mb-h", ul)) ul.insertAdjacentHTML("afterbegin", '<li class="rel-mb-h">' + XMH[label] + "</li>");
    qa("li > a", ul).forEach(function (a) {
      if (a.getAttribute("data-x2")) return;
      a.setAttribute("data-x2", "1");
      var t = txt(a);
      for (var i = 0; i < XM.length; i++) if (XM[i][0].test(t)) {
        if (!XM[i][1]) { a.parentNode.classList.add("rel-mb-hide"); return; }
        a.innerHTML = ico(XM[i][1], 15) + "<span>" + esc(XM[i][2]) + "</span>";
        return;
      }
      a.insertAdjacentHTML("afterbegin", ico("seal", 15));
    });
  }
  function xDeco(li, a, icon, label) {
    li.classList.add("rel-mb-i");
    xMenu(li, label);
    a.title = label;
    var orig;
    function sync() {
      orig = q(":scope > .rel-mb-orig", a);
      if (!orig) {
        orig = d.createElement("span");
        orig.className = "rel-mb-orig";
        a.appendChild(orig);
      }
      if (!q(":scope > .rel-mb-ico", a)) a.insertAdjacentHTML("afterbegin", '<span class="rel-mb-ico">' + ico(icon, 16) + '</span><span class="rel-mb-lab">' + esc(label) + '</span><i class="rel-mb-n"></i>');
      Array.prototype.slice.call(a.childNodes).forEach(function (n) {
        if (n === orig || (n.classList && /rel-mb-(ico|lab|n)\b/.test(n.className))) return;
        orig.appendChild(n);
      });
      var m = (orig.textContent.match(/\d+/) || [])[0], nb = q(":scope > .rel-mb-n", a);
      if (nb) nb.textContent = m && +m > 0 ? (+m > 99 ? "99+" : m) : "";
      li.classList.toggle("has-n", !!(m && +m > 0));
    }
    sync();
    var mo = new MutationObserver(function () { mo.disconnect(); sync(); mo.observe(a, { childList: true, characterData: true, subtree: true }); });
    mo.observe(a, { childList: true, characterData: true, subtree: true });
  }
  function xMine(li) {
    var ul = q(":scope > ul", li);
    if (!ul) return;
    qa(":scope > li > a", ul).forEach(function (a) {
      var k = fold(txt(a)), n = /esci/.test(k) ? "out" : /notifiche dagli/.test(k) ? "bell" : /avatar|album|upload/.test(k) ? "eye" : /firma/.test(k) ? "quill" : /password/.test(k) ? "key" : /impostazioni|opzioni/.test(k) ? "gear" : "seal";
      a.insertAdjacentHTML("afterbegin", ico(n, 14));
    });
    I.d.mine().then(function (l) {
      if (!l.length) return;
      ul.insertAdjacentHTML("afterbegin", '<li class="rel-mb-h">I tuoi personaggi</li>' + l.slice(0, 8).map(function (c) {
        return '<li class="rel-mb-pg"><a href="/?t=' + c.t + '">' + xAvatar(c.ritratto, c.nome, "is-s") + esc(c.nome) + "</a></li>";
      }).join("") + '<li class="rel-mb-h">Il tuo account</li>');
    });
  }
  function xBar() {
    var mw = q(".menuwrap");
    if (!mw || mw.getAttribute("data-rel2")) return;
    mw.setAttribute("data-rel2", "1");
    if (mw.parentNode && mw.parentNode !== d.body) mw.parentNode.classList.add("rel-barwrap");
    var dt = q(".rel-mb-date", mw);
    if (dt) {
      var t = icDate(), mo = moon(t.d);
      dt.innerHTML = '<a class="rel-mb-seal" href="/" title="Relicarium">' + ico("compass", 18) + '</a><span class="rel-mb-dates"><b>' + esc(xDay(t)) + "</b><small>" + moonSvg(mo.frac, 12) + esc(mo.name) + ' · <span class="rel-mb-clock" title="Ora a Venezia"></span> a Venezia</small></span>';
      dt.insertAdjacentHTML("afterend", '<button type="button" class="rel-mb-find" data-x="find">' + ico("search", 15) + '<span>Cerca nel taccuino: Numi, Formule, luoghi…</span><kbd>/</kbd></button>');
      var ck = q(".rel-mb-clock", dt);
      var tick = function () { try { ck.textContent = "ore " + new Date().toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Rome" }); } catch (e) {} };
      tick();
      setInterval(tick, 20000);
    }
    qa(":scope > ul > li", mw).forEach(function (li) {
      var a = li.firstElementChild;
      if (!a) return;
      var lab = txt(a), subs = qa(":scope > ul a", li).map(txt).join("|");
      if (/(^|\s)user\d+/.test(a.className || "")) {
        li.classList.add("rel-mb-me");
        a.insertAdjacentHTML("beforeend", ico("chev", 11));
        xMine(li);
        return;
      }
      if (li.classList.contains("icon")) {
        if (/rss/.test(li.className) || q(".search, form", li)) li.classList.add("rel-mb-off");
        else if (/preferiti|crea il tuo/i.test(subs)) xDeco(li, a, "dots", "Altro");
        else if (/utenti|staff|online/i.test(subs)) xDeco(li, a, "users", "Iscritti");
        else li.classList.add("rel-mb-off");
        return;
      }
      for (var i = 0; i < XBAR.length; i++) if (XBAR[i][0].test(lab)) { xDeco(li, a, XBAR[i][1], XBAR[i][2]); return; }
    });
  }

  d.addEventListener("keydown", function (e) {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target;
    if (t && (/^(input|textarea|select)$/i.test(t.tagName) || t.isContentEditable)) return;
    e.preventDefault();
    xFind();
  });

  /* ---------- i segnalibri: le linguette sul bordo del taccuino ---------- */
  function xRail() {
    if (q(".rel-rail") || !q("#rel-mast")) return;
    var f = fid(), cp = d.body.classList.contains("rel-cp-page");
    function inS(x) { return !!f && (f === x || PARENT[f] === x); }
    var area = areaOf(f) || (PARENT[f] ? areaOf(PARENT[f]) : "");
    var items = [
      ["/", ico("compass", 17), "Il campo base", d.body.id === "board"],
      ["/?f=" + S.bacheca, ico("scroll", 17), "Bacheca", inS(S.bacheca)],
      ["/?f=" + S.manuale, ico("book", 17), "Il Manuale di Campo", inS(S.manuale) && !cp],
      [compHref("numi"), ico("spirit", 17), "Il Compendio", cp],
      ["/?f=" + S.schedario, ico("stamp", 17), "Il Registro", inS(S.schedario) || [S.approvate, S.revisione].indexOf(f) > -1],
      ["/?f=" + S.cercasi, ico("users", 17), "Squadre e legami", CERCASI.indexOf(f) > -1],
      "La mappa"
    ].concat(Object.keys(TREE).map(function (a) {
      return ["/?f=" + TREE[a][0][0], '<b class="rel-rl-num">' + AREAS[a].num + "</b>", AREAS[a].n, area === a];
    })).concat(["Fuori", ["/?f=" + S.chiacchiere, ico("lantern", 17), "Fuori dal gioco", [S.chiacchiere, S.giochi, S.alleanze, S.concluse, S.presentazioni].indexOf(f) > -1]]);
    var nav = el("nav", "rel-rail");
    nav.setAttribute("aria-label", "Segnalibri");
    nav.innerHTML = '<div class="rel-rl-list">' + items.map(function (r) {
      if (typeof r === "string") return '<span class="rel-rl-g">' + r + "</span>";
      return '<a class="rel-rl-i' + (r[3] ? " on" : "") + '" href="' + r[0] + '"' + (r[3] ? ' aria-current="page"' : "") + '><span class="rel-rl-lab">' + esc(r[2]) + '</span><span class="rel-rl-tab">' + r[1] + "</span></a>";
    }).join("") + '</div><div class="rel-rl-list rel-rl-foot">' +
      (myId() ? '<button type="button" class="rel-rl-i" data-x="nb"><span class="rel-rl-lab">Il taccuino</span><span class="rel-rl-tab">' + ico("note", 17) + '<i class="rel-rl-n"></i></span></button>' : "") +
      '<button type="button" class="rel-rl-i" data-x="find"><span class="rel-rl-lab">Archivio</span><span class="rel-rl-tab">' + ico("search", 17) + "</span></button>" +
      '<button type="button" class="rel-rl-i rel-theme"><span class="rel-rl-lab"><b>' + (isLumos() ? "Notte" : "Giorno") + '</b></span><span class="rel-rl-tab">' + ico("moon", 16, "is-moon") + ico("sun", 16, "is-sun") + "</span></button>" +
      '<button type="button" class="rel-rl-i" data-x="up"><span class="rel-rl-lab">Torna su</span><span class="rel-rl-tab">' + ico("up", 17) + "</span></button></div>";
    d.body.appendChild(nav);
    H.classList.add("rel-has-rail");
    if (myId()) idle(function () {
      xTurns().then(function (r) {
        var n = r.next.length, b = q(".rel-rl-n", nav);
        if (b) b.textContent = n ? String(n) : "";
        nav.classList.toggle("has-turn", n > 0);
      });
    }, 3000);
  }

  /* ---------- finestre: taccuino e archivio ---------- */
  function xLayer(cls, html) {
    xClose();
    var o = el("div", "rel-layer " + cls, '<div class="rel-layer-bg" data-x="close"></div><div class="rel-layer-box" role="dialog" aria-modal="true">' + html + "</div>");
    d.body.appendChild(o);
    H.classList.add("rel-layer-on");
    requestAnimationFrame(function () { requestAnimationFrame(function () { o.classList.add("on"); }); });
    return o;
  }
  function xClose() {
    qa(".rel-layer").forEach(function (o) { o.parentNode.removeChild(o); });
    H.classList.remove("rel-layer-on");
  }
  d.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && q(".rel-layer")) xClose();
  });
  d.addEventListener("click", function (e) {
    var b = e.target.closest("[data-x]");
    if (!b) return;
    var x = b.getAttribute("data-x");
    if (x === "close") xClose();
    else if (x === "nb") xNotebook();
    else if (x === "find") xFind();
    else if (x === "up") scrollTo({ top: 0, behavior: "smooth" });
    else return;
    e.preventDefault();
  });

  /* ---------- i turni: chi ha scritto, in che ordine, a chi tocca ---------- */
  function xThreads(f) {
    return api("/api.php?f=" + f).then(function (j) {
      return (j.threads || []).map(function (t) {
        var i = t.info || {};
        return { t: String(t.id), title: unHtml(t.title || ""), desc: unHtml(t.desc || ""), f: String(f), last: Date.parse(i.last && i.last.date) || 0, lastBy: (i.last && i.last.name) || "", status: i.status || "", pinned: +i.pinned || 0 };
      });
    }).catch(function () { return []; });
  }
  function xTopics(fids, key) {
    var hit = ls(key);
    if (hit && hit.list && Date.now() - hit.at < 10 * 60e3) return Promise.resolve(hit.list);
    if (X[key]) return X[key];
    X[key] = xPool(fids, 6, xThreads).then(function (r) {
      var list = [];
      r.forEach(function (x) { if (x) list = list.concat(x); });
      ls(key, { at: Date.now(), list: list });
      X[key] = null;
      return list;
    });
    return X[key];
  }
  function xGameTopics() { return xTopics(Object.keys(PLACES), "tp-game"); }
  function xAllTopics() { return xTopics(Object.keys(NAMES), "tp-all"); }
  function xByT() {
    return I.d.chars().then(function (l) { var m = {}; l.forEach(function (c) { m[c.t] = c; }); return m; });
  }
  function xTurn(tp, byT) {
    return api("/api.php?t=" + tp.t).then(function (j) {
      var msgs = j.messages || [], pages = (j.info && j.info.pages) || 1;
      var more = pages > 1 ? api("/api.php?t=" + tp.t + "&st=" + (pages - 1) * 30).then(function (k) { return k.messages || []; }).catch(function () { return []; }) : Promise.resolve([]);
      return more.then(function (m2) {
        var seen = {}, order = [], names = {}, pics = {}, last = null;
        msgs.concat(m2).forEach(function (m) {
          if (seen[m.id]) return;
          seen[m.id] = 1;
          var c = String(m.content || "").match(/\[pg:(\d+)\]/i), u = m.user || {};
          var k = c ? "pg:" + c[1] : "m:" + u.id, pc = c && byT[c[1]];
          names[k] = pc ? pc.nome : (u.nickname || "");
          pics[k] = pc ? pc.ritratto : (u.avatar || "");
          if (order.indexOf(k) < 0) order.push(k);
          last = k;
        });
        return { order: order, names: names, pics: pics, last: last, next: order.length > 1 ? order[(order.indexOf(last) + 1) % order.length] : null };
      });
    }).catch(function () { return null; });
  }
  function xTurns(force) {
    var me = myId();
    if (!me) return Promise.resolve({ next: [], wait: [] });
    var hit = ls("turns");
    if (!force && hit && hit.me === me && Date.now() - hit.at < 10 * 60e3) return Promise.resolve(hit);
    if (X.turns) return X.turns;
    X.turns = Promise.all([I.d.mine(), xGameTopics(), xByT()]).then(function (r) {
      var keys = {};
      r[0].forEach(function (c) { keys["pg:" + c.t] = 1; });
      keys["m:" + me] = 1;
      var cand = r[1].filter(function (tp) { return tp.status !== "closed" && Date.now() - tp.last < 150 * 864e5; }).sort(function (a, b) { return b.last - a.last; }).slice(0, 40);
      return xPool(cand, 5, function (tp) { return xTurn(tp, r[2]); }).then(function (res) {
        var out = { me: me, at: Date.now(), next: [], wait: [] };
        res.forEach(function (tr, i) {
          if (!tr || !tr.order.some(function (k) { return keys[k]; })) return;
          var tp = cand[i];
          var row = { t: tp.t, title: tp.title, f: tp.f, last: tp.last, lastName: tr.names[tr.last] || "", nextName: tr.names[tr.next] || "", nextPic: tr.pics[tr.next] || "", n: tr.order.length };
          if (tr.next && keys[tr.next]) out.next.push(row);
          else out.wait.push(row);
        });
        ls("turns", out);
        X.turns = null;
        return out;
      });
    }).catch(function () { X.turns = null; return { next: [], wait: [] }; });
    return X.turns;
  }
  function xTurnRow(r, mine) {
    return '<a class="rel-nb-row' + (mine ? " is-mine" : "") + '" href="/?t=' + r.t + '&view=getlastpost">' + xAvatar(r.nextPic, r.nextName, "is-s") +
      "<span><b>" + esc(r.title) + "</b><small>" + esc(NAMES[r.f] || "") + " · ultimo: " + esc(r.lastName || "—") + " · " + esc(ago(r.last)) + "</small>" +
      '<em>' + (mine ? "Tocca a " + esc(r.nextName || "te") : r.n < 2 ? "Aspetta un compagno di scena" : "Tocca a " + esc(r.nextName || "qualcun altro")) + "</em></span></a>";
  }
  /* il giro nella discussione di gioco */
  function xTopicTurn() {
    var t = tid(), f = fid();
    if (!t || !isGame(f) || q(".rel-turn")) return;
    var anchor = q(".rel-entry") || q(".rel-th");
    if (!anchor) return;
    var bar = el("div", "rel-turn", '<span class="rel-turn-k">' + ico("flag", 14) + "Il giro</span><span class=\"rel-turn-o\">Si contano i turni…</span>");
    anchor.parentNode.insertBefore(bar, anchor.nextSibling);
    xByT().then(function (byT) { return xTurn({ t: t }, byT); }).then(function (tr) {
      if (!tr || !tr.order.length) { bar.parentNode.removeChild(bar); return; }
      q(".rel-turn-o", bar).innerHTML = tr.order.map(function (k) {
        return '<span class="rel-turn-p' + (k === tr.next ? " is-next" : "") + (k === tr.last ? " is-last" : "") + '">' + xAvatar(tr.pics[k], tr.names[k], "is-s") + esc(tr.names[k] || "?") + "</span>";
      }).join('<i class="rel-turn-sep">' + ico("arrow", 12) + "</i>") +
        '<span class="rel-turn-now">' + (tr.next ? "Tocca a <b>" + esc(tr.names[tr.next]) + "</b>" : "Si aspetta un compagno di scena") + "</span>";
    });
  }

  /* ---------- il taccuino ---------- */
  function xNotebook() {
    var t = icDate();
    var o = xLayer("rel-nb", '<header class="rel-nb-h"><small class="rel-kicker">' + esc(xDay(t)) + '</small><h2>Il taccuino</h2><p>Le tue giocate, i turni e i tuoi personaggi.</p><button type="button" class="rel-layer-x" data-x="close" aria-label="Chiudi">' + ico("x", 18) + "</button></header>" +
      '<div class="rel-nb-body"><section class="rel-nb-s"><h3>' + ico("flag", 15) + 'Tocca a te</h3><div class="rel-nb-turn"><p class="rel-empty">Si contano i turni…</p></div></section>' +
      '<section class="rel-nb-s"><h3>' + ico("hourglass", 15) + 'In attesa degli altri</h3><div class="rel-nb-wait"></div></section>' +
      '<section class="rel-nb-s"><h3>' + ico("seal", 15) + 'I tuoi personaggi</h3><div class="rel-nb-pgs"></div></section>' +
      '<nav class="rel-nb-links"><a href="/?act=Post&CODE=00&f=' + S.revisione + '">' + ico("quill", 14) + "Consegna una scheda</a>" + (I.MODELLO ? '<a href="/?t=' + I.MODELLO + '">' + ico("scroll", 14) + "Il modello</a>" : "") + '<a href="/?f=' + S.prestavolti + '">' + ico("mask", 14) + "Prestavolti</a>" + '<a href="/?f=' + S.cercasi + '">' + ico("users", 14) + "Squadre e legami</a></nav></div>");
    I.d.mine().then(function (l) {
      q(".rel-nb-pgs", o).innerHTML = l.length ? l.map(function (c) {
        return '<a class="rel-nb-pg" href="/?t=' + c.t + '">' + xAvatar(c.ritratto, c.nome) + "<span><b>" + esc(c.nome) + "</b><small>" + esc(I.d.subOf(c)) + "</small></span></a>";
      }).join("") : '<p class="rel-empty">Nessuna scheda approvata, per ora. Il modello è qui sotto.</p>';
    });
    xTurns().then(function (r) {
      q(".rel-nb-turn", o).innerHTML = r.next.length ? r.next.map(function (x) { return xTurnRow(x, true); }).join("") : '<p class="rel-empty">Nessuna giocata ti aspetta. Un buon momento per aprirne una.</p>';
      q(".rel-nb-wait", o).innerHTML = r.wait.length ? r.wait.map(function (x) { return xTurnRow(x, false); }).join("") : '<p class="rel-empty">Niente in sospeso.</p>';
    });
  }

  /* ---------- l'archivio: la ricerca nel taccuino ---------- */
  function xFindPool() {
    if (X.pool) return X.pool;
    X.pool = needData().then(xFindPool2);
    return X.pool;
  }
  function xFindPool2(D) {
    var items = [];
    [["numi", "Numi"], ["formule", "Formule"]].forEach(function (k) {
      ((D[k[0]] || {}).items || []).forEach(function (x) {
        var sub = [x.ep, x.it, x.sc, x.ty].filter(function (v) { return v && typeof v === "string"; }).slice(0, 2).join(" · ");
        items.push({ g: "Compendio", n: x.n, s: k[1] + (sub ? " · " + sub : ""), h: compHref(k[0]) + "#q=" + encodeURIComponent(x.n), k: fold([x.n, x.it, x.en, x.ds, x.d].join(" ")) });
      });
    });
    ((D.mercato || {}).shops || []).forEach(function (s) {
      var nm = s.n || s.name || "";
      if (nm) items.push({ g: "Compendio", n: nm, s: "Equipaggiamento", h: compHref("mercato"), k: fold(nm + " " + (s.d || s.ds || "")) });
    });
    [["vocazioni", "Vocazioni"], ["fazioni", "Fazioni e casate"], ["reliquie", "Reliquie"]].forEach(function (k) {
      ((D[k[0]] || {}).groups || []).forEach(function (g) { (g.items || []).forEach(function (x) { items.push({ g: "Compendio", n: x.n, s: k[1] + (x.w ? " · " + x.w : ""), h: compHref(k[0]) + "#q=" + encodeURIComponent(x.n), k: fold([x.n, x.w, x.ds].join(" ")) }); }); });
    });
    Object.keys(NAMES).forEach(function (f) {
      items.push({ g: "Luoghi e sezioni", n: NAMES[f], s: isGame(f) ? ((AREAS[areaOf(f)] || {}).n || "Luogo di gioco") : "Fuori dal gioco", h: "/?f=" + f, k: fold(NAMES[f]) });
    });
    return Promise.all([I.d.chars().catch(function () { return []; }), xAllTopics().catch(function () { return []; })]).then(function (r) {
      r[0].forEach(function (c) {
        items.push({ g: "Personaggi", n: c.nome, s: [I.d.subOf(c), I.d.statusLabel(c.status)].filter(Boolean).join(" · "), h: "/?t=" + c.t, img: c.ritratto || "", k: fold([c.nome, c.alias, c.vocazione, c.fazione, c.squadra, c.numi, c.nazione, c.occupazione, c.volto, c.player].join(" ")) });
      });
      r[1].forEach(function (t) {
        items.push({ g: "Discussioni", n: t.title, s: (NAMES[t.f] || "") + (t.desc ? " · " + t.desc : ""), h: "/?t=" + t.t, k: fold(t.title + " " + t.desc) });
      });
      return items;
    });
  }
  function xMark(s, qy) {
    var f = fold(s), i = qy ? f.indexOf(qy) : -1;
    if (i < 0) return esc(s);
    return esc(s.slice(0, i)) + "<mark>" + esc(s.slice(i, i + qy.length)) + "</mark>" + esc(s.slice(i + qy.length));
  }
  function xFind(pre) {
    var o = xLayer("rel-fd", '<header class="rel-fd-h"><small class="rel-kicker">L’archivio del taccuino</small><label class="rel-fd-in">' + ico("search", 20) + '<input type="search" autocomplete="off" placeholder="Un nome, un Nume, una Formula, una città…" aria-label="Cerca"></label><button type="button" class="rel-layer-x" data-x="close" aria-label="Chiudi">' + ico("x", 18) + '</button></header><div class="rel-fd-r"><p class="rel-fd-tip">Personaggi, compendio, luoghi e discussioni: basta qualche lettera.</p></div>');
    var inp = q("input", o), res = q(".rel-fd-r", o), timer = 0;
    var ORDER = ["Personaggi", "Discussioni", "Compendio", "Luoghi e sezioni"];
    function run() {
      var qy = fold(inp.value);
      if (qy.length < 2) { res.innerHTML = '<p class="rel-fd-tip">Personaggi, compendio, luoghi e discussioni: basta qualche lettera.</p>'; return; }
      res.innerHTML = '<p class="rel-fd-tip">Si sfogliano gli archivi…</p>';
      xFindPool().then(function (items) {
        if (fold(inp.value) !== qy) return;
        var words = qy.split(/\s+/), by = {};
        items.forEach(function (x) {
          if (!words.every(function (w) { return x.k.indexOf(w) > -1; })) return;
          x.sc = fold(x.n).indexOf(words[0]) === 0 ? 0 : fold(x.n).indexOf(words[0]) > -1 ? 1 : 2;
          (by[x.g] = by[x.g] || []).push(x);
        });
        var html = ORDER.filter(function (g) { return by[g]; }).map(function (g) {
          var l = by[g].sort(function (a, b) { return a.sc - b.sc || a.n.localeCompare(b.n); });
          return '<section class="rel-fd-g"><h3>' + g + " <small>" + l.length + "</small></h3>" + l.slice(0, 7).map(function (x) {
            return '<a class="rel-fd-i" href="' + x.h + '">' + (g === "Personaggi" ? xAvatar(x.img, x.n, "is-s") : "") + "<span><b>" + xMark(x.n, words[0]) + "</b><small>" + esc(x.s) + "</small></span>" + ico("arrow", 14) + "</a>";
          }).join("") + "</section>";
        }).join("");
        res.innerHTML = html || '<p class="rel-fd-tip">Nessuna traccia negli archivi. Prova con un’altra parola.</p>';
      });
    }
    inp.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(run, 140); });
    inp.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { var a = q(".rel-fd-i", res); if (a) location.href = a.getAttribute("href"); }
    });
    setTimeout(function () { inp.focus(); }, 60);
    xFindPool();
    if (pre) { inp.value = pre; run(); }
  }
  function xFindHook() {
    qa("form.rel-find").forEach(function (f) {
      if (f.getAttribute("data-x2")) return;
      f.setAttribute("data-x2", "1");
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var i = q("input[type=search]", f);
        xFind(i ? i.value : "");
        if (i) i.value = "";
      });
    });
    /* nel compendio: #q=nome apre la voce cercata */
    var m = location.hash.match(/^#q=(.+)/);
    if (m) d.addEventListener("rel:comp", function () {
      var inp = q(".rel-cp-f input");
      if (inp) {
        inp.value = decodeURIComponent(m[1]);
        inp.dispatchEvent(new Event("input", { bubbles: true }));
        var w = q(".rel-cp-f");
        if (w) setTimeout(function () { w.scrollIntoView({ block: "start" }); scrollBy(0, -90); }, 200);
      }
    }, { once: true });
  }

  /* ---------- il bollettino (al posto delle statistiche di ForumFree) ---------- */
  function xMembers() {
    var hit = ls("mem");
    if (hit && hit.at > Date.now() - 15 * 60e3) return Promise.resolve(hit.users);
    return getDoc("/?act=Members&max_results=100&sort_key=posts&sort_order=desc").then(function (doc) {
      var ids = qa(".members .big_list > li", doc).map(function (li) { return (li.className.match(/box_m(\d+)/) || [])[1]; }).filter(Boolean).slice(0, 120);
      var chunks = [];
      for (var i = 0; i < ids.length; i += 40) chunks.push(ids.slice(i, i + 40));
      return Promise.all(chunks.map(function (c) { return api("/api.php?mid=" + c.join(",")).catch(function () { return {}; }); }));
    }).then(function (res) {
      var users = [];
      res.forEach(function (o) {
        Object.keys(o || {}).forEach(function (k) {
          var u = o[k];
          if (/^m\d+$/.test(k) && u && u.id && !+u.banned) users.push({ id: String(u.id), nick: u.nickname, ava: u.avatar || "", grp: (u.group && u.group.name) || "", cls: (u.group && u.group["class"]) || "", act: Date.parse(u.lastActivity || u.lastVisit) || 0, on: /online/i.test(u.status || ""), reg: Date.parse(u.registration) || 0, msg: u.messages || 0 });
        });
      });
      ls("mem", { at: Date.now(), users: users });
      return users;
    }).catch(function () { return []; });
  }
  function xPerson(u, sub) {
    return '<a class="rel-bul-p" href="/?act=Profile&MID=' + esc(u.id) + '">' + xAvatar(u.ava, u.nick) + "<span><b>" + esc(u.nick) + "</b><small>" + esc(sub || u.grp || "") + "</small></span></a>";
  }
  function xMedal(u, sub) {
    return '<a class="rel-bul-m" href="/?act=Profile&MID=' + esc(u.id) + '" title="' + esc(u.nick + (sub ? " · " + sub : "")) + '">' + xAvatar(u.ava, u.nick) + "<b>" + esc(u.nick) + "</b>" + (sub ? "<small>" + esc(sub) + "</small>" : "") + "</a>";
  }
  function xBulletin() {
    if (d.body.id !== "board" || q(".rel-bul")) return;
    var top = q("li.skin_tbl.top"), bot = q("li.skin_tbl.bottom");
    if (!top && !bot) return;
    var on = top ? qa("ol.users > li > a", top).map(function (a) { return { id: ((a.getAttribute("href") || "").match(/MID=(\d+)/i) || [])[1] || "", nick: txt(a), ava: "" }; }) : [];
    function num(sel) { var e = top ? q(sel + " b", top) : null; return e ? txt(e) : "0"; }
    var st = bot ? txt(q(".zz", bot) || bot) : "";
    function grab(re) { var m = st.match(re); return m ? m[1] : "—"; }
    var rec = st.match(/stato di\s*(\d+)\s*il\s*([\d/]+)/i), lastA = bot ? q(".lastreg a", bot) : null, topA = bot ? q("#top a", bot) : null;
    var legend = top ? qa("dl.groups a", top).map(txt).filter(Boolean) : [];
    if (!legend.length && top) { var dd = q("dl.groups dd", top); if (dd) legend = txt(dd).split(/[\],]+/).map(function (x) { return x.trim(); }).filter(Boolean); }
    var nums = [[grab(/([\d.]+)\s*messaggi/i), "messaggi"], [grab(/([\d.]+)\s*discussioni/i), "discussioni"], [grab(/([\d.]+)\s*utenti/i), "iscritti"], [grab(/([\d.]+)\s*visite totali/i), "visite"], [grab(/([\d.]+)\s*visite mensili/i), "questo mese"]];
    var sec = el("section", "rel-bul");
    sec.innerHTML = '<header class="rel-sec-h"><small class="rel-kicker">Ultima pagina</small><h2>Il bollettino</h2><p>Chi c’è adesso, chi è passato di qui, chi è appena arrivato, e i numeri del forum.</p></header>' +
      '<div class="rel-bul-band">' + nums.map(function (n) { return "<div><b>" + esc(n[0]) + "</b><span>" + n[1] + "</span></div>"; }).join('<i aria-hidden="true">·</i>') + "</div>" +
      '<p class="rel-bul-rec">' + (rec ? "Record di presenze: <b>" + esc(rec[1]) + "</b> il " + esc(rec[2]) : "") + (topA ? (rec ? " · " : "") + 'Top Forum: <a href="' + esc(topA.href) + '" target="_blank" rel="nofollow">' + esc(txt(q("b", topA) || topA)) + "</a>" : "") + "</p>" +
      '<div class="rel-bul-g4">' +
      '<article class="rel-bul-c"><h3><i class="rel-bul-dot"></i>Al campo base adesso<small>' + on.length + '</small></h3><div class="rel-bul-meds" data-now>' + (on.length ? on.map(function (u) { return xMedal(u, "qui ora"); }).join("") : '<p class="rel-empty">Campo base vuoto. Solo l’acqua contro le fondamenta.</p>') + "</div>" +
      '<p class="rel-bul-sub">' + esc(num(".online_guests")) + " visitatori · " + esc(num(".online_anon")) + ' in incognito · <a href="/?act=Online">chi c’è e dove</a></p></article>' +
      '<article class="rel-bul-c"><h3>' + ico("hourglass", 15) + 'Passati di qui<small>7 giorni</small></h3><div class="rel-bul-ppl" data-week><p class="rel-empty">Si leggono le firme sul registro…</p></div></article>' +
      '<article class="rel-bul-c rel-bul-newc"><h3>' + ico("seal", 15) + 'Ultima scheda approvata</h3><div data-newpg><p class="rel-empty">Si cerca il sigillo più fresco…</p></div>' +
      (lastA ? '<p class="rel-bul-sub">Ultimo arrivato: <a href="' + esc(lastA.getAttribute("href")) + '">' + esc(txt(lastA)) + "</a></p>" : "") + "</article>" +
      '<article class="rel-bul-c"><h3>' + ico("compass", 15) + 'Le vocazioni</h3><div class="rel-bul-houses" data-houses></div><h3>' + ico("crown", 15) + 'Lo staff</h3><div class="rel-bul-meds is-staff" data-staff></div>' +
      (legend.length ? '<p class="rel-bul-leg">' + legend.map(function (g) { return "<span>" + esc(g) + "</span>"; }).join("") + "</p>" : "") + "</article></div>";
    var anc = top || bot;
    while (anc.parentNode && anc.parentNode !== d.body && !(anc.parentNode.classList && anc.parentNode.classList.contains("container"))) anc = anc.parentNode;
    anc.parentNode.insertBefore(sec, anc.nextSibling);
    [top, bot].forEach(function (b) { if (b) b.classList.add("rel-ff-off"); });
    I.d.chars().then(function (l) {
      var live = l.filter(function (c) { return c.status === "approvata" || c.status === "png"; });
      var by = {}, max = 1;
      live.forEach(function (c) { var k = houseKey(c.vocazione); if (k) by[k] = (by[k] || 0) + 1; });
      var rows = Object.keys(HOUSES).map(function (k) { return [HOUSES[k].n, by[k] || 0, k]; });
      rows.forEach(function (r) { if (r[1] > max) max = r[1]; });
      q("[data-houses]", sec).innerHTML = rows.map(function (r) { return '<div class="rel-bul-h h-' + r[2] + '"><span>' + esc(r[0]) + '</span><i><em style="width:' + Math.round(r[1] / max * 100) + '%"></em></i><b>' + r[1] + "</b></div>"; }).join("");
      var nw = l.filter(function (c) { return c.status === "approvata"; }).sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); })[0];
      q("[data-newpg]", sec).innerHTML = nw ? '<a class="rel-bul-pg" href="/?t=' + nw.t + '">' + (nw.ritratto ? photo(nw.ritratto, "rel-ph-portrait", nw.nome) : '<span class="rel-mono">' + esc(nw.nome.charAt(0)) + "</span>") + "<span><b>" + esc(nw.nome) + "</b><small>" + esc(I.d.subOf(nw)) + "</small><em>interpretato da " + esc(nw.player || "—") + "</em></span></a>" : '<p class="rel-empty">Nessun sigillo, per ora.</p>';
    });
    xMembers().then(function (users) {
      var byId = {};
      users.forEach(function (u) { byId[u.id] = u; });
      var now = q("[data-now]", sec);
      if (on.length) now.innerHTML = on.map(function (u) { var x = byId[u.id] || u; return xMedal(x, "qui ora"); }).join("");
      var week = users.filter(function (u) { return u.on || Date.now() - u.act < 7 * 864e5; }).sort(function (a, b) { return b.act - a.act; });
      q("[data-week]", sec).innerHTML = week.length ? week.slice(0, 12).map(function (u) { return xPerson(u, u.on ? "qui ora" : ago(u.act)); }).join("") : '<p class="rel-empty">Nessuno, questa settimana.</p>';
      var staff = users.filter(function (u) { return /staff|ammin|moder|admin/i.test(u.grp); });
      q("[data-staff]", sec).innerHTML = staff.length ? staff.map(function (u) { return xMedal(u, u.grp); }).join("") : '<p class="rel-empty">Lo staff è in missione.</p>';
    });
  }

  /* ---------- l'indice (al posto delle categorie di ForumFree) ---------- */
  function xIndex() {
    if (d.body.id !== "board" || q(".rel-idx")) return;
    var board = q(".board");
    if (!board) return;
    var cats = qa(":scope > li.skin_tbl", board).filter(function (li) { return !li.classList.contains("rel-cat-game") && q(".big_list > li", li); });
    if (!cats.length) return;
    var page = 1;
    var html = cats.map(function (cat) {
      var rows = qa(".big_list > li", cat).map(function (r) {
        var a = q(".bb h3 a", r);
        if (!a) return "";
        var f = ((a.getAttribute("href") || "").match(/f=(\d+)/) || [])[1] || "";
        var desc = txt(q(".desc", r)), subs = qa(".subs dd a", r), off = OFF[f];
        var tp = txt(q(".topics em", r)) || "0", rp = txt(q(".replies em", r)) || "0";
        var lw = q(".zz .where a", r), lu = q(".zz .who a", r), lt = txt(q(".zz .when", r)).replace(/,.*$/, "");
        var unread = /(^|\s)on(\s|$)/.test(r.className);
        page++;
        return '<article class="rel-idx-r' + (unread ? " is-new" : "") + '">' +
          '<a class="rel-idx-ph" href="/?f=' + f + '">' + (off ? photo(off[0], "", NAMES[f] || txt(a)) : "") + '<span class="rel-idx-pg">pag. ' + roman(page) + "</span></a>" +
          '<div class="rel-idx-b"><h4><a href="/?f=' + f + '">' + esc(txt(a)) + "</a>" + (unread ? '<i class="rel-idx-new">Novità</i>' : "") + "</h4>" +
          (off ? '<p class="rel-idx-line">' + esc(off[1]) + "</p>" : "") + (desc ? '<p class="rel-idx-desc">' + esc(desc) + "</p>" : "") +
          (subs.length ? '<p class="rel-idx-subs">' + subs.map(function (x) { return '<a href="' + esc(x.getAttribute("href")) + '">' + esc(txt(x)) + "</a>"; }).join("") + "</p>" : "") +
          '<footer class="rel-idx-f"><span><b>' + esc(tp) + "</b> discussioni</span><span><b>" + esc(rp) + "</b> risposte</span>" +
          (lw ? '<span class="rel-idx-last">' + ico("quill", 13) + '<a href="' + esc(lw.getAttribute("href")) + '">' + esc(txt(lw)) + "</a><small>" + esc(lt) + (lu ? " · " + esc(txt(lu)) : "") + "</small></span>" : '<span class="rel-idx-last"><small>Ancora nessuna discussione</small></span>') +
          "</footer></div></article>";
      }).join("");
      return '<section class="rel-idx-cat"><h3><span>' + esc(txt(q("h2", cat))) + '</span></h3><div class="rel-idx-g">' + rows + "</div></section>";
    }).join("");
    var sec = el("section", "rel-idx", '<header class="rel-sec-h"><small class="rel-kicker">Fuori dal gioco</small><h2>Il campo base</h2><p>Dispacci, il Manuale, i fascicoli, le squadre e tutto ciò che sta fuori dalle missioni.</p></header>' + html);
    var oldH = q(".rel-index-h");
    if (oldH) oldH.parentNode.removeChild(oldH);
    board.parentNode.insertBefore(sec, board);
    cats.forEach(function (c) { c.classList.add("rel-ff-off"); });
    board.classList.add("rel-board-off");
  }

  /* ---------- le fotografie si muovono solo quando si vedono ---------- */
  function xLive() {
    if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle("is-live", e.isIntersecting); }); }, { rootMargin: "40px" });
    qa(".rel-photo.rel-sh-ph, .rel-photo.rel-th-ph, .rel-photo.rel-front-ph").forEach(function (p) { io.observe(p); });
  }

  /* ---------- il profilo ---------- */
  function xProfile() {
    if (!/^profile$/i.test(param("act"))) return;
    var p = q(".profile");
    if (!p || p.getAttribute("data-rel2")) return;
    p.setAttribute("data-rel2", "1");
    var heads = { tab1: "Chi è", tab2: "Nel registro", tab3: "Posta e contatti", tab4: "Firma", tab5: "Tracker", tab102: "Chi è passato di qui" };
    var open = function () {
      qa(".main_list > li.list", p).forEach(function (li) {
        li.classList.remove("nascosta");
        li.style.display = "";
        if (heads[li.id] && !q(".rel-pf-h", li)) li.insertAdjacentHTML("afterbegin", '<h3 class="rel-pf-h">' + heads[li.id] + "</h3>");
      });
      xIcons(p);
    };
    open();
    setTimeout(open, 1200);
    setTimeout(open, 3500);
    var left = q(".skin_tbl > .left", p), grp = q(".profile-group dd", p), mid = param("MID");
    if (left && !q(".rel-pf-k", left)) {
      left.insertAdjacentHTML("afterbegin", '<small class="rel-kicker rel-pf-k">Giocatore n° ' + esc(String(mid).slice(-5)) + "</small>");
      var h2 = q("h2", left);
      if (grp && h2) h2.insertAdjacentHTML("afterend", '<span class="rel-pf-grp">' + esc(txt(grp)) + "</span>");
      if (mid && mid !== myId()) left.insertAdjacentHTML("beforeend", '<a class="rel-pf-owl" href="/?act=Msg&CODE=04&MID=' + esc(mid) + '">' + ico("stamp", 15) + "Scrivi un messaggio</a>");
    }
  }

  /* ---------- icone di ForumFree sostituite ---------- */
  var XI = [[/cancella|elimina|delete/i, "trash"], [/modifica|edit/i, "quill"], [/cita|quote/i, "quote"], [/^mp$|messaggio privato|p_msg|^msg$/i, "mail"], [/contatti|contact/i, "users"], [/member_posts|messaggi/i, "scroll"], [/profilo|profile/i, "seal"], [/email/i, "mail"]];
  function xIcons(root) {
    qa(".mini_buttons img, .title2 .lt img, .u_status img, #online_link img, .profile .left img.member_posts_img", root).forEach(function (img) {
      if (img.getAttribute("data-x2")) return;
      img.setAttribute("data-x2", "1");
      var a = img.closest("a"), k = [img.alt, img.className, img.getAttribute("src"), a ? txt(a) : ""].join(" ");
      for (var i = 0; i < XI.length; i++) if (XI[i][0].test(img.alt || "") || XI[i][0].test(k)) {
        img.insertAdjacentHTML("beforebegin", ico(XI[i][1], 14, "rel-ffi"));
        break;
      }
      img.style.display = "none";
    });
  }

  /* ---------- liste di servizio: gli iscritti, chi c'è ---------- */
  function xLists() {
    var b = d.body;
    var act = fold(param("act"));
    if (act === "members" || act === "online") {
      b.classList.add("rel-albo");
      var host = q(".members, .online") || q(".skin_tbl");
      var h = host && q("h2.mtitle", host);
      if (host && !q(".rel-albo-h", d)) {
        var head = el("header", "rel-sec-h rel-albo-h", act === "members" ? '<small class="rel-kicker">I giocatori</small><h2>Gli iscritti</h2><p>Chi scrive su questo taccuino.</p>' : '<small class="rel-kicker">In questo momento</small><h2>Chi c’è adesso</h2><p>Chi sta leggendo, e quale pagina ha aperto.</p>');
        host.parentNode.insertBefore(head, host);
        if (h) h.closest("table") && (h.closest("table").style.display = "none");
      }
    }
  }

  /* ---------- la posta (Messenger) e il pannello dell'utente ---------- */
  function xPost() {
    var id = d.body.id;
    if (id !== "msg" && id !== "usercp" && !/usercp/i.test(param("act"))) return;
    d.body.classList.add("rel-cpanel");
    var cp = q(".cp") || q(".container > .skin_tbl");
    if (!cp || q(".rel-cp-h")) return;
    var isMsg = id === "msg" || /msg/i.test(param("act"));
    var head = el("header", "rel-sec-h rel-cp-h", isMsg ? '<small class="rel-kicker">La posta</small><h2>I tuoi messaggi</h2><p>Messaggi privati, avvisi e la tua rubrica.</p>' : '<small class="rel-kicker">Il tuo account</small><h2>Il pannello</h2><p>Profilo, avatar, firma e impostazioni del tuo account.</p>');
    cp.parentNode.insertBefore(head, cp);
  }

  /* ---------- risultati di ricerca: il BBCode e il codice del personaggio ---------- */
  function xSearchPage() {
    if (fold(param("act")) !== "search") return;
    d.body.classList.add("rel-results");
    qa("li.post td").forEach(function (td) {
      if (q("td", td)) return;
      if (/\[pg:\d+\]/i.test(td.innerHTML)) td.innerHTML = td.innerHTML.replace(/\[pg:\d+\]\s*(<br\s*\/?>)?/gi, "");
      I.d.bbNode(td);
    });
  }

  /* ---------- avvio degli strumenti ---------- */
  function tools() {
    safe(xBar, "barra2");
    safe(xRail, "segnalibri");
    safe(xFindHook, "archivio");
    safe(xIndex, "indice");
    safe(xBulletin, "bollettino");
    safe(xLive, "foto");
    safe(xProfile, "tessera");
    safe(xLists, "albo");
    safe(xPost, "posta");
    safe(xTopicTurn, "giro");
    safe(xSearchPage, "ricerca");
    safe(function () { xIcons(d); }, "icone");
  }
  I.x = { find: xFind, notebook: xNotebook, turns: xTurns, members: xMembers };

  /* ---------- profilo: i personaggi del giocatore ---------- */
  function profile() {
    if (!/^profile$/i.test(param("act"))) return;
    var mid = param("MID");
    if (!mid) return;
    d.body.classList.add("rel-profile");
    var host = el("section", "rel-prof-pgs", '<header class="rel-sec-h"><small class="rel-kicker">I Cercatori di questo giocatore</small><h2>I personaggi</h2></header><div class="rel-reg-g"><p class="rel-empty">Si sfoglia il registro…</p></div>');
    var anchor = q(".profile") || q(".container .skin_tbl");
    if (!anchor) return;
    anchor.parentNode.insertBefore(host, anchor.nextSibling);
    I.d.chars(function (c) { return c.mid === mid; }).then(function (l) {
      q(".rel-reg-g", host).innerHTML = l.length ? l.map(regCard).join("") : '<p class="rel-empty">Nessuna scheda, per ora.</p>';
    });
  }
  /* ---------- pagine di servizio: ricerca, membri, errori ---------- */
  function misc() {
    var act = fold(param("act"));
    if (act) d.body.classList.add("rel-act-" + act.replace(/[^a-z]/g, ""));
    /* link "torna su" */
    var up = el("button", "rel-up", ico("chev", 18));
    up.type = "button";
    up.setAttribute("aria-label", "Torna in cima");
    up.addEventListener("click", function () { scrollTo({ top: 0, behavior: "smooth" }); });
    d.body.appendChild(up);
    addEventListener("scroll", function () { up.classList.toggle("on", scrollY > 900); }, { passive: true });
  }

  /* =====================================================================
     IL MANUALE DI CAMPO · capitoli, tiri Forged in the Dark, orologi, glossario delle Formule
     ===================================================================== */
  /* il numero romano di un capitolo ("Capitolo IV · ..." nella descrizione) */
  function romanVal(s) {
    var v = { I: 1, V: 5, X: 10, L: 50, C: 100 }, n = 0, p = 0;
    String(s || "").toUpperCase().split("").reverse().forEach(function (ch) { var x = v[ch] || 0; n += x < p ? -x : x; p = Math.max(p, x); });
    return n;
  }
  function chapNo(desc) {
    var m = String(desc || "").match(/capitolo\s+([ivxlc]+|\d+)/i);
    if (!m) return 0;
    return /^\d+$/.test(m[1]) ? +m[1] : romanVal(m[1]);
  }
  var CHAPS = null;
  function chapters() {
    if (CHAPS) return CHAPS;
    CHAPS = api("/api.php?f=" + S.manuale).then(function (j) {
      return (j.threads || []).map(function (t) { var de = unHtml(t.desc || ""); return { t: String(t.id), title: unHtml(t.title || ""), desc: de, no: chapNo(de) }; })
        .filter(function (x) { return x.no; }).sort(function (a, b) { return a.no - b.no; });
    }).catch(function () { return []; });
    return CHAPS;
  }
  function chapterStrip(after) {
    var s = el("section", "rel-chaps", '<header class="rel-sec-h"><small class="rel-kicker">Da leggere in ordine</small><h2>I capitoli del Manuale</h2></header><div class="rel-chaps-g"><p class="rel-empty">Si sfogliano le pagine…</p></div>');
    after.parentNode.insertBefore(s, after);
    chapters().then(function (l) {
      if (!l.length) { s.parentNode.removeChild(s); return; }
      q(".rel-chaps-g", s).innerHTML = l.map(function (c) {
        var sub = c.desc.replace(/^\s*capitolo\s+[ivxlc\d]+\s*[·:.\-–—]?\s*/i, "");
        return '<a class="rel-chap-card" href="/?t=' + c.t + '"><i>' + roman(c.no) + "</i><b>" + esc(c.title) + "</b>" + (sub ? "<small>" + esc(sub) + "</small>" : "") + "</a>";
      }).join("");
    });
  }
  /* strumenti dentro i capitoli: {{vocazioni}}, {{mappa}}, {{azioni}}, {{esiti}} */
  function chapTool(k) {
    k = fold(k);
    if (k === "vocazioni") return '<div class="rel-ajah-g is-tool">' + Object.keys(HOUSES).map(function (h, i) { var A = HOUSES[h]; return '<article class="rel-aj h-' + h + '" style="--c:' + A.c + ';--i:' + i + '" tabindex="0"><span class="rel-aj-key">' + keySvg(i, A.c) + '</span><div class="rel-aj-tag"><h3>' + esc(A.n) + "</h3><small>" + esc(A.m) + "</small><p>" + esc(A.v) + '</p><p class="rel-aj-az">' + esc(A.az) + "</p></div></article>"; }).join("") + "</div>";
    if (k === "mappa" || k === "terre") return '<div class="rel-tool-lands">' + Object.keys(TREE).map(function (a) { var A = AREAS[a]; return '<div class="rel-tl" style="--ac:' + A.c + '"><b><i>' + A.num + "</i>" + esc(A.n) + "</b><small>" + esc(A.s) + "</small>" + TREE[a].map(function (p) { return '<a href="/?f=' + p[0] + '">' + esc(NAMES[p[0]]) + "</a>"; }).join("") + "</div>"; }).join("") + "</div>";
    if (k === "azioni") return '<div class="rel-tool-acts">' + AB.map(function (g) { return '<div class="rel-attr rel-attr-' + g[0] + '"><header><b>' + g[1] + "</b></header>" + g[2].map(function (a) { return '<div class="rel-action"><span>' + a[1] + "</span></div>"; }).join("") + "</div>"; }).join("") + "</div>";
    if (k === "esiti") return '<div class="rel-tool-esiti">' + [["66", "Critico", "Due 6 o più: riesci, e meglio del previsto.", "crit"], ["6", "Successo pieno", "Fai quello che volevi, senza prezzi.", "ok"], ["4–5", "Successo parziale", "Ci riesci, ma qualcosa va storto.", "mid"], ["1–3", "Fallimento", "Non ci riesci, e qualcosa va storto.", "ko"]].map(function (x) { return '<div class="rel-esito is-' + x[3] + '"><b>' + x[0] + "</b><span><strong>" + x[1] + "</strong>" + x[2] + "</span></div>"; }).join("") + "</div>";
    return "";
  }
  function chapter(cell, post) {
    /* i riquadri [code] di ForumFree tornano testo, per diventare modelli con il tasto Copia */
    qa(".code", cell).forEach(function (c) {
      if (/code_top/.test(c.className)) return;
      var t = unHtml(c.innerHTML), top = c.previousElementSibling;
      if (top && /code_top/.test(top.className)) top.parentNode.removeChild(top);
      c.parentNode.replaceChild(d.createTextNode("\n[code]\n" + t + "\n[/code]\n"), c);
    });
    qa(".code_top", cell).forEach(function (x) { x.parentNode.removeChild(x); });
    var raw = unHtml(cell.innerHTML.replace(/<(\/?)(?:b|strong)>/gi, "[$1b]").replace(/<(\/?)(?:i|em)>/gi, "[$1i]")).replace(/#capitolo/gi, "");
    var blocks = raw.replace(/\r/g, "").split("\n"), secs = [], cur = { id: "intro", t: "", html: [] }, buf = [], defs = [];
    function flushP() { if (buf.length) { cur.html.push("<p>" + bb(buf.join("\n")) + "</p>"); buf = []; } }
    function flushD() { if (defs.length) { cur.html.push('<div class="rel-defs">' + defs.join("") + "</div>"); defs = []; } }
    var code = null;
    blocks.forEach(function (ln) {
      if (code) {
        if (/^\s*\[\/code\]\s*$/i.test(ln)) { cur.html.push('<div class="rel-code"><button type="button" class="rel-code-cp" data-rel-copy>' + ico("scroll", 14) + 'Copia</button><pre>' + esc(code.join("\n").replace(/^\n+|\n+$/g, "")) + "</pre></div>"); code = null; }
        else code.push(ln);
        return;
      }
      if (/^\s*\[code\]\s*$/i.test(ln)) { flushP(); flushD(); code = []; return; }
      var h = ln.match(/^\s*\[b\]\s*([^\[\]]{2,60}?)\s*\[\/b\]\s*:?\s*$/i);
      var tool = ln.match(/^\s*\{\{\s*([a-zà-ù]+)\s*\}\}\s*$/i);
      var df = ln.match(/^\s*[-–•]\s*\[b\]([^\[\]]{1,60})\[\/b\]\s*[:–—-]?\s*(.*)$/i);
      var li = ln.match(/^\s*[-–•]\s+(.*)$/);
      var nt = ln.match(/^\s*(?:>|&gt;)\s?(.*)$/);
      if (h) { flushP(); flushD(); if (cur.t || cur.html.length) secs.push(cur); cur = { id: slug(h[1]) || "s" + secs.length, t: h[1].trim(), html: [] }; return; }
      if (tool) { flushP(); flushD(); cur.html.push(chapTool(tool[1])); return; }
      if (df) { flushP(); defs.push('<div class="rel-def"><b>' + bb(df[1]) + "</b><span>" + bb(df[2]) + "</span></div>"); return; }
      if (li) { flushP(); flushD(); var last = cur.html[cur.html.length - 1]; var item = "<li>" + bb(li[1]) + "</li>"; if (last && /^<ul class="rel-ul">/.test(last)) cur.html[cur.html.length - 1] = last.replace(/<\/ul>$/, item + "</ul>"); else cur.html.push('<ul class="rel-ul">' + item + "</ul>"); return; }
      if (nt) { flushP(); flushD(); cur.html.push('<aside class="rel-note">' + ico("flame", 15) + "<p>" + bb(nt[1]) + "</p></aside>"); return; }
      if (!ln.trim()) { flushP(); flushD(); return; }
      flushD();
      buf.push(ln);
    });
    flushP(); flushD();
    if (cur.t || cur.html.length) secs.push(cur);
    var desc = txt(q(".topic .mback .mdesc") || q(".topic .mback_center .desc")), no = chapNo(desc);
    var sub = desc.replace(/^\s*capitolo\s+[ivxlc\d]+\s*[·:.\-–—]?\s*/i, "");
    var titled = secs.filter(function (s) { return s.t; });
    var art = el("article", "rel-chap");
    art.innerHTML = '<header class="rel-chap-h">' + wheelSvg("rel-chap-wheel") + '<small class="rel-kicker">' + (no ? "Capitolo " + roman(no) : "Il Manuale di Campo") + "</small><h2>" + esc(topicTitle()) + "</h2>" + (sub ? "<p>" + esc(sub) + "</p>" : "") + stole("rel-chap-stole") + "</header>" +
      '<div class="rel-chap-g">' + (titled.length > 1 ? '<nav class="rel-chap-toc" aria-label="In questo capitolo"><small class="rel-kicker">In questo capitolo</small>' + titled.map(function (s, i) { return '<a href="#cp-' + s.id + '"><i>' + (i + 1) + "</i>" + esc(s.t) + "</a>"; }).join("") + "</nav>" : "") +
      '<div class="rel-chap-body">' + secs.map(function (s) { return '<section class="rel-chap-s" id="cp-' + s.id + '">' + (s.t ? "<h3>" + esc(s.t) + "</h3>" : "") + s.html.join("") + "</section>"; }).join("") + "</div></div>" +
      '<nav class="rel-chap-nav" data-rel-chapnav></nav>';
    var edit = "";
    if (isStaff() && post) { var ed = q('a[href*="CODE=08"]', post); if (ed) edit = '<a class="rel-cp-edit" href="' + esc(ed.getAttribute("href")) + '">' + ico("quill", 13) + " Modifica il capitolo</a>"; }
    cell.innerHTML = "";
    if (edit) cell.insertAdjacentHTML("beforeend", '<div class="rel-cp-crumbs"><nav class="rel-crumbs"><a href="/?f=' + S.manuale + '">Il Manuale di Campo</a></nav>' + edit + "</div>");
    cell.appendChild(art);
    d.body.classList.add("rel-chap-page");
    chapters().then(function (l) {
      var i = -1, t = tid();
      l.forEach(function (c, k) { if (c.t === t) i = k; });
      var nav = q("[data-rel-chapnav]", art);
      if (i < 0 || !nav) return;
      var p = l[i - 1], n = l[i + 1];
      nav.innerHTML = (p ? '<a class="is-prev" href="/?t=' + p.t + '"><small>' + ico("arrow", 13) + " Capitolo " + roman(p.no) + "</small><b>" + esc(p.title) + "</b></a>" : "<span></span>") +
        '<a class="is-up" href="/?f=' + S.manuale + '">' + ico("book", 16) + "Tutti i capitoli</a>" +
        (n ? '<a class="is-next" href="/?t=' + n.t + '"><small>Capitolo ' + roman(n.no) + " " + ico("arrow", 13) + "</small><b>" + esc(n.title) + "</b></a>" : "<span></span>");
    });
  }

  d.addEventListener("click", function (e) {
    var b = e.target.closest("[data-rel-copy]");
    if (!b) return;
    var pre = b.parentNode.querySelector("pre"), txt0 = pre ? pre.textContent : "";
    var done = function () { var o = b.innerHTML; b.innerHTML = ico("seal", 14) + "Copiato"; setTimeout(function () { b.innerHTML = o; }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt0).then(done, function () {});
    else { var ta = el("textarea"); ta.value = txt0; d.body.appendChild(ta); ta.select(); try { d.execCommand("copy"); done(); } catch (er) {} ta.remove(); }
  });

  /* ---------- i tiri, Forged in the Dark ----------
     [tira 3d Studiare rischiosa]   azione: un d6 per punto, conta il piu' alto
     [tira 0d Combattere disperata] con zero punti si tirano due dadi e conta il piu' basso
     [resisti 2d Corpo]             resistenza: lo stress e' 6 meno il dado piu' alto
     [fortuna 2d]  [ingaggio 2d]    fortuna e ingaggio della missione
     [orologio 3/6 Le guardie]      un orologio con 3 spicchi pieni su 6
     Il risultato dipende dal numero del messaggio: e' uguale per tutti e modificare il testo non lo cambia. */
  var ROLL = /\[\s*(?:(tira|resisti|fortuna|ingaggio)\s+(\d)\s*d(?:6)?(?![a-z0-9])([^\]]{0,60})|orologio\s+(\d{1,2})\s*\/\s*(\d{1,2})([^\]]{0,60}))\]/gi;
  function rng(seed) {
    var h = 2166136261;
    for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () {
      h += 0x6d2b79f5;
      var t = h;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  var POS = { controllata: "controllata", rischiosa: "rischiosa", disperata: "disperata" }, EFF = { nullo: 1, limitato: 1, standard: 1, grande: 1, eccezionale: 1 };
  var HINT = {
    controllata: { mid: "ci riesci, con un piccolo prezzo", ko: "non ci riesci: puoi riprovare in un altro modo" },
    rischiosa: { mid: "ci riesci, ma arriva una conseguenza", ko: "le cose vanno storte" },
    disperata: { mid: "ci riesci, a caro prezzo", ko: "le cose vanno molto male" }
  };
  function roll(m, seed) {
    var kind = m[1].toLowerCase(), n = Math.max(0, Math.min(9, +m[2])), zero = n === 0, k = zero ? 2 : n, r = rng(seed), faces = [];
    for (var i = 0; i < k; i++) faces.push(1 + Math.floor(r() * 6));
    var top = zero ? Math.min.apply(null, faces) : Math.max.apply(null, faces), keep = faces.indexOf(top);
    var sixes = faces.filter(function (f) { return f === 6; }).length, crit = !zero && sixes >= 2;
    var words = String(m[3] || "").trim().split(/\s+/).filter(Boolean), pos = "", eff = "", lab = [];
    words.forEach(function (w) { var f = fold(w); if (POS[f] && !pos) pos = POS[f]; else if (EFF[f] && !eff) eff = f; else lab.push(w); });
    var lv = crit ? "crit" : top === 6 ? "ok" : top >= 4 ? "mid" : "ko", out = "", hint = "";
    if (kind === "resisti") {
      var st = crit ? -1 : 6 - top;
      out = crit ? "Critico: recuperi 1 stress" : st === 0 ? "Resisti senza fatica" : "Resisti: " + st + " stress";
      lv = crit ? "crit" : st <= 1 ? "ok" : st <= 3 ? "mid" : "ko";
    } else if (kind === "ingaggio") {
      out = crit ? "Critico: si parte in vantaggio" : top === 6 ? "Si parte da posizione controllata" : top >= 4 ? "Si parte da posizione rischiosa" : "Si parte da posizione disperata";
    } else if (kind === "fortuna") {
      out = crit ? "Critico: effetto eccezionale" : top === 6 ? "Buono: effetto pieno" : top >= 4 ? "Così così: effetto limitato" : "Male: effetto scarso o nullo";
    } else {
      out = crit ? "Critico" : top === 6 ? "Successo pieno" : top >= 4 ? "Successo parziale" : "Fallimento";
      if ((lv === "mid" || lv === "ko") && HINT[pos || "rischiosa"]) hint = HINT[pos || "rischiosa"][lv];
      if (crit) hint = "ci riesci, e meglio del previsto";
    }
    return { kind: kind, n: n, zero: zero, faces: faces, keep: keep, top: top, lv: lv, out: out, hint: hint, pos: pos, eff: eff, what: lab.join(" ") };
  }
  function clockSvg(a, b) {
    b = Math.max(2, Math.min(12, b)); a = Math.max(0, Math.min(b, a));
    var o = "";
    for (var i = 0; i < b; i++) {
      var a0 = (i / b) * Math.PI * 2 - Math.PI / 2, a1 = ((i + 1) / b) * Math.PI * 2 - Math.PI / 2;
      o += '<path class="' + (i < a ? "on" : "") + '" d="M0 0L' + (Math.cos(a0) * 10).toFixed(2) + " " + (Math.sin(a0) * 10).toFixed(2) + "A10 10 0 0 1 " + (Math.cos(a1) * 10).toFixed(2) + " " + (Math.sin(a1) * 10).toFixed(2) + 'Z"/>';
    }
    return '<svg class="rel-clock-svg" viewBox="-11 -11 22 22" aria-hidden="true">' + o + "</svg>";
  }
  var KINDS = { tira: "Azione", resisti: "Resistenza", fortuna: "Fortuna", ingaggio: "Ingaggio" };
  function rolls() {
    if (d.body.id !== "topic" && d.body.id !== "send") return;
    qa("li.post").forEach(function (li) {
      if (li.getAttribute("data-rel-dice")) return;
      var pid = String(li.id || "").replace(/[^0-9]/g, "");
      var w = d.createTreeWalker(li, NodeFilter.SHOW_TEXT), nodes = [], t;
      while ((t = w.nextNode())) if (/\[\s*(tira|resisti|fortuna|ingaggio|orologio)\s/i.test(t.nodeValue) && !(t.parentNode.closest && t.parentNode.closest("textarea, .rel-ds-raw, pre"))) nodes.push(t);
      li.setAttribute("data-rel-dice", "1");
      if (!nodes.length) return;
      var k = 0;
      nodes.forEach(function (tn) {
        var s = tn.nodeValue, frag = d.createDocumentFragment(), last = 0, m;
        ROLL.lastIndex = 0;
        while ((m = ROLL.exec(s))) {
          frag.appendChild(d.createTextNode(s.slice(last, m.index)));
          var span = d.createElement("span");
          if (m[4] != null) {
            var ca = +m[4], cb = +m[5];
            span.className = "rel-clock" + (ca >= cb ? " is-full" : "");
            span.title = "Orologio: " + ca + " spicchi su " + cb;
            span.innerHTML = clockSvg(ca, cb) + "<b>" + esc(String(m[6] || "").trim() || "Orologio") + "</b><small>" + Math.min(ca, cb) + "/" + cb + (ca >= cb ? " · pieno" : "") + "</small>";
          } else if (!pid) {
            span.className = "rel-roll is-wait";
            span.innerHTML = '<i class="rel-die">?</i><b>' + esc(m[0].replace(/^\[\s*|\s*\]$/g, "")) + "</b><em>i dadi si tirano quando il messaggio è inviato</em>";
          } else {
            var R = roll(m, "relicarium:" + pid + ":" + k++);
            span.className = "rel-roll is-" + R.lv + " k-" + R.kind;
            span.title = "Tiro legato al messaggio n. " + pid + ": è uguale per tutti e non cambia.";
            span.innerHTML = '<span class="rel-dice">' + R.faces.map(function (f, i) { return '<i class="rel-die' + (i === R.keep ? " is-keep" : "") + (f === 6 ? " is-six" : "") + '">' + f + "</i>"; }).join("") + "</span>" +
              '<span class="rel-roll-t"><small>' + KINDS[R.kind] + (R.zero ? " · zero dadi" : " · " + R.n + "d") + (R.pos ? " · " + R.pos : "") + (R.eff ? " · effetto " + R.eff : "") + "</small>" + (R.what ? "<u>" + esc(R.what) + "</u>" : "") + "<strong>" + esc(R.out) + "</strong>" + (R.hint ? "<em>" + esc(R.hint) + "</em>" : "") + "</span>";
          }
          frag.appendChild(span);
          last = ROLL.lastIndex;
        }
        frag.appendChild(d.createTextNode(s.slice(last)));
        tn.parentNode.replaceChild(frag, tn);
      });
    });
  }

  /* ---------- le Formule: i nomi si accendono al passaggio ---------- */
  var OTR = null, OTM = {};
  function oldTongue() {
    if (d.body.id !== "topic") return;
    needData().then(function (D) {
      var list = D.antico || [];
      if (!list.length) return;
      if (!OTR) {
        list.forEach(function (e) { OTM[e[0].toLowerCase().replace(/’/g, "'")] = e[1]; });
        OTR = new RegExp("(^|[^\\wÀ-ÿ'’])(" + list.map(function (e) { return e[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/['’]/g, "['’]"); }).sort(function (a, b) { return b.length - a.length; }).join("|") + ")(?![\\wÀ-ÿ'’])", "i");
      }
      qa("li.post .rel-prose, li.post .rel-chap-body, li.post .rel-ds2-prose").forEach(function (root) {
        if (root.getAttribute("data-ot")) return;
        root.setAttribute("data-ot", "1");
        var w = d.createTreeWalker(root, NodeFilter.SHOW_TEXT), t, nodes = [];
        while ((t = w.nextNode())) if (OTR.test(t.nodeValue) && !(t.parentNode.closest && t.parentNode.closest("a, abbr, h2, h3, h4, button, .rel-roll"))) nodes.push(t);
        nodes.forEach(function (tn) {
          var s = tn.nodeValue, frag = d.createDocumentFragment(), m, guard = 0;
          while ((m = s.match(OTR)) && guard++ < 20) {
            var i = m.index + m[1].length;
            frag.appendChild(d.createTextNode(s.slice(0, i)));
            var ab = d.createElement("abbr");
            ab.className = "rel-ot";
            ab.title = "Formula · " + (OTM[m[2].toLowerCase().replace(/’/g, "'")] || "");
            ab.textContent = m[2];
            frag.appendChild(ab);
            s = s.slice(i + m[2].length);
          }
          frag.appendChild(d.createTextNode(s));
          tn.parentNode.replaceChild(frag, tn);
        });
      });
    });
  }

  function init() {
    if (I.ready) return;
    I.ready = true;
    H.classList.add("rel-skin");
    if (!H.classList.contains("rel-giorno")) H.classList.add("rel-notte");
    safe(menubar, "barra");
    safe(masthead, "testata");
    safe(home, "home");
    safe(forum, "sezione");
    safe(topic, "discussione");
    safe(sendPage, "modulo");
    safe(profile, "profilo");
    safe(misc, "varie");
    safe(footer, "piede");
    tools();
    d.body.classList.add("rel-ready");
    /* il registro si aggiorna in silenzio */
    setTimeout(function () { I.d.index(); }, 1200);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", init);
  else init();
})();
