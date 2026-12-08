/* Relicarium GDR - avvio (relicariumprove.forumfree.it). Codice di Skylark.
   Si carica per primo dal riquadro "in cima": tema (Giorno/Notte) e ingresso riservato:
   chi non ha un account vede solo la copertina chiusa del taccuino, con l'elastico. */
(function () {
  var H = document.documentElement;
  H.classList.add("rel-skin");
  var t = null;
  try { t = JSON.parse(localStorage.getItem("rel:theme") || "null"); } catch (e) {}
  H.classList.add(t === "giorno" ? "rel-giorno" : "rel-notte");
  var b = document.body;
  if (!b || !/(^|\s)guest(\s|$)/.test(b.className)) return;
  if (/[?&]act=(Login|Reg|Lost_?Pass|Activate|Privacy)/i.test(location.search)) return;
  H.classList.add("rel-locked");
  var night = t !== "giorno";
  var desk = night ? "#0c1a33" : "#cdb894", cover = night ? "#183766" : "#6d4a2f", cover2 = night ? "#112a52" : "#5a3b24", ink = night ? "#eef3fb" : "#f3e7cf", band = night ? "#f2b84b" : "#1d1712", line = night ? "rgba(220,232,255,.10)" : "rgba(80,55,25,.10)";
  var grid = 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><path d="M64 0H0v64" fill="none" stroke="' + line + '" stroke-width="1"/></svg>') + '")';
  var css = document.createElement("style");
  css.textContent =
    "html.rel-locked body>*:not(#rel-gate){display:none!important}" +
    "html.rel-locked body{overflow:hidden!important;padding:0!important;margin:0!important;background:" + desk + "!important}" +
    "#rel-gate{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;background:" + grid + "," + desk + ";font-family:'Literata',Georgia,serif;color:" + ink + "}" +
    "#rel-gate::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 60% 70% at 50% 50%,transparent 40%,rgba(0,0,0,.35) 100%)}" +
    "#rel-gate .rg-book{position:relative;width:min(420px,86vw);height:min(580px,82vh);border-radius:6px 16px 16px 6px;background:linear-gradient(90deg," + cover2 + " 0 22px," + cover + " 22px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.06),inset 26px 0 30px -20px rgba(0,0,0,.5),0 40px 80px rgba(0,0,0,.45),6px 6px 0 -2px #efe6d2,9px 9px 0 -3px #e4d8bd;transform:rotate(-2deg);animation:rgin .9s cubic-bezier(.2,.8,.2,1)}" +
    "#rel-gate .rg-book::after{content:'';position:absolute;top:-6px;bottom:-6px;right:58px;width:13px;border-radius:3px;background:" + band + ";box-shadow:0 2px 6px rgba(0,0,0,.4)}" +
    "#rel-gate .rg-lab{position:absolute;left:58px;right:96px;top:120px;padding:22px 22px 20px;background:#f3ead7;color:#2a2118;border-radius:3px;box-shadow:0 6px 14px rgba(0,0,0,.3);text-align:center}" +
    "#rel-gate .rg-lab::before{content:'';position:absolute;inset:6px;border:1px solid rgba(42,33,24,.35)}" +
    "#rel-gate small{display:block;font:500 11px/1.3 'IBM Plex Mono',monospace;letter-spacing:.18em;text-transform:uppercase;opacity:.7}" +
    "#rel-gate h1{margin:8px 0 2px;font:600 clamp(40px,9vw,54px)/1 'Fraunces',Georgia,serif;letter-spacing:-.01em;color:#2a2118}" +
    "#rel-gate .rg-hand{display:block;margin-top:6px;font:400 20px/1.2 'Kalam',cursive;color:#1d6b73;transform:rotate(-2deg)}" +
    "#rel-gate p{position:absolute;left:58px;right:96px;bottom:110px;margin:0;font:italic 16px/1.5 'Literata',Georgia,serif;text-align:center;color:" + ink + ";opacity:.92}" +
    "#rel-gate .rg-b{position:absolute;left:58px;right:96px;bottom:48px;display:flex;gap:10px;justify-content:center}" +
    "#rel-gate a{display:inline-flex;align-items:center;justify-content:center;min-width:118px;height:40px;padding:0 16px;border:1px solid " + ink + ";border-radius:3px;font:500 12px/1 'IBM Plex Mono',monospace;letter-spacing:.14em;text-transform:uppercase;text-decoration:none;color:" + ink + ";transition:all .2s}" +
    "#rel-gate a.on,#rel-gate a:hover{background:" + ink + ";color:" + cover + "}" +
    "#rel-gate .rg-stamp{position:absolute;right:104px;top:300px;width:92px;height:92px;border:2px solid #b23a2e;border-radius:50%;display:grid;place-items:center;color:#b23a2e;font:600 11px/1.1 'IBM Plex Mono',monospace;letter-spacing:.12em;text-align:center;text-transform:uppercase;transform:rotate(14deg);opacity:.85;background:rgba(243,234,215,.08)}" +
    "@keyframes rgin{from{opacity:0;transform:translateY(30px) rotate(-5deg)}}" +
    "@media (prefers-reduced-motion:reduce){#rel-gate .rg-book{animation:none}}";
  document.head.appendChild(css);
  var g = document.createElement("div");
  g.id = "rel-gate";
  g.innerHTML = '<div class="rg-book"><div class="rg-lab"><small>Taccuino di campo n° 1</small><h1>Relicarium</h1><small>Europa · oggi</small><span class="rg-hand">riservato ai Cercatori</span></div>' +
    '<span class="rg-stamp">Ordine<br>del<br>Relicarium</span>' +
    "<p>Il taccuino è chiuso con l’elastico.<br>Per aprirlo basta un account ForumFree.</p>" +
    '<div class="rg-b"><a class="on" href="/?act=Login">Accedi</a><a href="https://accounts.forumfree.it/?act=Reg&amp;cid=1086345">Registrati</a></div></div>';
  b.appendChild(g);
})();
