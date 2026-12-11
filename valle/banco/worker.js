// La valle viva in un Web Worker: Pyodide (CPython in WebAssembly) fa correre valle.py con valle_viva.py, fuori dal
// filo della pagina, così l'animazione non si ferma mentre il mondo pensa. Un modulo: new Worker(url, {type: "module"}).
//
// Messaggi (ognuno con un `id`, la risposta torna con lo stesso id):
//   {cosa: "nuova", seme, variante, leve, motore}   -> {carta, ora, D}  (D ha la forma dei valle_*.json di traccia.py)
//   {cosa: "avanza", giorni, vita}                  -> {giorno, mesi, ev, ora[, vita, opere]}
//   {cosa: "gesto", tipo, arg}                      -> {ok, giorno, leva, ev} oppure {ok: false, errore}
//   {cosa: "foto"}, poi {cosa: "futuro", tipo, arg, mesi}  -> {ok, giorno, L: {luogo: [persone, paga]}, cassa}: la valle
//       della foto `mesi` mesi dopo, con quel gesto (o senza, se manca il tipo). La partita non si muove. (g1767)
//   {cosa: "ora" | "vita" | "rifai" | "partita" | "impronta"}, {cosa: "perche", id}
// `motore` dice dove prendere i due file: {valle: url, viva: url}. Di solito accanto a questo worker; un url che
// finisce in .pyc carica il bytecode invece del sorgente.
const PYODIDE = "https://cdn.jsdelivr.net/npm/pyodide@314.0.8/";
let py = null, VV = null, pronto = null;

async function carica(motore) {
  const { loadPyodide } = await import(PYODIDE + "pyodide.mjs");
  const p = await loadPyodide({ indexURL: PYODIDE });
  const valle = motore?.valle ?? new URL("../valle.py", import.meta.url).href;
  const viva = motore?.viva ?? new URL("valle_viva.py", import.meta.url).href;
  // (D8) le parole degli eventi stanno accanto alla valle, nella stessa forma (sorgente o bytecode)
  const parole = motore?.parole ?? valle.replace(/valle(\.pyc?)$/, "parole$1");
  p.FS.mkdirTree("/valle/viva");
  for (const [url, dove] of [[valle, "/valle/valle"], [parole, "/valle/parole"], [viva, "/valle/viva/valle_viva"]]) {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`non trovo ${url} (${r.status})`);
    const pyc = new URL(url, self.location.href).pathname.endsWith(".pyc");
    const corpo = new Uint8Array(await r.arrayBuffer());
    p.FS.writeFile(dove + (pyc ? ".pyc" : ".py"), corpo);
    if (pyc || dove !== "/valle/valle") continue;
    // (D17) dal sorgente la valle è a pezzi: i sistemi sono quelli che valle.py nomina (il pacco li ha già cuciti dentro)
    const sistemi = [...new TextDecoder().decode(corpo).matchAll(/^from sistemi\.(\w+) import/gm)].map((m) => m[1]);
    if (sistemi.length) p.FS.mkdirTree("/valle/sistemi");
    for (const s of sistemi.length ? ["__init__", ...sistemi] : []) {
      const u = new URL(`sistemi/${s}.py`, new URL(url, self.location.href)), q = await fetch(u);
      if (!q.ok) throw new Error(`non trovo ${u} (${q.status})`);
      p.FS.writeFile(`/valle/sistemi/${s}.py`, new Uint8Array(await q.arrayBuffer()));
    }
  }
  p.runPython("import sys; sys.path[:0] = ['/valle/viva', '/valle']; import valle_viva as VV");
  py = p;
  VV = p.globals.get("VV");
}

const chiedi = (cosa, a = {}) => JSON.parse(VV.chiedi(cosa, JSON.stringify(a)));

self.onmessage = async (e) => {
  const { id, cosa, ...a } = e.data;
  try {
    let r;
    if (cosa === "nuova") {
      const t0 = performance.now();
      pronto ??= carica(a.motore);
      await pronto;
      const t1 = performance.now();
      r = JSON.parse(VV.nuova(a.seme ?? 1, a.variante ?? "A", JSON.stringify(a.leve ?? [])));
      const L = r.carta.luoghi;
      r.D = {
        variante: r.carta.variante, mesi: 0, impronta: null, M: [], tipi: r.carta.tipi, vita: {}, opere: [], partita: null,
        luoghi: Object.fromEntries(Object.entries(L).map(([k, l]) => [k, { n: l.n, x: l.x, y: l.y, terra: l.terra, filone: l.filone }])),
      };
      r.ms = { pyodide: Math.round(t1 - t0), partita: Math.round(performance.now() - t1) };
    } else {
      if (!VV) throw new Error("prima «nuova»: la valle non c'è ancora");
      if (cosa === "avanza") {
        r = chiedi("avanza", { giorni: a.giorni ?? 1 });
        if (a.vita && r.mesi.length) Object.assign(r, chiedi("vita"));
      } else if (cosa === "gesto") r = chiedi("gesto", { tipo: a.tipo, arg: a.arg ?? {} });
      else if (cosa === "perche") r = chiedi("perche", { id: a.id });
      else if (cosa === "prezzo") r = chiedi("prezzo", { tipo: a.tipo, arg: a.arg ?? {}, lingua: a.lingua ?? "it" });
      else if (cosa === "futuro") r = chiedi("futuro", { tipo: a.tipo ?? null, arg: a.arg ?? null, mesi: a.mesi ?? 36 });
      else r = chiedi(cosa);
    }
    self.postMessage({ id, r });
  } catch (err) {
    self.postMessage({ id, errore: String(err?.message ?? err) });
  }
};
