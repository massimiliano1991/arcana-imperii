// Il salvataggio (mano dell'udienza, 7/12): chi chiude la pagina e torna ritrova la sua valle.
//
// Il motore è deterministico: gli stessi gesti negli stessi giorni danno la stessa valle. Quindi si tiene poco, e solo nel
// browser di chi gioca: i gesti, il giorno del motore, il momento che si vedeva, chi ha chiesto cosa e cosa gli è stato
// risposto. Chi torna li vede rifare davanti agli occhi, un mese alla volta, dalla strada di sempre (valle.js, riprendi):
// per il diario è una partita come le altre, e rigioca.py la rifà com'è. Se intanto il motore è cambiato gli stessi gesti
// danno un'altra valle: si vede dal confronto con la gente di allora, e la pagina lo dice.
// Si carica prima di apertura.js, che non parte se c'è una valle da riprendere. Niente bottone «salva».
//   ?salva=0 mai · ?apertura=1 comincia sempre da capo · un browser guidato da un programma non lo vede (?salva=1 per chiederlo)
(() => {
"use strict";
const q = new URLSearchParams(location.search), CHIAVE = "valle-partita", DACAPO = "valle-da-capo";
if (q.get("salva") === "0" || q.get("salva") !== "1" && (navigator.webdriver || ["mese", "apri", "corri", "mondo"].some((k) => q.has(k)))) return;
const IT = (window.LINGUA || "it") === "it", t = (it, en) => IT ? it : en;
const num = (n) => Math.round(n).toLocaleString(IT ? "it-IT" : "en-US", {useGrouping:"always"});
const MESI = IT ? ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"]
  : ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const data = (i) => `${t("Anno", "Year")} ${Math.floor(i / 12) + 1}, ${MESI[i % 12]}`;
const intero = (x, a, b) => Number.isInteger(x) && x >= a && x <= b;
const ANNO = 12;                                        // senza un gesto, una valle si tiene solo dopo il primo anno

// --------------------------------------------------------------- cosa c'era
function leggi(){
  try { if (sessionStorage.getItem(DACAPO)){ sessionStorage.removeItem(DACAPO); return null; } } catch (e) { }
  try {
    const p = JSON.parse(localStorage.getItem(CHIAVE));
    if (!p || p.v !== 1 || !intero(p.giorno, 150, 72000) || p.giorno % 30 || !(p.t >= 4 && p.t < p.giorno / 30) || !Array.isArray(p.gesti)) return null;
    let g = 150;
    for (const x of p.gesti){ if (!Array.isArray(x) || !intero(x[0], g, p.giorno) || typeof x[1] !== "string" || !x[2] || typeof x[2] !== "object") return null; g = x[0]; }
    return p.gesti.length || p.t >= ANNO ? p : null;
  } catch (e) { return null; }
}
const P = q.get("apertura") === "1" ? null : leggi();
window.valleRipresa = !!P;

// --------------------------------------------------------------- si salva da sola
let V = null, fermo = true, scritto = "", versione = null;
const racconta = (d) => { try { dispatchEvent(new CustomEvent("valle-udienza", {detail:{g:V.giorno(), m:Math.floor(V.tempo()), ...d}})); } catch (e) { } };
function salva(){
  try {
    if (fermo || !V.motore() || V.motore() === "rotto" || document.body.classList.contains("in-apertura")) return;
    const gesti = V.gesti(), n = V.dati().M.length, ora = n - V.tempo() > 2.5 ? n - 0.98 : V.tempo();       // chi sta guardando il passato torna al presente
    if (!gesti.length && ora < ANNO) return;
    const ud = window.udienza && window.udienza.salva ? window.udienza.salva() : null, luoghi = Object.keys(V.carta().luoghi);
    const s = JSON.stringify({v:1, motore:versione, giorno:V.giorno(), t:ora,
      gente:Object.fromEntries(luoghi.map((id) => [id, V.dati().M[Math.min(n - 1, Math.floor(ora))].L[id].g])), gesti, ud});
    if (s !== scritto){ localStorage.setItem(CHIAVE, s); scritto = s; }
  } catch (e) { }                                       // senza memoria del browser si gioca come prima
}

// --------------------------------------------------------------- chi torna
const CSS = `
#rip-velo{position:fixed;inset:0;z-index:8}
#rip{position:fixed;z-index:9;left:58%;bottom:max(96px,13vh);transform:translate(-50%,14px);opacity:0;transition:opacity .45s ease,transform .6s cubic-bezier(.2,.8,.2,1);box-sizing:border-box;width:max-content;max-width:min(calc(560px*var(--ui,1)),92vw);padding:22px 28px 22px;text-align:center;
  font-family:var(--f-carta,"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif);color:var(--inchiostro,#2a2016);background:var(--grana,none) var(--foglio,#f7ecd1);
  border:1px solid var(--riga,rgb(42 32 22 / .16));border-radius:var(--angolo,3px);box-shadow:var(--ombra,0 1px 2px rgb(60 44 20 / .22),0 8px 24px rgb(60 44 20 / .2))}
#rip.si{opacity:1;transform:translate(-50%,0)}
#rip h2{margin:0;font-size:calc(var(--t4,24px)*var(--ui,1));line-height:1.28;font-weight:600;letter-spacing:-.005em;text-wrap:balance}
#rip p{margin:10px 0 0;font-size:calc(var(--t3,18px)*var(--ui,1));line-height:1.4;text-wrap:balance;white-space:pre-line}
#rip .mondo{font-style:italic}
#rip .scelte{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:18px}
#rip button{all:unset;box-sizing:border-box;cursor:pointer;padding:9px 20px 10px;border-radius:999px;font-size:calc(var(--t3,18px)*var(--ui,1));line-height:1.2;border:1px solid var(--riga,rgb(42 32 22 / .16))}
#rip button:hover,#rip button:focus-visible{border-color:var(--grano,#c28a1e);background:var(--foglio2,#f1e6cc)}
#rip .va{background:var(--tegola,#b5482f);color:#fff;border-color:transparent}
#rip .va:hover,#rip .va:focus-visible{background:var(--tegola,#b5482f);filter:brightness(1.08);outline:2px solid var(--grano,#c28a1e);outline-offset:2px}
#rip.corre{padding:12px 24px 13px} #rip.corre h2{font-variant-numeric:tabular-nums}
#rip [hidden]{display:none}
body.in-ripresa #note,body.in-ripresa #avviso,body.in-ripresa #invito,body.in-ripresa #ud-bussa,body.in-ripresa #ud-luce,body.in-ripresa #parola{visibility:hidden!important}
@media (prefers-reduced-motion:reduce){#rip{transition-duration:.01s}}
`;
async function torna(){
  const el = (tag, id) => { const e = document.createElement(tag); e.id = id; return e; };
  const st = document.createElement("style"); st.textContent = CSS; document.head.append(st);
  const velo = el("div", "rip-velo"), box = el("section", "rip"); box.setAttribute("role", "dialog"); box.setAttribute("aria-live", "polite");
  document.body.classList.add("in-ripresa"); V.corri(false); V.respira(true);
  await null;                                           // udienza.js ascolta lo stesso evento: adesso c'è anche lei
  const i = Math.floor(P.t), U = window.udienza, t0 = performance.now();
  // il paese dove hai messo le mani per ultimo; se non ce n'è uno, Colle Ferro
  const ult = [...P.gesti].reverse().map((x) => x[2].luogo || x[2].a).find((id) => id && V.luogo(id) && (P.gente || {})[id] > 1), dove = ult || "colle", cap = dove === "capitale";
  const riga = (g) => `${t("Bentornato.", "Welcome back.")} ${data(i)}. ${t(`${cap ? "Nella Capitale" : "A " + V.luogo(dove).nome} sono in ${num(g)}.`, `There are ${num(g)} people ${cap ? "in the capital" : "at " + V.luogo(dove).nome}.`)}`;
  const DIVERSO = t("Intanto il mondo è cambiato: abbiamo lavorato al motore, e gli stessi gesti oggi danno un’altra valle.", "Meanwhile the world has changed: we’ve been working on the engine, and today the same choices make a different valley.");
  box.innerHTML = `<h2></h2><div class="pr"></div><p class="mondo" hidden></p><div class="scelte"><button type="button" class="va">${t("Continua", "Continue")}</button><button type="button" class="dacapo">${t("Ricomincia da maggio", "Start again from May")}</button></div>`;
  const h = box.querySelector("h2"), mondo = box.querySelector(".mondo"), va = box.querySelector(".va"), scelte = box.querySelector(".scelte"), pr = box.querySelector(".pr");
  h.textContent = riga(+(P.gente || {})[dove] || V.luogo(dove).gente);
  try { for (const x of U && U.promesse ? U.promesse(P.ud, i) : []){ const p = document.createElement("p"); p.textContent = x; pr.append(p); } } catch (e) { }
  document.body.append(velo, box); void box.offsetWidth; box.classList.add("si"); va.focus({preventScroll:true});
  racconta({a:"riprende", fino:i, gesti:P.gesti.length});

  let scelto = false, finita = false, esito;
  const tasti = (e) => { if (!box.isConnected || scelto && finita) return; if (e.key === "Escape") continua(); if (e.key !== "Tab" && !(e.target.closest && e.target.closest("#rip") && (e.key === "Enter" || e.key === " "))) e.preventDefault(); if (!e.metaKey && !e.ctrlKey) e.stopImmediatePropagation(); };
  addEventListener("keydown", tasti, true);
  const via = (ms) => setTimeout(() => { box.classList.remove("si"); setTimeout(() => box.remove(), 600); }, ms);
  const entra = () => {                                 // la valle è quella, e chi gioca ha detto «Continua»
    removeEventListener("keydown", tasti, true); velo.remove(); document.body.classList.remove("in-ripresa");
    const inv = document.querySelector("#invito"); if (inv) inv.hidden = true;
    V.respira(false); V.velocita(1); V.corri(true);      // piano, come dopo l'apertura: il tempo di guardarsi intorno
    if (U && U.riprendi) U.riprendi(P.ud);
    fermo = false;
  };
  const continua = () => {
    if (scelto) return; scelto = true; racconta({a:"continua", pronta:+finita});
    if (finita){ via(0); entra(); return; }
    box.classList.add("corre"); pr.remove(); scelte.hidden = true;
    h.textContent = V.motore() ? data(Math.floor(V.tempo())) : t("Un momento, il mondo si sveglia…", "One moment, the world is waking up…");      // poi gli anni corrono, e si vedono
  };
  va.onclick = continua;
  box.querySelector(".dacapo").onclick = () => {        // la valle di prima resta finché quella nuova non ha un gesto o un anno: un clic sbagliato si disfa ricaricando
    fermo = true; racconta({a:"dacapo"}); let ok = false;
    try { sessionStorage.setItem(DACAPO, "1"); ok = true; } catch (e) { }
    if (!ok) try { localStorage.removeItem(CHIAVE); } catch (e) { }
    location.reload();
  };
  esito = await V.riprendi(P.gesti, P.giorno, P.t, () => { if (scelto) h.textContent = data(Math.floor(V.tempo())); });
  finita = true;
  if (!esito){
    racconta({a:"ripreso", ok:0});
    if (V.motore() === "rotto"){ removeEventListener("keydown", tasti, true); velo.remove(); box.remove(); document.body.classList.remove("in-ripresa"); return; }      // il motore non è partito: lo dice la pagina, e la valle resta salvata
    box.classList.remove("corre"); pr.remove(); scelte.hidden = false; va.remove(); h.textContent = t("Questa valle oggi non si riapre. Riprova domani, o ricomincia.", "This valley won’t open today. Try again tomorrow, or start over."); return;
  }
  const diversa = Object.entries(P.gente || {}).some(([id, g]) => V.luogo(id) && Math.abs(V.quanti(id) - g) > 1);
  racconta({a:"ripreso", ok:1, ms:Math.round(performance.now() - t0), saltati:esito.saltati, diversa:+diversa, motore:+(versione === P.motore)});
  if (diversa){ mondo.textContent = DIVERSO; mondo.hidden = false; }
  if (!scelto){ if (diversa) h.textContent = riga(V.quanti(dove)); return; }
  if (diversa){ box.classList.remove("corre"); h.remove(); via(9000); } else via(500);
  entra();
}

addEventListener("valle-pronta", () => {
  V = window.valle;
  if (!V || !V.riprendi || !V.gesti) return;            // una pagina più vecchia
  const k = V.pacco();
  if (k) fetch(new URL(k + "/pacco.json", location.href)).then((r) => r.ok ? r.text() : "").then((x) => { let h = 5381; for (let j = 0; j < x.length; j++) h = (h * 33 ^ x.charCodeAt(j)) >>> 0; versione = x ? h.toString(36) : null; }).catch(() => { });
  if (P) torna().catch((e) => { racconta({a:"errore", m:"ripresa: " + String(e && e.message || e).slice(0, 180)}); document.body.classList.remove("in-ripresa"); for (const s of ["#rip", "#rip-velo"]){ const x = document.querySelector(s); if (x) x.remove(); } V.respira(false); V.corri(true); });
  else fermo = false;
  setInterval(salva, 1000);
  document.addEventListener("visibilitychange", salva);
  addEventListener("pagehide", salva);
}, {once:true});
})();
