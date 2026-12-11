// La valle che si vede (Bellezza, 39ª). Legge la traccia scritta da traccia.py
// (gioco/motore/luoghi/valle.py della Mente, mai toccato) e la fa vivere sulla mappa.
"use strict";
(() => {
const $ = (s) => document.querySelector(s);
const tela = $("#mappa"), ctx = tela.getContext("2d");
const LI = window.LINGUA || "it", Pa = window.PAROLE[LI];   // le parole della pagina: parole_it.js, parole_en.js
const NOMI_TIPO = Pa.tipo;
const BENE_COL = {grano:"#e8c25a", minerale:"#b9674a", manufatti:"#8fb8d8"};
const NOTEVOLI = new Set(["miniera","officina","banchina","quartiere","cantiere"]);
const fmt = Pa.n;
const segno = (n) => (n > 0 ? "+" : n < 0 ? "−" : "±") + fmt(Math.abs(n));
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
function hash(s){ let h = 2166136261; for (let i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return ((h >>> 0) % 100000) / 100000; }
// le frasi del mondo le scrive il motore: in italiano in x e d, nelle altre lingue in e[lingua]
const voce = Pa.aggiusta;
const frase = (e) => LI === "it" || !e[LI] ? voce(e.x) : e[LI].x || e.x, dettoDi = (e) => LI === "it" ? e.d : e[LI] && e[LI].d;
const riduci = matchMedia("(prefers-reduced-motion: reduce)").matches;
// (41ª) la valle viva: con <meta name="viva" content="worker.js"> la pagina non legge una traccia scritta prima,
// fa correre il motore vero (valle.py in Pyodide, nel worker della Mente) un mese alla volta, e chi guarda governa
const VIVA = document.querySelector('meta[name="viva"]')?.content || null;
if (VIVA) document.documentElement.classList.add("viva");

// ---------------------------------------------------------------- tema
let notte = false;
function leggiTema(){
  const t = document.documentElement.dataset.theme;
  notte = t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
}
leggiTema();
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => { leggiTema(); terreno = null; if (S3) S3.notte(notte); });

// ---------------------------------------------------------------- dati
const mondi = {};
let D = null, mondo = "S";
const ORDINE_MONDI = ["S", "B", "A"];
async function carica(k){
  if (!mondi[k]) { const r = await fetch(`valle_${k}.json`); mondi[k] = prepara(await r.json()); }
  return mondi[k];
}
// u lungo il fiume (Altofiume a sinistra, il Porto e il mare a destra), v di traverso (Colle Ferro in alto, l'Oasi in basso)
const UV = (x, y) => [y + 280, -x];
function prepara(d){
  d.P = d.P || {};   // (8/12) prepara torna a ogni mese: rifare i luoghi da capo li rimetteva in mezzo al fiume, coi nomi, i clic e i bagliori
  for (const [id, l] of Object.entries(d.luoghi)) { if (d.P[id]) continue; const [u, v] = UV(l.x, l.y); d.P[id] = {id, nome:l.n, u, v, terra:l.terra}; }
  // il massimo di ogni corpo in ogni luogo, per i campi lasciati incolti e i posti fissi
  d.max = {};
  for (const m of d.M) for (const [id, s] of Object.entries(m.L)) for (const [k, n] of Object.entries(s.c)) {
    const key = id + "/" + k; d.max[key] = Math.max(d.max[key] || 0, n);
  }
  d.tot = d.M.map((m) => Object.values(m.L).reduce((a, s) => a + s.g, 0));
  d.att = d.M.map((m) => { let n = 0, mo = 0; for (const e of m.ev){ if (e.t === "nascita") n++; else if (e.t === "morte") mo++; } return [n, mo]; });
  // le pietre miliari della linea del tempo
  d.pietre = [];
  d.M.forEach((m, i) => m.ev.forEach((e) => {
    if (e.k === "cantiere" && e.t === "nascita") d.pietre.push({i, t:"cantiere"});
    if (e.t === "legame") d.pietre.push({i, t:"apre"});
    if (e.t === "fame") d.pietre.push({i, t:"fame"});
  }));
  d.ferrovia = null;
  d.opere = d.opere || [];
  const can = d.opere.find((o) => o.k === "cantiere" && o.fe);
  if (can) d.ferrovia = {da:can.nm, a:can.mm >= 0 ? can.mm : can.nm + 18, A:can.fe.a, B:can.fe.b, o:d.opere.indexOf(can)};
  else { const c = d.pietre.find((p) => p.t === "cantiere"), a = d.pietre.find((p) => p.t === "apre");
    if (c) d.ferrovia = {da:c.i, a:a ? a.i : c.i + 18, A:"colle", B:"porto"}; }
  // (40ª) i posti fissi: ciò che nasce prende il primo posto libero del suo luogo e lo tiene finché vive,
  // così un'opera resta dove è nata e un quartiere chiuso lascia il suo buco
  d.slot = {}; d.posto = {};
  for (const [key, lista] of Object.entries(d.vita || {})){
    const liberi = [], occ = [], out = [];
    let n = 0;
    for (const [nm, mm, k] of lista){
      for (let j = occ.length - 1; j >= 0; j--) if (occ[j].mm >= 0 && occ[j].mm <= nm){ liberi.push(occ[j].s); occ.splice(j, 1); }
      liberi.sort((a, b) => a - b);
      const sl = liberi.length ? liberi.shift() : n++;
      const b = {nm, mm, k, s:sl}; occ.push(b); out.push(b);
      if (k >= 0) d.posto[k] = {key, s:sl};
    }
    d.slot[key] = out; d.max[key] = Math.max(d.max[key] || 0, n);
  }
  // le opere nella linea del tempo: dove lo Stato ha messo la mano
  d.opere.forEach((o, k) => { if (o.k !== "cantiere") d.pietre.push({i:o.nm, t:"opera", k}); });
  d.rifiuti = [];
  d.M.forEach((m, i) => m.ev.forEach((e) => { if (e.t === "leva" && /^Lo Stato vorrebbe/.test(e.x)) d.rifiuti.push({i, e}); }));
  return d;
}

// ---------------------------------------------------------------- geometria del mondo
const B = {u0:-28, u1:318, v0:-122, v1:104};
let vista = {s:3, ox:0, oy:0};
// (g1766) la scena: il plastico della valle, disegnato in WebGL sotto questo foglio (gioco/disegno/scena.js). Se c'è, qui restano
// nomi, notizie, bandiere e impulsi; se non c'è, o se cade, tutto torna il disegno di prima: S3 = null, KY = 1, KH = 0.
let S3 = null, KY = 1, KH = 0;
let zoom = {k:1, cu:0, cv:0};
const TESTA = () => (telefono() ? 64 : 30) * ui(), PIEDE = () => (telefono() ? 72 : 92) * ui();   // quanto tengono per sé la data e il tempo, stampati sulla mappa
function ui(){ return parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--ui")) || 1; }
let W = 0, H = 0, dpr = 1;
let registro = false, governo = false;   // le opere dello Stato; il governo della valle viva
// (7/12) i fogli stanno tutti a destra, uno alla volta. La valle non si rimpicciolisce per fargli posto: scorre, quanto basta perché il paese
// di cui parla il foglio resti in vista (il governo e le opere parlano dalla Capitale). spinta = di quanti pixel è scorsa adesso
let spinta = 0, spintaM = 0;
function mira(){
  const f = telefono() ? null : aperto ? $("#fascicolo") : registro ? $("#opere") : governo ? $("#governo") : null, P = f && D && D.P[aperto || "capitale"];
  spintaM = P ? clamp(X(P.u) + spinta - (f.getBoundingClientRect().left - 130 * ui()), 0, 0.34 * W) : 0;
  if (riduci || !S3){ spinta = spintaM; adatta(); }
}
function adatta(){
  dpr = Math.min(2, window.devicePixelRatio || 1);
  W = innerWidth; H = innerHeight;
  if (S3 && telefono()) return spegni("finestra stretta");
  tela.width = W * dpr; tela.height = H * dpr;
  inquadra();
  disegnaTempo();
  posizionaInvito();
}
function inquadra(){
  const hUtile = H - TESTA() - PIEDE();
  const wUtile = W;
  // (g1759) sul telefono in verticale la mappa sta in alto e riempie la sua fascia fino ai bordi del terreno;
  // sotto c'è un pannello per le notizie, che così non coprono più niente (cinque occhi su sei: «il telefono è rotto»)
  let hMappa = hUtile;
  if (telefono()){
    const sw = wUtile / (B.u1 - B.u0), cv0 = (B.v0 + B.v1) / 2;
    hMappa = Math.max((B.v1 - B.v0) * sw, Math.min(hUtile - 170, 2 * Math.min(cv0 - TB.v0, TB.v1 - cv0) * sw - 4));
  }
  mappaBasso = TESTA() + hMappa;
  document.documentElement.style.setProperty("--mappa-basso", mappaBasso + "px");
  const s0 = Math.min(wUtile / (B.u1 - B.u0), hMappa / ((B.v1 - B.v0) * KY));
  vista.s = s0 * zoom.k;
  // (45ª) al computer la valle sale di 5 km: sopra Colle Ferro c'era aria, sotto il nome dell'Oasi toccava il piede
  const cu = zoom.k === 1 ? (B.u0 + B.u1) / 2 : zoom.cu, cv = zoom.k === 1 ? mezzoV() : zoom.cv;
  vista.ox = W / 2 - spinta - cu * vista.s;
  vista.oy = TESTA() + hMappa / 2 - cv * vista.s * KY;
}
// (g1766) la camera vola: lo zoom cambia a passo costante per l'occhio, e il punto guardato corre dritto sullo schermo
let volo = 0;
function vola(k, u, v, ms, alto = 0.5){
  const n = ++volo, s1 = vista.s / zoom.k, c = [(B.u0 + B.u1) / 2, mezzoV()];
  const k0 = zoom.k, a = k0 === 1 ? c : [zoom.cu, zoom.cv], b = u == null ? c : [u, v + (0.5 - alto) * H / (s1 * k * KY)];
  const fine = () => { zoom = {k, cu:b[0], cv:b[1]}; if (S3) inquadra(); else adatta(); };
  if (!ms || riduci || !S3) return fine();
  const t0 = performance.now();
  const passo = (ora) => {
    if (n !== volo || !S3) return;
    const f = clamp((ora - t0) / ms, 0, 1); if (f >= 1) return fine();
    const e = f < 0.5 ? 4 * f * f * f : 1 - Math.pow(2 - 2 * f, 3) / 2, kk = k0 * Math.pow(k / k0, e);
    const g = Math.abs(k - k0) < 0.01 ? 1 - e : (1 / kk - 1 / k) / (1 / k0 - 1 / k);
    zoom = {k:kk === 1 ? 1.0001 : kk, cu:lerp(b[0], a[0], g), cv:lerp(b[1], a[1], g)}; inquadra();
    requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}
const mezzoV = () => S3 ? -19 : (B.v0 + B.v1) / 2 + (telefono() ? 0 : 5);   // il centro della valle intera
const telefono = () => W <= 640 && H > W;
let mappaBasso = 0;   // dove finisce la mappa: sul telefono lì comincia il pannello delle notizie
// l'invito: sul computer in basso al centro se non copre un luogo (copriva l'Oasi), se no in alto; sul telefono nel pannello (CSS)
function posizionaInvito(){
  const inv = $("#invito"); if (!inv || inv.hidden) return;
  inv.style.left = inv.style.bottom = inv.style.maxWidth = "";
  if (telefono()) return;
  // in basso, fra la scala del tempo e i bottoni: lì non copre nessun paese. Se non c'è posto (con le opere, a 1280), sopra i bottoni, a destra
  const a = telaT.getBoundingClientRect().right + 16 * ui(), b = ($("#opere-btn").hidden ? $("#governo-btn") : $("#opere-btn")).getBoundingClientRect().left - 24 * ui();
  if (b - a < 300 * ui()){ inv.style.maxWidth = 440 * ui() + "px"; inv.style.left = W - 22 * ui() - inv.offsetWidth / 2 + "px"; return; }
  inv.style.maxWidth = Math.min(b - a, 440 * ui()) + "px"; inv.style.left = (a + b) / 2 + "px"; inv.style.bottom = 22 * ui() + "px";
}
const X = (u) => vista.ox + u * vista.s, Y = (v) => vista.oy + v * vista.s * KY;
const YQ = (u, v) => Y(v) - (S3 ? S3.quota(u, v) * vista.s * KH : 0), YP = (P) => YQ(P.u, P.v);   // con la quota del terreno
const daSchermo = (x, y) => [(x - vista.ox) / vista.s, (y - vista.oy) / vista.s / KY];

// il fiume: da sopra Altofiume al mare, passando dai sei luoghi d'acqua.
// (46ª) Ha la forma di un fiume vero: le anse sono quelle del Douro (OpenStreetMap, dalla foce a oltre Barca d'Alva,
// 201 km di fiume per 141 in linea d'aria), scalate sulla valle senza deformarle; una curva lenta lo porta ai paesi.
// Prima erano due sinusoidi (sinuosità 1,014): «fatta da una macchina». Cambia solo il disegno, il motore no
// (Mondo, valle_douro.md: con le sole x,y l'impronta resta ab903cc960d88b8b). Rifare: python3 douro/catena.py
const DOURO = {s0:-5.25, passo:0.25, corda:140.818,
  y:[0.1,0.1,0.1,0.1,0.1,0.1,0.2,0.2,0.2,0.3,0.3,0.3,0.3,0.3,0.3,0.2,0.2,0.1,0.1,0.1,0,0,0,0,0,0,0,0,0,0,0,-0.1,-0.2,-0.3,-0.5,-0.6,-0.8,-1,-1.1,-1.3,-1.5,-1.6,-1.8,-2,-2.2,-2.4,-2.6,-2.9,-3.2,-3.5,-3.9,-4.2,-4.6,-4.9,-5.3,-5.6,-5.9,-6.1,-6.3,-6.5,-6.6,-6.6,-6.7,-6.7,-6.6,-6.6,-6.5,-6.5,-6.5,-6.5,-6.6,-6.7,-6.8,-6.9,-7.1,-7.3,-7.5,-7.8,-8,-8.2,-8.4,-8.6,-8.8,-8.9,-9,-9,-9,-8.8,-8.6,-8.4,-8.2,-8,-7.9,-7.8,-7.7,-7.8,-7.8,-7.9,-8,-8.1,-8.1,-8.2,-8.2,-8.3,-8.3,-8.4,-8.4,-8.5,-8.5,-8.6,-8.6,-8.6,-8.6,-8.6,-8.5,-8.3,-8.1,-7.9,-7.7,-7.5,-7.3,-7.1,-6.9,-6.6,-6.4,-6.2,-6,-5.7,-5.5,-5.4,-5.2,-5.1,-5.1,-5.1,-5.2,-5.2,-5.3,-5.4,-5.4,-5.4,-5.4,-5.4,-5.3,-5.2,-5.1,-5,-4.9,-4.8,-4.6,-4.4,-4.3,-4.1,-3.9,-3.7,-3.5,-3.3,-3.1,-2.9,-2.7,-2.6,-2.5,-2.3,-2.3,-2.2,-2.2,-2.2,-2.2,-2.2,-2.3,-2.3,-2.3,-2.3,-2.4,-2.4,-2.4,-2.5,-2.5,-2.5,-2.5,-2.5,-2.5,-2.5,-2.5,-2.4,-2.3,-2.2,-2.1,-1.9,-1.8,-1.6,-1.5,-1.3,-1.2,-1.1,-1,-0.9,-0.9,-0.9,-1,-1,-1.1,-1.1,-1.2,-1.2,-1.2,-1.3,-1.3,-1.3,-1.2,-1.2,-1.2,-1.1,-1,-0.9,-0.8,-0.7,-0.6,-0.5,-0.4,-0.2,-0.1,0,0.2,0.3,0.4,0.6,0.7,0.8,0.9,1,1.1,1.3,1.4,1.5,1.6,1.7,1.8,1.9,2.1,2.2,2.3,2.4,2.5,2.6,2.7,2.7,2.8,2.8,2.8,2.8,2.8,2.9,2.9,2.9,3,3,3.2,3.3,3.5,3.7,4,4.3,4.7,5.1,5.5,5.8,6.2,6.5,6.8,7,7.1,7.3,7.3,7.4,7.4,7.4,7.4,7.3,7.3,7.2,7.2,7.1,7.1,7.1,7.1,7.1,7.1,7.2,7.2,7.4,7.5,7.6,7.7,7.8,7.9,7.9,7.9,7.9,7.8,7.8,7.7,7.7,7.6,7.6,7.6,7.5,7.5,7.4,7.4,7.3,7.3,7.3,7.2,7.2,7.2,7.1,7.1,7.1,7.1,7.1,7.1,7.1,7.1,7.2,7.2,7.2,7.3,7.4,7.6,7.7,7.9,8.1,8.3,8.5,8.7,8.9,9,9.1,9.2,9.3,9.4,9.4,9.4,9.4,9.4,9.4,9.4,9.4,9.4,9.5,9.5,9.5,9.5,9.5,9.5,9.6,9.6,9.5,9.5,9.6,9.6,9.6,9.7,9.7,9.8,10,10.1,10.3,10.5,10.8,11,11.3,11.5,11.8,12.1,12.3,12.5,12.6,12.7,12.8,12.9,12.9,13,13.1,13.3,13.5,13.7,13.9,14.1,14.2,14.4,14.5,14.7,14.7,14.8,14.9,14.9,15,15.1,15.2,15.3,15.5,15.7,15.8,16,16.2,16.3,16.4,16.5,16.6,16.6,16.6,16.5,16.5,16.4,16.3,16.2,16.2,16.1,16,15.9,15.7,15.6,15.5,15.3,15.1,14.9,14.7,14.4,14.1,13.8,13.4,13.1,12.8,12.4,12.1,11.8,11.5,11.2,11,10.8,10.6,10.4,10.3,10.2,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10,10,9.9,9.9,9.8,9.8,9.7,9.7,9.7,9.7,9.8,9.9,9.9,10,10.1,10.2,10.3,10.4,10.4,10.5,10.5,10.5,10.5,10.4,10.4,10.3,10.3,10.2,10.2,10.1,10,10,9.9,9.9,9.8,9.7,9.7,9.6,9.5,9.4,9.4,9.3,9.3,9.3,9.3,9.4,9.5,9.7,9.9,10.1,10.5,10.8,11.2,11.6,12,12.4,12.7,13,13.3,13.5,13.7,13.7,13.7,13.5,13.3,13,12.6,12.2,11.8,11.4,11,10.5,10.1,9.6,9,8.4,7.7,7,6.3,5.7,5.2,4.7,4.3,3.9,3.7,3.4,3.2,3,2.7,2.5,2.3,2,1.8,1.6,1.4,1.2,1.1,1,0.9,0.9,0.8,0.8,0.8,0.8,0.7,0.7,0.6,0.5,0.4,0.3,0.2,0.2,0.1,0.1,0.1,0.2,0.2,0.3,0.3,0.4,0.4,0.4,0.4,0.4,0.4,0.4,0.4,0.4,0.4,0.4,0.5,0.6,0.7,0.8,0.9,0.9,1,1.1,1.1,1.1,1.1,1.1,1,1,0.9,0.9,0.8,0.8,0.7,0.7,0.7,0.7,0.7,0.7,0.7,0.7,0.7,0.7,0.8,0.8,0.8,0.9,1,1,1.1,1.2,1.3,1.4,1.5,1.6,1.7,1.8,1.9],
  vero:[-5,0.1,-4.8,0.1,-4.5,0.1,-4.1,0.1,-3.7,0.2,-3.3,0.2,-3,0.3,-2.6,0.3,-2.2,0.3,-1.8,0.3,-1.5,0.2,-1.1,0.1,-0.7,0,-0.3,0,0,0,0.4,0,0.8,0,1.2,0,1.5,0,1.9,0.1,2.2,0.1,2.6,0.1,2.9,0,3.1,-0.2,3.4,-0.5,3.6,-0.7,3.8,-1,4.1,-1.2,4.4,-1.4,4.8,-1.5,5.1,-1.6,5.5,-1.8,5.8,-2,6,-2.3,6.3,-2.6,6.5,-2.9,6.8,-3.2,7.1,-3.5,7.3,-3.8,7.5,-4.1,7.7,-4.4,7.9,-4.8,8.1,-5.1,8.2,-5.5,8.4,-5.8,8.6,-6.1,8.9,-6.4,9.2,-6.6,9.5,-6.7,9.9,-6.8,10.2,-6.8,10.6,-6.7,11,-6.6,11.4,-6.5,11.7,-6.4,12.1,-6.4,12.4,-6.4,12.7,-6.6,13,-6.8,13.3,-7,13.6,-7.3,13.8,-7.6,14.1,-7.9,14.4,-8.2,14.7,-8.4,15,-8.7,15.3,-9,15.5,-9.2,15.8,-9.5,16.1,-9.7,16.4,-9.8,16.6,-9.7,16.8,-9.6,16.9,-9.3,17,-9,17,-8.6,17.1,-8.2,17.1,-7.8,17.2,-7.5,17.2,-7.1,17.3,-6.8,17.4,-6.6,17.6,-6.5,17.8,-6.6,17.9,-6.7,18.1,-7,18.3,-7.3,18.5,-7.6,18.7,-7.9,19,-8.1,19.4,-8.2,19.8,-8.2,20.1,-8.3,20.5,-8.3,20.9,-8.3,21.2,-8.4,21.6,-8.5,21.9,-8.6,22.2,-8.8,22.6,-8.9,22.9,-8.9,23.2,-8.8,23.5,-8.6,23.7,-8.3,24,-8,24.2,-7.7,24.5,-7.4,24.7,-7.2,25,-7,25.4,-6.8,25.7,-6.6,26,-6.4,26.2,-6.1,26.4,-5.8,26.6,-5.5,26.8,-5.2,27,-4.9,27.2,-4.7,27.4,-4.6,27.7,-4.6,27.9,-4.8,28.2,-5,28.5,-5.2,28.7,-5.5,29,-5.6,29.3,-5.6,29.7,-5.6,30,-5.5,30.3,-5.3,30.6,-5.2,30.9,-5.1,31.3,-5,31.6,-4.8,31.9,-4.6,32.2,-4.3,32.5,-4.1,32.8,-4,33.1,-3.8,33.3,-3.5,33.6,-3.3,33.8,-3,34.1,-2.7,34.3,-2.5,34.7,-2.3,35,-2.2,35.4,-2.1,35.8,-2.1,36.2,-2.2,36.5,-2.2,36.9,-2.3,37.3,-2.3,37.7,-2.4,38.1,-2.4,38.4,-2.4,38.8,-2.5,39.2,-2.6,39.6,-2.6,39.9,-2.6,40.3,-2.5,40.7,-2.4,41,-2.3,41.3,-2.1,41.6,-1.9,41.9,-1.7,42.2,-1.5,42.5,-1.2,42.8,-1,43.1,-0.9,43.4,-0.8,43.8,-0.8,44.1,-0.9,44.4,-1,44.8,-1.1,45.1,-1.2,45.4,-1.2,45.8,-1.3,46.2,-1.3,46.6,-1.3,46.9,-1.3,47.3,-1.2,47.7,-1.1,48,-1,48.4,-0.8,48.7,-0.6,49.1,-0.5,49.4,-0.3,49.7,-0.1,50,0.1,50.4,0.3,50.7,0.4,51,0.6,51.4,0.8,51.8,0.9,52.1,1.1,52.5,1.2,52.8,1.4,53.2,1.6,53.5,1.7,53.8,1.9,54.1,2,54.4,2.1,54.7,2.2,55,2.4,55.3,2.6,55.6,2.8,55.9,2.8,56.2,2.9,56.6,2.9,57,2.8,57.4,2.8,57.7,2.8,58.1,2.9,58.5,2.9,58.9,3,59.2,3.1,59.5,3.3,59.7,3.5,59.8,3.8,60,4.1,60.1,4.4,60.3,4.6,60.4,4.9,60.6,5.2,60.8,5.5,60.9,5.9,61,6.2,61.2,6.6,61.4,6.9,61.6,7.1,61.9,7.3,62.3,7.4,62.7,7.4,63,7.4,63.4,7.4,63.8,7.4,64.2,7.3,64.6,7.2,65,7.2,65.4,7.1,65.7,6.9,66.1,6.9,66.4,6.9,66.7,6.9,66.9,7.1,67.2,7.3,67.4,7.6,67.6,7.9,67.8,8,68.1,8.1,68.5,8.1,68.8,8,69.2,7.9,69.5,7.8,69.9,7.7,70.3,7.6,70.7,7.6,71.1,7.5,71.4,7.5,71.8,7.4,72.2,7.3,72.6,7.2,73,7.2,73.4,7.1,73.8,7.1,74.2,7.1,74.5,7.1,74.9,7.1,75.3,7.1,75.7,7.1,76.1,7.1,76.4,7.2,76.7,7.4,77,7.6,77.3,7.9,77.5,8.1,77.8,8.4,78.1,8.7,78.4,8.9,78.7,9.1,79,9.3,79.4,9.4,79.8,9.4,80.2,9.4,80.5,9.4,80.9,9.4,81.3,9.4,81.7,9.4,82.1,9.5,82.5,9.5,82.9,9.6,83.3,9.6,83.7,9.6,84.1,9.5,84.4,9.5,84.8,9.5,85.2,9.5,85.6,9.6,85.9,9.8,86.2,10,86.5,10.2,86.8,10.4,87.1,10.7,87.3,11,87.6,11.3,87.8,11.6,88,11.9,88.2,12.2,88.4,12.5,88.6,12.8,88.8,12.9,89.1,13,89.4,12.9,89.7,12.9,90,12.8,90.4,12.8,90.6,12.9,90.9,13,91.1,13.3,91.3,13.6,91.5,13.9,91.7,14.2,92,14.5,92.3,14.6,92.6,14.8,93,14.8,93.4,14.9,93.8,14.9,94.2,15,94.5,15.1,94.9,15.2,95.1,15.4,95.4,15.7,95.6,16,95.9,16.3,96.1,16.5,96.5,16.6,96.8,16.7,97.2,16.7,97.5,16.7,97.9,16.6,98.3,16.4,98.7,16.3,99,16.1,99.4,16,99.8,15.9,100.1,15.7,100.5,15.6,100.9,15.4,101.2,15.2,101.5,15,101.7,14.7,101.9,14.4,102.1,14.1,102.3,13.8,102.5,13.4,102.7,13.1,102.9,12.8,103.1,12.5,103.2,12.2,103.3,11.9,103.3,11.7,103.4,11.5,103.6,11.3,103.8,11.2,104.1,11.1,104.4,10.9,104.6,10.7,104.9,10.5,105.2,10.3,105.5,10.1,105.9,10,106.3,10,106.6,10,107,10.1,107.3,10.1,107.7,10.1,108,10.2,108.3,10.2,108.6,10.2,108.9,10.1,109.1,10,109.4,9.9,109.7,9.8,110.1,9.7,110.4,9.6,110.8,9.6,111.1,9.7,111.5,9.8,111.8,9.9,112.2,10.1,112.5,10.3,112.9,10.4,113.2,10.5,113.6,10.5,114,10.5,114.4,10.5,114.8,10.4,115.1,10.3,115.5,10.2,115.9,10.1,116.3,10,116.7,10,117,9.9,117.4,9.8,117.8,9.7,118.1,9.5,118.4,9.4,118.8,9.3,119.2,9.2,119.5,9.2,119.9,9.2,120.3,9.3,120.6,9.4,120.9,9.5,121.2,9.7,121.3,9.9,121.4,10.3,121.5,10.6,121.5,11,121.7,11.4,121.8,11.7,122,12.1,122.2,12.4,122.5,12.6,122.7,12.9,123,13.1,123.3,13.4,123.5,13.6,123.7,14,123.8,14.3,123.9,14.6,124.1,14.9,124.3,15,124.5,15.1,124.7,15,124.9,14.7,124.9,14.4,125,14.1,125,13.7,125,13.3,125,12.9,124.9,12.6,124.8,12.2,124.6,11.9,124.4,11.7,124.3,11.4,124.2,11.2,124.3,10.9,124.4,10.8,124.7,10.7,125,10.7,125.4,10.7,125.8,10.7,126.2,10.7,126.6,10.7,126.9,10.6,127.2,10.4,127.5,10.2,127.6,9.9,127.7,9.6,127.6,9.2,127.5,8.9,127.4,8.5,127.2,8.2,127,7.8,126.8,7.5,126.7,7.2,126.6,6.8,126.5,6.4,126.5,6,126.6,5.7,126.7,5.3,126.9,5,127.1,4.8,127.4,4.6,127.8,4.4,128.1,4.3,128.5,4.1,128.9,4,129.2,3.8,129.6,3.6,129.9,3.4,130.3,3.2,130.6,3,130.9,2.8,131.1,2.5,131.3,2.2,131.5,1.9,131.7,1.6,132,1.4,132.3,1.2,132.7,1,133,0.9,133.4,0.8,133.8,0.8,134.1,0.8,134.5,0.8,134.8,0.8,135.2,0.7,135.5,0.6,135.8,0.5,136,0.3,136.3,0.1,136.5,-0.1,136.7,-0.2,137,-0.3,137.2,-0.2,137.5,0,137.8,0.2,138.1,0.4,138.4,0.5,138.7,0.6,139,0.5,139.4,0.4,139.7,0.4,140.1,0.3,140.5,0.3,140.9,0.4,141.3,0.4,141.6,0.6,141.9,0.7,142.3,0.9,142.6,1.1,142.9,1.2,143.3,1.2,143.6,1.2,144,1.1,144.4,1,144.7,0.9,145.1,0.8,145.5,0.8,145.9,0.7,146.3,0.6,146.7,0.6,147.1,0.6,147.5,0.7,147.9,0.7,148.3,0.7,148.7,0.8,149,0.9,149.4,1,149.8,1.1,150.2,1.2,150.5,1.4,150.8,1.6,151.1,1.8,151.4,2,151.5,2.3,151.6,2.5,151.7,2.7]};
const FIUME_IDS = ["altofiume","gualdo","mezzavalle","soglia","ripa","porto"];
const F0 = -40, F1 = 300, FP = 0.5;   // il fiume campionato ogni mezzo km di u, così vFiume non cerca
let fiume = [];      // [[u,v,larghezza km]] ogni mezzo km di u: la forma lisciata, per i campi e per «sopra o sotto il fiume»
let fiumeVero = [];  // [[u,v,larghezza km]] la forma vera, anche dove l'ansa torna indietro: il disegno e la distanza dal fiume
function yDouro(s){
  const f = (s - DOURO.s0) / DOURO.passo, i = clamp(Math.floor(f), 0, DOURO.y.length - 2);
  return lerp(DOURO.y[i], DOURO.y[i + 1], clamp(f - i, 0, 1));
}
function curvaFiume(d){
  const uP = d.P.porto.u, K = (uP - d.P.altofiume.u) / DOURO.corda;
  const ansa = (u) => -K * yDouro((uP - u) / K);
  // la curva lenta: ciò che manca alle anse per toccare ogni paese, interpolato (Catmull-Rom sui nodi)
  const nodi = [[F0, 4 - ansa(F0)]].concat(FIUME_IDS.map((id) => [d.P[id].u, d.P[id].v - ansa(d.P[id].u)])).concat([[F1, 3 - ansa(F1)]]);
  const lenta = (u) => {
    let i = 0; while (i < nodi.length - 2 && nodi[i + 1][0] < u) i++;
    const p0 = nodi[Math.max(0, i - 1)][1], p1 = nodi[i][1], p2 = nodi[i + 1][1], p3 = nodi[Math.min(nodi.length - 1, i + 2)][1];
    const t = clamp((u - nodi[i][0]) / (nodi[i + 1][0] - nodi[i][0]), 0, 1), t2 = t * t, t3 = t2 * t;
    return 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
  };
  const largo = (u) => 0.5 + 1.9 * clamp((u + 40) / 340, 0, 1);
  const out = [];
  for (let k = 0; k <= Math.round((F1 - F0) / FP); k++){
    const u = F0 + k * FP;
    out.push([u, lenta(u) + ansa(u), largo(u)]);
  }
  // la forma vera: dal mare a monte, poi girata (da monte al mare, come «fiume»); sopra Barca d'Alva prosegue dritta fino a F0
  const V = [[F1, 3 - ansa(F1) + lenta(F1), largo(F1)]];
  for (let i = 0; i < DOURO.vero.length; i += 2){
    const u = uP - K * DOURO.vero[i]; if (u >= F1 || u <= F0) continue;
    V.push([u, lenta(u) - K * DOURO.vero[i + 1], largo(u)]);
  }
  const ult = V[V.length - 1];
  for (let u = ult[0] - 2; u > F0; u -= 2) V.push([u, lenta(u) + ansa(u), largo(u)]);
  fiumeVero = V.reverse();
  return out;
}
// (46ª) la distanza vera dal fiume (non più quella in verticale, che nelle anse strette rigava il terreno):
// una griglia di mezzo km, il fiume segnato a zero e poi una trasformata a smusso in due passate
let distF = null;
function faiDistF(){
  const C = 0.5, gw = Math.ceil((TB.u1 - TB.u0) / C) + 1, gh = Math.ceil((TB.v1 - TB.v0) / C) + 1, D = new Float32Array(gw * gh).fill(1e9);
  for (let i = 1; i < fiumeVero.length; i++){
    const a = fiumeVero[i - 1], b = fiumeVero[i], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / (C / 2));
    for (let k = 0; k <= n; k++){
      const u = lerp(a[0], b[0], k / n), v = lerp(a[1], b[1], k / n), x = Math.round((u - TB.u0) / C), y = Math.round((v - TB.v0) / C);
      if (x >= 0 && y >= 0 && x < gw && y < gh) D[y * gw + x] = 0;
    }
  }
  const d1 = C, d2 = C * Math.SQRT2;
  for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++){
    const k = y * gw + x; let m = D[k];
    if (x > 0) m = Math.min(m, D[k - 1] + d1);
    if (y > 0){ m = Math.min(m, D[k - gw] + d1); if (x > 0) m = Math.min(m, D[k - gw - 1] + d2); if (x < gw - 1) m = Math.min(m, D[k - gw + 1] + d2); }
    D[k] = m;
  }
  for (let y = gh - 1; y >= 0; y--) for (let x = gw - 1; x >= 0; x--){
    const k = y * gw + x; let m = D[k];
    if (x < gw - 1) m = Math.min(m, D[k + 1] + d1);
    if (y < gh - 1){ m = Math.min(m, D[k + gw] + d1); if (x < gw - 1) m = Math.min(m, D[k + gw + 1] + d2); if (x > 0) m = Math.min(m, D[k + gw - 1] + d2); }
    D[k] = m;
  }
  distF = {D, gw, gh, C};
}
function drF(u, v){
  const {D, gw, gh, C} = distF, fx = clamp((u - TB.u0) / C, 0, gw - 1.001), fy = clamp((v - TB.v0) / C, 0, gh - 1.001);
  const x = Math.floor(fx), y = Math.floor(fy), tx = fx - x, ty = fy - y, k = y * gw + x;
  return lerp(lerp(D[k], D[k + 1], tx), lerp(D[k + gw], D[k + gw + 1], tx), ty);
}
function vFiume(u){
  const f = (u - F0) / FP, i = Math.floor(f);
  if (i < 0) return fiume[0][1];
  if (i >= fiume.length - 1) return fiume[fiume.length - 1][1];
  return lerp(fiume[i][1], fiume[i + 1][1], f - i);
}
const costa = (v) => 291 + 4 * Math.sin(v / 13) + 2.5 * Math.sin(v / 5.1 + 2);

// i tratti: per ognuno una linea in coordinate del mondo
function lineaTratto(d, T){
  if (S3) return S3.linea(T);
  const a = d.P[T.a], b = d.P[T.b];
  if (T.mo === "fiume"){
    const vicino = (P) => { let bi = 0, bd = 1e9; fiumeVero.forEach((p, i) => { const q = Math.hypot(p[0] - P.u, p[1] - P.v); if (q < bd){ bd = q; bi = i; } }); return bi; };
    const ia = vicino(a), ib = vicino(b), pts = fiumeVero.slice(Math.min(ia, ib), Math.max(ia, ib) + 1).map((p) => [p[0], p[1]]);
    return ia <= ib ? pts : pts.reverse();
  }
  const pts = [], n = 28, h = hash(T.a + T.b + T.mo) - 0.5;
  const du = b.u - a.u, dv = b.v - a.v, L = Math.hypot(du, dv), nu = -dv / L, nv = du / L;
  const curva = T.mo === "ferrovia" ? 10 : T.mo === "pista" ? 14 * h : 8 * h;
  for (let i = 0; i <= n; i++){
    const t = i / n; let off = Math.sin(Math.PI * t) * curva;
    if (T.mo === "montagna") off += 3.2 * Math.sin(t * Math.PI * 7) * Math.sin(Math.PI * t);
    pts.push([a.u + du * t + nu * off, a.v + dv * t + nv * off]);
  }
  return pts;
}
function lunghezze(pts){ const c = [0]; for (let i = 1; i < pts.length; i++) c.push(c[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return c; }
function puntoA(pts, cum, t){
  const L = cum[cum.length - 1] * t;
  let i = 1; while (i < cum.length - 1 && cum[i] < L) i++;
  const a = pts[i - 1], b = pts[i], f = (L - cum[i - 1]) / Math.max(1e-6, cum[i] - cum[i - 1]);
  return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), Math.atan2(b[1] - a[1], b[0] - a[0])];
}

// ---------------------------------------------------------------- il terreno (una volta, su una tela a parte)
function rumore(){
  const P = new Uint8Array(512); const p = [...Array(256).keys()];
  let s = 7; for (let i = 255; i > 0; i--){ s = (s * 16807) % 2147483647; const j = s % (i + 1); [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 512; i++) P[i] = p[i & 255];
  const g = (ix, iy) => P[(P[ix & 255] + iy) & 511] / 255;
  const v = (x, y) => { const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    return lerp(lerp(g(ix, iy), g(ix + 1, iy), sx), lerp(g(ix, iy + 1), g(ix + 1, iy + 1), sx), sy); };
  return (x, y, o = 4) => { let a = 0, f = 1, w = 0.5, n = 0; for (let k = 0; k < o; k++){ a += w * v(x * f, y * f); n += w; f *= 2.03; w *= 0.5; } return a / n; };
}
const fbm = rumore();
let terreno = null, terrenoChiave = "";
const TB = {u0:-170, u1:430, v0:-215, v1:200};   // il terreno va oltre la valle, fino ai bordi di ogni schermo
const RIS = 3.2;  // pixel per km nella tela del terreno
function faiTerreno(d){
  // (Bellezza 44ª, dallo studio della Mente g1761) la terra disegnata come una carta: niente grana, l'ombra solo delle
  // forme grandi, i colori che salgono senza ripiani, e sopra l'uso del suolo: campi attorno ai paesi, boschi sui pendii
  // (alberi di più specie e misure, radi ai margini), alberi sparsi nei prati, macchia sull'altopiano.
  const cu = d.P.colle.u, cv = d.P.colle.v, ou = d.P.oasi.u, ov = d.P.oasi.v;
  faiDistF();
  const w = Math.round((TB.u1 - TB.u0) * RIS), h = Math.round((TB.v1 - TB.v0) * RIS);
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"), img = g.createImageData(w, h), px = img.data;
  const alt = new Float32Array(w * h), umido = new Float32Array(w * h), mare = new Uint8Array(w * h), aSud = new Float32Array(w * h);
  for (let j = 0; j < h; j++){
    const v = TB.v0 + j / RIS;
    for (let i = 0; i < w; i++){
      const u = TB.u0 + i / RIS, k = j * w + i;
      const dr = drF(u, v);
      const n = fbm(u / 38, v / 38), n2 = fbm(u / 9 + 40, v / 9);
      let e = 0.08 + 0.0045 * dr + 0.10 * n;
      const nord = clamp((-v - 40 - 14 * (n - 0.5)) / 110, 0, 1);
      const cresta = 1 - Math.abs(2 * fbm(u / 26 + 9, v / 19, 5) - 1);
      e += nord * (0.25 + 0.95 * nord) * (0.35 + 0.75 * cresta * cresta);
      const dc = Math.hypot(u - cu, (v - cv) * 1.2);
      e += 0.55 * Math.exp(-(dc * dc) / (2 * 30 * 30)) * (0.7 + 0.6 * n2);
      const ovest = clamp((-u - 10) / 120, 0, 1); e += ovest * (0.3 + 0.6 * ovest) * (0.4 + 0.6 * cresta);
      const sud = clamp((v - 28) / 50, 0, 1);
      const duna = fbm(u / 14 + v / 40, v / 3.2, 3);
      e = lerp(e, 0.24 + 0.06 * n2 + 0.025 * duna + 0.12 * clamp((v - 120) / 80, 0, 1) * n, sud * 0.85);
      e += 0.03 * (n2 - 0.5);
      alt[k] = e; aSud[k] = sud;
      let m = Math.exp(-dr / (16 + 10 * clamp(u / 280, 0, 1))) * (1 - 0.6 * sud);
      const doa = Math.hypot(u - ou, v - ov); m = Math.max(m, Math.exp(-(doa * doa) / (2 * 7 * 7)));
      m = clamp(m + 0.12 * (n - 0.5) + 0.25 * (1 - sud) * (1 - nord) * 0.6, 0, 1);
      umido[k] = m;
      mare[k] = u > costa(v) ? 1 : 0;
    }
  }
  // le forme grandi: la quota passata due volte per una media mobile larga 5 km
  const liscia = (src, r) => {
    const tmp = new Float32Array(w * h), out = new Float32Array(w * h), n = 2 * r + 1;
    for (let j = 0; j < h; j++){
      const row = j * w; let s = 0;
      for (let i = -r; i <= r; i++) s += src[row + clamp(i, 0, w - 1)];
      for (let i = 0; i < w; i++){ tmp[row + i] = s / n; s += src[row + Math.min(w - 1, i + r + 1)] - src[row + Math.max(0, i - r)]; }
    }
    for (let i = 0; i < w; i++){
      let s = 0;
      for (let j = -r; j <= r; j++) s += tmp[clamp(j, 0, h - 1) * w + i];
      for (let j = 0; j < h; j++){ out[j * w + i] = s / n; s += tmp[Math.min(h - 1, j + r + 1) * w + i] - tmp[Math.max(0, j - r) * w + i]; }
    }
    return out;
  };
  const forma = liscia(liscia(alt, 8), 8);
  const pal = notte ? {
    prato:[44,70,54], collina:[40,62,50], asciutto:[62,62,58], sabbia:[72,68,60], roccia:[70,72,80], neve:[128,136,150],
    mare0:[12,28,44], mare1:[22,50,70], linea:[44,78,98], spiaggia:[70,68,62], curva:[0,0,0]
  } : {
    prato:[184,196,128], collina:[163,174,112], asciutto:[204,192,140], sabbia:[226,210,160], roccia:[168,160,158], neve:[247,246,242],
    mare0:[74,128,158], mare1:[120,170,190], linea:[168,204,216], spiaggia:[234,220,180], curva:[60,52,40]
  };
  const mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
  const PASSO = 0.085;   // la distanza fra due curve di livello
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++){
    const k = j * w + i, o = k * 4;
    const u = TB.u0 + i / RIS, v = TB.v0 + j / RIS;
    let col;
    if (mare[k]){
      const dd = u - costa(v);
      col = mix(pal.mare1, pal.mare0, Math.sqrt(clamp(dd / 26, 0, 1)));
      const f = dd / 2.6, q = Math.round(f);                     // le righe della costa, come sulle carte
      if (q >= 1 && q <= 4 && Math.abs(f - q) < 0.1) col = mix(col, pal.linea, 0.6 * (1 - dd / 13));
    } else {
      const e = forma[k], m = umido[k], s = aSud[k];
      col = mix(pal.asciutto, pal.collina, clamp(m * 1.35 + (v < vFiume(u) ? 0.5 * (1 - s) : 0), 0, 1));
      col = mix(col, pal.prato, clamp((m - 0.62) * 2.4, 0, 1));
      col = mix(col, pal.sabbia, clamp(s * 1.25, 0, 1));
      col = mix(col, pal.roccia, clamp((e - 0.5 + 0.05 * (fbm(u / 7 + 3, v / 7) - 0.5)) / 0.42, 0, 1));
      const nevi = 1.2 + 0.1 * (fbm(u / 22 + 40, v / 22, 2) - 0.5);
      col = mix(col, pal.neve, clamp((e - nevi) / 0.02, 0, 1));
      const dcosta = costa(v) - u; if (dcosta < 1.6) col = mix(pal.spiaggia, col, clamp(dcosta / 1.6, 0, 1));
      // l'ombra delle forme grandi, luce da nord-ovest
      const ex = forma[k + (i < w - 1 ? 1 : 0)] - forma[k - (i > 0 ? 1 : 0)];
      const ey = forma[k + (j < h - 1 ? w : 0)] - forma[k - (j > 0 ? w : 0)];
      const luce = clamp(1 + (-ex - ey) * (notte ? 14 : 19), 0.8, 1.16);
      col = col.map((x) => x * luce);
      // le curve di livello, solo dove il pendio le lascia leggere
      const ripido = Math.abs(ex) + Math.abs(ey);
      if (e > 0.34 && s < 0.25 && ripido < 0.022 && i < w - 1 && j < h - 1){   // solo sulle colline: nel sud piatto erano righe orizzontali
        const l0 = Math.floor(e / PASSO);
        if (Math.floor(forma[k + 1] / PASSO) !== l0 || Math.floor(forma[k + w] / PASSO) !== l0) col = mix(col, pal.curva, notte ? 0.2 : 0.11);
      }
    }
    px[o] = clamp(col[0], 0, 255); px[o + 1] = clamp(col[1], 0, 255); px[o + 2] = clamp(col[2], 0, 255); px[o + 3] = 255;
  }
  g.putImageData(img, 0, 0);

  const X0 = (u) => (u - TB.u0) * RIS, Y0 = (v) => (v - TB.v0) * RIS;
  const kA = (u, v) => clamp(Math.round((v - TB.v0) * RIS), 0, h - 1) * w + clamp(Math.round((u - TB.u0) * RIS), 0, w - 1);
  const h2 = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
  const paesi = Object.keys(d.P).filter((id) => id !== "colle").map((id) => ({id, u: d.P[id].u, v: d.P[id].v}));

  // i campi: attorno a ogni paese, a strisce lungo il fiume
  const CAMPI = notte ? [[84,84,56],[66,86,60],[88,74,54],[92,88,66],[62,80,54],[80,78,52]]   // (44ª) al buio i campi si vedevano appena
                      : [[224,202,120],[204,188,104],[184,196,108],[208,172,114],[228,216,158],[168,186,98]];
  const occ = new Uint8Array(Math.ceil(TB.u1 - TB.u0) * Math.ceil(TB.v1 - TB.v0)), OW = Math.ceil(TB.u1 - TB.u0);
  const segna = (u, v) => { for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++){ const i = Math.floor(u - TB.u0) + a, j = Math.floor(v - TB.v0) + b; if (i >= 0 && j >= 0 && i < OW) occ[j * OW + i] = 1; } };
  const occupato = (u, v) => occ[Math.floor(v - TB.v0) * OW + Math.floor(u - TB.u0)] === 1;
  for (const p of paesi){
    const R = p.id === "capitale" ? 25 : p.id === "porto" ? 13 : p.id === "oasi" ? 6 : 20;
    // (44ª) ogni paese ha i suoi campi: misura delle toppe, verso e contorno suoi, non lo stesso disco
    const ang = Math.atan2(vFiume(p.u + 5) - vFiume(p.u - 5), 10) + (h2(p.u, 4.2) - 0.5) * 0.5, ca = Math.cos(ang), sa = Math.sin(ang);
    const cw = 2.3 + 1.6 * h2(p.u, 1.3), ch = 1.4 + 0.9 * h2(p.v, 2.7), allunga = 1.15 + 0.5 * h2(p.u + p.v, 5.5), A = Math.ceil(R / cw) + 1, B = Math.ceil(R / ch) + 1;
    const angolo = (a, b) => {
      const L = (a - 0.5) * cw + (h2(a + p.u * 3.1, b * 1.7) - 0.5) * 0.7, M = (b - 0.5) * ch + (h2(a * 1.3, b + p.v * 2.9) - 0.5) * 0.5;
      return [p.u + L * ca - M * sa, p.v + L * sa + M * ca];
    };
    for (let a = -A; a <= A; a++) for (let b = -B; b <= B; b++){
      const lu = a * cw, lv = b * ch, dist = Math.hypot(lu, lv * allunga), hs = h2(a + p.u, b + p.v);
      const bordo = 0.55 + 0.7 * fbm(Math.cos(Math.atan2(lv, lu)) * 1.6 + p.u / 9, Math.sin(Math.atan2(lv, lu)) * 1.6 + p.v / 9, 2);
      if (dist > R * (bordo + 0.25 * hs) || dist < 1.4) continue;
      const pu = p.u + lu * ca - lv * sa, pv = p.v + lu * sa + lv * ca;
      if (forma[kA(pu, pv)] > 0.36 || pu > costa(pv) - 1.2) continue;
      if (p.id !== "oasi" && drF(pu, pv) < 1.4) continue;
      segna(pu, pv);
      const fade = clamp(1 - Math.pow(dist / R, 2), 0, 1);
      const col = CAMPI[Math.floor(h2(b - p.u, a + p.v) * CAMPI.length)];
      const pts = [angolo(a, b), angolo(a + 1, b), angolo(a + 1, b + 1), angolo(a, b + 1)];
      g.beginPath(); pts.forEach(([u, v], q) => q ? g.lineTo(X0(u), Y0(v)) : g.moveTo(X0(u), Y0(v))); g.closePath();
      g.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${(0.5 + 0.42 * fade).toFixed(3)})`; g.fill();
      g.strokeStyle = notte ? `rgba(20,30,20,${(0.3 * fade).toFixed(3)})` : `rgba(132,136,86,${(0.2 + 0.25 * fade).toFixed(3)})`;
      g.lineWidth = 0.9; g.stroke();
    }
  }

  // i boschi (44ª): più specie, più misure, radi e piccoli ai margini, e alberi sparsi nei prati; ogni bosco ha il suo verde
  const alberi = [], PA = 1.6;
  for (let v = TB.v0; v < TB.v1; v += PA) for (let u = TB.u0; u < TB.u1; u += PA){
    const ju = u + (h2(u, v) - 0.5) * 1.4, jv = v + (h2(v + 7, u) - 0.5) * 1.4;
    if (ju > costa(jv) - 2) continue;
    const k = kA(ju, jv), e = forma[k], m = umido[k], s = aSud[k];
    const bosco = fbm(ju / 15 + 70, jv / 15 + 20, 3), dr = drF(ju, jv);
    const soglia = 0.56 - 0.14 * m, hr = h2(ju * 7 + 1, jv * 3);
    let fitto = 0;
    if (e > 0.27 && e < 1.0 && s < 0.35) fitto = clamp((bosco - soglia) / 0.075, 0, 1);
    if (dr > 1.8 && dr < 4.6 && s < 0.5) fitto = Math.max(fitto, clamp((bosco - 0.58) / 0.08, 0, 1));   // i boschi di riva
    let si = fitto > 0 && hr < Math.pow(fitto, 0.85);
    // nei prati e lungo le siepi, un albero ogni tanto
    if (!si && s < 0.3 && e > 0.12 && e < 0.6 && dr > 2.2 && hr < 0.008 + 0.05 * clamp((fbm(ju / 5 + 5, jv / 5 + 9, 2) - 0.6) / 0.08, 0, 1)) { si = true; fitto = 0.5; }
    if (!si || occupato(ju, jv)) continue;
    if (paesi.some((p) => Math.hypot(ju - p.u, jv - p.v) < (p.id === "capitale" ? 16 : p.id === "oasi" ? 5 : 10))) continue;
    if (Math.hypot(ju - cu, jv - cv) < 5) continue;
    const r = h2(ju * 3, jv * 5), r2 = h2(jv * 11 + 2, ju * 13);
    const abete = e > 0.62 || (e > 0.48 && r2 < (e - 0.48) / 0.14);
    const specie = abete ? (r2 < 0.55 ? 0 : 1) : dr < 7 && r2 < 0.3 ? 2 : r2 < 0.6 ? 3 : 4;
    const misura = (0.74 + 0.32 * fitto + 0.34 * r) * (specie === 2 ? 0.9 : 1);
    const tinta = fbm(ju / 26 + 33, jv / 26 + 71, 2);   // il verde del bosco, che cambia da un bosco all'altro
    alberi.push({u: ju, v: jv, specie, misura, tinta, r});
  }
  alberi.sort((a, b) => a.v - b.v);
  const r0 = 0.92 * RIS;
  const VERDI = notte ? [[30,58,42],[38,64,40],[44,60,36],[30,52,46]] : [[86,124,66],[104,138,70],[124,140,72],[78,112,76]];
  const ABETI = notte ? [[28,50,44],[24,44,40]] : [[62,92,74],[74,100,70]];
  const verde = (t, r, tav) => {
    const x = clamp((t - 0.3) / 0.4, 0, 0.999) * (tav.length - 1), a = tav[Math.floor(x)], b = tav[Math.min(tav.length - 1, Math.floor(x) + 1)], f = x - Math.floor(x);
    const j = (r - 0.5) * 16;
    return [lerp(a[0], b[0], f) + j, lerp(a[1], b[1], f) + j, lerp(a[2], b[2], f) + j * 0.5];
  };
  const rgb = (c, k = 1, al = 1) => `rgba(${Math.round(clamp(c[0] * k, 0, 255))},${Math.round(clamp(c[1] * k, 0, 255))},${Math.round(clamp(c[2] * k, 0, 255))},${al})`;
  g.fillStyle = notte ? "rgba(0,0,0,.34)" : "rgba(58,66,40,.24)";
  for (const t of alberi){
    const rr = r0 * t.misura, x = X0(t.u), y = Y0(t.v);
    g.beginPath(); g.ellipse(x + rr * 0.55, y + rr * 0.62, rr * (t.specie <= 2 ? 0.75 : 1.05), rr * 0.6, 0, 0, Math.PI * 2); g.fill();
  }
  const luceK = notte ? 1.28 : 1.22;
  for (const t of alberi){
    const x = X0(t.u), y = Y0(t.v), rr = r0 * t.misura;
    if (t.specie === 0){   // abete stretto
      const c = verde(t.tinta, t.r, ABETI);
      g.fillStyle = rgb(c); g.beginPath(); g.moveTo(x, y - rr * 1.75); g.lineTo(x + rr * 0.62, y + rr * 0.6); g.lineTo(x - rr * 0.62, y + rr * 0.6); g.closePath(); g.fill();
      g.fillStyle = rgb(c, luceK, 0.85); g.beginPath(); g.moveTo(x, y - rr * 1.75); g.lineTo(x - rr * 0.62, y + rr * 0.6); g.lineTo(x - rr * 0.12, y + rr * 0.6); g.closePath(); g.fill();
    } else if (t.specie === 1){   // abete a palchi
      const c = verde(t.tinta, t.r, ABETI);
      for (const [ya, yb, lw] of [[-1.6, -0.2, 0.55], [-0.85, 0.62, 0.86]]){
        g.fillStyle = rgb(c); g.beginPath(); g.moveTo(x, y + rr * ya); g.lineTo(x + rr * lw, y + rr * yb); g.lineTo(x - rr * lw, y + rr * yb); g.closePath(); g.fill();
        g.fillStyle = rgb(c, luceK, 0.85); g.beginPath(); g.moveTo(x, y + rr * ya); g.lineTo(x - rr * lw, y + rr * yb); g.lineTo(x - rr * lw * 0.2, y + rr * yb); g.closePath(); g.fill();
      }
    } else if (t.specie === 2){   // pioppo, lungo l'acqua
      const c = verde(t.tinta * 0.7 + 0.3, t.r, VERDI);
      g.fillStyle = rgb(c); g.beginPath(); g.ellipse(x, y - rr * 0.45, rr * 0.48, rr * 1.15, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = rgb(c, luceK, 0.8); g.beginPath(); g.ellipse(x - rr * 0.16, y - rr * 0.75, rr * 0.2, rr * 0.6, 0, 0, Math.PI * 2); g.fill();
    } else if (t.specie === 3){   // chioma tonda
      const c = verde(t.tinta, t.r, VERDI);
      g.fillStyle = rgb(c); g.beginPath(); g.arc(x, y, rr, 0, Math.PI * 2); g.fill();
      g.fillStyle = rgb(c, luceK, 0.75); g.beginPath(); g.arc(x - rr * 0.32, y - rr * 0.34, rr * 0.45, 0, Math.PI * 2); g.fill();
    } else {   // chioma a grappolo: tre lobi
      const c = verde(t.tinta, t.r, VERDI), a0 = t.r * 6.28;
      g.fillStyle = rgb(c);
      for (let q = 0; q < 3; q++){ const a = a0 + q * 2.09; g.beginPath(); g.arc(x + Math.cos(a) * rr * 0.42, y + Math.sin(a) * rr * 0.32, rr * 0.68, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = rgb(c, luceK, 0.7); g.beginPath(); g.arc(x - rr * 0.3, y - rr * 0.36, rr * 0.38, 0, Math.PI * 2); g.fill();
    }
  }

  // la macchia dell'altopiano: cespugli radi
  g.fillStyle = notte ? "rgba(40,52,40,.7)" : "rgba(150,148,92,.75)";
  for (let v = 20; v < TB.v1; v += 2.6) for (let u = TB.u0; u < TB.u1; u += 2.6){
    const ju = u + (h2(u + 3, v) - 0.5) * 2, jv = v + (h2(v, u + 9) - 0.5) * 2;
    if (ju > costa(jv) - 3) continue;
    const k = kA(ju, jv);
    if (aSud[k] < 0.45 || fbm(ju / 8 + 11, jv / 8, 2) < 0.56) continue;
    if (Math.hypot(ju - ou, jv - ov) < 4) continue;
    g.beginPath(); g.arc(X0(ju), Y0(jv), 0.38 * RIS * (0.7 + 0.6 * h2(ju, jv)), 0, Math.PI * 2); g.fill();
  }

  // il fiume, dipinto nel terreno. (46ª) A pezzi di 12 tratti, la riva opaca su una tela sua e poi velata:
  // con tanti tratti sovrapposti la riva velata si scuriva a ogni giuntura
  g.lineCap = "round"; g.lineJoin = "round";
  const acqua = notte ? "#2f6683" : "#5b98ba", riva = notte ? "rgb(70,110,80)" : "rgb(108,150,86)", rivaA = notte ? 0.45 : 0.55;
  const tr = document.createElement("canvas"); tr.width = w; tr.height = h;
  const gr = tr.getContext("2d"); gr.lineCap = "round"; gr.lineJoin = "round";
  const FV = fiumeVero, fino = FV.findIndex((p) => p[0] > costa(p[1]) + 2), nF = fino < 0 ? FV.length : fino + 1;
  for (const [ctx2, colr, k] of [[gr, riva, 3.2], [null, acqua, 1]]){
    if (!ctx2){ g.globalAlpha = rivaA; g.drawImage(tr, 0, 0); g.globalAlpha = 1; }
    const cx = ctx2 || g;
    for (let i0 = 0; i0 < nF - 1; i0 += 12){
      const i1 = Math.min(nF - 1, i0 + 12), lw = FV[Math.round((i0 + i1) / 2)][2];
      cx.strokeStyle = colr; cx.lineWidth = (lw * k + (k > 1 ? 1.5 : 0)) * RIS;
      cx.beginPath(); cx.moveTo((FV[i0][0] - TB.u0) * RIS, (FV[i0][1] - TB.v0) * RIS);
      for (let i = i0 + 1; i <= i1; i++) cx.lineTo((FV[i][0] - TB.u0) * RIS, (FV[i][1] - TB.v0) * RIS);
      cx.stroke();
    }
  }
  g.fillStyle = acqua; g.beginPath(); g.ellipse((ou - 4 - TB.u0) * RIS, (ov + 3 - TB.v0) * RIS, 2.4 * RIS, 1.3 * RIS, 0.3, 0, Math.PI * 2); g.fill();
  return c;
}

// ---------------------------------------------------------------- dove sta ogni corpo
const posti = {};
// (43ª) un paese si disegna più largo del vero, i piccoli più dei grandi: così le case di Gualdo si vedono come case,
// e quando un quartiere si svuota si vede dove. La scala viene dal primo mese e non cambia più: le case non si spostano.
function fP(id){
  const c = D._f || (D._f = {}); if (c[id] != null) return c[id];
  const q = Math.max(1, (D.M[0].L[id] && D.M[0].L[id].c.quartiere) || 1);
  return (c[id] = clamp(3.3 - 0.45 * Math.sqrt(q), 1.15, 2.9));   // Gualdo (3 quartieri) 2,5; Porto (14) 1,6; la Capitale 1,15
}
// il verso del paese: lungo il fiume, dove ce n'è uno
function angP(id){ const P = D.P[id]; return (id === "oasi" || id === "colle") ? 0 : Math.atan2(vFiume(P.u + 1.5) - vFiume(P.u - 1.5), 3); }
// quanto è largo un paese di q quartieri, in unità del mondo (per i nomi, gli anelli, il mouse)
const raggioP = (id, q) => S3 ? S3.raggio(id) : 0.92 * Math.sqrt((q || 0) + 0.5) * fP(id) * 1.15 + 0.9;
function postiDi(d, id, tipo){
  const key = id + "/" + tipo; if (S3) return S3.posti[key] || []; if (posti[key]) return posti[key];
  const P = d.P[id], max = Math.max(d.max[key] || 0, 1), out = [];
  if (tipo === "podere"){
    const n = Math.max(max, P.terra || 0);
    // una scacchiera di campi su due rive: si riempie dal paese verso fuori, una fila alla volta
    const celle = [];
    for (let c = -9; c <= 9; c++) for (let r = 1; r <= 5; r++) for (const lato of [-1, 1]){
      if (Math.abs(c) < 3 && r < 2) continue;                       // il paese
      celle.push({c, r, lato, d:Math.hypot(c * 1.0, r * 1.35) + hash(key + c + "/" + r + lato) * 1.2});
    }
    celle.sort((a, b) => a.d - b.d);
    for (let k = 0; k < n && k < celle.length; k++){
      const {c, r, lato} = celle[k];
      const u = P.u + c * 2.5, u2 = u + 0.5;
      const base = id === "oasi" ? P.v : vFiume(u);
      const ang = id === "oasi" ? 0 : Math.atan2(vFiume(u2) - vFiume(u - 0.5), 1.0);
      out.push([u, base + lato * (0.9 + r * 2.05), ang, hash(key + "c" + k)]);
    }
  } else if (tipo === "quartiere"){
    const f = fP(id), an = angP(id), ca = Math.cos(an), sa = Math.sin(an);
    for (let k = 0; k < max; k++){
      const r = 0.92 * Math.sqrt(k + 0.5) * f, a = k * 2.39996, lx = r * Math.cos(a) * 1.32, ly = r * Math.sin(a) * 0.76;
      out.push([P.u + lx * ca - ly * sa, P.v + lx * sa + ly * ca, hash(key + "q" + k), an]);
    }
  } else if (tipo === "officina"){
    const rq = 1.25 * Math.sqrt((d.max[id + "/quartiere"] || 1) + 2) + 1.5;
    for (let k = 0; k < max; k++){
      const larghe = Math.max(3, Math.ceil(Math.sqrt(max * 1.8))), col = k % larghe, fila = Math.floor(k / larghe);
      const rr = raggioP(id, d.max[id + "/quartiere"] || 0);
      out.push([P.u - rr * 0.7 - larghe * 1.3 + col * 1.3, P.v - rr * 0.5 - 0.4 - fila * 1.05, 0]);
    }
  } else if (tipo === "miniera"){
    for (let k = 0; k < max; k++){
      let anello = 0, prima = 0, quante = 6;
      while (k >= prima + quante){ prima += quante; anello++; quante = 6 + anello * 4; }
      const q = k - prima, r = 3.6 + anello * 2.7, a = -Math.PI / 2 + (q - (quante - 1) / 2) * (2.3 / quante) + (hash(key + k) - 0.5) * 0.12;
      out.push([P.u + Math.cos(a) * r * 1.5, P.v + Math.sin(a) * r * 0.85 - 0.8, 0]);
    }
  } else if (tipo === "banchina"){
    for (let k = 0; k < max; k++) out.push([costa(P.v - 4 + k * 1.6) + 0.5, P.v - 4 + k * 1.6, 0]);
  }
  return (posti[key] = out);
}

// ---------------------------------------------------------------- lo stato del tempo
let t = 0;            // mesi passati, continuo
let corre = true, vel = 2;
const VEL = {1:0.45, 2:1, 3:2.6};
let ultimoMese = -1;
const impulsi = [];   // {u,v,tipo,nasce,t0}
let particelle = [];  // sui tratti
let migranti = [];    // chi cambia paese, per strada: una figura ogni quindici persone

// la strada da un paese all'altro: le vie di quel mese e le carraie lungo il fiume che la scena disegna
const CARRAIE = [["altofiume", "gualdo"], ["gualdo", "mezzavalle"], ["mezzavalle", "soglia"], ["soglia", "ripa"]];
function viaDi(M, a, b){
  const d = {[a]:0}, da = {}, fatti = new Set(), vie = M.T.filter((T) => T.mo !== "fiume").concat(CARRAIE.map(([a, b]) => ({a, b, mo:"carraia"})));
  for (;;){
    let q = null; for (const k in d) if (!fatti.has(k) && (q === null || d[k] < d[q])) q = k;
    if (q === null || q === b) break;
    fatti.add(q);
    for (const T of vie){
      if (T.a !== q && T.b !== q) continue;
      const pts = T._pts || (T._pts = lineaTratto(D, T)), cum = T._cum || (T._cum = lunghezze(pts)), z = T.a === q ? T.b : T.a, n = d[q] + cum[cum.length - 1];
      if (!(d[z] <= n)){ d[z] = n; da[z] = T; }
    }
  }
  let pts = [];
  for (let k = b; k !== a && da[k];){ const T = da[k]; pts = (T.b === k ? T._pts : T._pts.slice().reverse()).concat(pts); k = T.b === k ? T.a : T.b; }
  if (pts.length < 2) pts = [[D.P[a].u, D.P[a].v], [D.P[b].u, D.P[b].v]];
  return {pts, cum:lunghezze(pts)};
}
// uno che cammina: il cappotto, la testa, le gambe che vanno, e in mano la valigia o il fagotto
const CAPPOTTI = ["#7a3b2e", "#2f4a63", "#5b5a34", "#6a4468", "#8a6a3a"];
function viandante(x, y, verso, passo, h, alfa){
  const k = clamp(1.05 + (zoom.k - 1) * 0.28, 1.05, 2.6), p = riduci ? 0.5 : Math.sin(passo);
  ctx.save(); ctx.globalAlpha = alfa; ctx.translate(x, y - Math.abs(p) * 0.4 * k); ctx.scale(k * verso, k); ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.fillStyle = "rgba(30,30,20,.25)"; ctx.beginPath(); ctx.ellipse(1, 0.3, 3, 1, 0, 0, Math.PI * 2); ctx.fill();
  const corpo = () => { ctx.beginPath(); ctx.moveTo(-0.9, -7); ctx.lineTo(1, -7); ctx.lineTo(1.7, -2.7); ctx.lineTo(-1.7, -2.7); ctx.closePath(); }, testa = () => { ctx.beginPath(); ctx.arc(0.2, -8.4, 1.35, 0, Math.PI * 2); };
  ctx.strokeStyle = "rgba(255,246,222,.8)"; ctx.lineWidth = 1.3; corpo(); ctx.stroke(); testa(); ctx.stroke();
  ctx.strokeStyle = "#33281f"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-0.3, -3); ctx.lineTo(-0.3 + p * 1.5, 0); ctx.moveTo(0.4, -3); ctx.lineTo(0.4 - p * 1.5, 0); ctx.stroke();
  ctx.fillStyle = CAPPOTTI[Math.floor(h * 4.99)]; corpo(); ctx.fill();
  ctx.fillStyle = "#d9a67c"; testa(); ctx.fill();
  ctx.fillStyle = "#3a2a20"; ctx.beginPath(); ctx.arc(0.2, -8.7, 1.4, Math.PI, 0); ctx.fill();
  if (h * 10 % 1 < 0.55){ ctx.fillStyle = "#9b6b3c"; ctx.fillRect(1.3, -4.3, 2.3, 1.8); }
  else { ctx.fillStyle = "#efe3c4"; ctx.beginPath(); ctx.arc(-1.9, -6.6, 1.35, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
}

function meseI(){ return clamp(Math.floor(t), 0, D.M.length - 1); }
const orizzonte = () => VIVA ? Math.max(120, Math.ceil((D.M.length + 6) / 60) * 60) : D.M.length;
// i corpi vivi di un luogo/tipo al mese i, ognuno col suo posto fisso
const cacheOcc = {m:-1, d:null, v:{}};
function occupati(key, i){
  if (cacheOcc.m !== i || cacheOcc.d !== D){ cacheOcc.m = i; cacheOcc.d = D; cacheOcc.v = {}; }
  if (cacheOcc.v[key]) return cacheOcc.v[key];
  const out = (D.slot[key] || []).filter((b) => b.nm <= i && (b.mm < 0 || b.mm > i));
  return (cacheOcc.v[key] = out);
}
const fmtM = Pa.soldi, durata = Pa.durata;
const nomeOpera = (o) => o.k === "cantiere" && o.fe ? Pa.oFerrovia(D.P[o.fe.a].nome, D.P[o.fe.b].nome) : Pa.oNome(o.k, D.P[o.l].nome);
// il posto di un'opera sulla mappa, in u,v
function dovOpera(k){
  const o = D.opere[k];
  if (o.k === "cantiere" && o.fe){ const pts = lineaTratto(D, {a:o.fe.a, b:o.fe.b, mo:"ferrovia"}); return pts[Math.floor(pts.length / 2)]; }
  const p = D.posto[k]; if (!p) return [D.P[o.l].u, D.P[o.l].v];
  const pp = postiDi(D, o.l, o.k); const q = pp[p.s] || [D.P[o.l].u, D.P[o.l].v];
  return o.k === "banchina" && !S3 ? [q[0] + 1.6, q[1]] : [q[0], q[1]];
}
let evidenzia = null;   // l'opera sotto il mouse nel registro
function statoLuogo(id){
  const i = meseI(), f = clamp(t - i, 0, 1), a = D.M[Math.max(0, i - 1)].L[id], b = D.M[i].L[id];
  return {g:lerp(a.g, b.g, f), s:b};
}

// ---------------------------------------------------------------- la valle viva (41ª)
// Il motore è della Mente (gioco/motore/luoghi/viva/worker.js e valle_viva.py): qui solo chi chiede e cosa si vede.
// Il motore sta al massimo un mese e mezzo avanti a ciò che si vede, e solo mentre il tempo corre: così un ordine
// dato adesso entra al primo giorno del mese che il motore non ha ancora fatto, e la pagina dice quale.
let W_ = null, nW = 0, inVolo = false, oraV = null, cartaV = null, rotta = null;
// (g1759) motore: null finché il motore vero non è sveglio; poi "uguale" (la prima carta era la sua), "diversa" (ha preso
// il suo primo mese), "senza prima carta" (la pagina l'ha aspettato) o "rotto". motoreP si risolve quando è sveglio.
let motore = null, motoreP = null;
const attese = new Map();
function chiediW(cosa, a = {}){
  return new Promise((si, no) => { const id = ++nW; attese.set(id, {si, no}); W_.postMessage({id, cosa, ...a}); });
}
const INIZIO = 5;   // (g1766) si entra a maggio: cinque mesi già vissuti, gli stessi di prima_carta.py
async function avviaViva(corri){
  const velo = $("#velo");
  W_ = new Worker(new URL(VIVA, location.href), {type:"module"});
  W_.onmessage = (e) => { const {id, r, errore} = e.data, p = attese.get(id); attese.delete(id); if (p) errore ? p.no(new Error(errore)) : p.si(r); };
  W_.onerror = (e) => {
    const m = Pa.nonPartito(e.message);
    if (D){ rotta = m; motore = "rotto"; avviso(m, true); } else { velo.textContent = m; velo.classList.remove("via"); }
  };
  const pacco = document.querySelector('meta[name="motore"]')?.content;
  // il motore si sveglia subito, mentre la valle si vede già
  const sveglia = chiediW("nuova", {seme:1, variante:"A", motore: pacco ? {valle:new URL(pacco + "/valle.pyc", location.href).href, viva:new URL(pacco + "/valle_viva.pyc", location.href).href} : undefined})
    .then((r) => chiediW("avanza", {giorni:r.carta.mese * Math.max(1, corri), vita:true}).then((r2) => ({r, r2})));
  // (g1759) la prima carta: il primo mese, calcolato quando si costruisce il sito, con lo stesso motore (prima_carta.py).
  // Sei occhi su sei hanno visto la valle vuota nei primi secondi: adesso la valle c'è dal secondo zero.
  let pre = null;
  if (corri === INIZIO){ try { const q = await fetch(new URL("prima_carta.json", location.href)); if (q.ok) pre = await q.json(); } catch (err){ pre = null; } }
  if (pre && pre.r2 && pre.D){
    const preR2 = JSON.stringify(pre.r2), preCarta = JSON.stringify(pre.carta);   // prima che il disegno ci appenda i suoi tracciati
    cartaV = pre.carta; oraV = pre.ora;
    const d = pre.D; d.M = []; d.viva = true;
    accogli(d, pre.r2);
    motoreP = sveglia.then(({r, r2}) => {
      if (JSON.stringify(r2) === preR2 && JSON.stringify(r.carta) === preCarta){ motore = "uguale"; return; }
      // il motore vero ha fatto un altro primo mese: vale il suo, e la valle si ridisegna da lì
      cartaV = r.carta; oraV = r.ora;
      const d2 = r.D; d2.M = []; d2.viva = true;
      for (const k of Object.keys(posti)) delete posti[k];
      accogli(d2, r2);
      D = d2; faiFiume(); terreno = null; t = Math.min(t, D.M.length - 0.001); ultimoMese = -1; cacheOcc.m = -1;
      riempiOpere();
      motore = "diversa";
    }).catch((err) => { rotta = Pa.nonPartito(err.message); motore = "rotto"; avviso(rotta, true); });
    if (corri > 1) t = d.M.length - 1 + 0.02;
    return d;
  }
  velo.textContent = corri > INIZIO ? Pa.corre(corri) : Pa.pagina.apre;
  const {r, r2} = await sveglia;
  cartaV = r.carta; oraV = r.ora;
  const d = r.D; d.M = []; d.viva = true;
  accogli(d, r2);
  if (corri > 1) t = d.M.length - 1 + 0.02;
  motore = "senza prima carta"; motoreP = Promise.resolve();
  return d;
}
function accogli(d, r){
  for (const M of r.mesi) d.M.push(M);
  if (r.vita){ d.vita = r.vita; d.opere = r.opere; }
  if (r.ora) oraV = r.ora;
  if (r.rotta && !rotta){ rotta = r.rotta; avviso(rotta, true); }
  const prima = d.max ? {...d.max} : {};
  prepara(d);
  controllaOrdini(d);
  if (governo) riempiGoverno();
  for (const k of Object.keys(d.max)) if (prima[k] !== d.max[k]){ const l = k.split("/")[0]; for (const q of Object.keys(posti)) if (q.startsWith(l + "/")) delete posti[q]; }
  cacheOcc.m = -1;
}
async function pompa(){
  if (inVolo || !D || rotta || !motore || motore === "rotto" || !corre || D.M.length - t > 0.35 + VEL[vel] * 0.3) return;   // poco avanti: un ordine entra presto
  inVolo = true;
  try { accogli(D, await chiediW("avanza", {giorni:cartaV.mese, vita:true})); }
  catch (err){ rotta = err.message; avviso(Pa.fermato(err.message), true); }
  inVolo = false;
}
const cassa = () => { const p = oraV && oraV.paesi; if (!p) return null; const k = aperto && cartaV.luoghi[aperto] ? cartaV.luoghi[aperto].paese : Object.keys(p)[0]; return p[k]; };
const meseG = (g) => Math.floor(g / cartaV.mese);
async function gesto(tipo, arg){
  if (!W_ || rotta) return {ok:false, errore:rotta || Pa.senzaMotore};
  if (!motore && motoreP){ avviso(Pa.siSveglia); await motoreP; }
  if (rotta) return {ok:false, errore:rotta};
  while (inVolo) await new Promise((r) => setTimeout(r, 20));   // un ordine non entra a metà di un mese che il motore sta facendo
  inVolo = true;
  let r;
  try { r = await chiediW("gesto", {tipo, arg}); } catch (err){ r = {ok:false, errore:err.message}; }
  inVolo = false;
  if (r.ok) gesti.push([r.giorno, tipo, arg]);
  return r;
}
// (g1766) un ordine dato fuori dal fascicolo (l'apertura): la stessa strada, e la stessa riga nel luogo
async function ordina(tipo, arg){
  const r = await gesto(tipo, arg);
  if (r.ok) inLista(tipo, arg, r.giorno);
  return r;
}
const inLista = (tipo, arg, giorno) => ordini.push(tipo === "ferrovia" ? {tipo, a:arg.a, b:arg.b, l:arg.a, giorno, cosa:Pa.ferroviaNome(D.P[arg.a].nome, D.P[arg.b].nome)}
  : {tipo, k:arg.tipo, l:arg.luogo, giorno, cosa:Pa.opera(arg.tipo, D.P[arg.luogo].nome)});
// (7/12) il salvataggio (salva.js): i gesti accolti, com'erano quando la pagina li ha mandati, e la strada per rifarli. Il motore
// rifà la partita un mese alla volta, e ogni gesto entra nel suo giorno; uno che oggi non passa più si salta. Finché non ha
// finito nessun altro lo muove (inVolo). Rende null se la valle si è rotta.
const gesti = [];
async function riprendi(reg, giorno, fino, passo){
  if (motoreP) await motoreP;
  while (inVolo) await new Promise((r) => setTimeout(r, 20));
  if (!W_ || rotta) return null;
  inVolo = true;
  let saltati = 0, i = 0;
  try {
    if (!governoPronto && reg.some((x) => x[1] === "bilancio")) preparaGoverno();   // la regola del ministro è quella di maggio, prima dei cambi
    for (;;){
      for (; i < reg.length && reg[i][0] <= oraV.giorno; i++){
        const [, tipo, arg] = reg[i]; let r;
        try { r = await chiediW("gesto", {tipo, arg}); } catch (err){ r = {ok:false}; }
        if (!r.ok){ saltati++; continue; }
        gesti.push([r.giorno, tipo, arg]);
        if (tipo === "ferrovia" || tipo === "impresa") inLista(tipo, arg, r.giorno);
        else if (tipo === "bilancio") for (const v in arg) chiDecide[v] = arg[v] === "ministro" ? "ministro" : "tu";
      }
      if (rotta || oraV.giorno >= giorno) break;
      accogli(D, await chiediW("avanza", {giorni:cartaV.mese, vita:true}));
      t = Math.min(fino, D.M.length - 1 + 0.02); passo();
    }
    t = Math.min(fino, D.M.length - 0.001);
  } catch (err){ rotta = err.message; }
  inVolo = false; ultimoMese = -1; riempiOpere(); $("#avviso").hidden = true;
  return rotta ? null : {saltati};
}
function luogoOra(id){ const M = D && D.M[meseI()], P = D && D.P[id], l = M && M.L[id]; return l && P ? {nome:P.nome, u:P.u, v:P.v, gente:l.g, miniere:(l.c || {}).miniera || 0, poderi:(l.c || {}).podere || 0, fame:(M.ev || []).some((e) => e.t === "fame" && e.l === id)} : null; }
let avvisoT = 0;
function avviso(html, no){ const a = $("#avviso"); a.innerHTML = html; a.className = no ? "no" : ""; a.hidden = false; clearTimeout(avvisoT); avvisoT = setTimeout(() => { a.hidden = true; }, no ? 9000 : 6000); }
// la sedia nel fascicolo: cosa lo Stato può fare in questo luogo, adesso, e con quanto
const APRE = ["podere", "miniera", "officina", "bottega", "banchina", "quartiere"];
let sediaDi = null;
const dice = (k) => { $("#s-dice").textContent = k ? Pa.fa[k] : ""; };
function riempiSedia(id){
  $("#sedia").hidden = false;
  const c = cassa();
  if (c) $("#s-cassa").innerHTML = $("#cassa-btn").innerHTML = Pa.inCassa(fmtM(c.saldo));
  if (sediaDi === id) return costoFerrovia();           // i tasti non si rifanno a ogni mese: la scelta resta dov'è
  sediaDi = id; dice(null);
  $("#s-apre").innerHTML = APRE.map((k) => `<button type="button" data-tipo="${k}" aria-label="${Pa.fa[k]}"><i class="fig" data-f="${k}"></i>${Pa.tipo[k][0]}</button>`).join("");
  const altri = Object.keys(D.P).filter((q) => q !== id).sort((a, b) => km(id, a) - km(id, b));
  $("#s-fe-b").innerHTML = altri.map((q) => `<option value="${q}">${D.P[q].nome}</option>`).join("");
  costoFerrovia();
  mostraOrdini(id);
}
const km = (a, b) => { const la = cartaV.luoghi[a], lb = cartaV.luoghi[b], dx = la.x - lb.x, dy = la.y - lb.y; return Math.max(1, Math.round(Math.sqrt(dx * dx + dy * dy))); };
// (D18) il prezzo prima del clic lo dice il motore, con la cassa di oggi; finché dorme, il conto delle sole rotaie
const prezzo = async (tipo, arg) => { try { if (motoreP) await motoreP; return !W_ || rotta ? "" : (await chiediW("prezzo", {tipo, arg, lingua:LI})).testo || ""; } catch { return ""; } };
let costoDi = "";
async function costoFerrovia(){
  const a = sediaDi, b = $("#s-fe-b").value, k = km(a, b), box = $("#s-fe-costo"), linea = a + b, ora = linea + meseI();
  if (ora === costoDi) return;
  if (!costoDi.startsWith(linea)) box.innerHTML = Pa.ferroviaCosto(fmt(k), fmtM(k * cartaV.ferrovia_km));
  costoDi = ora;
  const x = await prezzo("ferrovia", {a, b, mesi:18});
  if (x && costoDi === ora) box.textContent = `${fmt(k)} km. ${x}`;
}
// ogni ordine accolto resta in attesa finché il mondo non risponde: l'opera nasce, o il motore dice perché no
const ordini = [];
function controllaOrdini(d){
  // (44ª, da Partita) un'opera e un rifiuto rispondono a un ordine solo: nove ordini nello stesso mese non leggono nove volte la stessa nascita
  const prese = new Set(ordini.filter((o) => o.opera != null).map((o) => o.opera)), negati = new Set(ordini.filter((o) => o.rifiuto != null).map((o) => o.rifiuto));
  for (const o of ordini){
    if (o.fatto) continue;
    const m0 = Math.floor(o.giorno / cartaV.mese);
    if (d.M.length <= m0) continue;
    const k = d.opere.findIndex((x, j) => !prese.has(j) && x.nm >= m0 && x.nm <= m0 + 1 && (o.tipo === "ferrovia" ? x.k === "cantiere" && x.fe && [x.fe.a, x.fe.b].sort().join() === [o.a, o.b].sort().join() : x.k === o.k && x.l === o.l));
    const kn = k >= 0 ? -1 : d.rifiuti.findIndex((r, j) => !negati.has(j) && r.i >= m0 && r.i <= m0 + 1 && r.e.x.includes(d.P[o.l].nome)), no = kn >= 0 ? d.rifiuti[kn] : null;
    if (k < 0 && !no && d.M.length <= m0 + 2) continue;
    o.fatto = true;
    if (no){ o.rifiuto = kn; negati.add(kn); }
    if (k >= 0){ const x = d.opere[k]; o.ok = true; o.opera = k; prese.add(k);
      o.html = Pa.fatto(o.cosa, x.nm, o.tipo === "ferrovia"); }
    else o.html = Pa.nonNasce(o.cosa, no ? frase(no.e).replace(/^(Lo Stato vorrebbe .*?, ma |The State would like .*?, but )/, "") : "");
    if (sediaDi === o.l || sediaDi === o.b) mostraOrdini(sediaDi);
    else avviso(o.html, !o.ok);
  }
}
// gli ordini di questo luogo, l'ultimo in cima: ognuno con la sua sorte (in attesa, fatto, non preso)
function mostraOrdini(id){
  const e = $("#s-esito"), qui = ordini.filter((x) => x.l === id || x.b === id).slice(-4).reverse();
  e.hidden = !qui.length;
  e.innerHTML = qui.map((o) => `<li class="${!o.fatto ? "attesa" : o.ok ? "si" : "no"}">${o.html || Pa.ordine(o.cosa, meseG(o.giorno))}</li>`).join("");
}
function esito(r, cosa){
  if (r.ok) mostraOrdini(sediaDi);
  else { ordini.push({l:sediaDi, fatto:true, ok:false, html:Pa.nonPuo(voce(r.errore || ""))}); mostraOrdini(sediaDi); }
  if (!corre) suona();       // un ordine si vede solo se il tempo passa
}
$("#s-apre").addEventListener("click", async (ev) => {
  const b = ev.target.closest("button[data-tipo]"); if (!b || !sediaDi) return;
  b.disabled = true; const r = await ordina("impresa", {tipo:b.dataset.tipo, luogo:sediaDi}); b.disabled = false; esito(r);
});
for (const [ev, si] of [["pointerover", 1], ["focusin", 1], ["pointerleave", 0], ["focusout", 0]]) $("#s-apre").addEventListener(ev, (e) => { const b = si && e.target.closest("button[data-tipo]"); dice(b ? b.dataset.tipo : null); });
$("#s-fe-b").addEventListener("change", costoFerrovia);
$("#s-fe").addEventListener("click", async () => {
  const a = sediaDi, b = $("#s-fe-b").value; if (!a || !b) return;
  $("#s-fe").disabled = true; const r = await ordina("ferrovia", {a, b, mesi:18}); $("#s-fe").disabled = false; esito(r);
});

// il governo: il bilancio del paese (quattro voci, ognuna col suo ministro) e i divieti; le stesse chiamate del banco
const fmtVoce = Pa.valore;
// (42ª) chi decide ogni voce adesso: il ministro finché chi gioca non la prende col «Decidi», di nuovo lui quando gliela ridà.
// La regola del ministro è ciò che il bilancio dice all'apertura (valle.py: TASSA, SUSSIDIO, RISERVA_STATO; servizi null).
const chiDecide = {}, regolaMin = {}, inAttesa = {};   // inAttesa[v] = {x, giorno}: deciso, e ora() non l'ha ancora detto
let governoPronto = false;
const ordiniG = [];
function preparaGoverno(){
  governoPronto = true;
  for (const [v, [lo, hi]] of Object.entries(cartaV.voci)){
    const [n, e] = Pa.voci[v] || [v, ""], [cs, cd] = Pa.capi[v] || ["", ""], d = document.createElement("div"); d.className = "voce";
    const c0 = cassa(); regolaMin[v] = c0 ? c0[v] : null; chiDecide[v] = "ministro";
    const tacca = regolaMin[v] == null ? "" : `<i class="segno-min" style="--a:${(regolaMin[v] - lo) / (hi - lo)}" title="${Pa.ilMinistro(fmtVoce(v, regolaMin[v]))}"></i>`;
    d.innerHTML = `<div class="vt"><label for="v-${v}">${n}</label><span class="ve">${e}</span><output id="o-${v}"></output></div>
      <div class="pista">${tacca}<input id="v-${v}" type="range" min="${lo}" max="${hi}" step="${v === "riserva" ? 1 : 0.01}" aria-describedby="p-${v}"></div>
      <div class="capi"><span>${cs}</span><span><span class="chi-t" id="c-${v}"></span> <button type="button" class="min" title="${Pa.alMinistroT}">${Pa.alMinistro}</button></span><span>${cd}</span></div>
      <div class="prezzo" id="p-${v}"></div>`;
    $("#g-voci").append(d);
    const inp = d.querySelector("input");
    inp.oninput = () => { inp.dataset.toccata = "1"; d.classList.add("toccata"); d.classList.remove("al-ministro", "del-ministro"); $(`#o-${v}`).textContent = fmtVoce(v, inp.value); $("#g-decidi").disabled = false; chiVoce(v); prezzi(); };
    d.querySelector(".min").onclick = () => {
      inp.dataset.toccata = "ministro"; d.classList.add("toccata", "al-ministro");
      if (regolaMin[v] != null) inp.value = regolaMin[v];
      $(`#o-${v}`).textContent = regolaMin[v] == null ? Pa.avanza : fmtVoce(v, regolaMin[v]);
      $("#g-decidi").disabled = false; chiVoce(v); prezzi();
    };
  }
  $("#dv-bene").innerHTML = cartaV.beni.map((b) => `<option value="${b}">${Pa.bene[b] || b}</option>`).join("");
  $("#g-decidi").onclick = async () => {
    const arg = {};
    for (const v of Object.keys(cartaV.voci)){ const inp = $(`#v-${v}`); if (inp.dataset.toccata === "ministro") arg[v] = "ministro"; else if (inp.dataset.toccata) arg[v] = +inp.value; }
    if (!Object.keys(arg).length) return;
    $("#g-decidi").disabled = true;
    const r = await gesto("bilancio", arg);
    const cosa = Object.entries(arg).map(([v, x]) => x === "ministro" ? Pa.cambioMin(v) : Pa.cambio(v, "", fmtVoce(v, x))).join(", ");
    if (r.ok){
      for (const [v, x] of Object.entries(arg)){ chiDecide[v] = x === "ministro" ? "ministro" : "tu"; inAttesa[v] = {x: x === "ministro" ? regolaMin[v] : x, min: x === "ministro", giorno: r.giorno}; }
      for (const v of Object.keys(cartaV.voci)){ const inp = $(`#v-${v}`); delete inp.dataset.toccata; inp.closest(".voce").classList.remove("toccata", "al-ministro"); }
    }
    else $("#g-decidi").disabled = false;
    ordiniG.push(r.ok ? {cl:"si", html:Pa.deciso(cosa, meseG(r.giorno))} : {cl:"no", html:Pa.nonPuo(voce(r.errore || ""))});
    riempiGoverno(); if (!corre) suona();
  };
  $("#g-vieta").onclick = async () => {
    const bene = $("#dv-bene").value, verso = $("#dv-verso").value, mesi = +$("#dv-mesi").value;
    $("#g-vieta").disabled = true;
    const r = await gesto("divieto", {bene, verso, giorni:mesi * cartaV.mese});
    $("#g-vieta").disabled = false;
    ordiniG.push(r.ok ? {cl:"si", html:Pa.vietato(verso, Pa.bene[bene] || bene, mesi, meseG(r.giorno))} : {cl:"no", html:Pa.nonPuo(voce(r.errore || ""))});
    riempiGoverno(); if (!corre) suona();
  };
  $("#dv-vigore").onclick = async (ev) => {
    const b = ev.target.closest("button"); if (!b) return;
    const {bene, verso} = b.dataset; b.disabled = true;
    const r = await gesto("divieto", {bene, verso, giorni:0});
    b.disabled = false;
    ordiniG.push(r.ok ? {cl:"si", html:Pa.tolto(verso, Pa.bene[bene] || bene, meseG(r.giorno))} : {cl:"no", html:Pa.nonPuo(voce(r.errore || ""))});
    riempiGoverno(); if (!corre) suona();
  };
}
// (7/12) i divieti in vigore, dai gesti accolti (anche quelli chiesti da chi bussa): l'ultimo su ogni bene e verso, finché dura. Con zero giorni è ritirato
const divieti = () => { const u = {}; for (const [g, k, a] of gesti) if (k === "divieto") u[a.verso + a.bene] = [g + a.giorni, a]; return Object.values(u).filter(([f, a]) => a.giorni && oraV.giorno < f); };
function riempiGoverno(){
  if (!governo || !oraV) return;
  if (!governoPronto) preparaGoverno();
  const c = cassa();
  $("#cassa-btn").innerHTML = Pa.inCassa(fmtM(c.saldo));
  $("#g-cassa").innerHTML = Pa.cassaRiga(fmtM(c.saldo), c.sussidio_mese > 0 ? Pa.mesiN(c.mesi) : "", 100 * c.pagati);
  for (const v of Object.keys(cartaV.voci)){
    const inp = $(`#v-${v}`); if (inp.dataset.toccata) continue;
    // (42ª) il motore applica il bilancio il giorno stesso del gesto, ma ora() lo dice dal giorno dopo: fino ad allora il cursore resta dove l'hai messo
    const a = inAttesa[v] && !(oraV.giorno > inAttesa[v].giorno) ? inAttesa[v] : null; if (!a) delete inAttesa[v];
    const x = a ? a.x : c[v]; inp.value = x ?? inp.min; $(`#o-${v}`).textContent = x == null ? Pa.avanza : fmtVoce(v, x);
    chiVoce(v);
  }
  prezzi();
  const dv = $("#dv-vigore"), hv = divieti().map(([f, a]) => `<li><span>${Pa.inVigore(a.verso, Pa.bene[a.bene] || a.bene, meseG(f))}</span><button class="az" type="button" data-bene="${a.bene}" data-verso="${a.verso}">${Pa.togli}</button></li>`).join("");
  dv.hidden = !hv; if (dv._html !== hv){ dv.innerHTML = hv; dv._html = hv; }
  const ul = $("#g-esito"), html = ordiniG.slice(-4).reverse().map((o) => `<li class="${o.cl}">${o.html}</li>`).join("");
  ul.hidden = !html; if (ul._html !== html){ ul.innerHTML = html; ul._html = html; }
}
// (42ª) chi decide la voce, detto sotto il righello; il cursore del ministro è spento, il tuo è acceso
function chiVoce(v){
  const inp = $(`#v-${v}`), d = inp.closest(".voce"), t = inp.dataset.toccata, chi = t === "ministro" ? "ministro" : t ? "tu" : chiDecide[v];
  d.classList.toggle("del-ministro", chi === "ministro"); d.classList.toggle("tua", chi === "tu"); d.classList.toggle("senza-cursore", chi === "ministro" && regolaMin[v] == null);
  $(`#c-${v}`).textContent = t === "ministro" ? Pa.chi.torna : t ? (chiDecide[v] === "tu" ? Pa.chi.cambi : Pa.chi.prendi) : chi === "tu" ? Pa.chi.tu : Pa.chi.min;
  d.querySelector(".min").hidden = !(chi === "tu" || (t && t !== "ministro"));
}
// (42ª) il prezzo prima del clic, solo dove la cifra segue esatta da ciò che il motore dice ogni giorno (ora.paesi): a parità di
// disoccupati il sussidio costa sussidio_mese · s'/s; la riserva del ministro è mesi di sussidi più i cantieri.
function prezzi(){
  const c = cassa(); if (!c) return;
  const val = (v) => { const inp = $(`#v-${v}`); return inp.dataset.toccata === "ministro" ? regolaMin[v] : +inp.value; };
  const sm = c.sussidio_mese, s0 = c.sussidio, s1 = val("sussidio"), ps = $("#p-sussidio"), pt = $("#p-tassa"), pr = $("#p-riserva");
  if (pt) pt.innerHTML = c.fiducia == null ? "" : Pa.fiducia(Math.round(100 * c.fiducia), Math.round(100 * (c.nero || 0)));
  if (ps){
    const cambia = Math.abs(s1 - s0) > 1e-9, m1 = s0 > 0 ? sm * s1 / s0 : 0;
    ps.innerHTML = !(s0 > 0) ? Pa.pSussZero : !(sm > 0) ? Pa.pSussNessuno : cambia ? Pa.pSussCambia(fmtM(m1), fmtM(sm), m1 > 0 ? Pa.mesiN(c.saldo / m1) : "") : Pa.pSuss(fmtM(sm));
    ps.classList.toggle("cambia", cambia && !!$("#v-sussidio").dataset.toccata);
  }
  const cambi = Object.keys(cartaV.voci).filter((v) => $(`#v-${v}`).dataset.toccata).map((v) => $(`#v-${v}`).dataset.toccata === "ministro" ? Pa.cambioMin(v) : Pa.cambio(v, c[v] == null ? "" : fmtVoce(v, c[v]), fmtVoce(v, +$(`#v-${v}`).value)));
  $("#g-cambi").innerHTML = cambi.length ? cambi.join(", ") : Pa.cambiVuoto;
  if (pr){
    const ts = $("#v-servizi").dataset.toccata, serviziMin = ts ? ts === "ministro" : chiDecide.servizi === "ministro", r1 = val("riserva"), tiene = r1 * sm, sopra = Math.max(0, c.saldo - tiene);
    pr.innerHTML = !serviziMin ? Pa.pRisTua : sm > 0 ? Pa.pRis(fmt(r1), fmtM(tiene), sopra > 0 ? fmtM(sopra) : "") : "";
    pr.classList.toggle("cambia", !!$("#v-riserva").dataset.toccata);
  }
}
function mostraGoverno(si){
  if (si){ if (registro) mostraRegistro(false); chiudi(); if (VIVA) $("#invito").hidden = true; }
  governo = si; $("#governo").hidden = !si; $("#governo-btn").setAttribute("aria-pressed", String(si));
  riempiGoverno(); mira(); posizionaNote();
}
$("#governo-btn").addEventListener("click", () => mostraGoverno(!governo));
$("#g-chiudi").addEventListener("click", () => mostraGoverno(false));

// ---------------------------------------------------------------- disegno
function disegna(ora){
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (S3){ try { S3.vista({ox:vista.ox, oy:vista.oy, s:vista.s, W, H, dpr, k:zoom.k}); S3.mese(D, meseI(), meseI() % 12); } catch (e){ spegni(e.message); } }
  if (S3) ctx.clearRect(0, 0, W, H);
  else {
    ctx.fillStyle = notte ? "#10171d" : "#cdbf9f"; ctx.fillRect(0, 0, W, H);
    const chiave = (notte ? "n" : "g") + mondo;
    if (!terreno || terrenoChiave !== chiave){ terreno = faiTerreno(D); terrenoChiave = chiave; }
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(terreno, X(TB.u0), Y(TB.v0), (TB.u1 - TB.u0) * vista.s, (TB.v1 - TB.v0) * vista.s);
  }

  const i = meseI(), M = D.M[i], meseAnno = i % 12;
  // la stagione dei campi: verde in primavera, oro prima del raccolto, bruno dopo
  // gen → dic: il grano d'inverno verde basso, poi alto, l'oro a giugno e luglio, le stoppie, l'aratura, la semina
  const stagione = [[.50,.58,.34],[.50,.62,.33],[.46,.66,.30],[.42,.66,.28],[.56,.68,.28],[.86,.72,.34],[.90,.76,.40],[.80,.68,.44],[.66,.52,.36],[.58,.46,.32],[.52,.52,.32],[.50,.56,.33]][meseAnno];
  const incolto = notte ? "rgba(90,84,66,.28)" : "rgba(170,150,108,.32)";
  const s = vista.s;

  // i campi
  if (!S3) for (const id of Object.keys(D.P)){
    const pp = postiDi(D, id, "podere"), visti = Math.min(pp.length, D.max[id + "/podere"] || 0);
    const pieni = new Set(occupati(id + "/podere", i).map((b) => b.s));
    for (let k = 0; k < visti; k++){
      const [u, v, r, h] = pp[k];
      ctx.save(); ctx.translate(X(u), Y(v)); ctx.rotate(r);
      if (pieni.has(k)){
        const tono = 0.9 + 0.2 * h;
        ctx.fillStyle = campoCol(stagione, tono); ctx.globalAlpha = notte ? 0.8 : 0.92;
      } else { ctx.fillStyle = incolto; }
      ctx.fillRect(-1.2 * s, -0.98 * s, 2.4 * s, 1.96 * s);
      if (pieni.has(k) && s > 3.2){                                           // i solchi
        ctx.globalAlpha = notte ? 0.18 : 0.16; ctx.strokeStyle = notte ? "#000" : "#5a4422"; ctx.lineWidth = 0.6;
        ctx.beginPath(); for (let q = -2; q <= 2; q++){ const yy = q * 0.38 * s; ctx.moveTo(-1.1 * s, yy); ctx.lineTo(1.1 * s, yy); } ctx.stroke();
      }
      ctx.restore();
    }
  }

  // le strade e la ferrovia
  if (!S3) for (const T of M.T){
    if (T.mo === "fiume") continue;
    const pts = T._pts || (T._pts = lineaTratto(D, T));
    stroke(pts, T.mo, T, 1);
  }
  // il cantiere della ferrovia, che avanza
  if (D.ferrovia && i >= D.ferrovia.da && i < D.ferrovia.a){
    const Tf = {a:D.ferrovia.A, b:D.ferrovia.B, mo:"ferrovia"}; const pts = Tf._pts || (D.ferrovia._pts = D.ferrovia._pts || lineaTratto(D, Tf));
    const p = clamp((t - D.ferrovia.da) / (D.ferrovia.a - D.ferrovia.da), 0, 1), cum = lunghezze(pts);
    const fino = Math.max(1, cum.findIndex((c) => c >= cum[cum.length - 1] * p));
    ctx.save();
    if (!S3){
      ctx.setLineDash([3, 4]); ctx.strokeStyle = notte ? "rgba(226,184,102,.55)" : "rgba(80,60,40,.6)"; ctx.lineWidth = 1.4;
      poly(pts); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = notte ? "#c9a25a" : "#4a3a2a"; ctx.lineWidth = 2.2; poly(pts.slice(0, fino + 1)); ctx.stroke();
    }
    const [cu, cv] = pts[Math.min(fino, pts.length - 1)];
    const pul = 0.5 + 0.5 * Math.sin(ora / 260);
    ctx.fillStyle = `rgba(226,184,102,${0.35 + 0.5 * pul})`; ctx.beginPath(); ctx.arc(X(cu), YQ(cu, cv), 4 + 3 * pul, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  // il fiume si allarga dove passa più carico: la scia d'oro
  if (!S3) for (const T of M.T){
    if (T.mo !== "fiume") continue;
    const pts = T._pts || (T._pts = lineaTratto(D, T));
    const tot = (T.va ? Object.values(T.va).reduce((a, b) => a + b, 0) : 0);
    if (tot > 0){ ctx.save(); ctx.globalAlpha = clamp(tot / 3000, 0.08, 0.5); ctx.strokeStyle = notte ? "#9fd0ea" : "#e9f3f8"; ctx.lineWidth = 0.6 + clamp(tot / 900, 0, 3); poly(pts); ctx.stroke(); ctx.restore(); }
  }
  if (sopraTratto){ ctx.save(); ctx.strokeStyle = "rgba(226,184,102,.85)"; ctx.lineWidth = 3; poly(sopraTratto._pts); ctx.stroke(); ctx.restore(); }

  // i corpi di ogni luogo
  if (!S3) for (const id of Object.keys(D.P)){
    const c = M.L[id].c;
    // banchine
    const pb = postiDi(D, id, "banchina");
    for (const b of occupati(id + "/banchina", i)){
      const q = pb[b.s]; if (!q) continue; const [u, v] = q;
      ctx.fillStyle = notte ? "#8a7d66" : "#6e5a44"; ctx.fillRect(X(u), Y(v) - 0.25 * s, 3.2 * s, 0.55 * s);
    }
    // (43ª) quartieri: il paese è le sue case, non una macchia con dei puntini. Sotto i quartieri vivi la terra battuta,
    // una sola forma che è l'unione dei quartieri; le case hanno la falda al sole e quella in ombra, e il verso del fiume.
    // Un quartiere chiuso resta come case senza tetto («resta come cicatrice», dice il motore) finché nessuno ne riprende
    // il posto; uno nato in questo mese si costruisce casa per casa. Si mostra il passato, mai il futuro.
    const nq = c.quartiere || 0, pq = postiDi(D, id, "quartiere"), botte = c.bottega || 0, luce = clamp(botte / Math.max(1, nq) / 12, 0.2, 1);
    const fq = fP(id), an = angP(id), ft = riduci ? 1 : clamp(t - i, 0, 1), sl = D.slot[id + "/quartiere"] || [];
    const vivi = occupati(id + "/quartiere", i).filter((b) => b.s < pq.length), presi = new Set(vivi.map((b) => b.s));
    const rov = new Map();   // posto → il mese in cui l'ha lasciato l'ultimo
    for (const b of sl) if (b.mm >= 0 && b.mm <= i && b.s < pq.length && !presi.has(b.s)) rov.set(b.s, Math.max(rov.get(b.s) ?? -1, b.mm));
    const rd = 1.3 * fq * s;
    const macchia = (posti, col) => { if (!posti.length) return; ctx.fillStyle = col; ctx.beginPath();
      for (const k of posti){ const [u, v] = pq[k], x = X(u), y = Y(v); ctx.moveTo(x + rd * 1.3 * Math.cos(an), y + rd * 1.3 * Math.sin(an)); ctx.ellipse(x, y, rd * 1.3, rd * 0.95, an, 0, Math.PI * 2); }
      ctx.fill(); };
    ctx.save(); ctx.shadowColor = notte ? "rgba(40,30,22,.5)" : "rgba(200,182,146,.6)"; ctx.shadowBlur = 0.9 * fq * s;   // un bordo morbido, non un cerchio
    macchia([...rov.keys()], notte ? "rgba(40,36,32,.28)" : "rgba(170,158,134,.22)");
    macchia(vivi.map((b) => b.s), notte ? "rgba(60,44,30,.42)" : "rgba(206,188,150,.42)");
    ctx.restore();
    const casa = (k, j, viva, alfa) => {
      const [u0, v0] = pq[k], h = hash(id + "h" + (k * 7 + j)), h2 = hash(id + "r" + (k * 7 + j));
      const aa = j * 1.047 + k * 0.7 + h2 * 0.5, rj = j ? (0.48 + 0.12 * h2) * fq : 0;
      const u = u0 + Math.cos(aa) * rj * 1.25, v = v0 + Math.sin(aa) * rj * 0.9;
      const grande = j === 0 && k === 0 && (D.max[id + "/quartiere"] || 0) >= 3;   // la chiesa, o il municipio: una casa più grande in mezzo
      const w = (0.46 + 0.22 * h) * fq * s * (grande ? 1.6 : 1), hh = (0.38 + 0.14 * h) * fq * s * (grande ? 1.35 : 1);
      ctx.save(); ctx.globalAlpha = alfa; ctx.translate(X(u), Y(v)); ctx.rotate(an + (h2 - 0.5) * 0.35 + (j % 2 && h > 0.75 ? Math.PI / 2 : 0));
      if (!viva){                                                     // la cicatrice: i muri senza tetto
        ctx.strokeStyle = notte ? "rgba(150,150,160,.3)" : "rgba(98,84,66,.5)"; ctx.lineWidth = Math.max(0.6, 0.09 * fq * s);
        ctx.strokeRect(-w / 2, -hh / 2, w, hh);
      } else if (notte){
        ctx.fillStyle = `rgba(255,${190 + 30 * h},110,${0.45 + 0.5 * luce * h})`;
        if (j === 0){ ctx.shadowColor = "rgba(255,190,100,.8)"; ctx.shadowBlur = 7 * luce; }
        ctx.fillRect(-w / 2, -hh / 2, w, hh);
      } else {
        const o = 0.11 * fq * s;
        ctx.fillStyle = "rgba(62,44,26,.32)"; ctx.fillRect(-w / 2 + o, -hh / 2 + o * 1.2, w, hh);           // l'ombra
        ctx.fillStyle = grande ? "#8e7f70" : h2 > 0.93 ? "#8a7f72" : h > 0.66 ? "#b4583c" : h > 0.33 ? "#c46d48" : "#a94f36";
        ctx.fillRect(-w / 2, -hh / 2, w, hh);
        ctx.fillStyle = "rgba(255,238,218,.34)"; ctx.fillRect(-w / 2, -hh / 2, w, hh * 0.5);             // la falda al sole
        if (w > 5){ ctx.fillStyle = "rgba(70,36,20,.28)"; ctx.fillRect(-w / 2, -0.4, w, 0.8); }          // il colmo
      }
      ctx.restore();
    };
    for (const [k, mm] of rov){ const quante = 5 + Math.floor(hash(id + "n" + k) * 3);
      for (let j = 0; j < quante; j++){ if (mm === i && ft < 1) casa(k, j, true, 1 - ft); casa(k, j, false, mm === i ? ft : 1); } }
    for (const b of vivi){ const k = b.s, quante = 5 + Math.floor(hash(id + "n" + k) * 3);
      const fatte = b.nm === i ? Math.ceil(quante * ft) : quante;      // nato adesso: una casa alla volta
      for (let j = 0; j < fatte; j++) casa(k, j, true, 1); }
    // uffici: la cupola della Capitale
    if (c.ufficio){
      const P = D.P[id], x = X(P.u), y = Y(P.v);
      ctx.fillStyle = notte ? "#f3e3b5" : "#ece2c8"; ctx.strokeStyle = notte ? "#c9a25a" : "#6e5a44"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(x, y, 1.3 * s, Math.PI, 0); ctx.lineTo(x + 1.6 * s, y + 0.7 * s); ctx.lineTo(x - 1.6 * s, y + 0.7 * s); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    // officine: un camino col fumo
    const po = postiDi(D, id, "officina");
    for (const b of occupati(id + "/officina", i)){
      const k = b.s; if (!po[k]) continue; const [u, v] = po[k], x = X(u), y = Y(v);
      ctx.fillStyle = notte ? "#4a525c" : "#9a958c"; ctx.fillRect(x - 0.55 * s, y - 0.38 * s, 1.1 * s, 0.76 * s);
      ctx.fillStyle = notte ? "#69727c" : "#bdb8ae"; for (let q = 0; q < 3; q++) ctx.fillRect(x - 0.55 * s + q * 0.37 * s, y - 0.38 * s, 0.2 * s, 0.76 * s);
      if (k % 3 === 0){ ctx.fillStyle = notte ? "#7b838d" : "#6e675e"; ctx.fillRect(x + 0.3 * s, y - 1.1 * s, 0.26 * s, 0.8 * s); }
      if (!riduci && k % 3 === 0){
        const f = ((ora / 1600 + hash(id + "f" + k)) % 1);
        ctx.fillStyle = notte ? `rgba(180,180,190,${0.3 * (1 - f)})` : `rgba(240,236,228,${0.65 * (1 - f)})`;
        ctx.beginPath(); ctx.arc(x + 0.43 * s + f * 1.6 * s, y - 1.3 * s - f * 2.4 * s, (0.3 + f * 0.8) * s, 0, Math.PI * 2); ctx.fill();
      }
    }
    // miniere: il castello di legno sopra il pozzo
    const pm = postiDi(D, id, "miniera");
    for (const b of occupati(id + "/miniera", i)){
      const k = b.s; if (!pm[k]) continue; const [u, v] = pm[k], x = X(u), y = Y(v);
      ctx.fillStyle = notte ? "rgba(20,18,16,.7)" : "rgba(70,58,46,.55)"; ctx.beginPath(); ctx.ellipse(x, y + 0.5 * s, 0.85 * s, 0.32 * s, 0, 0, Math.PI * 2); ctx.fill();   // la discarica
      ctx.strokeStyle = notte ? "#d9c7a0" : "#3a2e24"; ctx.lineWidth = Math.max(0.9, 0.18 * s);
      ctx.beginPath(); ctx.moveTo(x - 0.5 * s, y + 0.45 * s); ctx.lineTo(x, y - 0.75 * s); ctx.lineTo(x + 0.5 * s, y + 0.45 * s); ctx.stroke();
    }
  }

  // (40ª) le opere dello Stato: una bandierina d'oro dove sono, finché vivono; chiuse, la bandierina vuota resta
  // finché nessun altro prende il loro posto. Il futuro non si mostra.
  D.opere.forEach((o, k) => {
    if (o.nm > i) return;
    if (o.k === "cantiere" && !(o.mm >= 0 && o.mm <= i)) return;      // in cantiere lo dice già il cantiere che avanza
    const viva = o.k === "cantiere" ? true : (o.mm < 0 || o.mm > i);
    if (!viva){ const p = D.posto[k]; if (p && occupati(p.key, i).some((b) => b.s === p.s)) return; }
    const [u, v] = dovOpera(k);
    bandiera(X(u), YQ(u, v), viva, evidenzia === k, ora);
  });

  // le merci che viaggiano
  muoviParticelle(ora);
  if (S3){ try { S3.mezzi(particelle); S3.disegna(); } catch (e){ spegni(e.message); } }
  else for (const p of particelle){
    const [u, v, ang] = puntoA(p.pts, p.cum, p.f);
    const x = X(u), y = Y(v);
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    ctx.fillStyle = BENE_COL[p.b];
    ctx.strokeStyle = notte ? "rgba(0,0,0,.6)" : "rgba(40,30,20,.55)"; ctx.lineWidth = 0.8;
    const k = Math.max(0.8, Math.min(1.6, s / 3.4));
    if (p.mo === "fiume"){ ctx.beginPath(); ctx.ellipse(0, 0, 2.6 * k, 1.1 * k, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    else if (p.mo === "ferrovia"){ for (let w = 0; w < 4; w++){ ctx.fillRect(-w * 3.4 * k - 1.4 * k, -1 * k, 2.8 * k, 2 * k); ctx.strokeRect(-w * 3.4 * k - 1.4 * k, -1 * k, 2.8 * k, 2 * k); } }
    else { ctx.fillRect(-1.5 * k, -1 * k, 3 * k, 2 * k); ctx.strokeRect(-1.5 * k, -1 * k, 3 * k, 2 * k); }
    ctx.restore();
  }
  // chi parte per un altro luogo
  for (const m of migranti){
    const f = (ora - m.t0) / m.dur; if (f <= 0 || f >= 1) continue;
    const [u, v, ang] = puntoA(m.pts, m.cum, f);
    viandante(X(u - Math.sin(ang) * m.lato), YQ(u, v + Math.cos(ang) * m.lato), Math.cos(ang) < 0 ? -1 : 1, ora / 95 + m.h * 9, m.h, Math.min(1, f * 12, (1 - f) * 12));
  }
  migranti = migranti.filter((m) => ora - m.t0 < m.dur);

  // gli impulsi: dove qualcosa nasce o muore
  for (const p of impulsi){
    const f = (ora - p.t0) / 1400; if (f > 1 || f < 0) continue;
    const r = (2 + 10 * f) * Math.max(1, s / 3.4);
    ctx.strokeStyle = p.nasce ? `rgba(160,220,110,${1 - f})` : `rgba(230,120,95,${1 - f})`;
    ctx.lineWidth = p.grande ? 2.4 : 1.4;
    ctx.beginPath(); anello(X(p.u), YQ(p.u, p.v), r * (p.grande ? 1.8 : 1)); ctx.stroke();
  }
  while (impulsi.length && (ora - impulsi[0].t0) > 1400) impulsi.shift();

  // i nomi (g1759: i luoghi più grandi scelgono per primi; un nome che urterebbe uno già scritto va sopra il suo luogo:
  // sul telefono «Capitale 64.981» finiva addosso a «Porto»)
  const scritti = [], kf = Math.min(1.4, Math.max(1, ui()));
  const urtaR = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  const tel = telefono();
  const segni = {};   // il cerchio di ogni luogo, col suo anello: un nome non ci scrive sopra (sul telefono «Capitale» finiva sul cerchio di Porto)
  for (const id in D.P){ const q = D.max[id + "/quartiere"] || 0;
    const r = S3 ? S3.raggio(id) * 0.9 * s : Math.max(raggioP(id, q) * 0.82 * s, 2.5 * s, 8 + Math.sqrt(q || 1) * 0.99 * fP(id) * s) + 3;
    const bo = S3 && S3.bordo(id); segni[id] = bo ? {x: X(D.P[id].u) - bo.sx * s, y: YP(D.P[id]) - bo.su * s, w: (bo.sx + bo.dx) * s, h: (bo.su + bo.giu) * s} : {x: X(D.P[id].u) - r, y: YP(D.P[id]) - r * KY, w: 2 * r, h: 2 * r * KY}; }
  const libero = (id, b) => !scritti.some((o) => urtaR(o, b)) && !Object.keys(segni).some((k) => k !== id && urtaR(segni[k], b));
  for (const id of Object.keys(D.P).sort((a, b) => D.M[0].L[b].g - D.M[0].L[a].g)){
    const P = D.P[id], st = statoLuogo(id);
    const vuoto = st.g < 1;
    const x = X(P.u), y = YP(P);
    const sopra = sopraLuogo === id || aperto === id;
    // (45ª) i nomi come su una carta: un serif da libro; le città grandi in maiuscolo spaziato, i paesi in tondo
    const grande = st.g > 20000, bo = S3 && S3.bordo(id), fs = (bo ? (grande ? 21 : st.g > 9000 ? 18 : st.g > 1500 ? 15.5 : 14) : sopra ? 17 : grande ? 13.5 : 14.5) * kf;
    ctx.font = `${sopra || grande || bo ? "600 " : ""}${fs}px ${getComputedStyle(document.documentElement).getPropertyValue("--f-carta")}`;
    ctx.letterSpacing = grande && (!sopra || bo) ? `${(0.14 * fs).toFixed(1)}px` : "0px";
    const rq = raggioP(id, D.max[id + "/quartiere"] || 0) * 0.82 * s * KY;
    const giu = bo ? y + bo.giu * s + fs + 9 * kf : 0, su = bo ? y - bo.su * s - 9 * kf : 0, primaSu = bo && !/mezzavalle|porto|colle/.test(id), fianco = id === "colle" && !bo;
    let yNome = bo ? (primaSu ? su : giu) : fianco ? y + 12 : y + Math.max(rq, 2.5 * s) + 18;
    const testo = grande && (!sopra || bo) ? P.nome.toUpperCase() : P.nome;
    const xNome = fianco ? x - 4.2 * s - 8 : bo ? x + (bo.dx - bo.sx) * s / 2 - (id === "ripa" ? Math.min(46, 10 * s) : 0) : x;
    const wT = ctx.measureText(testo).width, cifra = vuoto ? Pa.vuota : fmt(st.s.g);   // la cifra del mese, come il foglio del luogo
    const fCifra = `600 ${(bo ? (grande ? 14.5 : 12.5) : 13.5) * kf}px ${getComputedStyle(document.documentElement).getPropertyValue("--f-carta")}`;
    let wC = 0; if (bo){ const f0 = ctx.font, l0 = ctx.letterSpacing; ctx.font = fCifra; ctx.letterSpacing = "0px"; wC = ctx.measureText(cifra).width; ctx.font = f0; ctx.letterSpacing = l0; }
    const pad = (grande ? 17 : 8) * kf, spazio = 6 * kf, wN = bo ? wT + spazio + wC + 2 * pad : Math.max(wT, 44 * kf), hT = fs + (grande ? 12 : 8) * kf;
    // (8/12) la targhetta: nome e gente su una riga, sulla carta dei fogli. yy è la riga di scrittura
    const ingombro = (yy) => bo ? {x: xNome - wN / 2, y: yy - fs * 0.34 - hT / 2, w: wN, h: hT} : ({x: (fianco ? xNome - wN : xNome - wN / 2) - 3, y: yy - fs, w: wN + 6, h: fs + 19 * kf});
    let ing = ingombro(yNome);
    if (!fianco && !libero(id, ing)){
      const ySu = bo ? (primaSu ? giu : su) : y - Math.max(rq, 2.5 * s) - 10 - 14 * kf, alt = ingombro(ySu);
      if (libero(id, alt)){ yNome = ySu; ing = alt; }
    }
    scritti.push(ing);
    const nId = !sopra && note.find((n) => !n.via && n.l === id);
    if (nId){   // (44ª) niente fili: il luogo della notizia si accende, con due onde quando la notizia arriva
      const r0 = cerchio(id), et = ora - nId.t0;
      if (S3) chiarore(x, y, r0, .62); else { ctx.strokeStyle = "rgba(226,184,102,.9)"; ctx.lineWidth = 1.5; ctx.beginPath(); anello(x, y, r0); ctx.stroke(); }
      if (!riduci) for (const ritardo of [0, 650]){
        const f = (et - ritardo) / 1400; if (f < 0 || f > 1) continue;
        ctx.strokeStyle = `rgba(226,184,102,${(0.8 * (1 - f)).toFixed(3)})`; ctx.lineWidth = 2 * (1 - f) + 0.5;
        if (!S3){ ctx.beginPath(); anello(x, y, r0 + 26 * f * Math.min(1.6, Math.max(1, ui()))); ctx.stroke(); }
      }
    }
    if (bo){
      const bx = Math.round(ing.x), by = Math.round(ing.y), bw = Math.round(ing.w), bh = Math.round(ing.h), sagoma = (d = 0) => { ctx.beginPath(); if (!grande) return ctx.roundRect(bx, by, bw, bh, 3 * kf);   // la Capitale ha il nastro rosso dello Stato, gli altri il cartellino di carta
        const c = 8 * kf, m = by + bh / 2; ctx.moveTo(bx + d * 2, by + d); ctx.lineTo(bx + bw - d * 2, by + d); ctx.lineTo(bx + bw - c - d, m); ctx.lineTo(bx + bw - d * 2, by + bh - d); ctx.lineTo(bx + d * 2, by + bh - d); ctx.lineTo(bx + c + d, m); ctx.closePath(); };
      ctx.save(); ctx.shadowColor = "rgba(40,26,12,.42)"; ctx.shadowBlur = 5 * kf; ctx.shadowOffsetY = 1.5 * kf; ctx.fillStyle = grande ? (sopra ? "#b8452f" : notte ? "#7c2f24" : "#a23a29") : notte ? "#25303a" : sopra ? "#fff6df" : "#f0dfb9"; sagoma(); ctx.fill(); ctx.restore();
      ctx.lineWidth = sopra ? 1.6 : 1; ctx.strokeStyle = grande ? "#ecc983" : sopra ? "#c2542f" : notte ? "rgba(241,230,207,.28)" : "rgba(120,88,50,.5)"; sagoma(grande ? 2.5 * kf : 0); ctx.stroke();
      ctx.textAlign = "left"; ctx.textBaseline = "alphabetic"; ctx.fillStyle = grande ? "#fff3da" : vuoto ? (notte ? "#8d7e67" : "#7a6a52") : (notte ? "#f1e6cf" : "#2a2016"); ctx.fillText(testo, bx + pad, yNome);
      ctx.letterSpacing = "0px"; ctx.font = fCifra; ctx.fillStyle = grande ? "#f2d6a0" : notte ? "#c9b88f" : "#73552f"; ctx.fillText(cifra, bx + pad + wT + spazio, yNome);
      if (sopra && S3) chiarore(x, y, cerchio(id), .34);
      continue;
    }
    ctx.textAlign = fianco ? "right" : "center"; ctx.textBaseline = "alphabetic";
    ctx.lineJoin = "round"; ctx.lineWidth = 3.2; ctx.strokeStyle = notte ? "rgba(10,14,18,.78)" : "rgba(250,243,228,.72)";
    ctx.strokeText(testo, xNome, yNome);
    ctx.fillStyle = vuoto ? (notte ? "#8d7e67" : "#7a6a52") : (notte ? "#f1e6cf" : "#2a2016");
    ctx.fillText(testo, xNome, yNome);
    ctx.letterSpacing = "0px";
    // (7/12) la cifra sotto il nome nello stesso carattere, con un alone largo: piccola e stretta, quella di Porto sembrava barrata dai moli
    ctx.font = fCifra; const yC = yNome + 15.5 * kf;
    ctx.lineWidth = 3; ctx.strokeStyle = notte ? "rgba(10,14,18,.7)" : "rgba(252,246,230,.8)"; ctx.strokeText(cifra, xNome, yC);
    ctx.fillStyle = notte ? "#d8c8a6" : "#4d3d28"; ctx.fillText(cifra, xNome, yC);
    if (sopra){ ctx.strokeStyle = "rgba(226,184,102,.9)"; ctx.lineWidth = 1.5; if (S3) chiarore(x, y, cerchio(id), .34); else { ctx.beginPath(); anello(x, y, cerchio(id) + 2); ctx.stroke(); } }
  }
  posizionaNote();
  if (tel){   // il pannello delle notizie, sotto la mappa
    ctx.fillStyle = notte ? "#1c1813" : "#e9dcbd"; ctx.fillRect(0, mappaBasso, W, H - mappaBasso);
    ctx.fillStyle = "rgba(226,184,102,.4)"; ctx.fillRect(0, mappaBasso, W, 1);
    return;
  }
  // il filo che lega ogni nota al suo luogo: nasce e svanisce con la nota (g1759: un filo restava nel vuoto mentre la nota non c'era ancora)
  for (const n of note){   // (44ª) il filo c'è per la notizia aperta, quieto, e per quella sotto il mouse, pieno: la mappa non è un diagramma
    const sotto = sopra(n);
    if (n.via || n.x == null || !sotto) continue;   // (8/12) solo sotto il mouse: da solo sembrava una riga di puntini senza ragione
    const a = parseFloat(getComputedStyle(n.box).opacity) * (sotto ? 1 : 0.5); if (!(a > 0.04)) continue;
    const P = D.P[n.l], px = X(P.u), py = YP(P);
    const qx = n.x + n.w, qy = clamp(py, n.y + 14, n.y + n.h - 14);
    // una curva morbida dal bordo destro della notizia al luogo, che si disegna in 0,6 s
    const cx = qx + (px - qx) * 0.55, cy = Math.min(qy, py) - Math.abs(px - qx) * 0.12, f = riduci ? 1 : clamp((ora - n.t0) / 600, 0, 1);
    ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = notte ? "rgba(241,230,207,.6)" : "rgba(30,22,14,.55)"; ctx.lineWidth = sotto ? 1.2 : 1;
    if (!sotto) ctx.setLineDash([3, 4]);
    ctx.beginPath(); ctx.moveTo(qx, qy);
    const N = 32; for (let k = 1; k <= Math.round(N * f); k++){ const t = k / N, m = 1 - t; ctx.lineTo(m * m * qx + 2 * m * t * cx + t * t * px, m * m * qy + 2 * m * t * cy + t * t * py); }
    ctx.stroke(); ctx.setLineDash([]);
    if (f < 1){ ctx.restore(); continue; }
    ctx.fillStyle = notte ? "#f1e6cf" : "#1e160e"; ctx.beginPath(); ctx.arc(px, py, 2.6, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
}
// un anello posato a terra: un cerchio visto dall'alto, un'ellisse sulla scena inclinata
const anello = (x, y, r) => ctx.ellipse(x, y, r, r * KY, 0, 0, Math.PI * 2);
const chiarore = (x, y, r, a) => { r = Math.max(24, Math.min(58, r)); ctx.save(); ctx.translate(x, y); ctx.scale(1, KY); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, `rgba(255,216,140,${a})`); g.addColorStop(.55, `rgba(255,216,140,${a * .5})`); g.addColorStop(1, "rgba(255,216,140,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.restore(); };
const cerchio = (id) => S3 ? S3.raggio(id) * vista.s + 4 : 8 + Math.sqrt(D.max[id + "/quartiere"] || 1) * 1.1 * fP(id) * vista.s * 0.9;
function bandiera(x, y, viva, acceso, ora){
  const z = Math.max(1.25, Math.min(1.8, vista.s / 3)) * Math.min(1.4, Math.max(1, ui())) * (acceso ? 1.3 : 1), hp = 13 * z;
  ctx.save();
  if (acceso){
    const pul = riduci ? 0.6 : 0.5 + 0.5 * Math.sin(ora / 220), r = (11 + 5 * pul) * z, cy = y - hp * 0.45;
    ctx.strokeStyle = notte ? "rgba(10,14,18,.75)" : "rgba(42,32,22,.55)"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(x + 2 * z, cy, r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = `rgba(226,184,102,${0.7 + 0.3 * pul})`; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(x + 2 * z, cy, r, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.lineCap = "round";
  ctx.strokeStyle = notte ? "rgba(10,14,18,.9)" : "rgba(42,32,22,.9)"; ctx.lineWidth = 3.2 * Math.min(z, 1.2);
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - hp); ctx.stroke();
  ctx.strokeStyle = viva ? (notte ? "#f1e6cf" : "#2a2016") : (notte ? "#8d7e67" : "#7a6a52"); ctx.lineWidth = 1.3 * Math.min(z, 1.2);
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - hp); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - hp); ctx.lineTo(x + 8 * z, y - hp + 3.2 * z); ctx.lineTo(x, y - hp + 6.4 * z); ctx.closePath();
  ctx.lineJoin = "round";
  if (viva){ ctx.fillStyle = "#e2b866"; ctx.fill(); ctx.strokeStyle = notte ? "rgba(10,14,18,.9)" : "rgba(42,32,22,.85)"; ctx.lineWidth = 1; ctx.stroke(); }
  else { ctx.fillStyle = notte ? "rgba(16,23,29,.7)" : "rgba(250,243,228,.6)"; ctx.fill(); ctx.strokeStyle = notte ? "#8d7e67" : "#7a6a52"; ctx.lineWidth = 1.2; ctx.stroke(); }
  ctx.fillStyle = viva ? (notte ? "#f1e6cf" : "#2a2016") : (notte ? "#8d7e67" : "#7a6a52");
  ctx.beginPath(); ctx.arc(x, y, 1.6 * Math.min(z, 1.2), 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
function campoCol(st, tono){
  const k = notte ? 138 : 238;
  return `rgb(${st.map((x) => Math.round(clamp(x * k * tono, 0, 255))).join(",")})`;
}
function poly(pts){ ctx.beginPath(); pts.forEach(([u, v], k) => (k ? ctx.lineTo(X(u), YQ(u, v)) : ctx.moveTo(X(u), YQ(u, v)))); }
function stroke(pts, mo, T){
  const tot = T.va ? Object.values(T.va).reduce((a, b) => a + b, 0) : 0;
  const largo = clamp(tot / 1500, 0, 3.2);
  const pieno = T.pi > 0.5;
  ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
  if (mo === "ferrovia"){
    ctx.strokeStyle = notte ? "#c9a25a" : "#3e3026"; ctx.lineWidth = 2.4 + largo * 0.5; poly(pts); ctx.stroke();
    ctx.setLineDash([1.2, 4]); ctx.strokeStyle = notte ? "#10171d" : "#e7dcc4"; ctx.lineWidth = 4.6 + largo * 0.5; poly(pts); ctx.stroke();
    ctx.setLineDash([]); ctx.strokeStyle = notte ? "#c9a25a" : "#3e3026"; ctx.lineWidth = 1.2; poly(pts); ctx.stroke();
  } else if (mo === "pista"){
    ctx.setLineDash([2, 4]); ctx.strokeStyle = notte ? "rgba(220,200,160,.55)" : "rgba(110,86,56,.75)"; ctx.lineWidth = 1.4; poly(pts); ctx.stroke();
  } else {
    ctx.strokeStyle = notte ? "rgba(0,0,0,.55)" : "rgba(110,86,56,.65)"; ctx.lineWidth = 3.4 + largo; poly(pts); ctx.stroke();
    ctx.strokeStyle = pieno ? "#e0866f" : (notte ? "#9c8a68" : "#efe2c4"); ctx.lineWidth = 1.6 + largo; poly(pts); ctx.stroke();
  }
  ctx.restore();
}

// ---------------------------------------------------------------- le merci: quante, da dove, verso dove
let ultimaParticella = 0;
const LENTO = 3.4;
let respira = false;
function muoviParticelle(ora){
  const dt = Math.min(100, ora - (ultimaParticella || ora)); ultimaParticella = ora;
  if ((!corre && !respira) || riduci){ return; }   // respira: il tempo è fermo, ma i camion e le barche vanno
  const M = D.M[meseI()];
  for (const p of particelle) p.f += dt / p.dur;
  particelle = particelle.filter((p) => p.f < 1);
  for (const T of M.T){
    if (!T.va) continue;
    const pts = T._pts || (T._pts = lineaTratto(D, T)), cum = T._cum || (T._cum = lunghezze(pts));
    const beni = Object.entries(T.f || {}); if (!beni.length) continue;
    const totB = beni.reduce((a, [, q]) => a + q, 0);
    for (const [dest, q] of Object.entries(T.va)){
      if (q < 20) continue;
      const rate = clamp(q / 2600, 0.03, 1.4) * VEL[vel] * dt / 1000 / (S3 ? LENTO : 1);   // particelle al ms
      if (Math.random() < rate){
        let r = Math.random() * totB, b = beni[0][0]; for (const [bb, qq] of beni){ r -= qq; if (r <= 0){ b = bb; break; } }
        const verso = dest === T.b;  // la linea va da a verso b
        const P = verso ? pts : pts.slice().reverse(), C = verso ? cum : lunghezze(P);
        particelle.push({pts:P, cum:C, f:0, dur:(1800 + cum[cum.length - 1] * 28) * (S3 ? LENTO : 1) / VEL[vel], b, mo:T.mo});
      }
    }
  }
  if (particelle.length > 900) particelle.splice(0, particelle.length - 900);
}

// ---------------------------------------------------------------- il mese che passa: impulsi, note, filo
const coda = [];
const RARI = /^(estero|figli|servizi|nero|fiducia|credito|cassa|campi)$/;   // capitano di rado, e cambiano la vita di tutti: sempre una nota
const raro = (e) => RARI.test(e.t) || e.c === "borsa.vuota" || e.c === "botteghe.meno" || e.c === "campi.vuoti";
const grande = (e) => e.t === "filone" || raro(e);   // da otto a diciassette in dodici anni (contate nel motore il 7/12)
function entraMese(i, ora, salto){
  const M = D.M[i];
  aggiornaTesta();
  if (salto){ particelle = []; migranti = []; impulsi.length = 0; togliNote(); return; }
  const perLuogo = {};
  for (const e of M.ev){
    if (!D.P[e.l] && raro(e)) e.l = "capitale";   // una notizia di tutto il paese sta dove sta lo Stato
    const P = D.P[e.l]; if (!P) continue;
    if (e.t === "migrazione"){
      for (const [a, b, n] of M.mig.filter((x) => x[0] === e.l)){
        const via = viaDi(M, a, b);
        for (let k = 0; k < Math.min(14, Math.ceil(n / 15)); k++) migranti.push({...via, t0:ora + k * 260 + 160 * hash(b + k + a), dur:(3000 + via.cum[via.cum.length - 1] * 70) / Math.sqrt(VEL[vel]), lato:1 * (hash(a + b + k) - 0.5), h:hash(k + a + b)});
      }
      if ((e.c && e.c !== "migrazione.lavoro") || (/(\d[\d.]*) persone/.test(e.x) && parseInt(RegExp.$1.replace(/\./g, "")) >= 40)) coda.push({e, i});
      continue;
    }
    let u = P.u, v = P.v;
    const ko = e.id ? D.opere.findIndex((o) => o.id === e.id) : -1;
    if (ko >= 0) e.o = ko;
    if (ko >= 0 && D.posto[ko]) [u, v] = dovOpera(ko);
    else if (e.k && postiDi(D, e.l, e.k).length){
      const lista = (D.slot[e.l + "/" + e.k] || []).filter((b) => (e.t === "nascita" ? b.nm === i : b.mm === i));
      const pp = postiDi(D, e.l, e.k), b = lista[Math.floor(hash(e.x + i) * lista.length)];
      if (b && pp[b.s]) [u, v] = pp[b.s];
    }
    impulsi.push({u, v, nasce:e.t === "nascita", grande:NOTEVOLI.has(e.k), t0:ora + Math.random() * 600});
    const chiave = e.o != null ? "opera/" + e.id + "/" + e.t : e.l + "/" + e.t + "/" + e.k;
    (perLuogo[chiave] = perLuogo[chiave] || []).push(e);
  }
  for (const [chiave, lista] of Object.entries(perLuogo)){
    const e = lista[0];
    const conta = e.o != null || (e.t === "leva" && /^Lo Stato vorrebbe/.test(e.x)) || NOTEVOLI.has(e.k) || e.t === "legame" || e.t === "fame" || e.t === "filone" || raro(e) || e.c === "leva.ferrovia_ferma" || (e.k === "podere" && lista.length >= 3) || (e.k === "bottega" && lista.length >= 6);
    if (conta) coda.push({e, i, n:lista.length});
  }
  impulsi.sort((a, b) => a.t0 - b.t0);
}
const titoloNota = (e, n) => Pa.titolo(e, n, D.P[e.l].nome);
const figuraDi = (e) => e.c === "botteghe.meno" ? "bottega" : e.k === "cantiere" ? (e.t === "nascita" ? "cantiere" : "ferrovia") : e.k && NOMI_TIPO[e.k] ? e.k : e.t === "legame" ? "ferrovia" : e.t === "filone" ? "miniera" : e.t === "fame" || e.t === "campi" ? "podere"
  : e.t === "estero" || /mondo|nave/.test(e.c || "") ? "nave" : e.t === "migrazione" ? "camion" : e.t === "figli" || e.t === "case" || e.c === "borsa.vuota" ? "quartiere" : e.t === "servizi" || e.t === "credito" ? "ufficio" : e.c === "leva.ferrovia_ferma" ? "cantiere" : "palazzo";
// la riga piccola: quanto è costato, o com'era un anno fa (solo se un anno è passato davvero)
function normale(e, i){
  if (e.t === "leva") return /^leva\.(ferrovia_ferma|garanzia)/.test(e.c || "") ? "" : Pa.nRifiuto;
  if (e.o != null){
    const o = D.opere[e.o];
    if (o.k === "cantiere") return e.t === "nascita" ? Pa.nCantiere : Pa.nFerrovia(fmtM(o.usd), durata(o.mm - o.nm));
    return e.t === "nascita" ? Pa.nOpera(fmtM(o.usd)) : Pa.nOperaChiusa(fmtM(o.usd), o.reso ? fmtM(o.reso) : "", durata(o.mm - o.nm));
  }
  if (i < 12) return "";
  const a = D.M[i].L[e.l], b = D.M[i - 12].L[e.l];
  if (e.k && NOMI_TIPO[e.k]) return Pa.nQui(a.c[e.k] || 0, e.k, b.c[e.k] || 0);
  return e.t === "fame" || (e.t === "migrazione" && (!e.c || e.c === "migrazione.lavoro")) ? Pa.nGente(D.P[e.l].nome, fmt(a.g), fmt(b.g)) : "";
}
const note = [];
// una nota è «sotto il mouse» solo se il mouse ci è andato: chi clicca nell'apertura lo lascia proprio lì, e il filo attraversava la valle (7/12)
let mosso = 0, mossoX = 0, mossoY = 0;
addEventListener("pointermove", (ev) => { if (ev.clientX !== mossoX || ev.clientY !== mossoY){ mossoX = ev.clientX; mossoY = ev.clientY; mosso = performance.now(); } }, {passive:true, capture:true});
const sopra = (n) => mosso > n.t0 && n.box.matches(":hover");
function mostraNota(it, ora){
  const box = document.createElement("div");
  box.className = "nota-mappa" + ((it.e.t === "morte" && it.e.k !== "cantiere") || it.e.t === "fame" || it.e.c === "filone.finito" ? " morte" : "");
  const corto = dettoDi(it.e) || frase(it.e).replace(/^(Nasce|Apre|Chiude|Opens?|Closes?)[^:]*:\s*/, "");
  box.innerHTML = `<span class="veduta"><i class="fig" data-f="${figuraDi(it.e)}"></i></span><div><div class="t"></div><div class="x1"></div><div class="n"></div></div>`;
  box.querySelector(".t").textContent = titoloNota(it.e, it.n || 1);
  if (it.e.o != null) box.querySelector(".t").insertAdjacentHTML("afterbegin", '<span class="band"></span>');
  box.querySelector(".x1").textContent = corto.charAt(0).toUpperCase() + corto.slice(1);
  box.querySelector(".n").innerHTML = normale(it.e, it.i);
  box.addEventListener("click", () => apri(it.e.l));
  // (g1759) una nota che sta svanendo non resta sotto la nuova come testo fantasma: se ne va subito
  for (let k = note.length - 1; k >= 0; k--) if (note[k].via && (telefono() || note[k].l === it.e.l)){ note[k].box.remove(); note.splice(k, 1); }
  $("#note").appendChild(box);
  const n = {box, l:it.e.l, t0:ora, grande:grande(it.e), durata:(NOTEVOLI.has(it.e.k) || it.e.t === "legame" ? 6500 : it.e.t === "filone" || raro(it.e) ? 9000 : 4500)};
  note.push(n); posizionaNote();
  requestAnimationFrame(() => box.classList.add("su"));
  // (44ª) il filo in testata non ripete più la notizia: una notizia si dice in un posto solo
}
function togliNote(){ for (const n of note) n.box.remove(); note.length = 0; coda.length = 0; }
function posizionaNote(){
  if (telefono()){   // (g1759) sul telefono le notizie stanno in fila nel pannello sotto la mappa, sotto l'invito se c'è
    const inv = $("#invito"); let y = mappaBasso + 10;
    if (!inv.hidden){ const r = inv.getBoundingClientRect(); if (r.height) y = r.bottom + 8; }
    for (const n of [...note].reverse()){   // la più nuova in cima
      n.box.style.width = (W - 24) + "px";
      if (n.via && n.x != null) continue;
      const h = n.box.offsetHeight || 90;
      n.x = 12; n.y = y; n.w = W - 24; n.h = h; n.box.style.left = "12px"; n.box.style.top = y + "px"; y += h + 8;
    }
    return;
  }
  // (44ª) sul computer le notizie stanno in una fila sola, ancorata alla cornice in basso a sinistra, la più nuova in basso:
  // cinque occhi su sei vedevano le schede sparse sulla mappa con i fili come «un diagramma annotato, non un mondo».
  // La più nuova è intera; le altre restano col titolo, e si aprono sotto il mouse.
  const sx = 22 * ui();
  let y = H - PIEDE() - 4 * ui();
  const fila = note.filter((n) => !n.via || n.x == null).reverse();   // chi svanisce resta dov'era e non tiene il posto
  fila.forEach((n, q) => {
    n.box.style.width = "";
    n.box.classList.toggle("breve", q > 0 && !sopra(n));
    const h = n.box.offsetHeight || 60; y -= h;
    n.x = sx; n.y = y; n.w = n.box.offsetWidth || 300; n.h = h;
    n.box.style.left = sx + "px"; n.box.style.top = y + "px"; y -= 8 * ui();
  });
}
function gestisciNote(ora){
  const tel = telefono();
  if (!tel) for (const n of note) if (!n.via && ora - n.t0 > n.durata / Math.max(1, VEL[vel] * 0.8) && !sopra(n)){ n.box.classList.remove("su"); n.via = ora; }
  let tolte = 0;
  for (let k = note.length - 1; k >= 0; k--) if (note[k].via && ora - note[k].via > 400){ note[k].box.remove(); note.splice(k, 1); tolte++; }
  if (tolte && !tel) posizionaNote();   // la fila si richiude, e la più nuova che resta torna intera
  const max = $("#invito").hidden ? 2 : 1;   // (7/12) tre occhi su tre vedevano troppi riquadri insieme: due note, una sola finché c'è l'invito
  if (tel){   // (g1759) sul telefono le notizie non scadono a tempo: restano nel pannello finché ne arriva una più nuova, così il pannello non è mai vuoto
    const vive = note.filter((n) => !n.via);
    if (coda.length && (!vive.length || ora - vive[vive.length - 1].t0 > 3500 / Math.max(1, VEL[vel] * 0.8))){
      coda.sort((a, b) => peso(b) - peso(a));
      let it = null;
      while (coda.length && !it){ const c = coda.shift(); if (meseI() - c.i <= 3) it = c; }
      if (it){
        for (const n of vive) if (n.l === it.e.l) n.via = ora;
        const resto = vive.filter((n) => !n.via);
        while (resto.length >= max) resto.shift().via = ora;
        mostraNota(it, ora);
      }
    }
  }
  const g = !tel && coda.find((it) => grande(it.e));
  if (g){   // una notizia grande non aspetta il turno: le piccole le fanno posto, dopo il tempo di leggerle
    const vive = note.filter((n) => !n.via), n = vive.find((n) => n.l === g.e.l) || (vive.length >= max ? vive[0] : null);
    if (n && !n.grande && ora - n.t0 > 2500 / Math.max(1, VEL[vel] * 0.8) && !sopra(n)){ n.box.classList.remove("su"); n.via = ora; }
  }
  if (!tel) while (coda.length && note.filter((n) => !n.via).length < max){
    // prima le cose grandi, e mai due note sullo stesso luogo
    coda.sort((a, b) => peso(b) - peso(a));
    const k = coda.findIndex((it) => !note.some((n) => n.l === it.e.l && !n.via));
    if (k < 0) break;
    const it = coda.splice(k, 1)[0];
    if (meseI() - it.i > (grande(it.e) ? 12 : 3)) continue;
    mostraNota(it, ora);
  }
  for (const it of coda) if (it.e.t === "filone") for (const n of note) if (n.l === it.e.l && !n.via){ n.box.classList.remove("su"); n.via = ora; }
  if (coda.length > 30) coda.splice(0, coda.length - 30);
}
const peso = (it) => it.e.t === "filone" ? 14 : raro(it.e) ? 13 : ( it.e.o != null ? 9.5 : it.e.t === "leva" ? 8.5 : it.e.t === "legame" ? 9 : it.e.k === "cantiere" ? 8 : it.e.t === "fame" ? 7 : NOTEVOLI.has(it.e.k) ? 5 : 2) - (meseI() - it.i);

// ---------------------------------------------------------------- testata
function aggiornaTesta(){
  const i = meseI(), [anno, mese] = Pa.data(i), c = VIVA && cassa();
  $("#data").innerHTML = `${anno}<small>${mese}</small>`;
  $("#gente-n").textContent = fmt(D.tot[i]); $("#gente").title = i < 12 ? "" : Pa.titoloGente(segno(D.tot[i] - D.tot[i - 12]));
  if (c) $("#cassa-btn").innerHTML = Pa.inCassa(fmtM(c.saldo));
  if (aperto) riempiFascicolo(aperto);
  riempiOpere();
  disegnaTempo();
}

// ---------------------------------------------------------------- il tempo: un foglio come gli altri, col colle della gente
const telaT = $("#tela-tempo"), ctxT = telaT.getContext("2d"), BORDO = () => 13 * ui();
function disegnaTempo(){
  if (!D) return;
  const r = telaT.getBoundingClientRect(); if (!r.width) return;
  telaT.width = r.width * dpr; telaT.height = r.height * dpr;
  const c = ctxT, u = ui(), st = getComputedStyle(document.documentElement), col = (v) => st.getPropertyValue(v).trim();
  const ink = col("--inchiostro"), carta = col("--foglio"), oro = col("--grano"), rosso = col("--tegola");
  const x0 = BORDO(), w = r.width - 2 * x0, n = orizzonte(), bw = w / n, yR = r.height - 20 * u, i = meseI(), xs = x0 + t * bw;
  c.setTransform(dpr, 0, 0, dpr, 0, 0); c.lineJoin = "round";
  // (8/12) un colle su un foglio: più è alto, più gente vive nella valle. Il futuro è carta bianca: nessun destino scritto.
  // Il piede del colle sta sotto la gente del primo giorno, così mille persone in più non sembrano una montagna
  const gente = D.tot.slice(0, i + 1), g0 = Math.min(...gente), sotto = 0.55 * g0, g1 = Math.max(...gente, 1.3 * g0), y = (g) => yR - (g - sotto) / (g1 - sotto) * (yR - 15 * u), ys = y(gente[i]);
  const linea = () => { gente.forEach((g, k) => c.lineTo(Math.min(x0 + k * bw, xs), y(g))); c.lineTo(xs, ys); };
  const prato = c.createLinearGradient(0, 12 * u, 0, yR); prato.addColorStop(0, "#8fa653"); prato.addColorStop(1, "#b9c07c");
  c.save(); c.beginPath(); c.moveTo(x0, yR); linea(); c.lineTo(xs, yR); c.closePath(); c.fillStyle = prato; c.fill(); c.clip();
  c.strokeStyle = "rgb(74 92 34 / .3)"; c.lineWidth = u; for (let s = 5; s < 60; s += 6){ c.beginPath(); gente.forEach((g, k) => c.lineTo(Math.min(x0 + k * bw, xs), y(g) + s * u)); c.lineTo(xs, ys + s * u); c.stroke(); }   // i solchi
  c.restore(); c.beginPath(); linea(); c.strokeStyle = "#4c5f25"; c.lineWidth = 1.8 * u; c.stroke();
  c.strokeStyle = ink; c.lineWidth = 1.2 * u; c.beginPath(); c.moveTo(x0, yR); c.lineTo(x0 + w, yR); c.stroke();
  // gli anni
  c.font = `600 ${12.5 * u}px ${col("--f-carta")}`; c.textAlign = "left"; const passoA = 12 * bw < 24 * u ? 5 : 1;
  for (let a = 0; a * 12 < n; a++){ const x = x0 + a * 12 * bw, oggi = Math.floor(i / 12), qui = oggi === a, gr = qui || (a % passoA === 0 && (passoA === 1 || Math.abs(a - oggi) * 12 * bw > 24 * u)); c.fillStyle = ink; c.globalAlpha = a * 12 <= i ? 1 : 0.5; c.fillRect(x - 0.6 * u, yR, 1.2 * u, (gr ? 6 : 3) * u);
    if (gr){ c.fillStyle = qui ? rosso : ink; c.fillText(Pa.anno(a + 1), x + 4 * u, yR + 14 * u); } c.globalAlpha = 1; }
  // cosa vuol dire il colle: lo dice finché c'è posto
  c.font = `italic ${13 * u}px ${col("--f-carta")}`; if (x0 + w - xs > c.measureText(Pa.colle).width + 24 * u){ c.textAlign = "right"; c.fillStyle = col("--inchiostro2"); c.fillText(Pa.colle, x0 + w - 2 * u, yR - 8 * u); }
  // dove lo Stato ha messo la mano, una bandierina d'oro; la fame, un punto rosso sulla riga
  for (const p of D.pietre){
    if (p.i > i) continue;
    const x = x0 + (p.i + 0.5) * bw, yy = y(gente[p.i]);
    if (p.t === "fame"){ c.fillStyle = rosso; c.beginPath(); c.arc(x, yR, 2.8 * u, 0, 7); c.fill(); continue; }
    c.fillStyle = ink; c.fillRect(x - 0.6, yy - 10 * u, 1.3, 10 * u); c.fillStyle = oro; c.beginPath(); c.moveTo(x + 0.6, yy - 10 * u); c.lineTo(x + 8 * u, yy - 7 * u); c.lineTo(x + 0.6, yy - 4 * u); c.closePath(); c.fill();
  }
  c.fillStyle = rosso; c.fillRect(xs - u, ys, 2 * u, yR - ys); c.beginPath(); c.arc(xs, ys, 4 * u, 0, 7); c.fill(); c.strokeStyle = carta; c.lineWidth = 1.4 * u; c.stroke();
}
function meseDaX(x){ const r = telaT.getBoundingClientRect(), b = BORDO(); return clamp((x - r.left - b) / (r.width - 2 * b), 0, 0.9999) * orizzonte(); }
let trascinaTempo = false;
$("#tempo").addEventListener("pointerdown", (ev) => { trascinaTempo = true; $("#tempo").setPointerCapture(ev.pointerId); vai(meseDaX(ev.clientX)); });
$("#tempo").addEventListener("pointermove", (ev) => {
  const m = Math.floor(meseDaX(ev.clientX)), pil = $("#pillola"), futuro = m > meseI(), qui = futuro ? [] : D.pietre.filter((p) => p.i === m), ha = (t) => qui.some((p) => p.t === t), opere = qui.filter((p) => p.t === "opera");
  pil.hidden = false; pil.style.left = (ev.clientX - telaT.getBoundingClientRect().left) + "px";
  pil.textContent = [Pa.quandoC(m), futuro ? Pa.futuro : Pa.gente(fmt(D.tot[m])), ha("cantiere") && Pa.pCantiere, ha("apre") && Pa.pApre, ha("fame") && Pa.pFame, opere.length && Pa.pOpera(opere.map((p) => nomeOpera(D.opere[p.k]).toLowerCase()).join(", "))].filter(Boolean).join(" · ");
  if (trascinaTempo) vai(meseDaX(ev.clientX));
});
$("#tempo").addEventListener("pointerup", () => { trascinaTempo = false; });
$("#tempo").addEventListener("pointerleave", () => { $("#pillola").hidden = true; });
function vai(m){ t = clamp(m, 0, D.M.length - 0.001); ultimoMese = meseI(); entraMese(ultimoMese, performance.now(), true); }

// ---------------------------------------------------------------- il fascicolo del luogo
let aperto = null;
function apri(id){
  if (VIVA) $("#invito").hidden = true;
  if (registro) mostraRegistro(false);
  if (governo) mostraGoverno(false);
  cart.hidden = true;
  const altro = aperto !== id; aperto = id; $("#fascicolo").hidden = false; riempiFascicolo(id); if (altro) $("#fascicolo .corpo").scrollTop = 0;
  mira(); posizionaNote();
}
function chiudi(){ if (!aperto) return; aperto = null; $("#fascicolo").hidden = true; mira(); }
const chiudiFogli = () => { chiudi(); if (registro) mostraRegistro(false); if (governo) mostraGoverno(false); };
$("#chiudi").addEventListener("click", chiudi);
function riempiFascicolo(id){
  if (VIVA) riempiSedia(id);
  const i = meseI(), P = D.P[id], s = D.M[i].L[id], p = D.M[Math.max(0, i - 12)].L[id];
  $("#f-nome").textContent = P.nome; $("#f-sotto").textContent = Pa.quale[id] || Pa.qualeAltro;
  const dd = (a, b) => { const d = Math.round(a - b); return i < 12 || !d ? "" : Pa.inUnAnno(`<span class="${d > 0 ? "su-v" : "giu-v"}">${segno(d)}</span>`); };
  $("#f-gente").textContent = s.g < 1 ? Pa.nessuno : fmt(s.g); $("#f-gente-d").innerHTML = dd(s.g, p.g);
  $("#f-paga").textContent = fmtM(s.p); $("#f-paga-d").innerHTML = dd(s.p, p.p);
  $("#f-grano").textContent = fmtM(s.gr); $("#f-grano-d").innerHTML = dd(s.gr, p.gr);
  $("#f-corpi").innerHTML = ["podere","miniera","officina","bottega","quartiere","banchina","ufficio"].filter((k) => s.c[k] || p.c[k]).map((k) => { const n = s.c[k] || 0;
    return `<div class="${n ? "" : "zero"}"><i class="fig" data-f="${k}"></i><span class="v">${fmt(n)}</span> ${Pa.tipo[k][n === 1 ? 0 : 1]}</div>`; }).join("") || `<div class="vuoto" style="width:auto">${Pa.niente}</div>`;
  spark(id);
  // la storia del luogo, dalla più recente: ogni riga col suo perché
  const righe = [];
  for (let j = i; j >= 0 && righe.length < 60; j--){
    const visti = {};
    for (const e of D.M[j].ev){
      if (e.l !== id) continue;
      const ch = e.t + e.k;
      if ((e.k === "bottega" || e.k === "podere") && visti[ch]){ visti[ch].n++; continue; }
      const r = {e, j, n:1}; visti[ch] = r; righe.push(r);
    }
  }
  $("#f-storia").innerHTML = righe.length ? "" : `<li class="vuoto">${Pa.nienteStoria}</li>`;
  for (const r of righe.slice(0, 60)){
    const li = document.createElement("li"), q = document.createElement("span"), d = dettoDi(r.e); q.className = "q"; q.textContent = Pa.quandoC(r.j) + (d || r.n === 1 ? "" : ", " + Pa.volte(r.n)); li.append(q);
    if (d){ const b = document.createElement("b"); b.textContent = titoloNota(r.e, r.n) + ". "; li.append(b, d); li.title = frase(r.e); } else li.append(frase(r.e));
    $("#f-storia").appendChild(li);
  }
}
// (40ª) il registro delle opere dello Stato: ciò che ha costruito resta in vista, con quanto è costato e come è finito
function riempiOpere(){
  const btn = $("#opere-btn"), i = meseI();
  const viste = D.opere.map((o, k) => ({o, k})).filter(({o}) => o.nm <= i);
  btn.hidden = !D.opere.length;
  if (!D.opere.length){ posizionaInvito(); if (registro) mostraRegistro(false); return; }
  const vive = viste.filter(({o}) => o.k === "cantiere" ? true : o.mm < 0 || o.mm > i).length;
  $("#opere-n").textContent = Pa.nOpere(viste.length); posizionaInvito();
  btn.setAttribute("aria-pressed", String(registro));
  if (!registro) return;
  const spesi = viste.reduce((a, {o}) => a + (o.k === "cantiere" && !(o.mm >= 0 && o.mm <= i) && !VIVA ? 0 : o.usd), 0);   // nella valle viva usd è ciò che è già uscito
  $("#o-sotto").textContent = VIVA ? Pa.pagina.osotto : D.partita ? `la partita di ${D.partita.modello}: un ordine all'anno, per ${D.partita.anni} anni` : "ciò che lo Stato ha fatto in questa valle";
  $("#o-somma").innerHTML = viste.length ? [[fmtM(spesi), Pa.spesi], [vive, Pa.inPiedi], [viste.length - vive, Pa.chiuse]].map(([v, e]) => `<div class="cifra"><div class="v">${v}</div><div class="e">${e}</div></div>`).join("") : "";
  const righe = [];
  for (const {o, k} of viste){
    const inCantiere = o.k === "cantiere" && !(o.mm >= 0 && o.mm <= i), viva = o.k === "cantiere" || o.mm < 0 || o.mm > i;
    const fine = !viva && D.M[o.mm] && D.M[o.mm].ev.find((e) => e.id === o.id && e.t === "morte");
    const st = inCantiere ? Pa.oCantiere(durata(i - o.nm), fmtM(o.usd)) : o.k === "cantiere" ? Pa.oAperta(durata(i - o.mm), fmtM(o.usd)) : viva ? Pa.oViva(durata(i - o.nm), fmtM(o.usd))
      : Pa.oChiusa(Math.floor(o.mm / 12) + 1, durata(o.mm - o.nm), fmtM(o.usd), o.reso ? fmtM(o.reso) : "") + `<span class="perche">${fine ? dettoDi(fine) || frase(fine) : voce(o.xm || "")}</span>`;
    righe.push({m:o.nm, html:`<li class="${viva ? "viva" : "chiusa"}" data-k="${k}" tabindex="0"><i class="fig" data-f="${o.k === "cantiere" ? (inCantiere ? "cantiere" : "ferrovia") : o.k}"></i><div><b>${nomeOpera(o)}</b><span class="q">${Pa.quandoC(o.nm)}</span><span class="st">${st}</span></div></li>`});
  }
  for (const r of D.rifiuti) if (r.i <= i) righe.push({m:r.i, html:`<li class="rifiuto"><i class="fig" data-f="palazzo"></i><div><b>${Pa.oRifiuto}</b><span class="q">${Pa.quandoC(r.i)}</span><span class="st">${frase(r.e)}</span></div></li>`});
  righe.sort((a, b) => b.m - a.m);
  const html = righe.map((r) => r.html).join("") || `<li class="vuoto">${Pa.oNiente}</li>`;
  const ul = $("#o-lista"); if (ul._html !== html){ ul.innerHTML = html; ul._html = html; }
}
function mostraRegistro(si){
  if (si){ if (governo) mostraGoverno(false); chiudi(); }
  registro = si; $("#opere").hidden = !si; $("#opere-btn").setAttribute("aria-pressed", String(si));
  if (!si) evidenzia = null;
  riempiOpere(); mira(); posizionaNote();
}
$("#opere-btn").addEventListener("click", () => mostraRegistro(!registro));
$("#o-chiudi").addEventListener("click", () => mostraRegistro(false));
$("#o-lista").addEventListener("pointerover", (ev) => { const li = ev.target.closest("li[data-k]"); evidenzia = li ? +li.dataset.k : null; });
$("#o-lista").addEventListener("pointerleave", () => { evidenzia = null; });
$("#o-lista").addEventListener("focusin", (ev) => { const li = ev.target.closest("li[data-k]"); evidenzia = li ? +li.dataset.k : null; });
$("#o-lista").addEventListener("click", (ev) => { const li = ev.target.closest("li[data-k]"); if (li) apri(D.opere[+li.dataset.k].l); });
$("#o-lista").addEventListener("keydown", (ev) => { if (ev.key === "Enter"){ const li = ev.target.closest("li[data-k]"); if (li) apri(D.opere[+li.dataset.k].l); } });
function spark(id){
  const c = $("#spark"), r = c.getBoundingClientRect(); if (!r.width) return; c.width = r.width * dpr; c.height = r.height * dpr;
  const g = c.getContext("2d"), u = ui(), st = getComputedStyle(document.documentElement), col = (v) => st.getPropertyValue(v).trim(); g.setTransform(dpr, 0, 0, dpr, 0, 0);
  const i = meseI(), tutti = D.M.map((m) => m.L[id].g), vals = tutti.slice(0, i + 1), max = Math.max(...vals, 1), w = r.width, b = r.height - 18 * u;
  const n = VIVA ? Math.max(24, tutti.length + 2) : Math.max(2, orizzonte()), x = (k) => k / (n - 1) * w, y = (v) => b - v / max * (b - 8 * u);
  g.beginPath(); g.moveTo(0, b); vals.forEach((v, k) => g.lineTo(x(k), y(v))); g.lineTo(x(i), b); g.closePath(); g.fillStyle = col("--foglio2"); g.fill();
  g.beginPath(); vals.forEach((v, k) => k ? g.lineTo(x(k), y(v)) : g.moveTo(x(k), y(v))); g.strokeStyle = col("--inchiostro"); g.lineWidth = 1.6 * u; g.stroke();
  g.fillStyle = col("--tegola"); g.beginPath(); g.arc(x(i), y(vals[i]), 3.4 * u, 0, 7); g.fill();
  g.fillStyle = col("--inchiostro2"); g.font = `${13 * u}px ${col("--f-carta")}`; g.fillText(VIVA ? `${Pa.daQuando}, ${Pa.piu(fmt(max))}` : Pa.anni(Math.round(orizzonte() / 12)), 0, r.height - 3 * u);
}

// ---------------------------------------------------------------- il mouse sulla mappa
let sopraLuogo = null, sopraTratto = null, trascina = null;
function dentro(){ if (S3){ zoom.cu = clamp(zoom.cu, B.u0, B.u1); zoom.cv = clamp(zoom.cv, B.v0 - 12, B.v1); } }   // la scena non si trascina fuori dalla valle
function trovaLuogo(x, y){
  let meglio = null, dmin = 1e9;
  for (const id of Object.keys(D.P)){
    const P = D.P[id], r = S3 ? Math.max(18, S3.raggio(id) * vista.s + 4) : 16 + Math.sqrt(D.max[id + "/quartiere"] || 1) * 1.1 * fP(id) * vista.s;
    const d = Math.hypot(X(P.u) - x, (YP(P) - y) / KY); if (d < r && d < dmin){ dmin = d; meglio = id; }
  }
  return meglio;
}
function trovaTratto(x, y){
  const M = D.M[meseI()];
  for (const T of M.T){
    const pts = T._pts || (T._pts = lineaTratto(D, T));
    for (let k = 1; k < pts.length; k++){
      const ax = X(pts[k - 1][0]), ay = YQ(pts[k - 1][0], pts[k - 1][1]), bx = X(pts[k][0]), by = YQ(pts[k][0], pts[k][1]);
      const dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy || 1, f = clamp(((x - ax) * dx + (y - ay) * dy) / L2, 0, 1);
      if (Math.hypot(ax + f * dx - x, ay + f * dy - y) < 6) return T;
    }
  }
  return null;
}
const cart = $("#cartiglio");
function mostraCartiglio(x, y, html){ cart.innerHTML = html; cart.hidden = false; const w = cart.offsetWidth, h = cart.offsetHeight;
  cart.style.left = clamp(x + 16, 8, W - w - 8) + "px"; cart.style.top = clamp(y + 16, TESTA() + 6, H - PIEDE() - h - 6) + "px"; }
tela.addEventListener("pointermove", (ev) => {
  if (trascina){
    const dx = ev.clientX - trascina.x, dy = ev.clientY - trascina.y; trascina.x = ev.clientX; trascina.y = ev.clientY;
    if (Math.abs(dx) + Math.abs(dy) > 0) trascina.mosso = true;
    if (zoom.k === 1){ zoom.cu = (B.u0 + B.u1) / 2; zoom.cv = mezzoV(); }
    zoom.k = Math.max(zoom.k, 1.0001); zoom.cu -= dx / vista.s; zoom.cv -= dy / vista.s / KY; dentro(); adatta(); return;
  }
  const x = ev.clientX, y = ev.clientY;
  sopraLuogo = trovaLuogo(x, y); sopraTratto = sopraLuogo ? null : trovaTratto(x, y);
  tela.classList.toggle("punta", !!sopraLuogo);
  if (sopraLuogo){
    const i = meseI(), s = D.M[i].L[sopraLuogo], p = D.M[Math.max(0, i - 12)].L[sopraLuogo], d = s.g - p.g;
    mostraCartiglio(x, y, `<b>${D.P[sopraLuogo].nome}</b><div>${s.g < 1 ? Pa.cVuoto : Pa.cAb(fmt(s.g))}</div><div class="nota">${s.g < 1 || i < 12 ? "" : d > 0.02 * p.g ? Pa.cPiu : d < -0.02 * p.g ? Pa.cMeno : Pa.cPari} ${Pa.cClic}</div>`);
  } else if (sopraTratto){
    const T = sopraTratto, beni = Object.entries(T.f || {}).sort((x, y) => y[1] - x[1]);
    mostraCartiglio(x, y, `<b>${Pa.modo[T.mo]}</b><div class="nota">${Pa.fra(D.P[T.a].nome, D.P[T.b].nome)}${fmt(T.km)} km</div>${beni.map(([k, q]) => `<div>${Pa.alMese(fmt(q), Pa.bene[k] || k)}</div>`).join("")}${T.pi > 0.5 || !beni.length ? `<div class="nota">${T.pi > 0.5 ? Pa.piena : Pa.nessunoPorta}</div>` : ""}`);
  } else cart.hidden = true;
});
tela.addEventListener("pointerleave", () => { sopraLuogo = sopraTratto = null; cart.hidden = true; });
tela.addEventListener("pointerdown", (ev) => { trascina = {x:ev.clientX, y:ev.clientY, mosso:false}; tela.classList.add("trascina"); tela.setPointerCapture(ev.pointerId); });
tela.addEventListener("pointerup", (ev) => {
  const era = trascina; trascina = null; tela.classList.remove("trascina");
  if (era && !era.mosso){ const id = trovaLuogo(ev.clientX, ev.clientY); if (id) apri(id); else chiudiFogli(); }
});
tela.addEventListener("wheel", (ev) => {
  ev.preventDefault();
  const [u, v] = daSchermo(ev.clientX, ev.clientY);
  const k = clamp(zoom.k * Math.exp(-ev.deltaY * 0.0015), 1, S3 ? 9 : 6);
  if (zoom.k === 1){ zoom.cu = (B.u0 + B.u1) / 2; zoom.cv = mezzoV(); }
  // il punto sotto il mouse resta fermo
  const s0 = vista.s / zoom.k, sx = ev.clientX, sy = ev.clientY;
  zoom.k = k; const s1 = s0 * k;
  const hUtile = H - TESTA() - PIEDE();
  zoom.cu = u - (sx - W / 2 + spinta) / s1; zoom.cv = v - (sy - TESTA() - hUtile / 2) / s1 / KY;
  if (k === 1){ zoom.cu = (B.u0 + B.u1) / 2; zoom.cv = mezzoV(); }
  dentro();
  adatta();
}, {passive:false});

// ---------------------------------------------------------------- tasti e bottoni
function suona(){ corre = !corre; $("#play-ico").innerHTML = corre ? '<rect x="2" y="1.5" width="2.2" height="7"/><rect x="5.8" y="1.5" width="2.2" height="7"/>' : '<path d="M2.5 1.5 L8.5 5 L2.5 8.5Z"/>';
  const p = Pa.pagina[corre ? "pausa" : "play"]; $("#play").title = p; $("#play").setAttribute("aria-label", p); }
$("#play").addEventListener("click", suona);
function velocita(v){ vel = v; document.querySelectorAll(".vel button").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.v === v))); }
document.querySelectorAll(".vel button").forEach((b) => b.addEventListener("click", () => velocita(+b.dataset.v)));
async function scegliMondo(k){
  if (k === mondo && D) return;
  const m = t; mondo = k; D = await carica(k); faiFiume();
  for (const key of Object.keys(posti)) delete posti[key];
  document.querySelectorAll(".mondi button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mondo === k)));
  benvenuto();
  mostraRegistro(!!D.partita);
  vai(Math.min(m, D.M.length - 1));
}
function benvenuto(){}
document.querySelectorAll(".mondi button").forEach((b) => b.addEventListener("click", () => scegliMondo(b.dataset.mondo)));
$("#aiuto-btn").addEventListener("click", () => { $("#tasti").hidden = !$("#tasti").hidden; });
$("#t-chiudi").addEventListener("click", () => { $("#tasti").hidden = true; });
// il suono (window.Suono): il bottone c'è solo se c'è lui
addEventListener("load", () => { const S = window.Suono, b = $("#suono"); if (!S) return; const di = () => b.setAttribute("aria-pressed", String(!!S.acceso())); b.hidden = false; di(); b.addEventListener("click", () => { S.acceso() ? S.spegni() : S.accendi(); di(); }); });
addEventListener("keydown", (ev) => {
  if (ev.target.closest && ev.target.closest("input,textarea,select")) return;
  const k = ev.key;
  if (k === " "){ ev.preventDefault(); suona(); }
  else if (k === "1" || k === "2" || k === "3") velocita(+k);
  else if (k === ",") vai(Math.floor(t) - 1);
  else if (k === ".") vai(Math.floor(t) + 1);
  else if ((k === "f" || k === "F") && !VIVA) scegliMondo(ORDINE_MONDI[(ORDINE_MONDI.indexOf(mondo) + 1) % ORDINE_MONDI.length]);
  else if ((k === "o" || k === "O") && D.opere.length) mostraRegistro(!registro);
  else if ((k === "g" || k === "G") && VIVA) mostraGoverno(!governo);
  else if (k === "0"){ zoom.k = 1; adatta(); }
  else if (k === "?"){ $("#tasti").hidden = !$("#tasti").hidden; }
  else if (k === "Escape"){ if (!$("#tasti").hidden) $("#tasti").hidden = true; else if (aperto) chiudi(); else if (registro) mostraRegistro(false); else if (governo) mostraGoverno(false); }
});
addEventListener("resize", () => { adatta(); });

// ---------------------------------------------------------------- (g1766) la scena: si accende se può; se manca o cade, resta il disegno
function prendiScena(q){   // → ciò che serve alla scena, o null
  if (q.get("scena") === "0" || (innerWidth <= 640 && innerHeight > innerWidth)) return Promise.resolve(null);
  try { const g = document.createElement("canvas").getContext("webgl2", {failIfMajorPerformanceCaveat:true}); if (!g) return Promise.resolve(null); const e = g.getExtension("WEBGL_lose_context"); if (e) e.loseContext(); } catch { return Promise.resolve(null); }
  const js = new Promise((si, no) => { const s = document.createElement("script"); s.src = "scena.js"; s.onload = si; s.onerror = () => no(new Error("scena.js non arriva")); document.head.append(s); });
  const file = (f) => fetch(f).then((r) => { if (!r.ok) throw new Error(f + " " + r.status); return r; });
  const bin = file("pezzi.bin").then((r) => r.arrayBuffer()).then((b) => { const t = new Uint8Array(b, 0, 2); return t[0] === 31 && t[1] === 139 ? new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer() : b; });
  return Promise.all([js, bin, file("pezzi.idx").then((r) => r.json())]).then(([, pezzi, indice]) => ({pezzi, indice})).catch((e) => { console.info("la scena non arriva: " + e.message); return null; });
}
// con la scena accesa ogni luogo sta nella sua piazza, sulla riva, e non in mezzo all'acqua: nomi, clic e anelli la seguono
function sistema(d){
  for (const id in d.P){ const P = d.P[id], c = S3 && S3.centro[id]; if (P.u0 == null){ P.u0 = P.u; P.v0 = P.v; } P.u = c ? c[0] : P.u0; P.v = c ? c[1] : P.v0; }
  for (const M of d.M) for (const T of M.T) T._pts = T._cum = undefined;
  if (d.ferrovia) d.ferrovia._pts = undefined;
}
function faiFiume(){ const s = S3; S3 = null; sistema(D); fiume = curvaFiume(D); S3 = s; if (S3){ sistema(D); S3.dati(D); } }
function accendi(m){
  if (!m || S3 || !D || (innerWidth <= 640 && innerHeight > innerWidth)) return;
  const c = document.createElement("canvas"); c.id = "scena"; c.setAttribute("aria-hidden", "true"); c.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;display:block;pointer-events:none"; tela.before(c);
  try {
    const tr = {}; for (const M of D.M) for (const T of M.T) tr[T.a + "|" + T.b + "|" + T.mo] = {a:T.a, b:T.b, mo:T.mo};
    S3 = Scena.crea({tela:c, D, fiume:fiumeVero, pezzi:m.pezzi, indice:m.indice, notte, tratti:Object.values(tr), perso:(x) => spegni(x || "contesto perso")});
    KY = S3.KY; KH = S3.KH; sistema(D); particelle = []; migranti = []; impulsi.length = 0; adatta();
  } catch (e){ spegni(e.message); }
}
function spegni(perche){
  console.info("la scena si spegne: " + perche);
  const s = S3, c = $("#scena"); S3 = null; KY = 1; KH = 0; if (c) c.remove(); try { if (s) s.chiudi(); } catch { }
  sistema(D); for (const k of Object.keys(posti)) delete posti[k];
  terreno = null; particelle = []; migranti = []; impulsi.length = 0; sopraTratto = null; zoom.k = Math.min(zoom.k, 6); adatta();
}

// ---------------------------------------------------------------- il ciclo
let prima = 0;
function ciclo(ora){
  const dt = prima ? Math.min(100, ora - prima) : 0; prima = ora;
  if (spinta !== spintaM){ const d = spintaM - spinta; spinta = Math.abs(d) < 0.5 ? spintaM : spinta + d * Math.min(1, dt / 130); inquadra(); }
  if (corre && D){
    t += dt / 1000 * VEL[vel];
    if (t >= D.M.length){ t = D.M.length - 0.001; if (!VIVA) suona(); }
  }
  const i = meseI();
  if (i !== ultimoMese){
    const salto = ultimoMese < 0 || i < ultimoMese || i - ultimoMese > 2;
    if (salto) entraMese(i, ora, true); else for (let j = ultimoMese + 1; j <= i; j++) entraMese(j, ora, false);
    ultimoMese = i;
  }
  if (VIVA) pompa();
  gestisciNote(ora);
  disegna(ora);
  requestAnimationFrame(ciclo);
}
(async () => {
  try {
    const q = new URLSearchParams(location.search);
    const arriva = prendiScena(q);   // si scarica mentre il motore si sveglia
    if (ORDINE_MONDI.includes(q.get("mondo"))) mondo = q.get("mondo");
    if (VIVA){ mondo = "V"; D = await avviaViva(+q.get("corri") || INIZIO); }
    else D = await carica(mondo);
    faiFiume();
    const mat = await Promise.race([arriva, new Promise((f) => setTimeout(f, 7000, "tardi"))]);
    if (mat === "tardi") arriva.then(accendi); else accendi(mat);
    document.querySelectorAll(".mondi button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mondo === mondo)));
    benvenuto();
    if (q.get("mese")) t = clamp(+q.get("mese") - 1, 0, D.M.length - 1) + 0.02;
    if (q.get("vel")) velocita(+q.get("vel"));
    if (q.get("ferma")) suona();
    if (D.partita && q.get("registro") !== "0") { registro = true; $("#opere").hidden = false; }
    adatta(); riempiOpere();
    if (q.get("apri")) apri(q.get("apri"));
    window.valle = { vola, ordina, prezzo, luogo: luogoOra, velocita, respira: (si) => { respira = si; }, corri: (si) => { if (corre !== si) suona(); }, gente: () => Object.values(D.M[meseI()].L).reduce((a, l) => a + l.g, 0), sveglio: () => motoreP || Promise.resolve(),
      gesto: (tipo, arg) => gesto(tipo, arg), giorno: () => oraV && oraV.giorno, motore: () => motore, cassa: () => cassa(), opera: (k) => { const [u, v] = dovOpera(k); return [X(u), YQ(u, v)]; }, evidenzia: (k) => { evidenzia = k; }, dove: (id) => D.P[id] ? [X(D.P[id].u), YP(D.P[id])] : null, scena: () => S3, spegni: () => spegni("prova"), guarda: (k, u, v) => { zoom = {k, cu:u, cv:v}; adatta(); }, mese: () => meseI() + 1, mondo: () => mondo, aperto: () => aperto, sopra: () => sopraLuogo, tratto: (a, b) => { const T = D.M[meseI()].T.find((x) => (x.a === a && x.b === b) || (x.a === b && x.b === a)); if (!T) return null; const p = T._pts || (T._pts = lineaTratto(D, T)); const q = p[Math.floor(p.length / 2)]; return [X(q[0]), YQ(q[0], q[1])]; } };
    // (7/12) per udienza.js: i mesi già fatti, la carta, se il tempo corre, il registro dei gesti, e dove sta il motore (ne accende un secondo)
    Object.assign(window.valle, {dati: () => D, vista: () => ({...zoom, s:vista.s}), carta: () => cartaV, corre: () => corre, partita: () => W_ && !rotta ? chiediW("partita") : Promise.resolve(null),
      lavoratore: () => new URL(VIVA, location.href), pacco: () => document.querySelector('meta[name="motore"]')?.content,
      gesti: () => gesti, riprendi, tempo: () => t, quanti: (id) => statoLuogo(id).s.g});   // e per salva.js
    dispatchEvent(new Event("valle-pronta"));   // l'apertura (apertura.js) comincia da qui
    requestAnimationFrame(ciclo);
    setTimeout(() => $("#velo").classList.add("via"), 60);
    if (VIVA && !q.get("apri")){
      // (g1759) su uno schermo da toccare non c'è il tasto G: si dice dove sta il governo
      $("#invito").innerHTML = matchMedia("(pointer: coarse)").matches ? Pa.pagina.invitoT : Pa.pagina.invito;
      $("#invito").hidden = false; posizionaInvito(); posizionaNote();
    }
    if (!VIVA) for (const k of ORDINE_MONDI) if (k !== mondo) carica(k);   // gli altri mondi, pronti per F
  } catch (err){
    $("#velo").textContent = Pa.nonAperta(err.message); $("#velo").classList.remove("via");
  }
})();
})();
