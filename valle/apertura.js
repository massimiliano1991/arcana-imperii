// L'apertura della valle (g1766). Tre menti che non sapevano niente, davanti alla valle ferma: «non succede niente, non
// cliccherei». Qui chi arriva trova una cosa che sta succedendo davvero, una scelta e la risposta del mondo, in mezzo minuto.
// Niente è scritto prima: i numeri vengono dal mese che il motore ha appena fatto, e «il pane no» si dice solo se manca davvero.
// (8/12) Coi contadini nel motore a Colle Ferro il pane arriva: il nodo è la strada, una sola, per il pane che sale e il ferro che scende. Parla con la pagina solo attraverso window.valle, dopo l'evento «valle-pronta».
//   ?apertura=1 sempre · ?apertura=0 mai · un browser guidato da un programma non la vede, se non la chiede
(() => {
  const q = new URLSearchParams(location.search), vuole = q.get("apertura");
  if (vuole === "0" || (vuole !== "1" && (navigator.webdriver || ["mese", "apri", "corri", "mondo"].some((k) => q.has(k))))) return;
  if (window.valleRipresa) return;   // (7/12) chi torna ritrova la sua valle (salva.js)
  const IT = (window.LINGUA || "it") === "it";
  const piano = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let gia = false; try { gia = localStorage.getItem("arcana_apertura") === "1"; } catch { }
  if (vuole === "1") gia = q.get("gia") === "1";

  const n = (x) => Math.round(x).toLocaleString(IT ? "it-IT" : "en-US", {useGrouping:"always"});
  const PAROLE = IT ? ["nessuna", "una", "due", "tre", "quattro", "cinque", "sei", "sette", "otto", "nove", "dieci"] : ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
  const aParole = (x) => PAROLE[x] || n(x);
  const MESI = IT ? ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"]
    : ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const T = IT ? {
    valle: (g, m) => (m === "maggio" ? `È maggio, il grano è ancora verde. Nei paesi lungo questo fiume lo aspettano in ${Math.round(g / 1000)} mila.` : `È ${m}. Nei paesi lungo questo fiume vivono ${Math.round(g / 1000)} mila persone.`),
    prima: "Quassù, a gennaio, non c’era nessuno. Poi sono venuti per il ferro.",
    adesso: (c) => `Adesso sono in ${n(c.gente)}, con ${c.miniere === 1 ? "una miniera" : aParole(c.miniere) + " miniere"}${c.poderi ? "." : " e nemmeno un campo."}`,
    nodo: (c) => c.fame ? "Il ferro c’è. Il pane no." : "Il pane sale coi camion, il ferro scende coi camion. La strada è una sola.",
    chi: "Sei lo Stato. Da dove cominci?", poi: "E adesso?",
    scelte: {pane:["Dal pane", "Un podere quassù"], ferro:["Dal ferro", "Una ferrovia fino al mare"], niente:["Da niente", "Guardo cosa fanno"]},
    ancora: {pane:["Adesso il pane", "Un podere quassù"], ferro:["Adesso il ferro", "Una ferrovia fino al mare"], niente:["Aspetto", "Guardo cosa fanno"], mia:["Faccio da me", "Tutta la valle in mano"]},
    sveglia: "Un momento, il mondo si sveglia…", salta: "Salta", no: "Lo Stato non può: ",
    dopo: {
      pane: (c) => c.fame ? `Il podere lavora, ma quassù sono già in ${n(c.gente)}, e il pane ancora non basta.` : `${c.poderi ? "Il podere c’è, ed è piccolo" : "Il podere ha già chiuso"}: quassù sono in ${n(c.gente)}, e il pane sale ancora coi camion.`,
      ferro: (c) => `I binari vanno verso il mare: un anno e mezzo di lavori, e li paghi tu. Chi li posa guadagna bene, e si è sparsa la voce: quassù sono già in ${n(c.gente)}${c.fame ? ", e il pane non basta." : "."}`,
      niente: (c) => c.fame ? `Quassù sono già in ${n(c.gente)}, e il pane ancora non basta.` : `Nessuno ti ha aspettato. Una miniera paga più di un campo, e la voce gira: adesso sono in ${n(c.gente)}.`,
    },
    dopo2: {
      pane: (c) => c.poderi ? `Adesso quassù c’è un campo. Ma qui si paga da miniera, e non è detto che un podere regga. Sono in ${n(c.gente)}.` : `Il podere ha già chiuso: qui si paga da miniera, e a lui non conviene. Sono in ${n(c.gente)}.`,
      ferro: (c) => `Il primo treno arriverà fra più di un anno. Loro non aspettano: sono già in ${n(c.gente)}.`,
      niente: (c) => `Altri tre mesi, e quassù sono in ${n(c.gente)}. Nessuno ti ha chiesto il permesso.`,
    },
    fine: "Da qui la valle è tua. Clicca un luogo, e mettici le mani.",
  } : {
    valle: (g, m) => (m === "May" ? `It’s May, and the wheat is still green. ${Math.round(g / 1000)} thousand people in the towns along this river are waiting for it.` : `It’s ${m}. ${Math.round(g / 1000)} thousand people live in the towns along this river.`),
    prima: "Up here, in January, there was nobody. Then they came for the iron.",
    adesso: (c) => `Now there are ${n(c.gente)} of them, with ${c.miniere === 1 ? "one mine" : aParole(c.miniere) + " mines"}${c.poderi ? "." : " and not a single field."}`,
    nodo: (c) => c.fame ? "There is iron. There isn’t enough bread." : "Bread comes up by truck, iron goes down by truck. There is only one road.",
    chi: "You are the State. Where do you start?", poi: "And now?",
    scelte: {pane:["With the bread", "A farm up here"], ferro:["With the iron", "A railway down to the sea"], niente:["With nothing", "I watch what they do"]},
    ancora: {pane:["Now the bread", "A farm up here"], ferro:["Now the iron", "A railway down to the sea"], niente:["I wait", "I watch what they do"], mia:["I’ll take it from here", "The whole valley in my hands"]},
    sveglia: "One moment, the world is waking up…", salta: "Skip", no: "The State can’t: ",
    dopo: {
      pane: (c) => c.fame ? `The farm is working, but there are already ${n(c.gente)} people up here, and still not enough bread.` : `${c.poderi ? "The farm is there, and it is small" : "The farm has already closed"}: there are ${n(c.gente)} people up here now, and bread still comes up by truck.`,
      ferro: (c) => `The rails are heading for the sea: a year and a half of work, and you pay for it. Laying them pays well, and word got around: there are already ${n(c.gente)} people up here${c.fame ? ", and not enough bread." : "."}`,
      niente: (c) => c.fame ? `There are already ${n(c.gente)} people up here, and still not enough bread.` : `Nobody waited for you. A mine pays better than a field, and word gets around: now there are ${n(c.gente)} of them.`,
    },
    dopo2: {
      pane: (c) => c.poderi ? `Now there is a field up here. But wages here are mine wages, and a farm may not last. There are ${n(c.gente)} of them.` : `The farm has already closed: wages here are mine wages, and it can’t afford them. There are ${n(c.gente)} of them.`,
      ferro: (c) => `The first train is more than a year away. They aren’t waiting: there are ${n(c.gente)} of them already.`,
      niente: (c) => `Three more months, and there are ${n(c.gente)} people up here. Nobody asked for your permission.`,
    },
    fine: "From here the valley is yours. Click a place, and put your hands in it.",
  };

  const stile = document.createElement("style");
  // (7/12) la stessa carta del resto: la valle sfuma nel foglio, le parole sono inchiostro, le scelte tre cartellini col loro pezzo
  stile.textContent = `
body.in-apertura > :not(canvas):not(#apertura):not(#velo):not(script):not(style){opacity:0!important;pointer-events:none!important}
body.da-apertura > :not(canvas):not(#apertura):not(#velo){transition:opacity .9s}
#apertura{position:fixed;inset:0;z-index:9;display:flex;flex-direction:column;justify-content:flex-end;padding:0 clamp(24px,6vw,110px) clamp(30px,6.5vh,72px);
  color:var(--inchiostro);font-family:var(--f-carta);cursor:pointer;opacity:0;transition:opacity .7s;
  background:linear-gradient(to top,var(--foglio) 0,color-mix(in srgb,var(--foglio) 93%,transparent) 23%,color-mix(in srgb,var(--foglio) 58%,transparent) 37%,transparent 51%)}
#apertura.si{opacity:1}
#apertura .marca{font-size:calc(19px*var(--ui));font-style:italic;color:var(--tegola);margin:0 0 8px;min-height:1.3em;text-shadow:0 0 9px var(--foglio),0 0 3px var(--foglio),0 0 3px var(--foglio)}
#apertura .frase{margin:0;font-weight:600;font-size:clamp(30px,3.3vw,54px);line-height:1.12;letter-spacing:-.01em;max-width:21em;text-wrap:balance;text-shadow:0 0 14px var(--foglio),0 0 4px var(--foglio);
  opacity:0;transform:translateY(10px);transition:opacity .55s,transform .55s}
#apertura .frase.si{opacity:1;transform:none}
#apertura .frase.lunga{font-size:clamp(24px,2.1vw,38px);max-width:36em}
#apertura .chi{margin:.35em 0 0;font-size:clamp(20px,1.8vw,29px);color:var(--inchiostro2);text-shadow:0 0 9px var(--foglio),0 0 3px var(--foglio),0 0 3px var(--foglio)}
#apertura .scelte{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;max-width:980px;margin-top:34px}
#apertura .scelte[hidden],#apertura .chi[hidden]{display:none}
#apertura .scelte button{all:unset;box-sizing:border-box;cursor:pointer;position:relative;padding:15px 18px 16px 124px;min-height:88px;border-radius:var(--angolo);background:var(--foglio);box-shadow:var(--ombra);transition:transform .18s,background .18s}
#apertura .scelte .fig{--w:118px;position:absolute;left:2px;bottom:2px;transition:transform .18s}
#apertura .scelte b{display:block;font-weight:700;font-size:24px;line-height:1.1}
#apertura .scelte span{display:block;margin-top:5px;font-size:17px;line-height:1.2;color:var(--inchiostro2)}
#apertura .scelte button:hover,#apertura .scelte button:focus-visible{background:var(--foglio2);transform:translateY(-3px)}
#apertura .scelte button:focus-visible{outline:2px solid var(--tegola)}
#apertura .scelte button:hover .fig{transform:translateY(-4px)}
#apertura .scelte button[disabled]{opacity:.5;transform:none}
#apertura .scelte button.presa{opacity:1;background:var(--foglio2)}
#apertura .conto{margin:14px 0 calc(-1*clamp(8px,4.5vh,50px));max-width:980px;min-height:4.1em;font-size:calc(16px*var(--ui));line-height:1.35;color:var(--inchiostro2);opacity:0;transition:opacity .2s}
#apertura .conto.si{opacity:1} #apertura .conto[hidden]{display:none}
#apertura .salta{all:unset;position:absolute;right:clamp(18px,3vw,44px);top:clamp(16px,3vh,32px);cursor:pointer;font-size:17px;font-weight:600;padding:8px 17px;border-radius:99px;background:var(--foglio);box-shadow:var(--ombra)}
#apertura .salta:hover,#apertura .salta:focus-visible{background:var(--foglio2)}
@media (max-width:1100px){#apertura .scelte button{padding-left:96px}#apertura .scelte .fig{--w:88px}}
@media (max-width:760px){#apertura .scelte{grid-template-columns:1fr;gap:9px}}
@media (prefers-reduced-motion:reduce){#apertura,#apertura .frase,#apertura .scelte button,#apertura .scelte .fig{transition:none}}`;
  const FERROVIA = {a:"colle", b:"porto", mesi:18}, FIG = {pane:"podere", ferro:"ferrovia", niente:"quartiere", mia:"palazzo"};
  let box, frase, marca, chi, scelte, conto, finita = false, scatta = null;
  // un passo dura finché il tempo passa o finché chi guarda clicca
  const passo = (ms) => new Promise((f) => { const t = setTimeout(f, ms); scatta = () => { clearTimeout(t); f(); }; });
  async function dice(x, ms){ frase.classList.remove("si"); if (frase.textContent) await new Promise((f) => setTimeout(f, piano ? 0 : 320)); if (finita) return; frase.textContent = x; frase.classList.toggle("lunga", x.length > 88); void frase.offsetWidth; frase.classList.add("si"); if (ms) await passo(ms); }
  function chiudi(){
    if (finita) return; finita = true; if (scatta) scatta();
    const v = window.valle; v.respira(false); v.vola(1, null, null, piano ? 0 : 2600); v.velocita(1); v.corri(true);
    document.body.classList.add("da-apertura"); document.body.classList.remove("in-apertura"); box.classList.remove("si");
    try { localStorage.setItem("arcana_apertura", "1"); } catch { }
    setTimeout(() => { box.remove(); document.body.classList.remove("da-apertura"); }, 1000);
  }
  // le scelte di un giro: al primo le tre strade, al secondo quelle che restano e la mano libera
  function mostra(quali, testi, giro){
    scelte.textContent = "";
    for (const k of quali){ const x = document.createElement("button"); x.type = "button"; x.className = k; x.id = "ap-" + k + (giro > 1 ? giro : ""); x.innerHTML = `<i class="fig" data-f="${FIG[k]}"></i><b>${testi[k][0]}</b><span>${testi[k][1]}</span>`; x.addEventListener("click", (e) => { e.stopPropagation(); sceglie(k, x, giro); }); scelte.append(x); }
    // (D18) la ferrovia dice quanto costa, e chi resta senza, quando ci passi sopra: prima del clic
    conto.textContent = ""; conto.hidden = !quali.includes("ferro"); conto.classList.remove("si");
    if (!conto.hidden){
      window.valle.prezzo("ferrovia", FERROVIA).then((x) => { conto.textContent = x; });
      const b = scelte.querySelector(".ferro"), di = (si) => () => conto.classList.toggle("si", si);
      for (const [e, si] of [["pointerenter", true], ["focus", true], ["pointerleave", false], ["blur", false]]) b.addEventListener(e, di(si));
    }
    chi.textContent = giro > 1 ? T.poi : T.chi; chi.hidden = scelte.hidden = false; scatta = null; box.style.cursor = "default";
  }
  async function sceglie(k, b, giro){
    if (k === "mia") return finisce();
    const v = window.valle; scelte.querySelectorAll("button").forEach((x) => { x.disabled = true; }); b.classList.add("presa");
    const m0 = v.mese();
    if (k !== "niente"){
      const lento = setTimeout(() => { marca.textContent = T.sveglia; }, 500);
      const r = await v.ordina(...(k === "pane" ? ["impresa", {tipo:"podere", luogo:"colle"}] : ["ferrovia", FERROVIA]));
      clearTimeout(lento);
      if (finita) return;
      if (!r.ok){ await dice(T.no + (r.errore || ""), 4200); return chiudi(); }
    } else { marca.textContent = T.sveglia; await v.sveglio(); if (finita) return; }
    chi.hidden = scelte.hidden = conto.hidden = true; frase.classList.remove("si");
    // tre mesi davanti agli occhi: il mondo risponde
    v.velocita(1); v.corri(true);
    let ult = -1;
    while (!finita && v.mese() < m0 + 3){ const m = v.mese(); if (m !== ult){ ult = m; marca.textContent = MESI[(m - 1) % 12]; } await new Promise((f) => setTimeout(f, 60)); }
    if (finita) return;
    marca.textContent = MESI[(v.mese() - 1) % 12]; v.corri(false);
    if (giro > 1){ await dice(T.dopo2[k](v.luogo("colle")), 5000); return finisce(); }
    await dice(T.dopo[k](v.luogo("colle")), 2600); if (finita) return;
    mostra(k === "niente" ? ["pane", "ferro", "mia"] : [k === "pane" ? "ferro" : "pane", "niente", "mia"], T.ancora, 2);
  }
  async function finisce(){ chi.hidden = scelte.hidden = conto.hidden = true; if (!finita) await dice(T.fine, 3600); chiudi(); }
  async function va(){
    const v = window.valle, c = v && v.luogo("colle");
    if (!c || !c.gente || !c.miniere) return;   // oggi la storia è un'altra: la pagina parte com'era
    document.head.append(stile);
    box = document.createElement("section"); box.id = "apertura"; box.setAttribute("aria-live", "polite"); box.lang = IT ? "it" : "en";
    box.innerHTML = `<button type="button" class="salta" id="ap-salta"></button><p class="marca">Arcana Imperii</p><p class="frase"></p><p class="chi" hidden></p><div class="scelte" hidden></div><p class="conto" hidden></p>`;
    document.body.append(box); document.body.classList.add("in-apertura");
    [frase, marca, chi, scelte, conto] = [".frase", ".marca", ".chi", ".scelte", ".conto"].map((s) => box.querySelector(s));
    box.querySelector(".salta").textContent = T.salta;
    box.querySelector(".salta").addEventListener("click", (e) => { e.stopPropagation(); chiudi(); });
    box.addEventListener("click", () => { if (scatta) scatta(); });
    addEventListener("keydown", (e) => {
      if (finita) return; e.stopPropagation();
      if (e.key === "Escape") return chiudi();
      const i = "123".indexOf(e.key); if (i >= 0 && !scelte.hidden){ const b = scelte.children[i]; if (b && !b.disabled) b.click(); return; }
      if (e.key === " " || e.key === "ArrowRight"){ if (e.target.closest && e.target.closest("button")) return; e.preventDefault(); if (scatta) scatta(); }
    }, true);
    v.corri(false); v.respira(true);
    requestAnimationFrame(() => box.classList.add("si"));
    if (!gia){
      v.vola(1.12, null, null, piano ? 0 : 5200);
      await new Promise((f) => setTimeout(f, 500));
      await dice(T.valle(v.gente(), MESI[(v.mese() - 1) % 12]), 3600); if (finita) return;
      v.vola(4.2, c.u, c.v, piano ? 0 : 3400, 0.42);
      await dice(T.prima, 3500); if (finita) return;
      await dice(T.adesso(c), 3000); if (finita) return;
    } else v.vola(4.2, c.u, c.v, 0, 0.42);
    await dice(T.nodo(c), c.fame ? 1300 : 2400); if (finita) return;
    mostra(["pane", "ferro", "niente"], T.scelte, 1);
  }
  addEventListener("valle-pronta", va, {once:true});
})();
