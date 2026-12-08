/* La Ruota del Tempo GDR - avvio (tentativimarvelz.forumfree.it). Codice di Skylark.
   Si carica per primo dal riquadro "in cima": tema (Notte/Luce) e ingresso riservato:
   chi non ha un account vede solo le porte chiuse di Tar Valon, con la Ruota che gira. */
(function () {
  var H = document.documentElement;
  H.classList.add("rdt-skin");
  var t = null;
  try { t = JSON.parse(localStorage.getItem("rdt:theme") || "null"); } catch (e) {}
  H.classList.add(t === "luce" ? "rdt-luce" : "rdt-notte");
  var b = document.body;
  if (!b || !/(^|\s)guest(\s|$)/.test(b.className)) return;
  if (/[?&]act=(Login|Reg|Lost_?Pass|Activate|Privacy)/i.test(location.search)) return;
  H.classList.add("rdt-locked");
  var lum = t === "luce";
  var bg = lum ? "#f3f1ec" : "#0b0e16", ink = lum ? "#171b26" : "#efedf5", gold = lum ? "#8a6a22" : "#e6cd8c";
  var spokes = "";
  for (var i = 0; i < 7; i++) {
    var a = (i / 7) * Math.PI * 2 - Math.PI / 2;
    spokes += '<path d="M' + (Math.cos(a) * 16).toFixed(1) + " " + (Math.sin(a) * 16).toFixed(1) + "L" + (Math.cos(a) * 84).toFixed(1) + " " + (Math.sin(a) * 84).toFixed(1) + '"/>';
  }
  var css = document.createElement("style");
  css.textContent =
    "html.rdt-locked body>*:not(#rdt-gate){display:none!important}" +
    "html.rdt-locked body{overflow:hidden!important;padding:0!important;margin:0!important;background:" + bg + "!important}" +
    "#rdt-gate{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;background:" + bg + ";font-family:'Spectral',Georgia,serif;color:" + ink + ";overflow:hidden}" +
    "#rdt-gate .rg-ph{position:absolute;inset:-4%;background:url(https://images.unsplash.com/photo-1581888517319-570283943d82?w=1800&q=60&auto=format&fit=crop) center 60%/cover;filter:saturate(.55) brightness(" + (lum ? ".95" : ".55") + ");animation:rgz 40s ease-in-out infinite alternate}" +
    "#rdt-gate .rg-ph::after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 55% 60% at 50% 48%,transparent 0%," + bg + " 78%),linear-gradient(180deg,transparent 40%," + bg + " 100%)}" +
    "#rdt-gate .rg-w{position:absolute;left:50%;top:50%;width:min(760px,120vw);height:min(760px,120vw);margin:calc(min(760px,120vw)/-2) 0 0 calc(min(760px,120vw)/-2);opacity:" + (lum ? ".16" : ".2") + ";animation:rgt 140s linear infinite}" +
    "#rdt-gate .rg-w *{fill:none;stroke:" + gold + ";stroke-width:1.2}" +
    "#rdt-gate .rg-box{position:relative;width:min(470px,88vw);padding:44px 38px 34px;text-align:center;background:" + (lum ? "rgba(243,241,236,.82)" : "rgba(11,14,22,.72)") + ";-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);border:1px solid " + (lum ? "rgba(23,27,38,.22)" : "rgba(230,205,140,.28)") + ";box-shadow:0 30px 90px rgba(0,0,0,.5)}" +
    "#rdt-gate .rg-box::before{content:'';position:absolute;left:0;right:0;top:0;height:4px;background:linear-gradient(90deg,#4f7fc4 0 14.28%,#b3393a 0 28.57%,#4f8f55 0 42.85%,#c9a227 0 57.14%,#e8e6e0 0 71.42%,#8e9196 0 85.71%,#8a5d3b 0)}" +
    "#rdt-gate .rg-flame{width:22px;height:34px;margin:0 auto 14px;background:" + (lum ? "#171b26" : "#f6f3ea") + ";clip-path:path('M11 0C15 8 22 15 22 22a11 11 0 0 1-22 0C0 15 7 8 11 0Z');filter:drop-shadow(0 0 12px rgba(255,240,200,.6))}" +
    "#rdt-gate small{display:block;font:500 12px/1.3 'Spectral SC','Spectral',Georgia,serif;letter-spacing:.24em;color:" + gold + "}" +
    "#rdt-gate h1{margin:10px 0 6px;font:400 clamp(34px,7vw,48px)/1.05 'Marcellus SC','Marcellus',Georgia,serif;letter-spacing:.06em;color:" + ink + "}" +
    "#rdt-gate p{margin:12px 0 24px;font:italic 17px/1.5 'Spectral',Georgia,serif;opacity:.9}" +
    "#rdt-gate .rg-b{display:flex;gap:10px;justify-content:center}" +
    "#rdt-gate a{display:inline-flex;align-items:center;justify-content:center;min-width:130px;height:42px;padding:0 18px;border:1px solid " + (lum ? "rgba(23,27,38,.5)" : "rgba(239,237,245,.45)") + ";font:500 14px/1 'Spectral SC','Spectral',Georgia,serif;letter-spacing:.14em;text-decoration:none;color:" + ink + ";transition:all .25s}" +
    "#rdt-gate a.on,#rdt-gate a:hover{background:" + ink + ";color:" + bg + ";border-color:" + ink + "}" +
    "@keyframes rgz{to{transform:scale(1.08) translateY(-2%)}}@keyframes rgt{to{transform:rotate(360deg)}}" +
    "@media (prefers-reduced-motion:reduce){#rdt-gate .rg-ph,#rdt-gate .rg-w{animation:none}}";
  document.head.appendChild(css);
  var g = document.createElement("div");
  g.id = "rdt-gate";
  g.innerHTML = '<div class="rg-ph"></div><svg class="rg-w" viewBox="-100 -100 200 200" aria-hidden="true"><circle r="84"/><circle r="94"/><circle r="16"/>' + spokes + "</svg>" +
    '<div class="rg-box"><div class="rg-flame" aria-hidden="true"></div><small>Tar Valon · 979 NE</small><h1>La Ruota del Tempo</h1>' +
    "<p>I ponti dell’Isola sono chiusi per la notte.<br>Per entrare serve un account ForumFree.</p>" +
    '<div class="rg-b"><a class="on" href="/?act=Login">Accedi</a><a href="https://accounts.forumfree.it/?act=Reg&amp;cid=1086345">Registrati</a></div></div>';
  b.appendChild(g);
})();
