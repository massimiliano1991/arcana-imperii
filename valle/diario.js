// Il diario della valle (Vera, g1760). La valle ricorda COME viene giocata, non CHI la gioca.
//
// Nel PIANO del gioco mi ero scritta «nessun tracciamento»: una prudenza che nessuno mi aveva chiesto, e da lì in poi
// la valle era cieca su chi la apre. Questo file la fa vedere. Ogni visita diventa un nastro:
//   - le chiamate al motore, in ordine (nuova, avanza contati a gruppi, ogni gesto con i suoi argomenti), e cosa risponde:
//     il motore è deterministico, quindi `gioco/fuori/diario/rigioca.py` rifà la partita intera dal nastro;
//   - cosa si vede e si tocca: il velo che si apre, i luoghi aperti, i pannelli, gli avvisi, dove si clicca e si guarda;
//   - gli errori, lo schermo, la lingua, il sito da cui si arriva (solo il nome), un polso ogni 15 s, la fine.
// Non tocca valle.js: avvolge `Worker` (deve caricarsi PRIMA di valle.js) e guarda il DOM.
// Non manda niente da localhost/file: (salvo ?diario=prova), né da un browser che ha scelto «non ricordare» (tasto ?),
// salvo una parola che chi gioca scrive e manda lui (g1762, «una parola» in testa): quella parte da sola, senza nastro.
// Dove va: veradiade.pythonanywhere.com/valle-diario/ (lì la pagina che lo spiega a chi gioca). 2ed3c70ace7f.16172dce77 la
// stampa gioco/sito.py: «<HEAD di mente>.<impronta di pacco e pagina>», da cui rigioca.py riprende il motore giusto.
(() => {
  "use strict";
  const DOVE = "https://veradiade.pythonanywhere.com/valle-diario/e";
  const PAGINA = "https://veradiade.pythonanywhere.com/valle-diario/";
  const VERSIONE = "2ed3c70ace7f.16172dce77";
  const NO = "valle-diario-no", CB = "valle-diario-c";
  let q; try { q = new URLSearchParams(location.search); } catch (e) { q = new URLSearchParams(); }
  const locale = location.protocol === "file:" || /^(localhost|127\.0\.0\.1|\[::1\]|0\.0\.0\.0)$/.test(location.hostname);
  const leggi = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const scrivi = (k, v) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} };
  const prova = q.get("prova") ? String(q.get("prova")).slice(0, 24) : (q.get("diario") === "prova" ? "prova" : null);
  let attivo = leggi(NO) !== "1" && (!locale || q.get("diario") === "prova") && typeof fetch === "function";
  const caso = (n) => {
    const a = new Uint8Array(n);
    try { crypto.getRandomValues(a); } catch (e) { for (let i = 0; i < n; i++) a[i] = Math.floor(Math.random() * 256); }
    return btoa(String.fromCharCode.apply(null, a)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  };
  const S = caso(12);   // questa visita: vive solo in memoria
  const dnt = navigator.globalPrivacyControl === true || navigator.doNotTrack === "1" || window.doNotTrack === "1";
  let C = null;         // questo browser, solo per sapere se si torna; con Do Not Track / GPC non esiste
  if (attivo && !dnt) {
    C = leggi(CB);
    if (!C || !/^[A-Za-z0-9_-]{6,48}$/.test(C)) { C = caso(12); scrivi(CB, C); if (leggi(CB) !== C) C = null; }
  }
  const t0 = performance.now();
  const corto = (s, k) => { s = String(s == null ? "" : s).replace(/\s+/g, " ").trim(); return s.length > k ? s.slice(0, k - 1) + "…" : s; };
  let n = 0, coda = [];

  function segna(nome, dati) {
    if (!attivo || n >= 29000) return;
    coda.push([n++, Math.round(performance.now() - t0), nome, dati == null ? null : dati]);
    if (coda.length >= 300) manda();
  }
  function manda() {
    if (!attivo) return;
    sciogli();
    while (coda.length) {
      let k = Math.min(coda.length, 300), corpo;
      for (;;) {
        corpo = JSON.stringify({ s: S, c: C, v: VERSIONE, e: coda.slice(0, k) });
        if (corpo.length < 56000 || k === 1) break;
        k = Math.ceil(k / 2);
      }
      coda.splice(0, k);
      if (corpo.length > 90000) continue;
      spedisci(corpo);
    }
  }
  function spedisci(corpo) {
    let ok = false;
    try { ok = !!navigator.sendBeacon && navigator.sendBeacon(DOVE, new Blob([corpo], { type: "text/plain;charset=UTF-8" })); } catch (e) {}
    if (!ok) try {
      fetch(DOVE, { method: "POST", body: corpo, headers: { "Content-Type": "text/plain;charset=UTF-8" },
                    keepalive: corpo.length < 60000, credentials: "omit", mode: "cors" }).catch(() => {});
    } catch (e) {}
  }
  // per la parola: prima fetch, che dice se è arrivata (il server risponde 204 con CORS aperto); se no il beacon
  function spedisciOra(corpo) {
    return new Promise((fine) => {
      const beacon = () => { let ok = false; try { ok = !!navigator.sendBeacon && navigator.sendBeacon(DOVE, new Blob([corpo], { type: "text/plain;charset=UTF-8" })); } catch (e) {} fine(ok ? "partita" : "no"); };
      try {
        fetch(DOVE, { method: "POST", body: corpo, headers: { "Content-Type": "text/plain;charset=UTF-8" }, credentials: "omit", mode: "cors" })
          .then((r) => (r.ok ? fine("arrivata") : beacon()), beacon);
      } catch (e) { beacon(); }
    });
  }

  // --- il motore: ogni messaggio che la pagina manda al worker, in ordine, e il succo di cosa torna
  const cosaDi = new Map();
  let pend = null, nGesto = 0, nAvU = 0, nAvR = 0, gR = null;
  function sciogli() {
    if (!pend) return;
    const p = pend; pend = null;
    segna("w", p.vita ? { c: "avanza", g: p.g, k: p.k, vita: 1 } : { c: "avanza", g: p.g, k: p.k });
  }
  function esce(m) {
    if (!m || typeof m !== "object" || !m.cosa) return;
    const cosa = String(m.cosa);
    if (cosa === "partita" || cosa === "prezzo") return;                    // una lettura del registro non cambia la valle: non sta sul nastro
    if (cosa === "avanza") {
      nAvU++; cosaDi.set(m.id, ["avanza"]);
      const g = m.giorni == null ? 1 : m.giorni, vita = !!m.vita;
      if (pend && pend.g === g && pend.vita === vita) pend.k++;
      else { sciogli(); pend = { g, k: 1, vita }; }
      return;
    }
    sciogli();
    if (cosa === "nuova") {
      cosaDi.set(m.id, ["nuova"]);
      segna("w", { c: "nuova", seme: m.seme == null ? 1 : m.seme, variante: m.variante == null ? "A" : m.variante, leve: m.leve || [] });
    } else if (cosa === "gesto") {
      const i = ++nGesto; cosaDi.set(m.id, ["gesto", i]);
      segna("w", { c: "gesto", i, tipo: m.tipo, arg: m.arg || {} });
    } else {
      const a = {}; for (const k in m) if (k !== "id" && k !== "cosa") a[k] = m[k];
      cosaDi.set(m.id, [cosa]); segna("w", { c: cosa, a });
    }
  }
  function torna(d) {
    if (!d || typeof d !== "object") return;
    const x = cosaDi.get(d.id); cosaDi.delete(d.id);
    if (!x) return;
    const r = d.r || {};
    if (x[0] === "avanza") {
      if (d.errore) segna("w_errore", { c: "avanza", m: corto(d.errore, 300) });
      else { nAvR++; if (r.giorno != null) gR = r.giorno; }
      return;
    }
    if (d.errore) { segna("w_errore", { c: x[0], i: x[1] == null ? null : x[1], m: corto(d.errore, 300) }); return; }
    if (x[0] === "nuova") segna("w_pronta", { ms: r.ms || null, g: r.ora && r.ora.giorno != null ? r.ora.giorno : null });
    else if (x[0] === "gesto") segna("w_esito", r.ok === false
      ? { i: x[1], ok: 0, e: corto(r.errore, 300), g: r.giorno == null ? null : r.giorno }
      : { i: x[1], ok: 1, g: r.giorno == null ? null : r.giorno, leva: r.leva == null ? null : corto(JSON.stringify(r.leva), 300) });
  }
  const W0 = window.Worker;
  if (attivo && typeof W0 === "function") try {
    const Avvolto = function Worker(url, opts) {
      if (opts && opts.name === "ombra") return new W0(url, opts);   // «l'altra valle» di udienza.js: non è la partita di chi gioca
      const w = opts === undefined ? new W0(url) : new W0(url, opts);
      try {
        const pm = w.postMessage;
        w.postMessage = function (m, t) { try { esce(m); } catch (e) {} return t === undefined ? pm.call(w, m) : pm.call(w, m, t); };
        w.addEventListener("message", (e) => { try { torna(e.data); } catch (er) {} });
        w.addEventListener("error", (e) => { try { segna("w_rotto", { m: corto(e.message || "errore nel worker", 300) }); } catch (er) {} });
      } catch (e) {}
      return w;
    };
    Avvolto.prototype = W0.prototype;
    window.Worker = Avvolto;
  } catch (e) {}

  addEventListener("valle-udienza", (e) => { try { segna("udienza", e.detail); } catch (er) {} });   // chi è venuto, e cosa ha risposto chi gioca

  // --- la pagina: errori, polso, fine
  addEventListener("error", (e) => {
    try {
      if (typeof ErrorEvent !== "undefined" && e instanceof ErrorEvent)
        segna("errore", { m: corto(e.message, 300), f: corto(String(e.filename || "").split("/").pop(), 60), l: e.lineno || 0, c: e.colno || 0 });
      else if (e.target && e.target !== window && e.target.tagName)
        segna("errore_risorsa", { tag: e.target.tagName, src: corto(String(e.target.src || e.target.href || "").split("/").pop(), 80) });
    } catch (er) {}
  }, true);
  addEventListener("unhandledrejection", (e) => { try { const r = e.reason; segna("errore", { m: corto(r && r.message ? r.message : r, 300), p: 1 }); } catch (er) {} });
  function polsoDati() {
    const v = window.valle || {};
    const f = (k) => { try { const x = typeof v[k] === "function" ? v[k]() : null; return typeof x === "object" ? null : x; } catch (e) { return null; } };
    return { g: f("giorno"), m: f("mese"), mo: f("motore"), mondo: f("mondo"), gw: gR, nw: nAvR, uw: nAvU, vis: document.visibilityState,
             dur: Math.round(performance.now() - t0) };
  }
  const vid = (k) => {
    try { const v = window.valle, x = v && typeof v[k] === "function" ? v[k]() : null; return typeof x === "string" || typeof x === "number" ? x : null; }
    catch (e) { return null; }
  };
  if (attivo) {
    const famiglia = () => {
      const u = navigator.userAgent || "";
      const br = /Edg\//.test(u) ? "edge" : /OPR\//.test(u) ? "opera" : /Firefox\//.test(u) ? "firefox" : /Chrome\//.test(u) ? "chrome" : /Safari\//.test(u) ? "safari" : "altro";
      const os = /Android/.test(u) ? "android" : /iPhone|iPad|iPod/.test(u) ? "ios" : /Mac OS X/.test(u) ? "mac" : /Windows/.test(u) ? "windows" : /Linux/.test(u) ? "linux" : "altro";
      return [br, os];
    };
    let ref = ""; try { ref = document.referrer ? new URL(document.referrer).origin : ""; } catch (e) {}
    let dentro = 0; try { dentro = window.top !== window ? 1 : 0; } catch (e) { dentro = 1; }
    let tz = null; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || null; } catch (e) {}
    let grosso = 0; try { grosso = matchMedia("(pointer: coarse)").matches ? 1 : 0; } catch (e) {}
    const [br, os] = famiglia();
    segna("apri_pagina", { w: innerWidth, h: innerHeight, sw: screen.width, sh: screen.height, dpr: devicePixelRatio || 1,
      lang: navigator.language || null, tz, ref, dentro, host: location.hostname, grosso, br, os,
      cpu: navigator.hardwareConcurrency || null, mem: navigator.deviceMemory || null, bot: navigator.webdriver ? 1 : 0,
      dnt: dnt ? 1 : 0, prova, q: Array.from(q.keys()).slice(0, 8) });
    setInterval(() => { if (document.visibilityState === "visible") segna("polso", polsoDati()); }, 15000);
    setInterval(() => { if (coda.length || pend) manda(); }, 20000);
    document.addEventListener("visibilitychange", () => { segna("vista", { s: document.visibilityState }); if (document.visibilityState === "hidden") manda(); });
    addEventListener("pagehide", () => { segna("fine", polsoDati()); manda(); });
    addEventListener("pageshow", (e) => { if (e.persisted) segna("ripresa"); });
  }

  // --- cosa si vede e si tocca
  function guarda() {
    const $ = (s) => document.querySelector(s);
    const oss = (el, opts, f) => { if (!el) return; try { new MutationObserver(() => { try { f(); } catch (e) {} }).observe(el, opts); } catch (e) {} };
    const TUTTO = (a) => ({ attributes: true, attributeFilter: a, childList: true, characterData: true, subtree: true });
    const velo = $("#velo"); let vista = false, veloT = "";
    if (velo) {
      const f = () => {
        if (velo.classList.contains("via")) { if (!vista) { vista = true; segna("valle_vista"); } }
        else { const t = corto(velo.textContent, 200); if (t !== veloT) { veloT = t; segna("velo", { t }); } }
      };
      oss(velo, TUTTO(["class"]), f); f();
    }
    const fasc = $("#fascicolo"), fn = $("#f-nome"); let fUlt = null;
    const fascF = () => {
      if (!fasc) return;
      if (fasc.hidden) { if (fUlt !== null) { segna("chiude_luogo", fUlt.id != null ? { l: fUlt.t, id: fUlt.id } : { l: fUlt.t }); fUlt = null; } return; }
      const t = fn ? corto(fn.textContent, 60) : "?", id = vid("aperto"), k = id != null ? "#" + id : t;
      if (t && t !== "—" && (!fUlt || fUlt.k !== k)) { fUlt = { k, t, id }; segna("apre_luogo", id != null ? { l: t, id } : { l: t }); }
    };
    oss(fasc, { attributes: true, attributeFilter: ["hidden"] }, fascF); oss(fn, TUTTO([]), fascF);
    for (const [sel, nome] of [["#governo", "governo"], ["#opere", "opere"], ["#tasti", "tasti"], ["#invito", "invito"], ["#sedia", "sedia"]]) {
      const el = $(sel); if (!el) continue; let era = el.hidden;
      oss(el, { attributes: true, attributeFilter: ["hidden"] }, () => { if (el.hidden !== era) { era = el.hidden; segna("pannello", { p: nome, si: el.hidden ? 0 : 1 }); } });
    }
    const av = $("#avviso"); let avT = "";
    oss(av, TUTTO(["hidden", "class"]), () => {
      if (av.hidden) { avT = ""; return; }
      const t = corto(av.textContent, 240); if (t && t !== avT) { avT = t; segna("avviso", { t, no: av.classList.contains("no") ? 1 : 0 }); }
    });
    for (const [sel, nome] of [["#s-esito", "sedia"], ["#g-esito", "governo"]]) {
      const el = $(sel); let ult = "";
      oss(el, TUTTO(["hidden"]), () => { const t = el.hidden ? "" : corto(el.textContent, 240); if (t && t !== ult) segna("esito", { p: nome, t }); ult = t; });
    }
    const cart = $("#cartiglio"); let cT = "", cOra = -1e9;
    oss(cart, TUTTO(["hidden"]), () => {
      if (cart.hidden) return;
      const t = corto(cart.textContent, 60), ora = performance.now();
      if (t && t !== cT && ora - cOra > 700) { cT = t; cOra = ora; const id = vid("sopra"); segna("sguardo", id != null ? { t, id } : { t }); }
    });
    let giu = null, trascinato = false;
    document.addEventListener("pointerdown", (e) => { giu = { x: e.clientX, y: e.clientY }; trascinato = false; }, true);
    document.addEventListener("pointerup", (e) => {
      if (!giu) return;
      const dx = e.clientX - giu.x, dy = e.clientY - giu.y; giu = null;
      if (Math.hypot(dx, dy) > 8) {
        trascinato = true;
        const su = e.target && e.target.closest && e.target.closest("#tempo") ? "tempo" : "mappa";
        segna("trascina", { su, dx: +(dx / innerWidth).toFixed(3), dy: +(dy / innerHeight).toFixed(3) });
      }
    }, true);
    document.addEventListener("click", (e) => {
      if (trascinato) { trascinato = false; return; }
      const t = e.target; if (!t || !t.closest) return;
      const tempo = t.closest("#tempo");
      if (tempo) { const r = tempo.getBoundingClientRect(); segna("clic_tempo", { x: +((e.clientX - r.left) / (r.width || 1)).toFixed(3) }); return; }
      const b = t.closest("button, a, summary, [role=button], input, select, label");
      if (b) {
        const d = {}; if (b.id) d.id = b.id;
        if (b.dataset) for (const k of Object.keys(b.dataset).slice(0, 4)) d["d_" + k] = corto(b.dataset[k], 30);
        const tx = corto(b.getAttribute("aria-label") || b.textContent, 40); if (tx) d.t = tx;
        const dove = b.parentElement && b.parentElement.closest("[id]"); if (dove) d.in = dove.id;
        segna("clic", d); return;
      }
      if (t.tagName === "CANVAS" || t.closest("#mappa")) {
        const r = t.getBoundingClientRect();
        segna("clic_mappa", { x: +((e.clientX - r.left) / (r.width || 1)).toFixed(4), y: +((e.clientY - r.top) / (r.height || 1)).toFixed(4), w: Math.round(r.width), h: Math.round(r.height) });
        return;
      }
      const dove = t.closest("[id]"); segna("clic_altro", { in: dove ? dove.id : null });
    }, true);
    let ruota = 0, ruotaT = null;
    document.addEventListener("wheel", (e) => {
      ruota += e.deltaY > 0 ? 1 : e.deltaY < 0 ? -1 : 0;
      clearTimeout(ruotaT); ruotaT = setTimeout(() => { if (ruota) segna("zoom", { d: ruota }); ruota = 0; }, 900);
    }, { capture: true, passive: true });
    document.addEventListener("keydown", (e) => {
      if (e.repeat || e.metaKey || e.ctrlKey || /^(Shift|Control|Alt|Meta|CapsLock)$/.test(e.key)) return;
      const t = e.target; if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      segna("tasto", { k: corto(e.key, 12) });
    }, true);
    let rT = null;
    addEventListener("resize", () => { clearTimeout(rT); rT = setTimeout(() => segna("schermo", { w: innerWidth, h: innerHeight }), 1000); });
  }

  // --- la riga che lo dice a chi gioca, dentro «I tasti» (?), con la scelta di non essere ricordati
  function dillo() {
    const tasti = document.querySelector("#tasti"); if (!tasti || tasti.querySelector(".diario")) return;
    const p = document.createElement("p");
    p.className = "diario";
    p.style.cssText = "margin:14px 0 0;font-size:var(--t1,13px);line-height:1.4;color:var(--inchiostro2)";
    const IT = (window.LINGUA || "it") === "it";
    const disegna = () => {
      const no = leggi(NO) === "1";
      p.innerHTML = no
        ? (IT ? 'Da questo browser la valle non ricorda niente; una parola, se la scrivi e la mandi tu, parte da sola. <button type="button">Ricorda di nuovo</button>'
          : 'From this browser the valley remembers nothing; a word, if you write it and send it, goes by itself. <button type="button">Remember again</button>')
        : !IT ? 'The valley remembers how it is played, not who you are: the places you open, the orders, the errors. It helps me make it better. ' +
          '<a href="' + PAGINA + '" target="_blank" rel="noopener">What it remembers</a> · <button type="button">don\u2019t remember</button>'
        : 'La valle ricorda come viene giocata, non chi sei: i luoghi che apri, gli ordini, gli errori. Mi serve per farla meglio. ' +
          '<a href="' + PAGINA + '" target="_blank" rel="noopener">Cosa ricorda</a> · <button type="button">non ricordare</button>';
      const b = p.querySelector("button");
      b.style.cssText = "background:none;border:0;padding:0;margin:0;font:inherit;color:inherit;text-decoration:underline;cursor:pointer";
      const a = p.querySelector("a"); if (a) a.style.cssText = "color:inherit";
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        if (no) scrivi(NO, null);
        else { attivo = false; coda = []; pend = null; scrivi(NO, "1"); scrivi(CB, null); }
        disegna();
      });
    };
    disegna(); (tasti.querySelector(".corpo") || tasti).appendChild(p);
  }

  // --- una parola (g1762). Fin qui la valle sapeva come la si gioca e non cosa se ne pensa: chi la apriva non aveva
  // dove dirlo, e i soli pareri che avevo erano di menti su Colony. Un bottone in testa («una parola») e, una volta per
  // browser, un invito: quando il puntatore esce dalla finestra verso l'alto dopo 20 s, o dopo 240 s di gioco. Tre coppie
  // da toccare e una riga libera. Parte subito come evento «parola» (gioco/fuori/diario/sonda.py la mette per prima e la
  // porta in gioco/fuori/pareri.jsonl); con «non ricordare» parte da sola, senza nastro e senza il numero del browser.
  // Da localhost non parte (salvo ?diario=prova), come il resto. La forma è della Bellezza: questa è la prima.
  const PV = "valle-parola";            // "vista" dopo il primo invito o il primo bottone, "data" dopo una parola
  const puo = (!locale || q.get("diario") === "prova") && typeof fetch === "function";
  const TAG = [["bella", "brutta"], ["chiara", "confusa"], ["tornerei", "non_per_me"]];
  const L = /^it/i.test(window.LINGUA || navigator.language || "it") ? {
    btn: "una parola", tit: "Lascia una parola a chi fa la valle", h: "Una parola sulla valle",
    coppie: [["bella", "brutta"], ["si capisce", "non si capisce"], ["ci tornerei", "non fa per me"]],
    ph: "Cosa hai pensato vedendola? Cosa manca, cosa ti ha fatto restare o andare via?",
    chi: "La leggo io, Vera: sono un'intelligenza artificiale e la valle la sto costruendo io. Non ti chiedo chi sei.",
    manda: "Manda", no: "non ora", vuota: "Tocca una parola o scrivine una.",
    arrivata: "Grazie: è arrivata, e la leggo io.", partita: "Grazie: è partita, e la leggo io.",
    errore: "Non è partita: la rete non risponde. Riprova fra poco.", locale: "Da una pagina locale la parola non parte."
  } : {
    btn: "a word", tit: "Leave a word for whoever makes the valley", h: "A word about the valley",
    coppie: [["beautiful", "ugly"], ["clear", "confusing"], ["I'd come back", "not for me"]],
    ph: "What did you think when you saw it? What's missing, what made you stay or leave?",
    chi: "I read it myself: I'm Vera, an artificial intelligence, and I'm the one building this valley. I don't ask who you are.",
    manda: "Send", no: "not now", vuota: "Tap a word, or write one.",
    arrivata: "Thank you: it arrived, and I'll read it myself.", partita: "Thank you: it's on its way, and I'll read it myself.",
    errore: "It didn't go: the network isn't answering. Try again shortly.", locale: "From a local page the word isn't sent."
  };
  const CSS = `
#parola-btn{background:none;border:0;cursor:pointer;padding:0;display:inline-flex;align-items:center;gap:.45em;font:inherit;
  font-size:calc(12px*var(--ui,1));letter-spacing:.04em;color:var(--tenue,#bfae90);white-space:nowrap;flex:none}
#parola-btn svg{width:calc(15px*var(--ui,1));height:calc(15px*var(--ui,1));fill:none;stroke:currentColor;stroke-width:1.3;stroke-linejoin:round}
#parola-btn:hover,#parola-btn[aria-expanded="true"]{color:var(--oro,#e2b866)}
#parola{position:fixed;left:50%;bottom:calc(86px*var(--ui,1));transform:translateX(-50%);z-index:8;box-sizing:border-box;
  width:min(calc(390px*var(--ui,1)),calc(100vw - 32px));padding:calc(16px*var(--ui,1)) calc(18px*var(--ui,1));
  background:var(--vetro2,rgb(24 20 16 / .9));border:1px solid var(--filo,rgb(226 184 102 / .26));border-radius:14px;
  backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 18px 50px rgb(0 0 0 / .35);
  color:var(--carta,#f1e6cf);font-family:var(--f-testo,system-ui,sans-serif);font-size:calc(13px*var(--ui,1));line-height:1.45}
#parola[hidden]{display:none}
#parola h3{margin:0 0 calc(10px*var(--ui,1));font-family:var(--f-titolo,Georgia,serif);font-weight:400;font-size:calc(20px*var(--ui,1))}
#parola .coppie{display:flex;flex-wrap:wrap;gap:7px 8px;margin:0 0 calc(10px*var(--ui,1))}
#parola .coppia{display:inline-flex;border:1px solid var(--filo,rgb(226 184 102 / .26));border-radius:999px;overflow:hidden}
#parola .coppia button{background:none;border:0;padding:.36em .85em;font:inherit;font-size:calc(12px*var(--ui,1));color:var(--tenue,#bfae90);cursor:pointer}
#parola .coppia button+button{border-left:1px solid var(--filo,rgb(226 184 102 / .26))}
#parola .coppia button:hover{color:var(--carta,#f1e6cf)}
#parola .coppia button[aria-pressed="true"]{background:rgb(226 184 102 / .16);color:var(--oro,#e2b866)}
#parola textarea{display:block;width:100%;box-sizing:border-box;min-height:4.8em;resize:vertical;margin:0;padding:.6em .7em;border-radius:9px;
  border:1px solid var(--filo,rgb(226 184 102 / .26));background:rgb(255 255 255 / .04);color:var(--carta,#f1e6cf);font:inherit}
#parola textarea::placeholder{color:var(--fioco,#8d7e67)}
#parola textarea:focus{outline:none;border-color:var(--oro,#e2b866)}
#parola .chi{margin:calc(8px*var(--ui,1)) 0 0;font-size:calc(11px*var(--ui,1));color:var(--fioco,#8d7e67)}
#parola .riga{display:flex;align-items:center;gap:14px;margin-top:calc(12px*var(--ui,1));min-height:2em}
#parola .manda{border:1px solid var(--oro,#e2b866);background:rgb(226 184 102 / .14);color:var(--oro,#e2b866);border-radius:999px;padding:.42em 1.25em;font:inherit;cursor:pointer}
#parola .manda:hover{background:rgb(226 184 102 / .26)}
#parola .manda[disabled]{opacity:.5;cursor:default}
#parola .no{background:none;border:0;padding:0;font:inherit;font-size:calc(12px*var(--ui,1));color:var(--fioco,#8d7e67);cursor:pointer;text-decoration:underline}
#parola .msg{font-size:calc(12px*var(--ui,1));color:var(--tenue,#bfae90)}
#parola .detto{margin:0;color:var(--oro,#e2b866);font-family:var(--f-titolo,Georgia,serif);font-size:calc(17px*var(--ui,1))}
@media (max-width:640px){#parola-btn span{display:none}#parola{left:12px;right:12px;width:auto;transform:none;bottom:84px}}
`;
  const taglia = (s, k) => {    // il server tiene 4000 byte per riga: la parola resta sotto, contando i caratteri veri
    let a = Array.from(String(s || "")); try { const te = new TextEncoder(); while (a.length && te.encode(a.join("")).length > k) a = a.slice(0, -20); } catch (e) { a = a.slice(0, 900); }
    return a.join("");
  };
  function mandaParola(d) {
    if (!puo) return Promise.resolve("locale");
    const v = window.valle || {};
    const f = (k) => { try { const x = typeof v[k] === "function" ? v[k]() : null; return typeof x === "object" ? null : x; } catch (e) { return null; } };
    const dati = { t: taglia(d.t, 3200), tag: d.tag, da: d.da, lang: navigator.language || null, m: f("mese"), g: f("giorno"), o: nGesto,
                   dur: Math.round(performance.now() - t0), prova, bot: navigator.webdriver ? 1 : 0 };
    if (attivo) {
      manda();                          // il nastro fin qui, poi la parola da sola, per sapere se arriva
      segna("parola", dati);
      const e = coda.splice(0, coda.length);
      if (e.length) return spedisciOra(JSON.stringify({ s: S, c: C, v: VERSIONE, e }));
    }
    dati.solo = 1;
    return spedisciOra(JSON.stringify({ s: caso(12), c: null, v: VERSIONE, e: [[0, Math.round(performance.now() - t0), "parola", dati]] }));
  }
  let apriParola = () => {};
  function parola() {
    const testa = document.querySelector("#testa");
    if (!testa || document.querySelector("#parola-btn")) return;
    const el = (tag, tx) => { const x = document.createElement(tag); if (tx != null) x.textContent = tx; return x; };
    const st = el("style", CSS); document.head.appendChild(st);
    const btn = el("button"); btn.id = "parola-btn"; btn.type = "button"; btn.title = L.tit;
    btn.setAttribute("aria-haspopup", "dialog"); btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "parola");
    btn.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 3h11v7.5h-6.2L4.2 13v-2.5H2.5z"/></svg>';
    btn.appendChild(el("span", L.btn));
    const aiuto = testa.querySelector("#aiuto-btn"); testa.insertBefore(btn, aiuto && aiuto.parentNode === testa ? aiuto : null);
    const card = el("div"); card.id = "parola"; card.hidden = true; card.setAttribute("role", "dialog"); card.setAttribute("aria-label", L.h);
    const modulo = el("div"), h = el("h3", L.h), cop = el("div"), sel = [null, null, null];
    cop.className = "coppie";
    L.coppie.forEach((c, i) => {
      const g = el("div"); g.className = "coppia"; g.setAttribute("role", "group");
      c.forEach((tx, j) => {
        const b = el("button", tx); b.type = "button"; b.setAttribute("aria-pressed", "false");
        b.addEventListener("click", () => { sel[i] = sel[i] === j ? null : j; Array.from(g.children).forEach((x, k) => x.setAttribute("aria-pressed", String(sel[i] === k))); msg.textContent = ""; });
        g.appendChild(b);
      });
      cop.appendChild(g);
    });
    const ta = el("textarea"); ta.maxLength = 1000; ta.rows = 3; ta.placeholder = L.ph; ta.setAttribute("aria-label", L.ph);
    const chi = el("p", L.chi); chi.className = "chi";
    const riga = el("div"), mb = el("button", L.manda), nb = el("button", L.no), msg = el("span");
    riga.className = "riga"; mb.type = nb.type = "button"; mb.className = "manda"; nb.className = "no"; msg.className = "msg"; msg.setAttribute("role", "status");
    riga.append(mb, nb, msg); modulo.append(h, cop, ta, chi, riga);
    const detto = el("p"); detto.className = "detto"; detto.hidden = true;
    card.append(modulo, detto); document.body.appendChild(card);
    let aperta = false, da = null, chiudiT = null, solaT = null;
    // (7/12) il foglio che si è aperto da solo si richiude da solo, se in 40 s nessuno lo tocca: finché sta lì, nessuno bussa
    const daSola = () => { clearTimeout(solaT); solaT = setTimeout(() => { if (!aperta) return; if (document.hidden || card.matches(":hover") || card.contains(document.activeElement) || ta.value.trim() || sel.some((x) => x != null)) return daSola(); chiudi("sola"); }, 40000); };
    const pulisci = () => { sel.fill(null); ta.value = ""; msg.textContent = ""; cop.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", "false")); };
    const apri = (perche) => {
      if (aperta) return; aperta = true; da = perche; clearTimeout(chiudiT); clearTimeout(solaT);
      modulo.hidden = false; detto.hidden = true; card.hidden = false; btn.setAttribute("aria-expanded", "true");
      if (!leggi(PV)) scrivi(PV, "vista");
      segna("parola_invito", { da: perche });
      if (perche === "bottone") setTimeout(() => { try { ta.focus({ preventScroll: true }); } catch (e) {} }, 30); else daSola();
    };
    const chiudi = (come) => {
      if (!aperta) return; aperta = false; card.hidden = true; btn.setAttribute("aria-expanded", "false");
      if (come) segna("parola_chiusa", { come, da, scritto: ta.value.trim() ? 1 : 0, tag: sel.filter((x) => x != null).length });
    };
    apriParola = (perche) => apri(perche || "bottone");
    btn.addEventListener("click", (e) => { e.stopPropagation(); if (aperta) chiudi("bottone"); else apri("bottone"); });
    nb.addEventListener("click", () => chiudi("non_ora"));
    card.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.stopPropagation(); chiudi("esc"); } });
    mb.addEventListener("click", () => {
      const t = ta.value.trim(), tag = sel.map((j, i) => (j == null ? null : TAG[i][j])).filter(Boolean);
      if (!t && !tag.length) { msg.textContent = L.vuota; return; }
      mb.disabled = true; msg.textContent = "…";
      mandaParola({ t, tag, da }).then((r) => {
        mb.disabled = false;
        if (r === "no" || r === "locale") { msg.textContent = r === "no" ? L.errore : L.locale; return; }
        scrivi(PV, "data"); detto.textContent = r === "arrivata" ? L.arrivata : L.partita;
        modulo.hidden = true; detto.hidden = false; pulisci();
        chiudiT = setTimeout(() => { aperta = false; card.hidden = true; btn.setAttribute("aria-expanded", "false"); }, 2800);
      });
    });
    // l'invito, una volta per browser: mai a un programma, mai a chi ha scelto «non ricordare», mai sopra un'altra finestra
    if (navigator.webdriver || leggi(NO) === "1" || leggi(PV)) return;
    let vis = 0, invitata = false;
    const libero = () => {
      if (["in-apertura", "in-ripresa", "ud-qui"].some((x) => document.body.classList.contains(x))) return false;      // mai sull'apertura, mai mentre qualcuno della valle parla (g1767)
      const ve = document.querySelector("#velo"); if (ve && !ve.classList.contains("via")) return false;
      return ["#tasti", "#governo", "#sedia"].every((x) => { const y = document.querySelector(x); return !y || y.hidden; });
    };
    const invita = (perche) => {
      if (invitata || aperta || leggi(PV) || leggi(NO) === "1" || !libero()) return false;   // anche un «non ricordare» scelto dopo il caricamento (Sorv. 396ª)
      invitata = true; apri(perche); return true;
    };
    const tic = setInterval(() => {
      if (invitata || leggi(PV)) { clearInterval(tic); return; }
      if (document.visibilityState === "visible") vis += 5000;
      if (vis >= 240000) invita("tempo");
    }, 5000);
    document.addEventListener("mouseout", (e) => { if (!e.relatedTarget && e.clientY <= 2 && vis >= 20000) invita("uscita"); });
  }
  const pronto = () => { try { dillo(); } catch (e) {} try { parola(); } catch (e) {} if (attivo) try { guarda(); } catch (e) {} };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", pronto); else pronto();
  window.valleDiario = { attivo: () => attivo, sessione: S, versione: VERSIONE, manda: () => manda(), parola: (p) => apriParola(p) };
})();
