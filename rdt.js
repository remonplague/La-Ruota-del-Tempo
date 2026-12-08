/* =====================================================================
   LA RUOTA DEL TEMPO GDR · motore della skin (v1, "Il Disegno")
   tentativimarvelz.forumfree.it · Tar Valon, 979 della Nuova Era.
   Notte (le lanterne sull'Erinin) e Luce (il marmo della Torre Bianca).
   Il motore (registro dei personaggi, "Con chi entri?", turni, taccuino,
   archivio, bollettino) deriva dai forum precedenti di Skylark;
   identita', testata, homepage, scheda, compendio, capitoli, tiri e
   Antico Idioma sono nuovi. Codice di Skylark, tutti i diritti riservati.
   ===================================================================== */
(function () {
  "use strict";
  var d = document, H = d.documentElement;
  if (window.RDT && window.RDT.ready) return;
  var I = (window.RDT = window.RDT || {});
  /* il compendio (rdt-data.js) arriva solo quando serve */
  var DATA_SRC = (function () { var s = d.currentScript && d.currentScript.src; return s ? s.replace(/rdt(\.min)?\.js(\?.*)?$/, "rdt-data$1.js") : ""; })();
  var DATA_P = null;
  function needData() {
    if (window.RDT_DATA && window.RDT_DATA.flussi) return Promise.resolve(window.RDT_DATA);
    if (DATA_P) return DATA_P;
    DATA_P = new Promise(function (res) {
      if (!DATA_SRC) return res(window.RDT_DATA || {});
      var s = d.createElement("script");
      s.src = DATA_SRC;
      s.onload = function () { res(window.RDT_DATA || {}); };
      s.onerror = function () { DATA_P = null; res(window.RDT_DATA || {}); };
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
  /* luoghi di gioco: id -> [terra, foto Unsplash, riga] */
  var PLACES = {
    "65123571": ["torre", "1697426086568-4ca518628690", "Il Consiglio della Torre, i quartieri delle sette Ajah, le celle delle novizie."],
    "65123572": ["torre", "1760470994682-12e03d493c9e", "Ponti bianchi sull’Erinin, piazze, moli e locande."],
    "65123573": ["torre", "1581888517319-570283943d82", "La montagna spezzata, e la pianura dove è finita la Guerra Aiel."],
    "65123574": ["ovest", "1588278183316-7c7a88cc683d", "Caemlyn e la Regina; più a ovest, i Fiumi Gemelli."],
    "65123575": ["ovest", "1761271709768-3259cdc5ebe7", "Il Gioco delle Casate non si ferma, nemmeno sulle ceneri."],
    "65123576": ["ovest", "1701087489220-ad97290ef295", "La Pietra che nessuno ha mai preso, e i Nove di Illian."],
    "65123577": ["ovest", "1762111196653-be9245a2fd36", "I mantelli bianchi dei Figli della Luce."],
    "65123578": ["ovest", "1790922342858-3bd4b87d741f", "Ebou Dar, i coltelli e i duelli d’onore."],
    "65123579": ["ovest", "1792936779272-d224e8f94b49", "Bandar Eban, Tanchico e la Piana di Almoth."],
    "65123580": ["confini", "1708692376996-f8406520aec6", "Torri di guardia sulla Macchia, e il ricordo del Malkier."],
    "65123581": ["confini", "1567448903605-08e79b3ed079", "Oltre le torri il bosco marcisce."],
    "65123582": ["confini", "1607644546432-45b4e524dd3d", "Fortezze dei clan, società guerriere, Sapienti."],
    "65123583": ["confini", "1787485956114-321760d923df", "Le navi del Popolo del Mare e le rotte lontane."],
    "65123584": ["fili", "1780359401257-a79bd717934b", "Le porte di pietra degli Ogier e la pace degli stedding."],
    "65123585": ["fili", "1783766592426-e19faee0035b", "Città morte e rovine dell’Epoca Leggendaria."],
    "65123586": ["fili", "1672739618565-df2f379a3e5c", "Il Mondo dei Sogni."],
    "65123587": ["fili", "1760307837453-ce60cb209e52", "Flashback e anni passati."]
  };
  var AREAS = {
    torre: { n: "Tar Valon", s: "La Torre Bianca, l’Isola e il Monte del Drago", cat: "c65123571", img: "1760470994682-12e03d493c9e", num: "I", c: "#d9d4c4" },
    ovest: { n: "Le Terre dell’Ovest", s: "I regni tra la Dorsale del Drago e l’Oceano Aryth", cat: "c65123574", img: "1588278183316-7c7a88cc683d", num: "II", c: "#7f9bc0" },
    confini: { n: "Ai Confini del Mondo", s: "Le Marche, la Macchia, il Deserto e il mare", cat: "c65123580", img: "1708692376996-f8406520aec6", num: "III", c: "#b06a4f" },
    fili: { n: "Fili Sciolti", s: "Le Vie, le rovine, i sogni e i ricordi", cat: "c65123584", img: "1780359401257-a79bd717934b", num: "IV", c: "#8c79b8" }
  };
  /* sezioni fuori dal gioco: foto e riga */
  var OFF = {
    "65097464": ["1580656449548-a2278870021d", "Annunci, eventi e assenze."],
    "65097465": ["1600960144142-82fae1c3a471", "Siediti vicino al fuoco e presentati."],
    "65097466": ["1763274939140-77d7bdf1e3a3", "Ponti verso gli altri forum."],
    "65123565": ["1465929639680-64ee080eb3ed", "Il mondo, le regole, il Potere: da leggere prima del primo filo."],
    "65123566": ["1596492454817-f8796b4bb764", "Ogni personaggio è un filo del Disegno."],
    "65123567": ["1578531500970-6326bbc991bf", "Fili già intessuti, pronti per il gioco."],
    "65123568": ["1757596360798-b12a2055bb45", "Schede in attesa del sigillo dello staff."],
    "65123569": ["1601658996129-431877c1d0e5", "Un volto per ogni personaggio."],
    "65123570": ["1585205933536-c853bc32787b", "Legami, famiglie, rivali e vecchi debiti."],
    "65123588": ["1652862730477-782a6dcb2385", "Fuori dal personaggio, davanti a un boccale."],
    "65123589": ["1791909867713-aa7ec3149960", "Giochi, sondaggi e contest."],
    "65123590": ["1762627105132-f6ed848a23bf", "Le cronache concluse, nella biblioteca della Torre."]
  };
  var SHEETS = {}; SHEETS[S.approvate] = "approvata"; SHEETS[S.revisione] = "revisione"; SHEETS[S.schedario] = "revisione";
  var CERCASI = [S.cercasi];
  /* le sette Ajah (e la nera, che non esiste) */
  var HOUSES = {
    azzurra: { n: "Azzurra", m: "Le cause giuste", v: "Giustizia e politica: le Azzurre si muovono per il mondo e scelgono da che parte stare.", c: "#4f7fc4" },
    rossa: { n: "Rossa", m: "La caccia", v: "Trovare e domare gli uomini che incanalano, prima che impazziscano. Nessuna Rossa ha un Custode.", c: "#b3393a" },
    verde: { n: "Verde", m: "La battaglia", v: "L’Ajah delle Battaglie: pronte per l’Ultima Battaglia, con più Custodi di chiunque.", c: "#4f8f55" },
    gialla: { n: "Gialla", m: "La Guarigione", v: "Guarire è la loro arte, e chi non la rispetta non le capisce.", c: "#c9a227" },
    bianca: { n: "Bianca", m: "La verità", v: "Logica e filosofia, lontane dal mondo. La ragione prima di tutto.", c: "#e8e6e0" },
    grigia: { n: "Grigia", m: "La pace", v: "Mediatrici e giuriste: dove c’è un trattato da firmare, c’è una Grigia.", c: "#8e9196" },
    marrone: { n: "Marrone", m: "La conoscenza", v: "Archivi, storie, libri dimenticati: la memoria della Torre.", c: "#8a5d3b" }
  };
  I.S = S; I.PH = PH; I.PLACES = PLACES; I.AREAS = AREAS; I.OFF = OFF; I.SHEETS = SHEETS; I.CERCASI = CERCASI; I.HOUSES = HOUSES;
  I.YEARS = 1047; /* anni tra la data reale e quella di gioco: il 2026 e' il 979 NE */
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
      if (arguments.length < 2) return JSON.parse(localStorage.getItem("rdt:" + k) || "null");
      if (v == null) localStorage.removeItem("rdt:" + k);
      else localStorage.setItem("rdt:" + k, JSON.stringify(v));
    } catch (e) { return null; }
  }
  function ss(k, v) {
    try {
      if (arguments.length < 2) return JSON.parse(sessionStorage.getItem("rdt:" + k) || "null");
      if (v == null) sessionStorage.removeItem("rdt:" + k);
      else sessionStorage.setItem("rdt:" + k, JSON.stringify(v));
    } catch (e) { return null; }
  }
  function param(k, url) {
    var m = String(url || location.search).match(new RegExp("[?&]" + k + "=([^&#]*)", "i"));
    return m ? decodeURIComponent(m[1]) : "";
  }
  function safe(fn, name) {
    try { fn(); } catch (e) { if (window.console) console.warn("[La Ruota del Tempo] " + (name || "") + ":", e); }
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
    var k = fold(v).replace(/^ajah\s+/, "").split(/[\s,(]/)[0];
    return HOUSES[k] ? k : "";
  }
  function roman(n) {
    var r = "", v = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
    v.forEach(function (p) { while (n >= p[0]) { r += p[1]; n -= p[0]; } });
    return r;
  }

  /* data di gioco: giorno e mese reali, anno della Nuova Era (il 2026 e' il 979 NE) */
  var MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  var GIORNI = ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"];
  function icDate() {
    var n = new Date(), y = n.getFullYear() - I.YEARS;
    if (I.YEAR) y = +I.YEAR;
    var t = new Date(n.getTime());
    return { d: t, day: GIORNI[t.getDay()], n: t.getDate(), m: MESI[t.getMonth()], y: y, ne: y + " NE" };
  }
  /* le feste dell'anno (date vicine a quelle reali di solstizi ed equinozi) */
  var FEASTS = [[2, 20, "Bel Tine", "la festa della primavera: falò, balli e l’Albero di Maggio"], [5, 21, "Sunday", "il giorno più lungo, a metà dell’estate"], [8, 22, "la Festa del Raccolto", "il raccolto nei granai, i primi fuochi d’autunno"], [11, 21, "la Festa delle Luci", "due giorni di lumi accesi a ogni finestra, tra la fine e l’inizio dell’anno"]];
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
    if (fr < 0.03 || fr > 0.97) return '<svg class="rdt-moon" viewBox="-12 -12 24 24" width="' + s + '" height="' + s + '"><circle r="10" class="mo-dark"/></svg>';
    return '<svg class="rdt-moon" viewBox="-12 -12 24 24" width="' + s + '" height="' + s + '"><circle r="10" class="mo-dark"/><path class="mo-lit" d="M0,-10 A10,10 0 0 ' + sweep1 + ' 0,10 A' + rx + ",10 0 0 " + sweep2 + ' 0,-10Z"/></svg>';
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
    wheel: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.2"/><path d="M12 3.5v6.3M12 14.2v6.3M4.6 7.75l5.45 3.15M13.95 13.1l5.45 3.15M4.6 16.25l5.45-3.15M13.95 10.9l5.45-3.15"/>',
    serpent: '<path d="M18.5 8.5A7.5 7.5 0 1 1 12 4.5"/><path d="M12 4.5c1.4-.6 3.2-.4 4.2.6l-1.2 1.5 2.6.4"/><circle cx="15.2" cy="5.4" r=".5"/>',
    tower: '<path d="M8.5 21l1-14h5l1 14M7.5 21h9M9.5 7l2.5-4 2.5 4M10.2 11.5h3.6M10 15.5h4"/>',
    spear: '<path d="M5 19L17.5 6.5M17.5 6.5l1.8-3.3-3.3 1.8zM7.5 13.5l3 3M4 20l1-1"/>',
    weave: '<path d="M3 8c3 0 3 8 6 8s3-8 6-8 3 8 6 8M3 16c3 0 3-8 6-8s3 8 6 8 3-8 6-8"/>',
    symbol: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5c-3 2.2-3 6.3 0 8.5s3 6.3 0 8.5"/>',
    dragon: '<path d="M4 15c2-1 3-4 6-4 2 0 3 1.5 5 1.5 2.5 0 3.5-2 5-4-1 4-3 7-6.5 7.5-2.5.4-3.5-1-5.5-.5C6.5 16 5.5 17.5 4 19z"/><path d="M15 8l1.5-3 1 2.5"/>',
    die: '<path d="M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4z"/><path d="M4 7.4l8 4.6 8-4.6M12 12v9.2"/>',
    sword2: '<path d="M12 2.5v13.5M9 16h6M12 16v4.5M10.5 21h3"/><path d="M10.5 4.5L12 2.5l1.5 2"/>'
  };
  function ico(n, s, cls) {
    return '<svg class="rdt-ico' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" width="' + (s || 18) + '" height="' + (s || 18) + '" aria-hidden="true">' + (ICO[n] || ICO.star) + "</svg>";
  }

  /* fotografie magiche: si muovono piano, sempre in bianco e nero */
  function photo(src, cls, alt, extra) {
    if (!src) return "";
    var big = /rdt-(sh|th|front)-ph/.test(cls || ""), url = /^\d{9,}-/.test(src) ? PH(src, big ? 1600 : /portrait|mood/.test(cls || "") ? 600 : 900) : src;
    return '<figure class="rdt-photo' + (cls ? " " + cls : "") + '"' + (extra || "") + '><img src="' + esc(url) + '" alt="' + esc(alt || "") + '" loading="' + (big ? "eager" : "lazy") + '" decoding="async" referrerpolicy="no-referrer"><i class="rdt-grain" aria-hidden="true"></i></figure>';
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
        .replace(/\[size=(\d)\]([\s\S]*?)\[\/size\]/gi, '<span class="rdt-sz$1">$2</span>')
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
    soprannome: "alias", alias: "alias", nazione: "nazione", origine: "nazione", provenienza: "nazione", patria: "nazione",
    ruolo: "ruolo", ajah: "ajah", classe: "classe", "classe di prestigio": "prestigio", prestigio: "prestigio",
    occupazione: "occupazione", lavoro: "occupazione", mestiere: "occupazione",
    eta: "eta", "data di nascita": "nascita", nascita: "nascita", residenza: "residenza", "vive a": "residenza",
    incanala: "incanala", incanalatore: "incanala", incanalatrice: "incanala", "sa incanalare": "incanala",
    potere: "potere", "forza nel potere": "potere", affinita: "affinita", talenti: "talenti", "talenti del potere": "talenti",
    flussi: "flussi", "flussi conosciuti": "flussi", doni: "doni", dono: "doni", "dono raro": "doni", blocco: "blocco",
    legame: "legame", "legato a": "legame", custode: "legame", "custode di": "legame",
    clan: "clan", societa: "societa", setta: "societa", casata: "casata", famiglia: "casata",
    livello: "livello", pf: "pf", "punti ferita": "pf", difesa: "difesa", reputazione: "reputazione",
    forza: "forza", destrezza: "destrezza", costituzione: "costituzione", intelligenza: "intelligenza", saggezza: "saggezza", carisma: "carisma",
    abilita: "abilita", competenze: "abilita", doti: "doti", armi: "armi",
    citazione: "citazione", motto: "citazione", volto: "volto", prestavolto: "volto", "interpretato da": "player", giocatore: "player",
    moodboard: "moodboard", galleria: "moodboard", immagini: "moodboard", inventario: "inventario", borsellino: "borsellino", denaro: "borsellino",
    stato: "stato", morte: "morte", "data di morte": "morte", animale: "animale", cavallo: "animale"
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
  var AB = [["forza", "FOR", "Forza"], ["destrezza", "DES", "Destrezza"], ["costituzione", "COS", "Costituzione"], ["intelligenza", "INT", "Intelligenza"], ["saggezza", "SAG", "Saggezza"], ["carisma", "CAR", "Carisma"]];
  function num(v) { var m = String(v || "").match(/-?\d+/); return m ? +m[0] : null; }
  function modOf(v) { var n = num(v); return n == null ? null : Math.floor((n - 10) / 2); }
  function sgn(n) { return n == null ? "—" : (n >= 0 ? "+" : "−") + Math.abs(n); }
  function profOf(lv) { var n = num(lv); return n == null ? null : Math.floor(Math.max(1, n) / 2); }
  function corrTier() { return ""; }
  /* livello -> come lo vede il mondo */
  function levelYear(lv) {
    var n = num(lv);
    if (n == null) return "";
    return n < 4 ? "Alle prime armi" : n < 8 ? "Esperto" : n < 12 ? "Veterano" : n < 16 ? "Maestro" : "Leggenda";
  }
  /* chi incanala */
  function channels(c) {
    var v = fold(c.incanala || "");
    if (/^(si|s)\b|sì|yes/.test(v)) return true;
    if (c.affinita || c.flussi || c.potere) return true;
    return /aes sedai|ammess|noviz|selvatic|iniziat|cercavent/.test(fold((c.ruolo || "") + " " + (c.classe || "") + " " + (c.prestigio || "")));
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
          if (!c.nome && !c.nazione && !c.ritratto) return null;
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
    var bits = [], r = fold(c.ruolo), H = HOUSES[houseKey(c.ajah)];
    if (c.alias) bits.push("“" + c.alias + "”");
    if (/aes sedai/.test(r) && H) bits.push("Aes Sedai dell’Ajah " + H.n);
    else if (c.ruolo) bits.push(c.ruolo);
    else if (c.occupazione) bits.push(c.occupazione);
    if (c.nazione) bits.push(c.nazione);
    return bits.join(" · ");
  }
  function statusLabel(s) {
    return { approvata: "Approvata", png: "PNG", cimitero: "Cimitero", revisione: "In revisione" }[s] || "";
  }

  I.d = { channels: channels, bb: bb, bbNode: bbNode, parseSheet: parseSheet, AB: AB, num: num, modOf: modOf, sgn: sgn, profOf: profOf, corrTier: corrTier, levelYear: levelYear, index: index, chars: chars, mine: mine, byT: byT, byName: byName, current: current, setCurrent: setCurrent, subOf: subOf, statusLabel: statusLabel };

  /* ---------- nomi e mappa dei luoghi ---------- */
  var NAMES = {
    "65123571": "La Torre Bianca", "65123572": "L’Isola di Tar Valon", "65123573": "Il Monte del Drago",
    "65123574": "Andor", "65123575": "Cairhien", "65123576": "Tear e Illian", "65123577": "Amadicia e Ghealdan", "65123578": "Altara e Murandy", "65123579": "Arad Doman e Tarabon",
    "65123580": "Le Marche di Confine", "65123581": "La Macchia", "65123582": "Il Deserto Aiel", "65123583": "Il Mare delle Tempeste",
    "65123584": "Le Vie e gli stedding", "65123585": "Rovine e luoghi d’Ombra", "65123586": "Tel’aran’rhiod", "65123587": "Ricordi",
    "65097464": "Bacheca", "65097465": "Presentazioni", "65097466": "Alleanze", "65123565": "Il Disegno", "65123566": "Il Registro dei Fili",
    "65123567": "Schede approvate", "65123568": "Schede in revisione", "65123569": "Prestavolti", "65123570": "Richieste e legami",
    "65123588": "Chiacchiere", "65123589": "Giochi e contest", "65123590": "Le Cronache concluse"
  };
  var TREE = {
    torre: [["65123571", []], ["65123572", []], ["65123573", []]],
    ovest: [["65123574", []], ["65123575", []], ["65123576", []], ["65123577", []], ["65123578", []], ["65123579", []]],
    confini: [["65123580", []], ["65123581", []], ["65123582", []], ["65123583", []]],
    fili: [["65123584", []], ["65123585", []], ["65123586", []], ["65123587", []]]
  };
  var PARENT = {};
  Object.keys(TREE).forEach(function (a) { TREE[a].forEach(function (p) { p[1].forEach(function (s) { PARENT[s] = p[0]; }); }); });
  [S.approvate, S.revisione].forEach(function (s) { PARENT[s] = S.schedario; });
  I.NAMES = NAMES; I.TREE = TREE; I.PARENT = PARENT;
  /* le pagine del compendio (discussioni nel Disegno) */
  I.COMP = I.COMP || {};
  var COMPS = [["flussi", "I flussi", "weave"], ["talenti", "Talenti e doni", "flame"], ["classi", "Le classi", "sword2"], ["origini", "Popoli e origini", "map"], ["ombra", "L’Ombra", "skull"], ["mercato", "Il mercato", "coin"]];
  function compHref(k) { return I.COMP[k] ? "/?t=" + I.COMP[k] : "/?f=" + S.manuale; }
  I.compHref = compHref;

  /* ---------- tema: Notte (le lanterne di Tar Valon) e Luce (il marmo della Torre) ---------- */
  function isLumos() { return H.classList.contains("rdt-luce"); }
  function setTheme(lumos, ev) {
    var go = function () {
      H.classList.toggle("rdt-luce", lumos);
      H.classList.toggle("rdt-notte", !lumos);
      ls("theme", lumos ? "luce" : "notte");
      qa(".rdt-theme").forEach(function (b) {
        b.setAttribute("aria-pressed", String(lumos));
        var l = q("b", b);
        if (l) l.textContent = lumos ? "Notte" : "Luce";
        b.title = lumos ? "Notte: le lanterne di Tar Valon" : "Luce: il marmo della Torre";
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
    return '<button type="button" class="rdt-theme" aria-pressed="' + l + '" title="' + (l ? "Notte: le lanterne di Tar Valon" : "Luce: il marmo della Torre") + '">' + ico("symbol", 16, "rdt-sym") + "<b>" + (l ? "Notte" : "Luce") + "</b></button>";
  }
  d.addEventListener("click", function (e) {
    var b = e.target.closest(".rdt-theme");
    if (b) setTheme(!isLumos(), e);
  });

  /* ---------- il cielo sopra Tar Valon (Open-Meteo: il tempo vero di un'isola sul Danubio) ---------- */
  var WMO = { 0: "sereno", 1: "quasi sereno", 2: "nuvole sparse", 3: "coperto", 45: "nebbia sull’Erinin", 48: "nebbia gelata", 51: "pioviggine", 53: "pioviggine", 55: "pioviggine fitta", 56: "pioviggine gelata", 57: "pioviggine gelata", 61: "pioggia leggera", 63: "pioggia", 65: "pioggia forte", 66: "pioggia gelata", 67: "pioggia gelata", 71: "neve leggera", 73: "neve", 75: "neve fitta", 77: "nevischio", 80: "rovesci", 81: "rovesci", 82: "nubifragio", 85: "rovesci di neve", 86: "bufera di neve", 95: "temporale", 96: "temporale e grandine", 99: "temporale e grandine" };
  function weather() {
    var c = ss("wx");
    if (c && Date.now() - c.at < 20 * 60 * 1000) return Promise.resolve(c);
    return fetch("https://api.open-meteo.com/v1/forecast?latitude=47.52&longitude=19.05&current=temperature_2m,weather_code,wind_speed_10m&timezone=Europe%2FBudapest")
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var o = { at: Date.now(), t: Math.round(j.current.temperature_2m), w: WMO[j.current.weather_code] || "", v: Math.round(j.current.wind_speed_10m) };
        ss("wx", o);
        return o;
      });
  }

  /* ---------- la testata ---------- */
  /* la Ruota: sette raggi, uno per Era */
  function wheelSvg(cls) {
    var spokes = "", ticks = "";
    for (var i = 0; i < 7; i++) {
      var a = (i / 7) * Math.PI * 2 - Math.PI / 2, x = Math.cos(a), y = Math.sin(a);
      spokes += '<path d="M' + (x * 17).toFixed(2) + " " + (y * 17).toFixed(2) + "L" + (x * 86).toFixed(2) + " " + (y * 86).toFixed(2) + '"/>';
      ticks += '<circle cx="' + (x * 94).toFixed(2) + '" cy="' + (y * 94).toFixed(2) + '" r="3"/>';
    }
    return '<svg class="rdt-wheel' + (cls ? " " + cls : "") + '" viewBox="-100 -100 200 200" aria-hidden="true"><g class="rw-turn"><circle r="86" class="rw-rim"/><circle r="94" class="rw-out"/><circle r="17" class="rw-hub"/><circle r="6" class="rw-axle"/>' + spokes + ticks + "</g></svg>";
  }
  /* la stola dell'Amyrlin: sette strisce, una per Ajah */
  function stole(cls) {
    return '<span class="rdt-stole' + (cls ? " " + cls : "") + '" aria-hidden="true">' + Object.keys(HOUSES).map(function (k) { return '<i style="--c:' + HOUSES[k].c + '"></i>'; }).join("") + "</span>";
  }
  function navHtml() {
    var comp = COMPS.map(function (c) { return '<a href="' + compHref(c[0]) + '">' + ico(c[2], 15) + "<span>" + c[1] + "</span></a>"; }).join("");
    var map = Object.keys(TREE).map(function (a) {
      var A = AREAS[a];
      return '<div class="rdt-mm-col" style="--ac:' + A.c + '"><a class="rdt-mm-area" href="/?f=' + TREE[a][0][0] + '"><small>' + A.num + "</small>" + esc(A.n) + "</a>" +
        TREE[a].map(function (p) {
          return '<a class="rdt-mm-sec" href="/?f=' + p[0] + '">' + esc(NAMES[p[0]]) + "</a>" + p[1].map(function (s) { return '<a class="rdt-mm-sub" href="/?f=' + s + '">' + esc(NAMES[s]) + "</a>"; }).join("");
        }).join("") + "</div>";
    }).join("");
    return '<nav class="rdt-nav" aria-label="Sezioni">' +
      '<a href="/?f=' + S.bacheca + '">Bacheca</a><a href="/?f=' + S.manuale + '">Il Disegno</a><a href="/?f=' + S.schedario + '">Il Registro</a><a href="/?f=' + S.cercasi + '">Legami</a>' +
      '<div class="rdt-dd"><button type="button" aria-expanded="false">Compendio' + ico("chev", 12) + '</button><div class="rdt-dd-panel rdt-comp-menu">' + comp + "</div></div>" +
      '<div class="rdt-dd rdt-dd-map"><button type="button" aria-expanded="false">Le Terre' + ico("chev", 12) + '</button><div class="rdt-dd-panel rdt-mm">' + map + "</div></div>" +
      '<span class="rdt-nav-sp"></span>' +
      '<form class="rdt-find" action="/" method="get" role="search"><input type="hidden" name="act" value="Search"><input type="hidden" name="f" value="all"><input type="search" name="q" placeholder="Cerca nel Disegno…" aria-label="Cerca">' + ico("search", 15) + "</form>" +
      themeBtn() + "</nav>";
  }
  function masthead() {
    if (q("#rdt-mast")) return;
    var home = d.body.id === "board", t = icDate(), mo = moon(t.d);
    var m = el("header", "rdt-mast" + (home ? " is-home" : ""));
    m.id = "rdt-mast";
    m.innerHTML =
      '<div class="rdt-mast-top"><span>' + esc(season(t.d)) + " del " + t.ne + '</span><span class="rdt-mast-mid">Terza Era · Nuova Primavera</span><span data-rdt-clock>Tar Valon</span></div>' +
      '<div class="rdt-mast-head"><span class="rdt-ear rdt-ear-l"><b>Tar Valon</b><i>' + (isLumos() ? "il marmo al sole" : "le lanterne sull’Erinin") + "</i></span>" +
      '<a class="rdt-mast-title" href="/">' + wheelSvg("rdt-mast-wheel") + '<span>La Ruota del Tempo</span><small>Gioco di ruolo</small></a>' +
      '<span class="rdt-ear rdt-ear-r"><b>' + esc(term(t.d)) + "</b><i>" + t.ne + "</i></span></div>" +
      stole("rdt-mast-stole") +
      '<p class="rdt-mast-tag">Le Ere passano, la Ruota resta · gioco di ruolo per forum · personaggi originali</p>' +
      '<div class="rdt-mast-date"><span class="rdt-md-day">' + t.day + " " + t.n + " " + t.m + " " + t.ne + "</span>" +
      '<span class="rdt-md-moon">' + moonSvg(mo.frac, 16) + mo.name + (mo.full > 0 && mo.full < 15 ? " · piena tra " + mo.full + (mo.full === 1 ? " giorno" : " giorni") : "") + "</span>" +
      '<span class="rdt-md-wx" data-rdt-wx>Tar Valon: il vento porta notizie…</span></div>' + navHtml();
    var c = q(".container");
    if (!c) return;
    var after = q("#ffHtmlLogoEnd", c);
    if (after) after.parentNode.insertBefore(m, after.nextSibling);
    else c.insertBefore(m, c.firstChild);
    weather().then(function (w) {
      qa("[data-rdt-wx]").forEach(function (x) { x.textContent = "Tar Valon: " + w.t + "°, " + w.w + (w.v ? " · vento " + w.v + " km/h" : ""); });
    }).catch(function () { qa("[data-rdt-wx]").forEach(function (x) { x.textContent = "Tar Valon: nebbia sull’Erinin"; }); });
    /* barra compatta quando la testata esce dallo schermo */
    var mini = el("div", "rdt-mini", '<a class="rdt-mini-t" href="/">' + ico("wheel", 18) + "La Ruota del Tempo</a>" + navHtml().replace('class="rdt-nav"', 'class="rdt-nav rdt-nav-mini"'));
    d.body.appendChild(mini);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { H.classList.toggle("rdt-stuck", !en[0].isIntersecting); }, { rootMargin: "-40px 0px 0px 0px" }).observe(q(".rdt-mast-date", m));
    }
  }
  /* menu a tendina della testata */
  d.addEventListener("click", function (e) {
    var b = e.target.closest(".rdt-dd > button");
    qa(".rdt-dd.on").forEach(function (x) { if (!b || x !== b.parentNode) { x.classList.remove("on"); q("button", x).setAttribute("aria-expanded", "false"); } });
    if (b) {
      var on = b.parentNode.classList.toggle("on");
      b.setAttribute("aria-expanded", String(on));
    }
  });
  d.addEventListener("keydown", function (e) {
    if (e.key === "Escape") qa(".rdt-dd.on").forEach(function (x) { x.classList.remove("on"); });
  });

  /* ---------- briciole, piede di pagina ---------- */
  var QUOTES = [
    ["Un filo tirato storto si vede solo quando l’arazzo è finito.", "massima della Torre"],
    ["Chi corre nel Deserto senza acqua corre una volta sola.", "detto Aiel"],
    ["A Cairhien anche il silenzio è una mossa.", "proverbio di Cairhien"],
    ["La spada pesa meno del giuramento che la porta.", "detto delle Marche di Confine"],
    ["Il vento non chiede il permesso alla vela.", "detto del Popolo del Mare"],
    ["Una pecora smarrita torna a casa. Un uomo dei Fiumi Gemelli, se ha deciso, no.", "proverbio di Emond’s Field"],
    ["Le Ere passano, la Ruota resta.", "inciso sulla porta della biblioteca della Torre"]
  ];
  function footer() {
    if (q(".rdt-colophon")) return;
    var qt = QUOTES[new Date().getDate() % QUOTES.length];
    var f = el("footer", "rdt-colophon",
      stole("rdt-col-stole") + '<div class="rdt-col-q"><q>' + esc(qt[0]) + "</q><cite>" + esc(qt[1]) + "</cite></div>" +
      '<div class="rdt-col-grid"><div><b class="rdt-bl">' + wheelSvg("rdt-col-wheel") + 'La Ruota del Tempo</b><p>Gioco di ruolo per forum nel mondo della Ruota del Tempo, anno 979 della Nuova Era. Personaggi originali, il canone sullo sfondo.</p></div>' +
      '<div><h4>Il gioco</h4><a href="/?f=' + S.manuale + '">Il Disegno</a><a href="/?f=' + S.schedario + '">Il Registro dei Fili</a><a href="/?f=' + S.cercasi + '">Richieste e legami</a><a href="/?f=' + S.bacheca + '">Bacheca</a></div>' +
      '<div><h4>Il compendio</h4>' + COMPS.map(function (c) { return '<a href="' + compHref(c[0]) + '">' + c[1] + "</a>"; }).join("") + "</div>" +
      '<div><h4>Crediti</h4><p>Sistema: <i>La Ruota del Tempo, gioco di ruolo</i> (d20, Wizards of the Coast, 2001), semplificato e riscritto per il forum. La Ruota del Tempo è un’opera di Robert Jordan: questo è un gioco amatoriale senza scopo di lucro. Foto dei luoghi: Unsplash. Skin e codice: Skylark.</p></div></div>' +
      '<p class="rdt-col-end">La Ruota gira come vuole la Ruota · ' + themeBtn() + "</p>");
    var foot = q("body > .footer") || q(".footer");
    if (foot) foot.parentNode.insertBefore(f, foot);
    else d.body.appendChild(f);
  }

  /* ---------- la barra di ForumFree in alto: solo ripulita ---------- */
  function menubar() {
    var mw = q("body > .Fixed > .menuwrap, body > div > .menuwrap");
    if (!mw || mw.getAttribute("data-rdt")) return;
    mw.setAttribute("data-rdt", "1");
    var t = icDate();
    var lab = el("div", "rdt-mb-date", '<span>' + ico("quill", 13) + t.n + " " + t.m + " " + t.y + "</span>");
    mw.insertBefore(lab, mw.firstChild);
  }

  I.l = { masthead: masthead, footer: footer, menubar: menubar, setTheme: setTheme, isLumos: isLumos, navHtml: navHtml, COMPS: COMPS, weather: weather };

  /* ---------- homepage ---------- */
  function homeCfg() {
    var box = q("#rdt-home-cfg");
    var get = function (sel) { return box ? qa(sel, box) : []; };
    return {
      owls: get("[data-news], [data-owl]").map(function (e) { return { date: e.getAttribute("data-date") || "", title: e.getAttribute("data-title") || "", href: e.getAttribute("data-href") || "", text: e.innerHTML.trim() }; }),
      events: get("[data-event]").map(function (e) { return { date: e.getAttribute("data-event") || "", title: e.getAttribute("data-title") || "", href: e.getAttribute("data-href") || "", text: e.innerHTML.trim() }; }),
      head: (function () { var e = get("[data-head]")[0]; return e ? { kicker: e.getAttribute("data-kicker") || "Le voci di Tar Valon", title: e.getAttribute("data-title") || "", href: e.getAttribute("data-href") || "", img: e.getAttribute("data-img") || "", text: e.innerHTML.trim() } : null; })(),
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
  function box(cls, kicker, title, icon, body, foot) {
    return '<section class="rdt-box ' + cls + '"><header class="rdt-box-h"><span class="rdt-box-ico">' + ico(icon, 20) + '</span><div><small>' + kicker + "</small><h2>" + title + "</h2></div></header>" +
      '<div class="rdt-box-b">' + body + "</div>" + (foot ? '<footer class="rdt-box-f">' + foot + "</footer>" : "") + "</section>";
  }
  function homeTrio(cfg) {
    var owls = cfg.owls.length ? cfg.owls.map(function (o, i) {
      return '<article class="rdt-owl"><span class="rdt-owl-n">' + roman(i + 1) + "</span><div><time>" + esc(o.date) + "</time><h3>" + (o.href ? '<a href="' + esc(o.href) + '">' + esc(o.title) + "</a>" : esc(o.title)) + "</h3><p>" + o.text + "</p></div></article>";
    }).join("") : '<p class="rdt-empty">Nessun messaggio dalla Torre, per ora.</p>';
    var recent = recentRows().slice(0, 9).map(function (r) {
      return '<li class="rdt-act' + (r.game ? " is-game" : "") + '"><a class="rdt-act-t" href="' + esc(r.href) + '">' + esc(r.topic) + '</a><span class="rdt-act-m"><a href="' + esc(r.secHref) + '">' + esc(r.sec) + "</a> · " + esc(r.who) + "</span><time>" + esc(r.when) + "</time></li>";
    }).join("");
    var trio = el("div", "rdt-trio");
    trio.innerHTML =
      box("rdt-box-owl", "Dal Consiglio della Torre", "Avvisi", "tower", owls, '<a href="/?f=' + S.bacheca + '">Tutti gli avvisi in Bacheca ' + ico("arrow", 13) + "</a>") +
      box("rdt-box-fire", "Alla Benedizione della Regina", "La locanda", "fire", '<div class="rdt-tag-slot"><p class="rdt-empty">La sala è vuota: la tagboard non è attiva.</p></div>', '<span class="rdt-fire-hint">Siediti al bancone e di’ la tua.</span>') +
      box("rdt-box-act", "Dalle sezioni", "Ultime attività", "weave", recent ? '<ol class="rdt-acts">' + recent + "</ol>" : '<p class="rdt-empty">Nessuna attività recente.</p>', '<a href="/?act=Search&CODE=getactive">Discussioni attive ' + ico("arrow", 13) + "</a>");
    var tag = q(".container div.tag") || q("div.tag");
    if (tag) {
      var slot = q(".rdt-tag-slot", trio);
      slot.innerHTML = "";
      slot.appendChild(tag);
      var ta = q("textarea, input[type=text]", tag);
      if (ta) ta.setAttribute("placeholder", "Di’ qualcosa alla sala…");
      var ol = q("#tagObject", tag);
      var dress = function () {
        if (!ol) return;
        var me = myId();
        qa(":scope > li", ol).forEach(function (li) {
          if (li.getAttribute("data-rdt")) return;
          li.setAttribute("data-rdt", "1");
          var nick = q(".nickname, a[class*=user]", li), mid = nick ? (nick.className.match(/user(\d+)/) || [])[1] : "";
          if (mid && mid === me) li.classList.add("is-me");
        });
      };
      dress();
      if (ol) new MutationObserver(dress).observe(ol, { childList: true });
    }
    return trio;
  }
  /* la testata della homepage: la Ruota sopra il Monte del Drago, le voci e l'almanacco */
  function homeHero(cfg) {
    var h = cfg.head || { kicker: "Le voci di Tar Valon", title: "La Ruota gira", href: "", img: "", text: "" };
    var t = icDate(), mo = moon(t.d), f = nextFeast(t.d), ev = cfg.events[0];
    var evD = ev ? String(ev.date).split("-") : null, evDays = evD && evD.length === 3 ? Math.round((new Date(+evD[0], +evD[1] - 1, +evD[2]) - new Date(t.d.getFullYear(), t.d.getMonth(), t.d.getDate())) / 864e5) : null;
    var s = el("section", "rdt-hero");
    s.innerHTML = photo(h.img || "1581888517319-570283943d82", "rdt-front-ph rdt-hero-ph", "") + '<div class="rdt-hero-veil" aria-hidden="true"></div>' + wheelSvg("rdt-hero-wheel") +
      '<div class="rdt-hero-in"><article class="rdt-hero-main"><small class="rdt-kicker">' + esc(h.kicker) + "</small><h2>" + (h.href ? '<a href="' + esc(h.href) + '">' + esc(h.title) + "</a>" : esc(h.title)) + '</h2><div class="rdt-hero-lede">' + h.text + "</div>" +
      (h.href ? '<a class="rdt-btn" href="' + esc(h.href) + '">' + ico("weave", 15) + "Segui il filo</a>" : "") + "</article>" +
      '<aside class="rdt-alm"><small class="rdt-kicker">L’almanacco</small><p class="rdt-alm-day">' + esc(t.day) + " <b>" + t.n + " " + esc(t.m) + "</b> " + esc(t.ne) + "</p>" +
      '<dl><div><dt>' + ico("moon", 15) + "Luna</dt><dd>" + moonSvg(mo.frac, 14) + esc(mo.name) + "</dd></div>" +
      "<div><dt>" + ico("tower", 15) + 'Tar Valon</dt><dd data-rdt-wx2>…</dd></div>' +
      "<div><dt>" + ico("flame", 15) + "Festa</dt><dd>" + (f ? (f.g === 0 ? "oggi è " : "") + esc(f.n) + (f.g ? " tra " + f.g + (f.g === 1 ? " giorno" : " giorni") : "") : "") + "</dd></div>" +
      (ev ? "<div><dt>" + ico("star", 15) + "Evento</dt><dd>" + (ev.href ? '<a href="' + esc(ev.href) + '">' + esc(ev.title) + "</a>" : esc(ev.title)) + (evDays != null && evDays > 0 ? " · tra " + evDays + (evDays === 1 ? " giorno" : " giorni") : evDays === 0 ? " · oggi" : "") + "</dd></div>" : "") +
      "</dl>" + (f ? '<p class="rdt-alm-note">' + esc(f.n.charAt(0).toUpperCase() + f.n.slice(1)) + ": " + esc(f.s) + ".</p>" : "") + "</aside></div>";
    weather().then(function (w) { qa("[data-rdt-wx2]", s).forEach(function (x) { x.textContent = w.t + "°, " + w.w; }); }).catch(function () { qa("[data-rdt-wx2]", s).forEach(function (x) { x.textContent = "nebbia sull’Erinin"; }); });
    return s;
  }
  /* chi tiene il filo: ruoli */
  function roleKey(c) {
    var r = fold((c.ruolo || "") + " " + (c.classe || "") + " " + (c.prestigio || "") + " " + (c.occupazione || ""));
    if (/aes sedai|ammess|noviz/.test(r)) return "torre";
    if (/custode/.test(r)) return "custodi";
    if (/aiel|algai|fanciull|sapient/.test(r + " " + fold(c.nazione))) return "aiel";
    if (/figli della luce|manto bianco|manti bianchi|inquisit/.test(r)) return "luce";
    if (/nobil|lord|lady|sommo signor|re |regina|principe|casata/.test(r + " ")) return "nobili";
    return "alt";
  }
  var ROLES = [["torre", "La Torre", "tower"], ["custodi", "Custodi", "sword2"], ["aiel", "Aiel", "spear"], ["luce", "Figli della Luce", "sun"], ["nobili", "Nobili", "crown"], ["alt", "Il popolo", "users"]];
  function homeAjah() {
    var s = el("section", "rdt-ajah");
    s.innerHTML = '<header class="rdt-sec-h"><small class="rdt-kicker">La stola dell’Amyrlin</small><h2>Le sette Ajah</h2><p>Sette colori, sette strade. Passa sopra a un colore per leggerne lo scopo.</p></header>' +
      '<div class="rdt-ajah-g">' + Object.keys(HOUSES).map(function (k, i) {
        var A = HOUSES[k];
        return '<article class="rdt-aj h-' + k + '" style="--c:' + A.c + ';--i:' + i + '" tabindex="0"><span class="rdt-aj-band" aria-hidden="true"></span><b class="rdt-aj-n" data-aj="' + k + '">·</b><h3>' + esc(A.n) + "</h3><small>" + esc(A.m) + "</small><p>" + esc(A.v) + "</p></article>";
      }).join("") + "</div>" +
      '<div class="rdt-census" data-rdt-census><p class="rdt-empty">Si contano i fili…</p></div>';
    I.d.chars().then(function (l) {
      var live = l.filter(function (c) { return c.status === "approvata" || c.status === "png"; });
      var by = {}, rb = {};
      live.forEach(function (c) { var k = houseKey(c.ajah); if (k) by[k] = (by[k] || 0) + 1; var r = roleKey(c); rb[r] = (rb[r] || 0) + 1; });
      qa("[data-aj]", s).forEach(function (b) { var n = by[b.getAttribute("data-aj")] || 0; b.textContent = n; b.title = n + (n === 1 ? " personaggio" : " personaggi"); });
      var chan = live.filter(function (c) { return channels(c); }).length;
      q("[data-rdt-census]", s).innerHTML = '<p class="rdt-cen-big"><b>' + live.length + "</b> fili nel Disegno · <b>" + chan + "</b> sanno toccare la Fonte</p>" +
        '<dl class="rdt-cen">' + ROLES.map(function (r) { return "<div>" + ico(r[2], 18) + "<dt>" + r[1] + "</dt><dd>" + (rb[r[0]] || 0) + "</dd></div>"; }).join("") + "</dl>" +
        '<p class="rdt-cen-foot">' + l.filter(function (c) { return c.status === "revisione"; }).length + ' schede in revisione · <a href="/?f=' + S.schedario + '">Il Registro dei Fili</a></p>';
    });
    return s;
  }
  function homeMap() {
    var last = {};
    recentRows().forEach(function (r) { if (!last[r.f]) last[r.f] = r; });
    var s = el("section", "rdt-map");
    s.innerHTML = '<header class="rdt-sec-h"><small class="rdt-kicker">Dove si gioca</small><h2>Le Terre</h2><p>Scegli un luogo, entra, e scegli con chi.</p></header><div class="rdt-areas">' +
      Object.keys(TREE).map(function (a) {
        var A = AREAS[a];
        return '<article class="rdt-area rdt-area-' + a + '" style="--ac:' + A.c + '"><a class="rdt-area-ph" href="/?f=' + TREE[a][0][0] + '">' + photo(A.img, "", A.n) + '<span class="rdt-area-num">' + A.num + "</span></a>" +
          '<div class="rdt-area-b"><h3>' + esc(A.n) + "</h3><small>" + esc(A.s) + "</small><ul>" +
          TREE[a].map(function (p) {
            var r = last[p[0]];
            return '<li><a href="/?f=' + p[0] + '">' + esc(NAMES[p[0]]) + "</a>" + (r ? '<span class="rdt-area-last">' + esc(r.topic) + " · " + esc(r.when) + "</span>" : "") + "</li>";
          }).join("") + "</ul></div></article>";
      }).join("") + "</div>";
    return s;
  }
  function home() {
    if (d.body.id !== "board" || q(".rdt-trio")) return;
    var cfg = homeCfg(), c = q(".container"), mast = q("#rdt-mast");
    if (cfg.year) I.YEAR = cfg.year;
    var wrap = el("div", "rdt-home");
    wrap.appendChild(homeHero(cfg));
    wrap.appendChild(homeTrio(cfg));
    wrap.appendChild(homeAjah());
    wrap.appendChild(homeMap());
    if (mast && mast.nextSibling) c.insertBefore(wrap, mast.nextSibling);
    else c.insertBefore(wrap, c.firstChild);
    /* l'indice: le categorie di gioco sono gia' nelle Terre */
    var board = q(".board");
    if (board) {
      board.classList.add("rdt-index");
      var cats = qa(":scope > li.skin_tbl", board);
      var gameCats = Object.keys(AREAS).map(function (a) { return AREAS[a].cat; });
      cats.forEach(function (li) { if (gameCats.indexOf(li.id) > -1) li.classList.add("rdt-cat-game"); });
      var h = el("header", "rdt-sec-h rdt-index-h", '<small class="rdt-kicker">Fuori dal gioco</small><h2>La biblioteca della Torre</h2>');
      board.parentNode.insertBefore(h, board);
    }
    /* il riquadro HTML della homepage (configurazione) resta nascosto */
    var cfgBox = q("#rdt-home-cfg");
    if (cfgBox) { var tbl = cfgBox.closest("table"); if (tbl && !q(".board", tbl)) tbl.classList.add("rdt-hidden"); }
  }

  I.home = home;

  /* ---------- testata della sezione ---------- */
  var CERC_ICO = {}; CERC_ICO[S.platonici] = "friend"; CERC_ICO[S.romantici] = "heart"; CERC_ICO[S.famiglia] = "tree"; CERC_ICO[S.nemici] = "sword";
  function crumbs(f) {
    var out = [], p = PARENT[f];
    var a = areaOf(f);
    if (a) out.push('<a href="/?f=' + TREE[a][0][0] + '">' + esc(AREAS[a].n) + "</a>");
    if (p) out.push('<a href="/?f=' + p + '">' + esc(NAMES[p] || "") + "</a>");
    return out.join('<i class="rdt-cr-sep">✦</i>');
  }
  function secHead(f, name) {
    var game = isGame(f), pl = PLACES[f], off = OFF[f];
    var img = pl ? pl[1] : off ? off[0] : "", line = pl ? pl[2] : off ? off[1] : "";
    var h = el("header", "rdt-sh" + (game ? " is-game" : "") + (img ? " has-ph" : ""));
    h.innerHTML = (img ? photo(img, "rdt-sh-ph", name) : "") +
      '<div class="rdt-sh-t"><nav class="rdt-crumbs">' + (crumbs(f) || '<a href="/">La Ruota del Tempo</a>') + "</nav>" +
      "<h1>" + esc(name) + "</h1>" + '<p class="rdt-sh-desc" data-rdt-desc></p>' + (line ? '<p class="rdt-sh-line">' + esc(line) + "</p>" : "") + "</div>";
    api("/api.php?f=" + f).then(function (j) {
      var ds = j.info && j.info.desc;
      var p = q("[data-rdt-desc]", h);
      if (ds && p) p.innerHTML = esc(unHtml(ds));
    }).catch(function () {});
    return h;
  }
  /* ---------- il personaggio con cui si entra ---------- */
  function pgCard(c, extra) {
    return '<button type="button" class="rdt-pick-c" data-t="' + c.t + '">' + (c.ritratto ? photo(c.ritratto, "rdt-ph-portrait", c.nome) : '<span class="rdt-mono">' + esc(c.nome.charAt(0)) + "</span>") +
      "<b>" + esc(c.nome) + "</b><small>" + esc(subOf(c)) + "</small>" + (extra || "") + "</button>";
  }
  function entryBar(where) {
    if (!myId()) return;
    I.d.mine().then(function (list) {
      if (!list.length) return;
      var cur = I.d.current(), c = null;
      list.forEach(function (x) { if (x.t === cur) c = x; });
      if (!c && list.length === 1) { c = list[0]; I.d.setCurrent(c.t); }
      var bar = q(".rdt-entry") || el("div", "rdt-entry");
      var name = NAMES[fid()] || "questo luogo";
      bar.innerHTML = c
        ? '<span class="rdt-entry-ph">' + (c.ritratto ? photo(c.ritratto, "rdt-ph-portrait", c.nome) : "") + '</span><span class="rdt-entry-t"><small>Sei in ' + esc(name) + " come</small><b>" + esc(c.nome) + "</b></span>" + (list.length > 1 ? '<button type="button" class="rdt-btn rdt-btn-ghost" data-rdt-pick>Cambia personaggio</button>' : "")
        : '<span class="rdt-entry-t"><small>Sei in ' + esc(name) + "</small><b>Con chi entri?</b></span>" + '<button type="button" class="rdt-btn" data-rdt-pick>Scegli il personaggio</button>';
      if (!bar.parentNode) where.parentNode.insertBefore(bar, where.nextSibling);
      if (!c || (list.length > 1 && !ss("entered"))) picker(list, name);
    });
  }
  function picker(list, name) {
    if (q(".rdt-pick")) return;
    var m = el("div", "rdt-pick");
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    m.innerHTML = '<div class="rdt-pick-in"><button type="button" class="rdt-pick-x" aria-label="Chiudi">' + ico("x", 18) + '</button><small class="rdt-kicker">' + esc(name || "") + "</small><h2>Con chi entri?</h2><p>Il personaggio scelto firma i tuoi post di gioco finché non lo cambi.</p>" +
      '<div class="rdt-pick-list">' + list.map(function (c) { return pgCard(c, c.t === I.d.current() ? '<i class="rdt-pick-on">in gioco</i>' : ""); }).join("") + "</div></div>";
    d.body.appendChild(m);
    requestAnimationFrame(function () { m.classList.add("on"); });
    var close = function () { m.classList.remove("on"); setTimeout(function () { m.remove(); }, 250); };
    m.addEventListener("click", function (e) {
      var b = e.target.closest(".rdt-pick-c");
      if (b) {
        I.d.setCurrent(b.getAttribute("data-t"));
        close();
        entryBar(q(".rdt-sh") || q(".rdt-th") || q("#rdt-mast"));
        qa("textarea[name=Post]").forEach(function (ta) { stampPg(ta); });
        qa(".rdt-who").forEach(function (w) { w.remove(); });
        writeAs();
        return;
      }
      if (e.target === m || e.target.closest(".rdt-pick-x")) { ss("entered", "skip"); close(); }
    });
  }
  d.addEventListener("click", function (e) {
    if (e.target.closest("[data-rdt-pick]")) I.d.mine().then(function (l) { picker(l, NAMES[fid()] || ""); });
  });

  /* ---------- registro (il Registro dei Fili) e gallerie ---------- */
  function regCard(c) {
    var hk = houseKey(c.ajah);
    return '<a class="rdt-rc' + (hk ? " h-" + hk : "") + " st-" + c.status + '" href="/?t=' + c.t + '"' + (hk ? ' style="--c:' + HOUSES[hk].c + '"' : "") + ' data-n="' + esc(fold(c.nome + " " + c.alias + " " + c.player + " " + c.occupazione + " " + c.nazione)) + '" data-h="' + hk + '" data-s="' + c.status + '" data-r="' + esc(roleKey(c)) + '" data-m="' + (c.mid === myId() ? 1 : 0) + '">' +
      (c.ritratto ? photo(c.ritratto, "rdt-ph-portrait", c.nome) : '<span class="rdt-mono">' + esc((c.nome || "?").charAt(0)) + "</span>") +
      '<span class="rdt-rc-t"><b>' + esc(c.nome) + "</b><small>" + esc(subOf(c)) + "</small>" + (c.status !== "approvata" ? '<i class="rdt-chip">' + I.d.statusLabel(c.status) + "</i>" : "") + "</span></a>";
  }
  function registry(host, opts) {
    opts = opts || {};
    var r = el("section", "rdt-reg");
    r.innerHTML = '<header class="rdt-sec-h"><small class="rdt-kicker">' + esc(opts.kicker || "Ogni personaggio è un filo") + "</small><h2>" + esc(opts.title || "Il registro dei fili") + "</h2></header>" +
      (opts.filters === false ? "" : '<div class="rdt-reg-f"><input type="search" placeholder="Cerca un nome, un giocatore, una terra…" aria-label="Cerca nel registro">' +
        '<div class="rdt-chips" data-k="h"><button class="on" data-v="">Ogni Ajah</button>' + Object.keys(HOUSES).map(function (k) { return '<button data-v="' + k + '" style="--c:' + HOUSES[k].c + '">' + HOUSES[k].n + "</button>"; }).join("") + "</div>" +
        '<div class="rdt-chips" data-k="r"><button class="on" data-v="">Tutti</button>' + ROLES.map(function (x) { return '<button data-v="' + x[0] + '">' + x[1] + "</button>"; }).join("") + "</div>" +
        '<div class="rdt-chips" data-k="s"><button class="on" data-v="">Ogni stato</button><button data-v="approvata">Approvati</button><button data-v="revisione">In revisione</button>' + (myId() ? '<button data-v="mine">I miei</button>' : "") + "</div></div>") +
      '<div class="rdt-reg-g"><p class="rdt-empty">Si srotola il registro…</p></div>';
    host.appendChild(r);
    I.d.chars().then(function (l) {
      if (opts.sec) l = l.filter(function (c) { return c.sec === opts.sec; });
      l = l.slice().sort(function (a, b) { return a.nome.localeCompare(b.nome); });
      var g = q(".rdt-reg-g", r);
      g.innerHTML = l.length ? l.map(regCard).join("") : '<p class="rdt-empty">' + esc(opts.empty || "Il registro è ancora bianco.") + "</p>";
      var st = { h: "", r: "", s: "", n: "" };
      var apply = function () {
        qa(".rdt-rc", g).forEach(function (c) {
          var ok = (!st.h || c.getAttribute("data-h") === st.h) && (!st.r || c.getAttribute("data-r") === st.r) &&
            (!st.s || (st.s === "mine" ? c.getAttribute("data-m") === "1" : c.getAttribute("data-s") === st.s)) && (!st.n || c.getAttribute("data-n").indexOf(st.n) > -1);
          c.hidden = !ok;
        });
      };
      r.addEventListener("click", function (e) {
        var b = e.target.closest(".rdt-chips button");
        if (!b) return;
        var k = b.parentNode.getAttribute("data-k");
        qa("button", b.parentNode).forEach(function (x) { x.classList.toggle("on", x === b); });
        st[k] = b.getAttribute("data-v");
        apply();
      });
      var inp = q(".rdt-reg-f input", r);
      if (inp) inp.addEventListener("input", function () { st.n = fold(inp.value); apply(); });
    });
    return r;
  }
  function overview(host) {
    var o = el("aside", "rdt-ov");
    o.innerHTML = '<small class="rdt-kicker">Panoramica</small><h3>I fili in cifre</h3><p class="rdt-empty">Si contano i fili…</p>';
    host.appendChild(o);
    I.d.chars().then(function (l) {
      var cnt = function (f) { return l.filter(f).length; };
      var live = l.filter(function (c) { return c.status === "approvata"; });
      var aj = Object.keys(HOUSES).map(function (k) { return [HOUSES[k].n, live.filter(function (c) { return houseKey(c.ajah) === k; }).length, HOUSES[k].c]; });
      var lands = {};
      live.forEach(function (c) { var b = (c.nazione || "Non dichiarata").replace(/\s*\(.*$/, ""); lands[b] = (lands[b] || 0) + 1; });
      var newest = live.slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); }).slice(0, 4);
      var tot = Math.max(1, live.length);
      o.innerHTML = '<small class="rdt-kicker">Panoramica</small><h3>I fili in cifre</h3>' +
        '<div class="rdt-ov-big"><div><b>' + live.length + "</b><span>approvati</span></div><div><b>" + cnt(function (c) { return c.status === "revisione"; }) + "</b><span>in revisione</span></div><div><b>" + live.filter(function (c) { return channels(c); }).length + "</b><span>incanalano</span></div><div><b>" + live.filter(function (c) { return c.legame; }).length + "</b><span>con un legame</span></div></div>" +
        '<h4>Per Ajah</h4><ul class="rdt-bars">' + aj.map(function (h) { return '<li style="--c:' + h[2] + '"><span>' + h[0] + '</span><i style="--w:' + Math.round((h[1] / tot) * 100) + '%"></i><b>' + h[1] + "</b></li>"; }).join("") + "</ul>" +
        '<h4>Per ruolo</h4><ul class="rdt-bars">' + ROLES.map(function (r) { var n = live.filter(function (c) { return roleKey(c) === r[0]; }).length; return "<li><span>" + r[1] + '</span><i style="--w:' + Math.round((n / tot) * 100) + '%"></i><b>' + n + "</b></li>"; }).join("") + "</ul>" +
        '<h4>Per terra</h4><ul class="rdt-bars">' + Object.keys(lands).map(function (b) { return "<li><span>" + esc(b) + '</span><i style="--w:' + Math.round((lands[b] / tot) * 100) + '%"></i><b>' + lands[b] + "</b></li>"; }).join("") + "</ul>" +
        (newest.length ? '<h4>Ultimi sigilli</h4><ul class="rdt-ov-new">' + newest.map(function (c) { return '<li><a href="/?t=' + c.t + '">' + (c.ritratto ? photo(c.ritratto, "rdt-ph-portrait", c.nome) : "") + "<span><b>" + esc(c.nome) + "</b><small>" + esc(subOf(c)) + "</small></span></a></li>"; }).join("") + "</ul>" : "") +
        '<div class="rdt-ov-links"><a href="/?f=' + S.prestavolti + '">' + ico("mask", 15) + "Prestavolti</a>" + (I.MODELLO ? '<a href="/?t=' + I.MODELLO + '">' + ico("scroll", 15) + "Modello di scheda</a>" : "") + '<a href="/?act=Post&CODE=00&f=' + S.revisione + '">' + ico("quill", 15) + "Consegna una scheda</a></div>";
    });
    return o;
  }

  /* ---------- sottosezioni come cartoline ---------- */
  function subCards() {
    qa(".container > ul.board.List li[id^=f], .container > .board li[id^=f]").forEach(function (li) {
      if (li.getAttribute("data-rdt")) return;
      li.setAttribute("data-rdt", "1");
      var f = li.id.slice(1), pl = PLACES[f], off = OFF[f];
      var img = pl ? pl[1] : off ? off[0] : "";
      if (CERC_ICO[f]) li.insertAdjacentHTML("afterbegin", '<span class="rdt-sub-ico">' + ico(CERC_ICO[f], 34) + "</span>");
      else if (img) li.insertAdjacentHTML("afterbegin", photo(img, "rdt-sub-ph", NAMES[f] || ""));
      li.classList.add("rdt-sub");
    });
  }
  /* ---------- annunci di Cercasi come piccola pubblicita' ---------- */
  function classifieds() {
    var list = q(".forum ol.big_list");
    if (!list) return;
    list.classList.add("rdt-annunci");
    qa(":scope > li", list).forEach(function (li) {
      if (li.getAttribute("data-rdt-annuncio")) return;
      li.setAttribute("data-rdt-annuncio", "1");
      var a = q(".bb h3 a", li), ds = q(".bb .desc", li), au = q(".xx a", li), wh = q(".zz .when", li), rp = q(".yy .replies em", li);
      if (!a) return;
      var kind = NAMES[fid()] || "Richieste e legami";
      li.innerHTML = '<div class="rdt-annuncio" data-href="' + esc(a.getAttribute("href")) + '"><small>' + esc(kind) + '</small><b><a href="' + esc(a.getAttribute("href")) + '">' + esc(txt(a)) + "</a></b>" + (ds ? "<span>" + esc(txt(ds)) + "</span>" : "") +
        "<em>" + (au ? "Rispondere a " + esc(txt(au)) : "") + (rp ? " \u00b7 " + txt(rp) + (txt(rp) === "1" ? " risposta" : " risposte") : "") + "</em>" + (wh ? "<time>" + esc(txt(wh)) + "</time>" : "") + "</div>";
      li.firstChild.style.setProperty("display", "flex", "important");
    });
  }
  d.addEventListener("click", function (e) {
    var c = e.target.closest(".rdt-annuncio[data-href]");
    if (c && !e.target.closest("a")) location.href = c.getAttribute("data-href");
  });
  /* ---------- righe delle discussioni ---------- */
  function topicRows() {
    qa(".forum ol.big_list > li").forEach(function (li) {
      if (li.getAttribute("data-rdt")) return;
      li.setAttribute("data-rdt", "1");
      li.classList.add("rdt-tr");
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
    d.body.classList.add("rdt-f-" + (isGame(f) ? "game" : SHEETS[f] ? "sheets" : CERCASI.indexOf(f) > -1 ? "cercasi" : "off"));
    var a = areaOf(f);
    if (a) H.style.setProperty("--ac", AREAS[a].c);
    var mast = q("#rdt-mast"), h = secHead(f, name);
    mast.parentNode.insertBefore(h, mast.nextSibling);
    subCards();
    topicRows();
    if (isGame(f)) entryBar(h);
    if (CERCASI.indexOf(f) > -1) classifieds();
    var main = q(".forum");
    if (f === S.manuale && main) {
      var D = {}, n = function (k) { var x = D[k] || {}; return x.items ? x.items.length : x.groups ? x.groups.reduce(function (a, g) { return a + g.items.length; }, 0) : x.shops ? x.shops.length : 0; };
      var lab = { flussi: "flussi", talenti: "voci", classi: "classi", origini: "popoli", ombra: "creature", mercato: "botteghe" };
      var idx = el("section", "rdt-comp-idx", '<header class="rdt-sec-h"><small class="rdt-kicker">Da consultare prima di toccare la Fonte</small><h2>Il Compendio</h2></header><div class="rdt-comp-grid">' +
        COMPS.map(function (c) { return '<a class="rdt-comp-card" href="' + compHref(c[0]) + '">' + ico(c[2], 34) + "<b>" + c[1] + "</b><small>" + (n(c[0]) ? n(c[0]) + " " + lab[c[0]] : "") + "</small></a>"; }).join("") + "</div>");
      var anchorM = q(".navsub.top") || main;
      anchorM.parentNode.insertBefore(idx, anchorM);
      chapterStrip(idx);
      needData().then(function (DD) {
        D = DD;
        var cards = qa(".rdt-comp-card small", idx);
        COMPS.forEach(function (c, i) { if (cards[i] && n(c[0])) cards[i].textContent = n(c[0]) + " " + lab[c[0]]; });
      });
    }
    if (f === S.schedario) {
      d.body.classList.add("rdt-schedario");
      var grid = el("div", "rdt-sched");
      var col = el("div", "rdt-sched-main"), side = el("div", "rdt-sched-side");
      grid.appendChild(col); grid.appendChild(side);
      var anchor = q(".container > ul.board.List") || q(".navsub.top") || main;
      if (anchor) anchor.parentNode.insertBefore(grid, anchor);
      var subs = q(".container > ul.board.List");
      if (subs) col.appendChild(subs);
      var howto = el("div", "rdt-rev", '<header class="rdt-sec-h"><small class="rdt-kicker">Come si entra nel Disegno</small><h2>Consegnare una scheda</h2><p>Copia il modello, scrivi la scheda e apri una discussione in <a href="/?f=' + S.revisione + '">Schede in revisione</a>. Lo staff la legge, commenta e, quando è pronta, la sposta tra le approvate.</p></header>');
      col.appendChild(howto);
      if (main && q("ol.big_list > li", main)) [q(".navsub.top"), main, q(".navsub.bottom")].forEach(function (x) { if (x) howto.appendChild(x); });
      registry(col);
      overview(side);
    } else if (f === S.approvate) {
      var host = el("div", "rdt-gal-host");
      main.parentNode.insertBefore(host, main);
      registry(host, { sec: f, filters: false, kicker: "Con il sigillo dello staff", title: "La galleria dei fili", empty: "Ancora nessun filo intessuto." });
      main.classList.add("rdt-folded");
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
    var h = el("header", "rdt-th" + (pl ? " has-ph" : ""));
    var desc = q(".topic .mback .mdesc") || q(".topic .mback_center .desc");
    h.innerHTML = (pl ? photo(pl[1], "rdt-th-ph", name) : "") + '<div class="rdt-th-t"><nav class="rdt-crumbs">' + (crumbs(f) ? crumbs(f) + '<i class="rdt-cr-sep">✦</i>' : "") + '<a href="/?f=' + f + '">' + esc(name || "Sezione") + "</a></nav><h1>" + esc(topicTitle()) + "</h1>" + (desc && txt(desc) ? '<p class="rdt-th-desc">' + esc(txt(desc)) + "</p>" : "") + "</div>";
    var mast = q("#rdt-mast");
    mast.parentNode.insertBefore(h, mast.nextSibling);
    return h;
  }
  /* il ritratto del personaggio al posto dell'avatar */
  function pgSide(c) {
    var hk = houseKey(c.ajah), A = HOUSES[hk];
    return '<div class="rdt-pgside' + (hk ? " h-" + hk : "") + '"' + (A ? ' style="--c:' + A.c + '"' : "") + '>' + '<a class="rdt-pgside-ph" href="/?t=' + c.t + '">' + (c.ritratto ? photo(c.ritratto, "rdt-ph-portrait", c.nome) : '<span class="rdt-mono">' + esc(c.nome.charAt(0)) + "</span>") + "</a>" +
      '<a class="rdt-pgside-n" href="/?t=' + c.t + '">' + esc(c.nome) + "</a><small>" + esc(subOf(c)) + "</small>" +
      (c.livello ? '<span class="rdt-pgside-lv">Livello ' + esc(c.livello) + (c.pf ? " · PF " + esc(c.pf) : "") + (c.difesa ? " · Difesa " + esc(c.difesa) : "") + "</span>" : "") + "</div>";
  }
  function posts() {
    var f = fid(), game = isGame(f), sheetSec = !!SHEETS[f];
    var list = qa(".topic li.post");
    list.forEach(function (post, i) {
      if (post.getAttribute("data-rdt")) return;
      post.setAttribute("data-rdt", "1");
      var cell = bodyCell(post);
      if (!cell) return;
      var raw = cell.textContent || "";
      var m = raw.match(PGRE);
      if (m) {
        /* togli il codice dal testo */
        var w = d.createTreeWalker(cell, NodeFilter.SHOW_TEXT), n;
        while ((n = w.nextNode())) if (PGRE.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(PGALL, " ");
        post.classList.add("rdt-is-pg");
        I.d.byT(m[1]).then(function (c) {
          var side = authorCell(post);
          if (!c || !side) return;
          side.insertAdjacentHTML("afterbegin", pgSide(c));
        });
      }
      var isChap = i === 0 && f === S.manuale && /(^|\s)first(\s|$)/.test(d.body.className) && !/#compendio:|#prestavolti/i.test(raw) && /#capitolo/i.test(raw);
      if (isChap) { post.classList.add("rdt-chap-post"); chapter(cell, post); return; }
      bbNode(cell);
      if (game && !m) post.classList.add("rdt-no-pg");
      if (game) cell.classList.add("rdt-prose");
      /* prima lettera ornata nel primo post di gioco */
      if (i === 0 && !sheetSec) post.classList.add("rdt-first");
      if (i === 0 && game && /(^|\s)first(\s|$)/.test(d.body.className)) dropCap(cell);
      if (i === 0 && /(^|\s)first(\s|$)/.test(d.body.className)) post.classList.add("rdt-op");
      /* compendio */
      var cm = raw.match(/#compendio:([a-z]+)/i);
      if (cm && I.comp) { post.classList.add("rdt-comp-post"); I.comp.render(cm[1].toLowerCase(), cell); }
      /* prestavolti */
      if (/#prestavolti\b/i.test(raw) && i === 0) { post.classList.add("rdt-comp-post"); facesPage(cell); }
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
      var sp = el("span", "rdt-drop", m[3]);
      rest.parentNode.insertBefore(sp, rest);
      return;
    }
  }

  /* ---------- la scheda: un filo del Disegno ---------- */
  var ELEM = [["aria", "Aria", "M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7"], ["acqua", "Acqua", "M12 3c3 4.5 6 8 6 11a6 6 0 0 1-12 0c0-3 3-6.5 6-11z"], ["fuoco", "Fuoco", "M12 3c2.5 3.2 5 6 5 9.8a5 5 0 0 1-10 0C7 9 9.5 6.2 12 3zM12 21a2.4 2.4 0 0 1-2.4-2.4c0-1.6 1.2-2.6 2.4-4.2 1.2 1.6 2.4 2.6 2.4 4.2A2.4 2.4 0 0 1 12 21z"], ["terra", "Terra", "M3 19l6-10 4 6 2.5-3.5L21 19zM9 9l1.5 2.5"], ["spirito", "Spirito", "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 4c-2.6 2-2.6 6 0 8s2.6 6 0 8"]];
  function para(s) {
    return String(s || "").split(/\n{2,}/).map(function (b) {
      var lines = b.split("\n");
      if (lines.every(function (l) { return /^\s*[-–•]\s+/.test(l) || !l.trim(); })) return "<ul>" + lines.filter(function (l) { return l.trim(); }).map(function (l) { return "<li>" + bb(l.replace(/^\s*[-–•]\s+/, "")).replace(/<br>/g, " ") + "</li>"; }).join("") + "</ul>";
      return "<p>" + bb(b) + "</p>";
    }).join("");
  }
  function chips(v) {
    return String(v || "").split(/\s*[,;]\s*/).filter(Boolean).map(function (x) { return '<i class="rdt-chip">' + esc(x) + "</i>"; }).join("");
  }
  function powerLevel(v) {
    var s = fold(v), n = num(v);
    if (n != null && n <= 10) return Math.max(0, Math.min(10, n));
    if (/immens|leggend|straordin/.test(s)) return 10;
    if (/molto fort/.test(s)) return 8;
    if (/fort/.test(s)) return 7;
    if (/medi|discret/.test(s)) return 5;
    if (/debol|scars/.test(s)) return 3;
    return null;
  }
  function sheetHtml(c, t) {
    var hk = houseKey(c.ajah), A = HOUSES[hk], ch = channels(c);
    var facts = [["Terra", c.nazione], ["Ruolo", c.ruolo], ["Ajah", A ? A.n : c.ajah], ["Classe", [c.classe, c.prestigio].filter(Boolean).join(" · ")], ["Occupazione", c.occupazione], ["Casata", c.casata], ["Clan", c.clan], ["Società", c.societa], ["Legame", c.legame], ["Età", c.eta], ["Nascita", c.nascita], ["Residenza", c.residenza], ["Cavalcatura", c.animale], ["Volto", c.volto], ["Interpretato da", c.player]]
      .filter(function (x) { return x[1] && !/^da indicare$/i.test(x[1]); });
    if (c.morte || /mort|defunt/i.test(c.stato || "")) facts.unshift(["Morte", c.morte || c.stato]);
    var sec = c.secs || {}, parts = [], n = 0;
    function part(id, title, kicker, body) { n++; parts.push([id, title, '<section class="rdt-ds2-s" id="ds-' + id + '"><header class="rdt-ds2-sh"><span class="rdt-ds2-n">' + roman(n) + "</span><div><small class=\"rdt-kicker\">" + kicker + "</small><h3>" + title + "</h3></div></header>" + body + "</section>"]); }
    if (c.citazione) part("filo", "Il filo", "Come lo racconterebbe un menestrello", '<blockquote class="rdt-ds2-q">' + esc(c.citazione.replace(/^["“«]|["”»]$/g, "")) + "</blockquote>");
    if (ch) {
      var af = fold(c.affinita || ""), pw = powerLevel(c.potere);
      part("potere", "Il Potere Unico", "La Fonte Vera",
        '<div class="rdt-pw">' +
        '<div class="rdt-pw-el">' + ELEM.map(function (e) { var on = af.indexOf(e[0]) > -1; return '<span class="rdt-el' + (on ? " on" : "") + '" title="' + e[1] + (on ? ": affinità" : "") + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + e[2] + '"/></svg><b>' + e[1] + "</b></span>"; }).join("") + "</div>" +
        (c.potere ? '<div class="rdt-pw-str"><small>Forza nel Potere</small>' + (pw != null ? '<span class="rdt-pw-bar"><i style="--w:' + pw * 10 + '%"></i></span>' : "") + "<b>" + esc(c.potere) + "</b></div>" : "") +
        (c.talenti ? '<div class="rdt-tags"><b>Talenti</b>' + chips(c.talenti) + "</div>" : "") +
        (c.flussi ? '<div class="rdt-tags"><b>Flussi</b>' + String(c.flussi).split(/\s*[,;]\s*/).filter(Boolean).map(function (x) { return '<a class="rdt-chip" href="' + compHref("flussi") + "#q=" + encodeURIComponent(x) + '">' + esc(x) + "</a>"; }).join("") + "</div>" : "") +
        (c.blocco ? '<div class="rdt-tags"><b>Blocco</b><i class="rdt-chip">' + esc(c.blocco) + "</i></div>" : "") +
        (c.doni ? '<div class="rdt-tags"><b>Doni</b>' + chips(c.doni) + "</div>" : "") + "</div>");
    } else if (c.doni) part("doni", "I doni", "Ciò che non si impara", '<div class="rdt-tags">' + chips(c.doni) + "</div>");
    var lv = I.d.num(c.livello);
    if (lv != null || c.forza) {
      var abil = AB.map(function (a) {
        var v = I.d.num(c[a[0]]), mo = I.d.modOf(c[a[0]]);
        return '<div class="rdt-ab"><span>' + a[1] + "</span><b>" + (v == null ? "—" : v) + "</b><em>" + I.d.sgn(mo) + "</em><small>" + a[2] + "</small></div>";
      }).join("");
      part("caratteristiche", "Caratteristiche", "Il gioco di ruolo della Ruota del Tempo",
        '<div class="rdt-wands"><div class="rdt-wands-top">' + [["Livello", lv == null ? "—" : lv, I.d.levelYear(c.livello)], ["Punti ferita", c.pf || "—", ""], ["Difesa", c.difesa || "—", ""], ["Reputazione", c.reputazione || "0", ""]].map(function (x) { return "<div><b>" + esc(x[1]) + "</b><span>" + x[0] + "</span>" + (x[2] ? "<small>" + esc(x[2]) + "</small>" : "") + "</div>"; }).join("") + "</div>" +
        '<div class="rdt-abs">' + abil + "</div>" +
        (c.abilita ? '<div class="rdt-tags"><b>Abilità</b>' + chips(c.abilita) + "</div>" : "") + (c.doti ? '<div class="rdt-tags"><b>Doti</b>' + chips(c.doti) + "</div>" : "") + (c.armi ? '<div class="rdt-tags"><b>Armi</b>' + chips(c.armi) + "</div>" : "") + "</div>");
    }
    var KICK = { aspetto: "Come lo si riconosce", carattere: "Come si comporta", storia: "Da dove viene", legami: "Chi conta per lui o per lei", curiosita: "Dettagli sparsi" };
    c.order.forEach(function (o) {
      if (!sec[o[0]] || o[0] === "inventario") return;
      part(o[0], esc(o[1]), KICK[o[0]] || "Dal registro", o[0] === "legami" ? bonds(sec[o[0]]) : '<div class="rdt-ds2-prose">' + para(sec[o[0]]) + "</div>");
    });
    if (c.borsellino || c.inventario || sec.inventario) part("bisaccia", "La bisaccia", "Borsellino e inventario",
      '<div class="rdt-baule">' + (c.borsellino ? '<p class="rdt-purse">' + ico("coin", 18) + "<b>Borsellino</b> " + esc(c.borsellino) + "</p>" : "") +
      (c.inventario ? '<ul class="rdt-inv">' + String(c.inventario).split(/\s*[,;]\s*/).filter(Boolean).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "") +
      (sec.inventario ? '<div class="rdt-ds2-prose">' + para(sec.inventario) + "</div>" : "") +
      '<p class="rdt-baule-n">Gli acquisti si fanno giocando: <a href="' + compHref("mercato") + '">il mercato</a> elenca botteghe e prezzi.</p></div>');
    if (c.mood && c.mood.length) part("mood", "Moodboard", "Immagini e frammenti", '<div class="rdt-mood">' + c.mood.slice(0, 9).map(function (u) { return photo(u, "rdt-mood-ph", ""); }).join("") + "</div>");
    var no = String(t).slice(-5);
    return '<article class="rdt-ds rdt-ds2' + (hk ? " h-" + hk : "") + " st-" + c.status + '"' + (A ? ' style="--c:' + A.c + '"' : "") + ">" +
      '<header class="rdt-ds-h"><span>' + ico("wheel", 14) + "Il Registro dei Fili · La Ruota del Tempo</span><span>Filo n° " + no + ' · <i class="rdt-stamp">' + (I.d.statusLabel(c.status) || "Approvata") + "</i></span></header>" +
      '<div class="rdt-ds2-g"><aside class="rdt-ds2-side"><div class="rdt-ds-ph">' + (c.ritratto ? photo(c.ritratto, "rdt-ph-portrait", c.nome) : '<span class="rdt-mono">' + esc(c.nome.charAt(0)) + "</span>") + (A ? '<span class="rdt-ds-house">Ajah ' + A.n + "<small>" + esc(A.m) + "</small></span>" : "") + "</div>" +
      '<div class="rdt-ds2-id">' + (c.alias ? "<small>detto “" + esc(c.alias) + "”</small>" : "<small>" + (ch ? "Tocca la Fonte" : "Un filo del Disegno") + "</small>") + "<h2>" + esc(c.nome) + '</h2><p class="rdt-ds-sub">' + esc(subOf(c)) + "</p></div>" +
      '<dl class="rdt-ds2-facts">' + facts.map(function (x) { return "<div><dt>" + x[0] + "</dt><dd>" + esc(x[1]) + "</dd></div>"; }).join("") + "</dl>" +
      (parts.length > 1 ? '<nav class="rdt-ds2-toc" aria-label="Nella scheda"><small class="rdt-kicker">Nella scheda</small>' + parts.map(function (x, i) { return '<a href="#ds-' + x[0] + '"><i>' + roman(i + 1) + "</i>" + x[1] + "</a>"; }).join("") + "</nav>" : "") +
      "</aside>" + '<div class="rdt-ds2-main">' + parts.map(function (x) { return x[2]; }).join("") + "</div></div></article>";
  }
  function bonds(s) {
    var rows = String(s || "").split("\n").filter(function (l) { return l.trim(); });
    return '<ul class="rdt-bonds">' + rows.map(function (l) {
      var p = l.split("|");
      return p.length > 1 ? '<li><b data-bond="' + esc(p[0].trim()) + '">' + esc(p[0].trim()) + "</b><span>" + bb(p.slice(1).join("|").trim()) + "</span></li>" : "<li><span>" + bb(l) + "</span></li>";
    }).join("") + "</ul>";
  }
  function sheet(post) {
    var cell = bodyCell(post);
    if (!cell || q(".rdt-ds", post)) return;
    var c = I.d.parseSheet(unHtml(cell.innerHTML.replace(/<(\/?)(?:b|strong)>/gi, "[$1b]")));
    if (!c.nome && !c.nazione) return;
    var t = tid();
    c.t = t; c.status = SHEETS[fid()] || "approvata";
    c.player = c.player || txt(q(".nick a", post));
    post.classList.add("rdt-sheet-post");
    var raw = el("div", "rdt-ds-raw");
    while (cell.firstChild) raw.appendChild(cell.firstChild);
    cell.innerHTML = sheetHtml(c, t);
    cell.appendChild(raw);
    cell.addEventListener("click", function (e) {
      var b = e.target.closest(".rdt-ds-tabs nav button");
      if (!b) return;
      var k = b.getAttribute("data-k");
      qa(".rdt-ds-tabs nav button", cell).forEach(function (x) { x.classList.toggle("on", x === b); });
      qa(".rdt-ds-pane", cell).forEach(function (x) { x.classList.toggle("on", x.getAttribute("data-k") === k); });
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
    var host = el("section", "rdt-faces", '<p class="rdt-empty">Si raccolgono i volti…</p>');
    cell.appendChild(host);
    I.d.chars().then(function (l) {
      var rows = l.filter(function (c) { return c.volto && !/^da indicare$/i.test(c.volto) && c.status !== "cimitero"; }).sort(function (a, b) { return a.volto.localeCompare(b.volto); });
      host.innerHTML = '<header class="rdt-sec-h"><small class="rdt-kicker">Volti già in uso</small><h2>' + rows.length + (rows.length === 1 ? " volto occupato" : " volti occupati") + '</h2></header><input type="search" class="rdt-faces-f" placeholder="Cerca un volto…" aria-label="Cerca un volto">' +
        '<ol class="rdt-faces-l">' + rows.map(function (c) { return '<li data-n="' + esc(fold(c.volto + " " + c.nome)) + '"><b>' + esc(c.volto) + '</b><span>→ <a href="/?t=' + c.t + '">' + esc(c.nome) + "</a> · " + esc(c.player || "") + "</span></li>"; }).join("") + "</ol>";
      var inp = q(".rdt-faces-f", host);
      inp.addEventListener("input", function () { var v = fold(inp.value); qa(".rdt-faces-l li", host).forEach(function (li) { li.hidden = v && li.getAttribute("data-n").indexOf(v) < 0; }); });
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
      if (ta.getAttribute("data-rdt-who")) { var old = ta.form && q(".rdt-who", ta.form); if (old) return; }
      ta.setAttribute("data-rdt-who", "1");
      var form = ta.form;
      if (!form) return;
      I.d.mine().then(function (list) {
        if (!list.length || q(".rdt-who", form)) return;
        var cur = I.d.current();
        if (!list.some(function (c) { return c.t === cur; })) { cur = list[0].t; I.d.setCurrent(cur); }
        var w = el("div", "rdt-who", '<span>' + ico("weave", 15) + 'Scrivi come</span><select aria-label="Personaggio che scrive">' + list.map(function (c) { return '<option value="' + c.t + '"' + (c.t === cur ? " selected" : "") + ">" + esc(c.nome) + "</option>"; }).join("") + "</select><small>Il nome compare al posto del tuo nel post.</small>");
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
    d.body.classList.add("rdt-t-" + (isGame(fid()) ? "game" : SHEETS[fid()] ? "sheets" : "off"));
    var p0 = q(".topic li.post"), c0 = p0 && bodyCell(p0);
    if (c0 && /#compendio:[a-z]+/i.test(c0.textContent || "")) d.body.classList.add("rdt-cp-page");
    topicHead();
    posts();
    var ol = q(".topic ol.List") || q(".topic");
    safe(rolls, "tiri");
    safe(oldTongue, "antico idioma");
    if (ol) new MutationObserver(function () { posts(); rolls(); oldTongue(); }).observe(ol, { childList: true, subtree: false });
    if (isGame(fid())) entryBar(q(".rdt-th"));
    writeAs();
  }
  function sendPage() {
    if (!q("textarea[name=Post]") || d.body.id === "topic") return;
    d.body.classList.add("rdt-send");
    safe(rolls, "tiri");
    cleanEditor();
    writeAs();
    prefill();
  }
  I.topic = topic; I.sendPage = sendPage;

  /* ---------- il compendio: flussi, talenti, classi, popoli, l'Ombra, il mercato ---------- */
  var LV = function (n) { return n === 0 ? "Primo flusso" : n + "° livello"; };
  var THREAT = ["", "Fastidio", "Pericolo", "Grave pericolo", "Mortale", "Leggendario"];
  var COMPDEF = {
    flussi: {
      kicker: "Dai quaderni delle novizie, ad uso delle Ammesse", title: "I flussi", ico: "weave",
      filters: [["ta", "Talento"], ["lv", "Livello"]],
      key: function (x) { return { ta: x.ta, lv: x.lv === 0 ? "Primi flussi" : x.lv + "°" }; },
      sort: function (a, b) { return a.lv - b.lv || a.n.localeCompare(b.n); },
      card: function (x) {
        return '<article class="rdt-cp-i"><header><h3>' + esc(x.n) + '</h3><span class="rdt-cp-it">' + esc(x.it || "") + "</span>" + '<em class="rdt-cp-lv">' + LV(x.lv) + "</em></header>" +
          '<p class="rdt-cp-af">' + String(x.af || "").split(/\s*·\s*/).map(function (a) { var k = fold(a); return '<i class="rdt-af rdt-af-' + k + '">' + esc(a) + "</i>"; }).join("") + "</p>" +
          '<dl class="rdt-cp-meta"><div><dt>Talento</dt><dd>' + esc(x.ta) + "</dd></div><div><dt>Tempo</dt><dd>" + esc(x.ct) + "</dd></div><div><dt>Gittata</dt><dd>" + esc(x.r) + "</dd></div><div><dt>Durata</dt><dd>" + esc(x.du) + "</dd></div></dl>" +
          "<p>" + esc(x.ds) + "</p>" + (x.tg ? '<p class="rdt-cp-tags">' + x.tg.split(",").map(function (t) { return '<i class="rdt-chip">' + esc(t.trim()) + "</i>"; }).join("") + "</p>" : "") + "</article>";
      }
    },
    ombra: {
      kicker: "Quello che i Confinari raccontano ai cadetti", title: "L’Ombra", ico: "skull",
      filters: [["cl", "Minaccia"], ["ca", "Natura"]],
      key: function (x) { return { cl: THREAT[x.cl] || "", ca: x.ca }; },
      sort: function (a, b) { return a.cl - b.cl || a.n.localeCompare(b.n); },
      card: function (x) {
        return '<article class="rdt-cp-i"><header><h3>' + esc(x.n) + '</h3><span class="rdt-cp-it">' + esc(x.en || "") + '</span><em class="rdt-cp-lv rdt-cp-x">' + esc(THREAT[x.cl] || "") + "</em></header>" +
          '<p class="rdt-threat" title="Minaccia ' + x.cl + ' su 5">' + "<i></i>".repeat(x.cl || 0) + '<i class="off"></i>'.repeat(5 - (x.cl || 0)) + "</p>" +
          '<dl class="rdt-cp-meta"><div><dt>Natura</dt><dd>' + esc(x.ca) + "</dd></div><div><dt>Taglia</dt><dd>" + esc(x.sz || "—") + "</dd></div><div><dt>Dove</dt><dd>" + esc(x.ha || "—") + "</dd></div></dl>" +
          "<p>" + esc(x.ds) + "</p>" + (x.no ? '<p class="rdt-cp-ing"><b>Nel gioco</b> ' + esc(x.no) + "</p>" : "") + "</article>";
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
    host.innerHTML = '<div class="rdt-cp-f"><input type="search" placeholder="Cerca per nome o effetto…" aria-label="Cerca">' +
      def.filters.map(function (f) { return '<div class="rdt-chips" data-k="' + f[0] + '"><span>' + f[1] + '</span><button class="on" data-v="">Tutti</button>' + opts[f[0]].map(function (v) { return '<button data-v="' + esc(v) + '">' + esc(v) + "</button>"; }).join("") + "</div>"; }).join("") +
      '<p class="rdt-cp-count"></p></div><div class="rdt-cp-list">' + items.map(function (x, i) { return def.card(x).replace("<article ", '<article data-i="' + i + '" '); }).join("") + "</div>";
    var st = { q: "" }, cards = qa(".rdt-cp-list > article", host);
    var txts = items.map(function (x) { return fold([x.n, x.it, x.en, x.ds, x.af, x.ta, x.ca, x.no].join(" ")); });
    var apply = function () {
      var n = 0;
      cards.forEach(function (c, i) {
        var k = keys[i], ok = (!st.q || txts[i].indexOf(st.q) > -1);
        def.filters.forEach(function (f) { if (st[f[0]] && k[f[0]] !== st[f[0]]) ok = false; });
        c.hidden = !ok;
        if (ok) n++;
      });
      q(".rdt-cp-count", host).textContent = n + " su " + items.length;
    };
    host.addEventListener("click", function (e) {
      var b = e.target.closest(".rdt-chips button");
      if (!b) return;
      qa("button", b.parentNode).forEach(function (x) { x.classList.toggle("on", x === b); });
      st[b.parentNode.getAttribute("data-k")] = b.getAttribute("data-v");
      apply();
    });
    q(".rdt-cp-f input", host).addEventListener("input", function (e) { st.q = fold(e.target.value); apply(); });
    apply();
  }
  function razzeView(host, data) {
    host.innerHTML = data.groups.map(function (g) {
      return '<section class="rdt-cp-g"><header><small class="rdt-kicker">' + esc(g.k) + "</small><h3>" + esc(g.n) + "</h3>" + (g.intro ? "<p>" + esc(g.intro) + "</p>" : "") + '</header><div class="rdt-cp-list">' +
        g.items.map(function (x) {
          return '<article class="rdt-cp-i"><header><h3>' + esc(x.n) + "</h3>" + (x.w ? '<span class="rdt-cp-it">' + esc(x.w) + "</span>" : "") + (x.lim ? '<em class="rdt-cp-lv">' + esc(x.lim) + "</em>" : "") + "</header><p>" + esc(x.ds) + "</p>" + (x.req ? '<p class="rdt-cp-ing"><b>Nel gioco</b> ' + esc(x.req) + "</p>" : "") + "</article>";
        }).join("") + "</div></section>";
    }).join("");
  }
  function mercatoView(host, data) {
    host.innerHTML = '<p class="rdt-cp-lead">' + esc(data.intro || "") + "</p>" + '<div class="rdt-shops">' + data.shops.map(function (s) {
      var href = "/?act=Post&CODE=00&f=" + s.f + "#acquisto=" + encodeURIComponent(s.n);
      return '<article class="rdt-shop"><header><small class="rdt-kicker">' + esc(s.where) + "</small><h3>" + esc(s.n) + "</h3><p>" + esc(s.ds) + '</p></header><table class="rdt-price"><tbody>' +
        s.items.map(function (x) { return "<tr><th>" + esc(x[0]) + (x[2] ? "<small>" + esc(x[2]) + "</small>" : "") + "</th><td>" + esc(x[1]) + "</td></tr>"; }).join("") +
        '</tbody></table><a class="rdt-btn" href="' + href + '">' + ico("door", 15) + "Entra e compra giocando</a></article>";
    }).join("") + "</div>" + (data.rules ? '<section class="rdt-cp-g rdt-cp-rules"><header><small class="rdt-kicker">Come funziona</small><h3>Bisaccia e borsellino</h3></header>' + data.rules.map(function (r) { return "<p>" + esc(r) + "</p>"; }).join("") + "</section>" : "");
  }
  function render(kind, cell) {
    var wrap = el("section", "rdt-cp rdt-cp-" + kind);
    var title = { flussi: "I flussi", talenti: "Talenti e doni", classi: "Le classi", origini: "Popoli e origini", ombra: "L’Ombra", mercato: "Il mercato" }[kind] || kind;
    var kick = { talenti: "Ciò che si impara, e ciò che si ha", classi: "Chi sei, prima di chi diventerai", origini: "Da dove viene ogni filo", mercato: "Botteghe, locande e moli" }[kind];
    var icon = (COMPS.filter(function (c) { return c[0] === kind; })[0] || [])[2] || "book";
    var w = d.createTreeWalker(cell, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) if (/#compendio:\w+/i.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/#compendio:\w+/gi, "");
    var intro = el("div", "rdt-cp-intro");
    while (cell.firstChild) intro.appendChild(cell.firstChild);
    var edit = "";
    if (isStaff()) { var post = cell.closest("li.post"), ed = post && q('a[href*="CODE=08"]', post); if (ed) edit = '<a class="rdt-cp-edit" href="' + esc(ed.getAttribute("href")) + '">' + ico("quill", 13) + " Modifica la pagina</a>"; }
    var nav = '<div class="rdt-cp-crumbs"><nav class="rdt-crumbs"><a href="/?f=' + S.manuale + '">Il Disegno</a><i class="rdt-cr-sep">✦</i>Compendio</nav>' + edit + "</div>" +
      '<nav class="rdt-cp-tabs" aria-label="Compendio">' + COMPS.map(function (c) { return '<a href="' + compHref(c[0]) + '"' + (c[0] === kind ? ' class="on" aria-current="page"' : "") + ">" + ico(c[2], 15) + c[1] + "</a>"; }).join("") + "</nav>";
    wrap.innerHTML = nav + '<header class="rdt-cp-h">' + ico(icon, 40, "rdt-cp-ico") + '<small class="rdt-kicker">' + esc((COMPDEF[kind] || {}).kicker || kick || "Dal Disegno") + "</small><h2>" + esc(title) + "</h2>" + stole("rdt-cp-stole") + "</header>";
    wrap.appendChild(intro);
    var body = el("div", "rdt-cp-body");
    wrap.appendChild(body);
    cell.appendChild(wrap);
    body.innerHTML = '<p class="rdt-empty">Si sfoglia il compendio…</p>';
    needData().then(function (D) {
      var data = D[kind];
      if (!data) { body.innerHTML = '<p class="rdt-empty">Il compendio non è ancora arrivato.</p>'; return; }
      body.innerHTML = "";
      if (COMPDEF[kind]) listView(kind, body, data);
      else if (kind === "mercato") mercatoView(body, data);
      else if (data.groups) razzeView(body, data);
      if (kind === "flussi") body.insertAdjacentHTML("afterbegin", '<div class="rdt-pw-el is-tool rdt-cp-elems">' + ELEM.map(function (e) { return '<span class="rdt-el on"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + e[2] + '"/></svg><b>' + e[1] + "</b></span>"; }).join("") + "</div>");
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
    return '<span class="rdt-ava' + (cls ? " " + cls : "") + '">' + (src && !/avatar_nn/.test(src) ? '<img src="' + esc(src) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : "<b>" + ini + "</b>") + "</span>";
  }
  function xDay(t) { return t.day.charAt(0).toUpperCase() + t.day.slice(1) + " " + t.n + " " + t.m + " " + t.y; }

  /* ---------- la barra (al posto del menu di ForumFree) ---------- */
  var XBAR = [
    [/^messenger/i, "mail", "Lettere"],
    [/^discussioni/i, "chat", "Discussioni"],
    [/^notifiche/i, "bell", "Avvisi"],
    [/^amministrazione/i, "crown", "Pannello"],
    [/^moderazione/i, "key", "Moderazione"]
  ];
  var XM = [
    [/invia nuovo messaggio/i, "quill", "Scrivi una lettera"], [/visualizza messaggi/i, "mail", "La tua posta"], [/modifica cartelle/i, "book", "Cartelle"], [/archiviazione/i, "scroll", "Archivio delle lettere"], [/rubrica/i, "users", "Rubrica"], [/blocco note/i, "note", "Appunti"],
    [/discussioni attive/i, "fire", "Discussioni attive"], [/discussioni popolari/i, "star", "Le più lette"], [/^iscrizioni/i, "bell", "Discussioni che segui"], [/centro notifiche/i, "bell", "Centro notifiche"], [/gi\S lette/i, "eye", "Segna tutto come letto"], [/le mie discussioni/i, "quill", "Le mie discussioni"], [/i miei messaggi/i, "scroll", "I miei messaggi"], [/i miei post/i, "chat", "Cronologia dei miei post"], [/newsletter/i, null], [/messaggi del sito/i, "crown", "Messaggi del sito"],
    [/^sito web/i, "gear", "Impostazioni del sito"], [/^grafica/i, "weave", "Grafica"], [/funzioni aggiuntive/i, "star", "Funzioni aggiuntive"],
    [/staff/i, "crown", "Lo staff"], [/online|collegati/i, "eye", "Chi c’è adesso"], [/^utenti$/i, "users", "Utenti"], [/utenti/i, "users", "Gli iscritti"]
  ];
  var XMH = { Lettere: "Le lettere", Discussioni: "Le discussioni", Iscritti: "Gli iscritti", Pannello: "Il pannello", Moderazione: "Moderazione", Altro: "ForumFree" };
  function xMenu(li, label) {
    var ul = q(":scope > ul", li);
    if (!ul) return;
    if (XMH[label] && !q(".rdt-mb-h", ul)) ul.insertAdjacentHTML("afterbegin", '<li class="rdt-mb-h">' + XMH[label] + "</li>");
    qa("li > a", ul).forEach(function (a) {
      if (a.getAttribute("data-x2")) return;
      a.setAttribute("data-x2", "1");
      var t = txt(a);
      for (var i = 0; i < XM.length; i++) if (XM[i][0].test(t)) {
        if (!XM[i][1]) { a.parentNode.classList.add("rdt-mb-hide"); return; }
        a.innerHTML = ico(XM[i][1], 15) + "<span>" + esc(XM[i][2]) + "</span>";
        return;
      }
      a.insertAdjacentHTML("afterbegin", ico("seal", 15));
    });
  }
  function xDeco(li, a, icon, label) {
    li.classList.add("rdt-mb-i");
    xMenu(li, label);
    a.title = label;
    var orig;
    function sync() {
      orig = q(":scope > .rdt-mb-orig", a);
      if (!orig) {
        orig = d.createElement("span");
        orig.className = "rdt-mb-orig";
        a.appendChild(orig);
      }
      if (!q(":scope > .rdt-mb-ico", a)) a.insertAdjacentHTML("afterbegin", '<span class="rdt-mb-ico">' + ico(icon, 16) + '</span><span class="rdt-mb-lab">' + esc(label) + '</span><i class="rdt-mb-n"></i>');
      Array.prototype.slice.call(a.childNodes).forEach(function (n) {
        if (n === orig || (n.classList && /rdt-mb-(ico|lab|n)\b/.test(n.className))) return;
        orig.appendChild(n);
      });
      var m = (orig.textContent.match(/\d+/) || [])[0], nb = q(":scope > .rdt-mb-n", a);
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
      ul.insertAdjacentHTML("afterbegin", '<li class="rdt-mb-h">I tuoi personaggi</li>' + l.slice(0, 8).map(function (c) {
        return '<li class="rdt-mb-pg"><a href="/?t=' + c.t + '">' + xAvatar(c.ritratto, c.nome, "is-s") + esc(c.nome) + "</a></li>";
      }).join("") + '<li class="rdt-mb-h">Il tuo account</li>');
    });
  }
  function xBar() {
    var mw = q(".menuwrap");
    if (!mw || mw.getAttribute("data-rdt2")) return;
    mw.setAttribute("data-rdt2", "1");
    if (mw.parentNode && mw.parentNode !== d.body) mw.parentNode.classList.add("rdt-barwrap");
    var dt = q(".rdt-mb-date", mw);
    if (dt) {
      var t = icDate(), mo = moon(t.d);
      dt.innerHTML = '<a class="rdt-mb-seal" href="/" title="La Ruota del Tempo">' + ico("wheel", 18) + '</a><span class="rdt-mb-dates"><b>' + esc(xDay(t)) + "</b><small>" + moonSvg(mo.frac, 12) + esc(mo.name) + ' · <span class="rdt-mb-clock" title="Ora a Tar Valon"></span> a Tar Valon</small></span>';
      dt.insertAdjacentHTML("afterend", '<button type="button" class="rdt-mb-find" data-x="find">' + ico("search", 15) + '<span>Cerca nel Disegno: fili, flussi, luoghi…</span><kbd>/</kbd></button>');
      var ck = q(".rdt-mb-clock", dt);
      var tick = function () { try { ck.textContent = "ore " + new Date().toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Budapest" }); } catch (e) {} };
      tick();
      setInterval(tick, 20000);
    }
    qa(":scope > ul > li", mw).forEach(function (li) {
      var a = li.firstElementChild;
      if (!a) return;
      var lab = txt(a), subs = qa(":scope > ul a", li).map(txt).join("|");
      if (/(^|\s)user\d+/.test(a.className || "")) {
        li.classList.add("rdt-mb-me");
        a.insertAdjacentHTML("beforeend", ico("chev", 11));
        xMine(li);
        return;
      }
      if (li.classList.contains("icon")) {
        if (/rss/.test(li.className) || q(".search, form", li)) li.classList.add("rdt-mb-off");
        else if (/preferiti|crea il tuo/i.test(subs)) xDeco(li, a, "dots", "Altro");
        else if (/utenti|staff|online/i.test(subs)) xDeco(li, a, "users", "Iscritti");
        else li.classList.add("rdt-mb-off");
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

  /* ---------- i segnalibri: le linguette sul bordo destro ---------- */
  function xRail() {
    if (q(".rdt-rail") || !q("#rdt-mast")) return;
    var f = fid(), cp = d.body.classList.contains("rdt-cp-page");
    function inS(x) { return !!f && (f === x || PARENT[f] === x); }
    var area = areaOf(f) || (PARENT[f] ? areaOf(PARENT[f]) : "");
    var items = [
      ["/", ico("wheel", 17), "La Ruota", d.body.id === "board"],
      ["/?f=" + S.bacheca, ico("scroll", 17), "Bacheca", inS(S.bacheca)],
      ["/?f=" + S.manuale, ico("book", 17), "Il Disegno", inS(S.manuale) && !cp],
      [compHref("flussi"), ico("weave", 17), "Il Compendio", cp],
      ["/?f=" + S.schedario, ico("seal", 17), "Il Registro dei Fili", inS(S.schedario) || [S.approvate, S.revisione].indexOf(f) > -1],
      ["/?f=" + S.cercasi, ico("heart", 17), "Richieste e legami", CERCASI.indexOf(f) > -1],
      "Le Terre"
    ].concat(Object.keys(TREE).map(function (a) {
      return ["/?f=" + TREE[a][0][0], '<b class="rdt-rl-num">' + AREAS[a].num + "</b>", AREAS[a].n, area === a];
    })).concat(["Fuori", ["/?f=" + S.chiacchiere, ico("fire", 17), "Fuori dal gioco", [S.chiacchiere, S.giochi, S.alleanze, S.concluse, S.presentazioni].indexOf(f) > -1]]);
    var nav = el("nav", "rdt-rail");
    nav.setAttribute("aria-label", "Segnalibri");
    nav.innerHTML = '<div class="rdt-rl-list">' + items.map(function (r) {
      if (typeof r === "string") return '<span class="rdt-rl-g">' + r + "</span>";
      return '<a class="rdt-rl-i' + (r[3] ? " on" : "") + '" href="' + r[0] + '"' + (r[3] ? ' aria-current="page"' : "") + '><span class="rdt-rl-lab">' + esc(r[2]) + '</span><span class="rdt-rl-tab">' + r[1] + "</span></a>";
    }).join("") + '</div><div class="rdt-rl-list rdt-rl-foot">' +
      (myId() ? '<button type="button" class="rdt-rl-i" data-x="nb"><span class="rdt-rl-lab">Il taccuino</span><span class="rdt-rl-tab">' + ico("note", 17) + '<i class="rdt-rl-n"></i></span></button>' : "") +
      '<button type="button" class="rdt-rl-i" data-x="find"><span class="rdt-rl-lab">Archivio</span><span class="rdt-rl-tab">' + ico("search", 17) + "</span></button>" +
      '<button type="button" class="rdt-rl-i rdt-theme"><span class="rdt-rl-lab"><b>' + (isLumos() ? "Notte" : "Luce") + '</b></span><span class="rdt-rl-tab">' + ico("moon", 16, "is-moon") + ico("sun", 16, "is-sun") + "</span></button>" +
      '<button type="button" class="rdt-rl-i" data-x="up"><span class="rdt-rl-lab">Torna su</span><span class="rdt-rl-tab">' + ico("up", 17) + "</span></button></div>";
    d.body.appendChild(nav);
    H.classList.add("rdt-has-rail");
    if (myId()) idle(function () {
      xTurns().then(function (r) {
        var n = r.next.length, b = q(".rdt-rl-n", nav);
        if (b) b.textContent = n ? String(n) : "";
        nav.classList.toggle("has-turn", n > 0);
      });
    }, 3000);
  }

  /* ---------- finestre: taccuino e archivio ---------- */
  function xLayer(cls, html) {
    xClose();
    var o = el("div", "rdt-layer " + cls, '<div class="rdt-layer-bg" data-x="close"></div><div class="rdt-layer-box" role="dialog" aria-modal="true">' + html + "</div>");
    d.body.appendChild(o);
    H.classList.add("rdt-layer-on");
    requestAnimationFrame(function () { requestAnimationFrame(function () { o.classList.add("on"); }); });
    return o;
  }
  function xClose() {
    qa(".rdt-layer").forEach(function (o) { o.parentNode.removeChild(o); });
    H.classList.remove("rdt-layer-on");
  }
  d.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && q(".rdt-layer")) xClose();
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
    return '<a class="rdt-nb-row' + (mine ? " is-mine" : "") + '" href="/?t=' + r.t + '&view=getlastpost">' + xAvatar(r.nextPic, r.nextName, "is-s") +
      "<span><b>" + esc(r.title) + "</b><small>" + esc(NAMES[r.f] || "") + " · ultimo: " + esc(r.lastName || "—") + " · " + esc(ago(r.last)) + "</small>" +
      '<em>' + (mine ? "Tocca a " + esc(r.nextName || "te") : r.n < 2 ? "Aspetta un compagno di scena" : "Tocca a " + esc(r.nextName || "qualcun altro")) + "</em></span></a>";
  }
  /* il giro nella discussione di gioco */
  function xTopicTurn() {
    var t = tid(), f = fid();
    if (!t || !isGame(f) || q(".rdt-turn")) return;
    var anchor = q(".rdt-entry") || q(".rdt-th");
    if (!anchor) return;
    var bar = el("div", "rdt-turn", '<span class="rdt-turn-k">' + ico("flag", 14) + "Il giro</span><span class=\"rdt-turn-o\">Si contano i turni…</span>");
    anchor.parentNode.insertBefore(bar, anchor.nextSibling);
    xByT().then(function (byT) { return xTurn({ t: t }, byT); }).then(function (tr) {
      if (!tr || !tr.order.length) { bar.parentNode.removeChild(bar); return; }
      q(".rdt-turn-o", bar).innerHTML = tr.order.map(function (k) {
        return '<span class="rdt-turn-p' + (k === tr.next ? " is-next" : "") + (k === tr.last ? " is-last" : "") + '">' + xAvatar(tr.pics[k], tr.names[k], "is-s") + esc(tr.names[k] || "?") + "</span>";
      }).join('<i class="rdt-turn-sep">' + ico("arrow", 12) + "</i>") +
        '<span class="rdt-turn-now">' + (tr.next ? "Tocca a <b>" + esc(tr.names[tr.next]) + "</b>" : "Si aspetta un compagno di scena") + "</span>";
    });
  }

  /* ---------- il taccuino ---------- */
  function xNotebook() {
    var t = icDate();
    var o = xLayer("rdt-nb", '<header class="rdt-nb-h"><small class="rdt-kicker">' + esc(xDay(t)) + '</small><h2>Il taccuino</h2><p>Le tue giocate, i turni e i tuoi personaggi.</p><button type="button" class="rdt-layer-x" data-x="close" aria-label="Chiudi">' + ico("x", 18) + "</button></header>" +
      '<div class="rdt-nb-body"><section class="rdt-nb-s"><h3>' + ico("flag", 15) + 'Tocca a te</h3><div class="rdt-nb-turn"><p class="rdt-empty">Si contano i turni…</p></div></section>' +
      '<section class="rdt-nb-s"><h3>' + ico("hourglass", 15) + 'In attesa degli altri</h3><div class="rdt-nb-wait"></div></section>' +
      '<section class="rdt-nb-s"><h3>' + ico("seal", 15) + 'I tuoi personaggi</h3><div class="rdt-nb-pgs"></div></section>' +
      '<nav class="rdt-nb-links"><a href="/?act=Post&CODE=00&f=' + S.revisione + '">' + ico("quill", 14) + "Consegna una scheda</a>" + (I.MODELLO ? '<a href="/?t=' + I.MODELLO + '">' + ico("scroll", 14) + "Il modello</a>" : "") + '<a href="/?f=' + S.prestavolti + '">' + ico("mask", 14) + "Prestavolti</a>" + '<a href="/?f=' + S.cercasi + '">' + ico("heart", 14) + "Richieste e legami</a></nav></div>");
    I.d.mine().then(function (l) {
      q(".rdt-nb-pgs", o).innerHTML = l.length ? l.map(function (c) {
        return '<a class="rdt-nb-pg" href="/?t=' + c.t + '">' + xAvatar(c.ritratto, c.nome) + "<span><b>" + esc(c.nome) + "</b><small>" + esc(I.d.subOf(c)) + "</small></span></a>";
      }).join("") : '<p class="rdt-empty">Nessuna scheda approvata, per ora. Il modello è qui sotto.</p>';
    });
    xTurns().then(function (r) {
      q(".rdt-nb-turn", o).innerHTML = r.next.length ? r.next.map(function (x) { return xTurnRow(x, true); }).join("") : '<p class="rdt-empty">Nessuna giocata ti aspetta. Un buon momento per aprirne una.</p>';
      q(".rdt-nb-wait", o).innerHTML = r.wait.length ? r.wait.map(function (x) { return xTurnRow(x, false); }).join("") : '<p class="rdt-empty">Niente in sospeso.</p>';
    });
  }

  /* ---------- l'archivio: la ricerca nel Disegno ---------- */
  function xFindPool() {
    if (X.pool) return X.pool;
    X.pool = needData().then(xFindPool2);
    return X.pool;
  }
  function xFindPool2(D) {
    var items = [];
    [["flussi", "Flussi"], ["ombra", "L’Ombra"]].forEach(function (k) {
      ((D[k[0]] || {}).items || []).forEach(function (x) {
        var sub = [x.it, x.ta, x.ca].filter(function (v) { return v && typeof v === "string"; }).slice(0, 2).join(" · ");
        items.push({ g: "Compendio", n: x.n, s: k[1] + (sub ? " · " + sub : ""), h: compHref(k[0]) + "#q=" + encodeURIComponent(x.n), k: fold([x.n, x.it, x.en, x.ds, x.d].join(" ")) });
      });
    });
    ((D.mercato || {}).shops || []).forEach(function (s) {
      var nm = s.n || s.name || "";
      if (nm) items.push({ g: "Compendio", n: nm, s: "Mercato", h: compHref("mercato"), k: fold(nm + " " + (s.d || s.ds || "")) });
    });
    [["talenti", "Talenti e doni"], ["classi", "Classi"], ["origini", "Popoli e origini"]].forEach(function (k) {
      ((D[k[0]] || {}).groups || []).forEach(function (g) { (g.items || []).forEach(function (x) { items.push({ g: "Compendio", n: x.n, s: k[1] + (x.w ? " · " + x.w : ""), h: compHref(k[0]), k: fold([x.n, x.w, x.ds].join(" ")) }); }); });
    });
    Object.keys(NAMES).forEach(function (f) {
      items.push({ g: "Luoghi e sezioni", n: NAMES[f], s: isGame(f) ? ((AREAS[areaOf(f)] || {}).n || "Luogo di gioco") : "Fuori dal gioco", h: "/?f=" + f, k: fold(NAMES[f]) });
    });
    return Promise.all([I.d.chars().catch(function () { return []; }), xAllTopics().catch(function () { return []; })]).then(function (r) {
      r[0].forEach(function (c) {
        items.push({ g: "Personaggi", n: c.nome, s: [I.d.subOf(c), I.d.statusLabel(c.status)].filter(Boolean).join(" · "), h: "/?t=" + c.t, img: c.ritratto || "", k: fold([c.nome, c.alias, c.ajah, c.nazione, c.ruolo, c.occupazione, c.volto, c.player].join(" ")) });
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
    var o = xLayer("rdt-fd", '<header class="rdt-fd-h"><small class="rdt-kicker">L’archivio del Disegno</small><label class="rdt-fd-in">' + ico("search", 20) + '<input type="search" autocomplete="off" placeholder="Un nome, un flusso, un luogo, una discussione…" aria-label="Cerca"></label><button type="button" class="rdt-layer-x" data-x="close" aria-label="Chiudi">' + ico("x", 18) + '</button></header><div class="rdt-fd-r"><p class="rdt-fd-tip">Personaggi, compendio, luoghi e discussioni: basta qualche lettera.</p></div>');
    var inp = q("input", o), res = q(".rdt-fd-r", o), timer = 0;
    var ORDER = ["Personaggi", "Discussioni", "Compendio", "Luoghi e sezioni"];
    function run() {
      var qy = fold(inp.value);
      if (qy.length < 2) { res.innerHTML = '<p class="rdt-fd-tip">Personaggi, compendio, luoghi e discussioni: basta qualche lettera.</p>'; return; }
      res.innerHTML = '<p class="rdt-fd-tip">Si sfogliano gli archivi…</p>';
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
          return '<section class="rdt-fd-g"><h3>' + g + " <small>" + l.length + "</small></h3>" + l.slice(0, 7).map(function (x) {
            return '<a class="rdt-fd-i" href="' + x.h + '">' + (g === "Personaggi" ? xAvatar(x.img, x.n, "is-s") : "") + "<span><b>" + xMark(x.n, words[0]) + "</b><small>" + esc(x.s) + "</small></span>" + ico("arrow", 14) + "</a>";
          }).join("") + "</section>";
        }).join("");
        res.innerHTML = html || '<p class="rdt-fd-tip">Nessuna traccia negli archivi. Prova con un’altra parola.</p>';
      });
    }
    inp.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(run, 140); });
    inp.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { var a = q(".rdt-fd-i", res); if (a) location.href = a.getAttribute("href"); }
    });
    setTimeout(function () { inp.focus(); }, 60);
    xFindPool();
    if (pre) { inp.value = pre; run(); }
  }
  function xFindHook() {
    qa("form.rdt-find").forEach(function (f) {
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
    if (m) d.addEventListener("rdt:comp", function () {
      var inp = q(".rdt-cp-f input");
      if (inp) {
        inp.value = decodeURIComponent(m[1]);
        inp.dispatchEvent(new Event("input", { bubbles: true }));
        var w = q(".rdt-cp-f");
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
    return '<a class="rdt-bul-p" href="/?act=Profile&MID=' + esc(u.id) + '">' + xAvatar(u.ava, u.nick) + "<span><b>" + esc(u.nick) + "</b><small>" + esc(sub || u.grp || "") + "</small></span></a>";
  }
  function xMedal(u, sub) {
    return '<a class="rdt-bul-m" href="/?act=Profile&MID=' + esc(u.id) + '" title="' + esc(u.nick + (sub ? " · " + sub : "")) + '">' + xAvatar(u.ava, u.nick) + "<b>" + esc(u.nick) + "</b>" + (sub ? "<small>" + esc(sub) + "</small>" : "") + "</a>";
  }
  function xBulletin() {
    if (d.body.id !== "board" || q(".rdt-bul")) return;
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
    var sec = el("section", "rdt-bul");
    sec.innerHTML = '<header class="rdt-sec-h"><small class="rdt-kicker">Ultima pagina</small><h2>Il bollettino</h2><p>Chi c’è adesso, chi è passato di qui, chi è appena arrivato, e i numeri del forum.</p></header>' +
      '<div class="rdt-bul-band">' + nums.map(function (n) { return "<div><b>" + esc(n[0]) + "</b><span>" + n[1] + "</span></div>"; }).join('<i aria-hidden="true">✦</i>') + "</div>" +
      '<p class="rdt-bul-rec">' + (rec ? "Record di presenze: <b>" + esc(rec[1]) + "</b> il " + esc(rec[2]) : "") + (topA ? (rec ? " · " : "") + 'Top Forum: <a href="' + esc(topA.href) + '" target="_blank" rel="nofollow">' + esc(txt(q("b", topA) || topA)) + "</a>" : "") + "</p>" +
      '<div class="rdt-bul-g4">' +
      '<article class="rdt-bul-c"><h3><i class="rdt-bul-dot"></i>Sull’Isola adesso<small>' + on.length + '</small></h3><div class="rdt-bul-meds" data-now>' + (on.length ? on.map(function (u) { return xMedal(u, "qui ora"); }).join("") : '<p class="rdt-empty">Ponti vuoti. Solo il vento sull’Erinin.</p>') + "</div>" +
      '<p class="rdt-bul-sub">' + esc(num(".online_guests")) + " visitatori · " + esc(num(".online_anon")) + ' nascosti come Uomini Grigi · <a href="/?act=Online">chi c’è e dove</a></p></article>' +
      '<article class="rdt-bul-c"><h3>' + ico("hourglass", 15) + 'Passati di qui<small>7 giorni</small></h3><div class="rdt-bul-ppl" data-week><p class="rdt-empty">Si leggono le firme sul registro…</p></div></article>' +
      '<article class="rdt-bul-c rdt-bul-newc"><h3>' + ico("seal", 15) + 'Ultima scheda approvata</h3><div data-newpg><p class="rdt-empty">Si cerca il sigillo più fresco…</p></div>' +
      (lastA ? '<p class="rdt-bul-sub">Ultimo arrivato: <a href="' + esc(lastA.getAttribute("href")) + '">' + esc(txt(lastA)) + "</a></p>" : "") + "</article>" +
      '<article class="rdt-bul-c"><h3>' + ico("tower", 15) + 'Le Ajah</h3><div class="rdt-bul-houses" data-houses></div><h3>' + ico("crown", 15) + 'Lo staff</h3><div class="rdt-bul-meds is-staff" data-staff></div>' +
      (legend.length ? '<p class="rdt-bul-leg">' + legend.map(function (g) { return "<span>" + esc(g) + "</span>"; }).join("") + "</p>" : "") + "</article></div>";
    var anc = top || bot;
    while (anc.parentNode && anc.parentNode !== d.body && !(anc.parentNode.classList && anc.parentNode.classList.contains("container"))) anc = anc.parentNode;
    anc.parentNode.insertBefore(sec, anc.nextSibling);
    [top, bot].forEach(function (b) { if (b) b.classList.add("rdt-ff-off"); });
    I.d.chars().then(function (l) {
      var live = l.filter(function (c) { return c.status === "approvata" || c.status === "png"; });
      var by = {}, max = 1;
      live.forEach(function (c) { var k = houseKey(c.ajah); if (k) by[k] = (by[k] || 0) + 1; });
      var rows = Object.keys(HOUSES).map(function (k) { return [HOUSES[k].n, by[k] || 0, k]; });
      rows.forEach(function (r) { if (r[1] > max) max = r[1]; });
      q("[data-houses]", sec).innerHTML = rows.map(function (r) { return '<div class="rdt-bul-h h-' + r[2] + '"><span>' + esc(r[0]) + '</span><i><em style="width:' + Math.round(r[1] / max * 100) + '%"></em></i><b>' + r[1] + "</b></div>"; }).join("");
      var nw = l.filter(function (c) { return c.status === "approvata"; }).sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); })[0];
      q("[data-newpg]", sec).innerHTML = nw ? '<a class="rdt-bul-pg" href="/?t=' + nw.t + '">' + (nw.ritratto ? photo(nw.ritratto, "rdt-ph-portrait", nw.nome) : '<span class="rdt-mono">' + esc(nw.nome.charAt(0)) + "</span>") + "<span><b>" + esc(nw.nome) + "</b><small>" + esc(I.d.subOf(nw)) + "</small><em>interpretato da " + esc(nw.player || "—") + "</em></span></a>" : '<p class="rdt-empty">Nessun sigillo, per ora.</p>';
    });
    xMembers().then(function (users) {
      var byId = {};
      users.forEach(function (u) { byId[u.id] = u; });
      var now = q("[data-now]", sec);
      if (on.length) now.innerHTML = on.map(function (u) { var x = byId[u.id] || u; return xMedal(x, "qui ora"); }).join("");
      var week = users.filter(function (u) { return u.on || Date.now() - u.act < 7 * 864e5; }).sort(function (a, b) { return b.act - a.act; });
      q("[data-week]", sec).innerHTML = week.length ? week.slice(0, 12).map(function (u) { return xPerson(u, u.on ? "qui ora" : ago(u.act)); }).join("") : '<p class="rdt-empty">Nessuno, questa settimana.</p>';
      var staff = users.filter(function (u) { return /staff|ammin|moder|admin/i.test(u.grp); });
      q("[data-staff]", sec).innerHTML = staff.length ? staff.map(function (u) { return xMedal(u, u.grp); }).join("") : '<p class="rdt-empty">Lo staff è in viaggio.</p>';
    });
  }

  /* ---------- l'indice (al posto delle categorie di ForumFree) ---------- */
  function xIndex() {
    if (d.body.id !== "board" || q(".rdt-idx")) return;
    var board = q(".board");
    if (!board) return;
    var cats = qa(":scope > li.skin_tbl", board).filter(function (li) { return !li.classList.contains("rdt-cat-game") && q(".big_list > li", li); });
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
        return '<article class="rdt-idx-r' + (unread ? " is-new" : "") + '">' +
          '<a class="rdt-idx-ph" href="/?f=' + f + '">' + (off ? photo(off[0], "", NAMES[f] || txt(a)) : "") + '<span class="rdt-idx-pg">pag. ' + roman(page) + "</span></a>" +
          '<div class="rdt-idx-b"><h4><a href="/?f=' + f + '">' + esc(txt(a)) + "</a>" + (unread ? '<i class="rdt-idx-new">Novità</i>' : "") + "</h4>" +
          (off ? '<p class="rdt-idx-line">' + esc(off[1]) + "</p>" : "") + (desc ? '<p class="rdt-idx-desc">' + esc(desc) + "</p>" : "") +
          (subs.length ? '<p class="rdt-idx-subs">' + subs.map(function (x) { return '<a href="' + esc(x.getAttribute("href")) + '">' + esc(txt(x)) + "</a>"; }).join("") + "</p>" : "") +
          '<footer class="rdt-idx-f"><span><b>' + esc(tp) + "</b> discussioni</span><span><b>" + esc(rp) + "</b> risposte</span>" +
          (lw ? '<span class="rdt-idx-last">' + ico("quill", 13) + '<a href="' + esc(lw.getAttribute("href")) + '">' + esc(txt(lw)) + "</a><small>" + esc(lt) + (lu ? " · " + esc(txt(lu)) : "") + "</small></span>" : '<span class="rdt-idx-last"><small>Ancora nessuna discussione</small></span>') +
          "</footer></div></article>";
      }).join("");
      return '<section class="rdt-idx-cat"><h3><span>' + esc(txt(q("h2", cat))) + '</span></h3><div class="rdt-idx-g">' + rows + "</div></section>";
    }).join("");
    var sec = el("section", "rdt-idx", '<header class="rdt-sec-h"><small class="rdt-kicker">Fuori dal gioco</small><h2>La biblioteca della Torre</h2><p>Avvisi, il Disegno, le schede, i legami e tutto ciò che sta fuori dai personaggi.</p></header>' + html);
    var oldH = q(".rdt-index-h");
    if (oldH) oldH.parentNode.removeChild(oldH);
    board.parentNode.insertBefore(sec, board);
    cats.forEach(function (c) { c.classList.add("rdt-ff-off"); });
    board.classList.add("rdt-board-off");
  }

  /* ---------- le fotografie si muovono solo quando si vedono ---------- */
  function xLive() {
    if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle("is-live", e.isIntersecting); }); }, { rootMargin: "40px" });
    qa(".rdt-photo.rdt-sh-ph, .rdt-photo.rdt-th-ph, .rdt-photo.rdt-front-ph").forEach(function (p) { io.observe(p); });
  }

  /* ---------- il profilo ---------- */
  function xProfile() {
    if (!/^profile$/i.test(param("act"))) return;
    var p = q(".profile");
    if (!p || p.getAttribute("data-rdt2")) return;
    p.setAttribute("data-rdt2", "1");
    var heads = { tab1: "Chi è", tab2: "Nel registro", tab3: "Lettere e contatti", tab4: "Firma", tab5: "Tracker", tab102: "Chi è passato di qui" };
    var open = function () {
      qa(".main_list > li.list", p).forEach(function (li) {
        li.classList.remove("nascosta");
        li.style.display = "";
        if (heads[li.id] && !q(".rdt-pf-h", li)) li.insertAdjacentHTML("afterbegin", '<h3 class="rdt-pf-h">' + heads[li.id] + "</h3>");
      });
      xIcons(p);
    };
    open();
    setTimeout(open, 1200);
    setTimeout(open, 3500);
    var left = q(".skin_tbl > .left", p), grp = q(".profile-group dd", p), mid = param("MID");
    if (left && !q(".rdt-pf-k", left)) {
      left.insertAdjacentHTML("afterbegin", '<small class="rdt-kicker rdt-pf-k">Giocatore n° ' + esc(String(mid).slice(-5)) + "</small>");
      var h2 = q("h2", left);
      if (grp && h2) h2.insertAdjacentHTML("afterend", '<span class="rdt-pf-grp">' + esc(txt(grp)) + "</span>");
      if (mid && mid !== myId()) left.insertAdjacentHTML("beforeend", '<a class="rdt-pf-owl" href="/?act=Msg&CODE=04&MID=' + esc(mid) + '">' + ico("mail", 15) + "Scrivi una lettera</a>");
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
        img.insertAdjacentHTML("beforebegin", ico(XI[i][1], 14, "rdt-ffi"));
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
      b.classList.add("rdt-albo");
      var host = q(".members, .online") || q(".skin_tbl");
      var h = host && q("h2.mtitle", host);
      if (host && !q(".rdt-albo-h", d)) {
        var head = el("header", "rdt-sec-h rdt-albo-h", act === "members" ? '<small class="rdt-kicker">I giocatori</small><h2>Gli iscritti</h2><p>Chi tiene in mano i fili di questo Disegno.</p>' : '<small class="rdt-kicker">In questo momento</small><h2>Chi c’è adesso</h2><p>Chi sta leggendo, e quale pagina ha aperto.</p>');
        host.parentNode.insertBefore(head, host);
        if (h) h.closest("table") && (h.closest("table").style.display = "none");
      }
    }
  }

  /* ---------- la posta (Messenger) e il pannello dell'utente ---------- */
  function xPost() {
    var id = d.body.id;
    if (id !== "msg" && id !== "usercp" && !/usercp/i.test(param("act"))) return;
    d.body.classList.add("rdt-cpanel");
    var cp = q(".cp") || q(".container > .skin_tbl");
    if (!cp || q(".rdt-cp-h")) return;
    var isMsg = id === "msg" || /msg/i.test(param("act"));
    var head = el("header", "rdt-sec-h rdt-cp-h", isMsg ? '<small class="rdt-kicker">La posta</small><h2>Le tue lettere</h2><p>Lettere sigillate, avvisi e la tua rubrica.</p>' : '<small class="rdt-kicker">Il tuo account</small><h2>Il pannello</h2><p>Profilo, avatar, firma e impostazioni del tuo account.</p>');
    cp.parentNode.insertBefore(head, cp);
  }

  /* ---------- risultati di ricerca: il BBCode e il codice del personaggio ---------- */
  function xSearchPage() {
    if (fold(param("act")) !== "search") return;
    d.body.classList.add("rdt-results");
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
    d.body.classList.add("rdt-profile");
    var host = el("section", "rdt-prof-pgs", '<header class="rdt-sec-h"><small class="rdt-kicker">I fili di questo giocatore</small><h2>I personaggi</h2></header><div class="rdt-reg-g"><p class="rdt-empty">Si sfoglia il registro…</p></div>');
    var anchor = q(".profile") || q(".container .skin_tbl");
    if (!anchor) return;
    anchor.parentNode.insertBefore(host, anchor.nextSibling);
    I.d.chars(function (c) { return c.mid === mid; }).then(function (l) {
      q(".rdt-reg-g", host).innerHTML = l.length ? l.map(regCard).join("") : '<p class="rdt-empty">Nessuna scheda, per ora.</p>';
    });
  }
  /* ---------- pagine di servizio: ricerca, membri, errori ---------- */
  function misc() {
    var act = fold(param("act"));
    if (act) d.body.classList.add("rdt-act-" + act.replace(/[^a-z]/g, ""));
    /* link "torna su" */
    var up = el("button", "rdt-up", ico("chev", 18));
    up.type = "button";
    up.setAttribute("aria-label", "Torna in cima");
    up.addEventListener("click", function () { scrollTo({ top: 0, behavior: "smooth" }); });
    d.body.appendChild(up);
    addEventListener("scroll", function () { up.classList.toggle("on", scrollY > 900); }, { passive: true });
  }

  /* =====================================================================
     IL DISEGNO · capitoli del manuale, tiri di dado, Antico Idioma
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
    var s = el("section", "rdt-chaps", '<header class="rdt-sec-h"><small class="rdt-kicker">Da leggere in ordine</small><h2>I capitoli del Disegno</h2></header><div class="rdt-chaps-g"><p class="rdt-empty">Si sfogliano le pagine…</p></div>');
    after.parentNode.insertBefore(s, after);
    chapters().then(function (l) {
      if (!l.length) { s.parentNode.removeChild(s); return; }
      q(".rdt-chaps-g", s).innerHTML = l.map(function (c) {
        var sub = c.desc.replace(/^\s*capitolo\s+[ivxlc\d]+\s*[·:.\-–—]?\s*/i, "");
        return '<a class="rdt-chap-card" href="/?t=' + c.t + '"><i>' + roman(c.no) + "</i><b>" + esc(c.title) + "</b>" + (sub ? "<small>" + esc(sub) + "</small>" : "") + "</a>";
      }).join("");
    });
  }
  /* strumenti dentro i capitoli: {{ajah}}, {{terre}}, {{elementi}} */
  function chapTool(k) {
    k = fold(k);
    if (k === "ajah") return '<div class="rdt-ajah-g is-tool">' + Object.keys(HOUSES).map(function (h, i) { var A = HOUSES[h]; return '<article class="rdt-aj h-' + h + '" style="--c:' + A.c + ';--i:' + i + '" tabindex="0"><span class="rdt-aj-band" aria-hidden="true"></span><h3>' + esc(A.n) + "</h3><small>" + esc(A.m) + "</small><p>" + esc(A.v) + "</p></article>"; }).join("") + "</div>";
    if (k === "terre") return '<div class="rdt-tool-lands">' + Object.keys(TREE).map(function (a) { var A = AREAS[a]; return '<div class="rdt-tl" style="--ac:' + A.c + '"><b><i>' + A.num + "</i>" + esc(A.n) + "</b><small>" + esc(A.s) + "</small>" + TREE[a].map(function (p) { return '<a href="/?f=' + p[0] + '">' + esc(NAMES[p[0]]) + "</a>"; }).join("") + "</div>"; }).join("") + "</div>";
    if (k === "elementi") return '<div class="rdt-pw-el is-tool">' + ELEM.map(function (e) { return '<span class="rdt-el on"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + e[2] + '"/></svg><b>' + e[1] + "</b></span>"; }).join("") + "</div>";
    return "";
  }
  function chapter(cell, post) {
    var raw = unHtml(cell.innerHTML.replace(/<(\/?)(?:b|strong)>/gi, "[$1b]").replace(/<(\/?)(?:i|em)>/gi, "[$1i]")).replace(/#capitolo/gi, "");
    var blocks = raw.replace(/\r/g, "").split("\n"), secs = [], cur = { id: "intro", t: "", html: [] }, buf = [], defs = [];
    function flushP() { if (buf.length) { cur.html.push("<p>" + bb(buf.join("\n")) + "</p>"); buf = []; } }
    function flushD() { if (defs.length) { cur.html.push('<div class="rdt-defs">' + defs.join("") + "</div>"); defs = []; } }
    var code = null;
    blocks.forEach(function (ln) {
      if (code) {
        if (/^\s*\[\/code\]\s*$/i.test(ln)) { cur.html.push('<div class="rdt-code"><button type="button" class="rdt-code-cp" data-rdt-copy>' + ico("scroll", 14) + 'Copia</button><pre>' + esc(code.join("\n").replace(/^\n+|\n+$/g, "")) + "</pre></div>"); code = null; }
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
      if (df) { flushP(); defs.push('<div class="rdt-def"><b>' + bb(df[1]) + "</b><span>" + bb(df[2]) + "</span></div>"); return; }
      if (li) { flushP(); flushD(); var last = cur.html[cur.html.length - 1]; var item = "<li>" + bb(li[1]) + "</li>"; if (last && /^<ul class="rdt-ul">/.test(last)) cur.html[cur.html.length - 1] = last.replace(/<\/ul>$/, item + "</ul>"); else cur.html.push('<ul class="rdt-ul">' + item + "</ul>"); return; }
      if (nt) { flushP(); flushD(); cur.html.push('<aside class="rdt-note">' + ico("flame", 15) + "<p>" + bb(nt[1]) + "</p></aside>"); return; }
      if (!ln.trim()) { flushP(); flushD(); return; }
      flushD();
      buf.push(ln);
    });
    flushP(); flushD();
    if (cur.t || cur.html.length) secs.push(cur);
    var desc = txt(q(".topic .mback .mdesc") || q(".topic .mback_center .desc")), no = chapNo(desc);
    var sub = desc.replace(/^\s*capitolo\s+[ivxlc\d]+\s*[·:.\-–—]?\s*/i, "");
    var titled = secs.filter(function (s) { return s.t; });
    var art = el("article", "rdt-chap");
    art.innerHTML = '<header class="rdt-chap-h">' + wheelSvg("rdt-chap-wheel") + '<small class="rdt-kicker">' + (no ? "Capitolo " + roman(no) : "Il Disegno") + "</small><h2>" + esc(topicTitle()) + "</h2>" + (sub ? "<p>" + esc(sub) + "</p>" : "") + stole("rdt-chap-stole") + "</header>" +
      '<div class="rdt-chap-g">' + (titled.length > 1 ? '<nav class="rdt-chap-toc" aria-label="In questo capitolo"><small class="rdt-kicker">In questo capitolo</small>' + titled.map(function (s, i) { return '<a href="#cp-' + s.id + '"><i>' + (i + 1) + "</i>" + esc(s.t) + "</a>"; }).join("") + "</nav>" : "") +
      '<div class="rdt-chap-body">' + secs.map(function (s) { return '<section class="rdt-chap-s" id="cp-' + s.id + '">' + (s.t ? "<h3>" + esc(s.t) + "</h3>" : "") + s.html.join("") + "</section>"; }).join("") + "</div></div>" +
      '<nav class="rdt-chap-nav" data-rdt-chapnav></nav>';
    var edit = "";
    if (isStaff() && post) { var ed = q('a[href*="CODE=08"]', post); if (ed) edit = '<a class="rdt-cp-edit" href="' + esc(ed.getAttribute("href")) + '">' + ico("quill", 13) + " Modifica il capitolo</a>"; }
    cell.innerHTML = "";
    if (edit) cell.insertAdjacentHTML("beforeend", '<div class="rdt-cp-crumbs"><nav class="rdt-crumbs"><a href="/?f=' + S.manuale + '">Il Disegno</a></nav>' + edit + "</div>");
    cell.appendChild(art);
    d.body.classList.add("rdt-chap-page");
    chapters().then(function (l) {
      var i = -1, t = tid();
      l.forEach(function (c, k) { if (c.t === t) i = k; });
      var nav = q("[data-rdt-chapnav]", art);
      if (i < 0 || !nav) return;
      var p = l[i - 1], n = l[i + 1];
      nav.innerHTML = (p ? '<a class="is-prev" href="/?t=' + p.t + '"><small>' + ico("arrow", 13) + " Capitolo " + roman(p.no) + "</small><b>" + esc(p.title) + "</b></a>" : "<span></span>") +
        '<a class="is-up" href="/?f=' + S.manuale + '">' + ico("book", 16) + "Tutti i capitoli</a>" +
        (n ? '<a class="is-next" href="/?t=' + n.t + '"><small>Capitolo ' + roman(n.no) + " " + ico("arrow", 13) + "</small><b>" + esc(n.title) + "</b></a>" : "<span></span>");
    });
  }

  d.addEventListener("click", function (e) {
    var b = e.target.closest("[data-rdt-copy]");
    if (!b) return;
    var pre = b.parentNode.querySelector("pre"), txt0 = pre ? pre.textContent : "";
    var done = function () { var o = b.innerHTML; b.innerHTML = ico("seal", 14) + "Copiato"; setTimeout(function () { b.innerHTML = o; }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt0).then(done, function () {});
    else { var ta = el("textarea"); ta.value = txt0; d.body.appendChild(ta); ta.select(); try { d.execCommand("copy"); done(); } catch (er) {} ta.remove(); }
  });

  /* ---------- i tiri: [tira 1d20+5 cd 15 Percezione] ----------
     Il risultato dipende dal numero del messaggio: e' uguale per tutti e modificare il testo non lo cambia.
     Sul d20 il 20 naturale e' un critico, l'1 naturale un disastro. Riesce chi raggiunge la CD. */
  var ROLL = /\[\s*tira\s+([0-9]{0,2})d(4|6|8|10|12|20|100)\s*(?:([+-])\s*([0-9]{1,3}))?(?:\s+cd\s*([0-9]{1,3}))?(?:\s+([^\]]{1,40}))?\s*\]/gi;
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
  function roll(m, seed) {
    var n = Math.max(1, Math.min(10, parseInt(m[1] || "1", 10))), sides = +m[2], mod = m[4] ? (m[3] === "-" ? -1 : 1) * +m[4] : 0, cd = m[5] ? +m[5] : null, r = rng(seed), faces = [], tot = 0, note = "";
    for (var i = 0; i < n; i++) { var f = 1 + Math.floor(r() * sides); faces.push(f); tot += f; }
    if (n === 1 && sides === 20) note = faces[0] === 20 ? "critico" : faces[0] === 1 ? "disastro" : "";
    tot += mod;
    var ok = cd == null ? null : note === "critico" ? true : note === "disastro" ? false : tot >= cd;
    return { expr: (n > 1 ? n : "") + "d" + sides + (mod ? (mod > 0 ? "+" : "−") + Math.abs(mod) : ""), faces: faces, tot: tot, cd: cd, ok: ok, note: note, what: (m[6] || "").trim() };
  }
  function rolls() {
    if (d.body.id !== "topic" && d.body.id !== "send") return;
    qa("li.post").forEach(function (li) {
      if (li.getAttribute("data-rdt-dice")) return;
      var pid = String(li.id || "").replace(/[^0-9]/g, "");
      var w = d.createTreeWalker(li, NodeFilter.SHOW_TEXT), nodes = [], t;
      while ((t = w.nextNode())) if (/\[\s*tira\s/i.test(t.nodeValue) && !(t.parentNode.closest && t.parentNode.closest("textarea, .rdt-ds-raw"))) nodes.push(t);
      li.setAttribute("data-rdt-dice", "1");
      if (!nodes.length) return;
      var k = 0;
      nodes.forEach(function (tn) {
        var s = tn.nodeValue, frag = d.createDocumentFragment(), last = 0, m;
        ROLL.lastIndex = 0;
        while ((m = ROLL.exec(s))) {
          frag.appendChild(d.createTextNode(s.slice(last, m.index)));
          var span = d.createElement("span");
          if (!pid) {
            span.className = "rdt-roll is-wait";
            span.innerHTML = '<i class="rdt-die">?</i><b>' + esc(m[0].replace(/^\[\s*tira\s+|\s*\]$/gi, "")) + "</b><em>il dado si lancia quando il messaggio è inviato</em>";
          } else {
            var R = roll(m, "ruota:" + pid + ":" + k++);
            span.className = "rdt-roll" + (R.ok === true ? " is-ok" : R.ok === false ? " is-ko" : "") + (R.note ? " is-" + (R.note === "critico" ? "crit" : "fumble") : "");
            span.title = "Tiro legato al messaggio n. " + pid + ": è uguale per tutti e non cambia.";
            span.innerHTML = '<i class="rdt-die">' + esc(R.faces[0]) + "</i>" + (R.what ? "<u>" + esc(R.what) + "</u>" : "") + "<b>" + esc(R.expr) + "</b>" +
              (R.faces.length > 1 ? "<small>" + esc(R.faces.join(" + ")) + "</small>" : "") + "<strong>" + R.tot + "</strong>" +
              (R.cd != null ? "<em>CD " + R.cd + " · " + (R.ok ? "riuscito" : "fallito") + "</em>" : "") + (R.note ? '<em class="rdt-roll-n">' + R.note + "</em>" : "");
          }
          frag.appendChild(span);
          last = ROLL.lastIndex;
        }
        frag.appendChild(d.createTextNode(s.slice(last)));
        tn.parentNode.replaceChild(frag, tn);
      });
    });
  }

  /* ---------- l'Antico Idioma: le parole si accendono al passaggio ---------- */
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
      qa("li.post .rdt-prose, li.post .rdt-chap-body, li.post .rdt-ds2-prose").forEach(function (root) {
        if (root.getAttribute("data-ot")) return;
        root.setAttribute("data-ot", "1");
        var w = d.createTreeWalker(root, NodeFilter.SHOW_TEXT), t, nodes = [];
        while ((t = w.nextNode())) if (OTR.test(t.nodeValue) && !(t.parentNode.closest && t.parentNode.closest("a, abbr, h2, h3, h4, button, .rdt-roll"))) nodes.push(t);
        nodes.forEach(function (tn) {
          var s = tn.nodeValue, frag = d.createDocumentFragment(), m, guard = 0;
          while ((m = s.match(OTR)) && guard++ < 20) {
            var i = m.index + m[1].length;
            frag.appendChild(d.createTextNode(s.slice(0, i)));
            var ab = d.createElement("abbr");
            ab.className = "rdt-ot";
            ab.title = "Antico Idioma: " + (OTM[m[2].toLowerCase().replace(/’/g, "'")] || "");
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
    H.classList.add("rdt-skin");
    if (!H.classList.contains("rdt-luce")) H.classList.add("rdt-notte");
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
    d.body.classList.add("rdt-ready");
    /* il registro si aggiorna in silenzio */
    setTimeout(function () { I.d.index(); }, 1200);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", init);
  else init();
})();
