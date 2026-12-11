// L'udienza: dopo l'apertura, ogni tanto qualcuno della valle bussa (mano dell'udienza, 7/12).
//
// Chi viene dice una cosa vera di quel mese, letta nel motore, e a volte chiede qualcosa. Si risponde, si promette, si dice
// di no, o lo si lascia lì. Il gioco se lo ricorda: passato il tempo torna, e racconta com'è andata. Accanto c'è «l'altra
// valle»: un secondo motore rifà la stessa partita con la risposta contraria e arriva allo stesso mese. Per questo chi
// gioca non ha mai un merito che non ha.
//
// Parla con la pagina solo attraverso window.valle, dopo «valle-pronta». ?udienza=1 sempre, ?udienza=0 mai; un browser
// guidato da un programma non la vede se non la chiede. Le richieste sono pesate una per una in
// gioco/corsia/udienza/ (pesa*.txt, pesa_casi.py, riapre.py): qui c'è solo ciò che cambia davvero la valle.
(() => {
"use strict";
const q = new URLSearchParams(location.search);
if (q.get("udienza") === "0") return;
if (q.get("udienza") !== "1" && (navigator.webdriver || ["mese", "apri", "corri", "mondo"].some((k) => q.has(k)))) return;
const IT = (q.get("lang") || navigator.language || "it").toLowerCase().startsWith("it");
const FRETTA = Math.max(1, +q.get("fretta") || 1);      // solo per le prove: accorcia le attese vere
const t = (it, en) => IT ? it : en, QA = t("«", "“"), QC = t("»", "”");
const num = (n) => Math.round(n).toLocaleString(IT ? "it-IT" : "en-US", {useGrouping:"always"});
const soldi = (n) => { const m = (n / 1e6).toLocaleString(IT ? "it-IT" : "en-US", {maximumFractionDigits:1});       // come li scrive la pagina
  return n < 995000 ? t(`${num(n)} $`, `$${num(n)}`) : t(`${m} mln $`, `$${m}m`); };
const attesa = (ms) => new Promise((r) => setTimeout(r, ms));
const calma = matchMedia("(prefers-reduced-motion: reduce)").matches;

let V = null;
const D = () => V.dati(), ora = () => V.mese() - 1;                       // il mese che si vede, da zero
const di = (id, i = ora()) => { const M = D().M[Math.max(0, Math.min(i, D().M.length - 1))]; return (M && M.L[id]) || {g:0, p:0, c:{}}; };
const adesso = (id) => V.quanti ? Math.round(V.quanti(id)) : di(id).g;       // il numero che la carta mostra in questo momento
const ne = (id, tipo, i) => (di(id, i).c || {})[tipo] || 0;
const nome = (id) => { const l = V.luogo(id); return l ? l.nome : id; };
const km = (a, b) => { const A = V.carta().luoghi[a], B = V.carta().luoghi[b], x = A.x - B.x, y = A.y - B.y; return Math.max(1, Math.round(Math.sqrt(x * x + y * y))); };
const rotaie = (a, b) => km(a, b) * V.carta().ferrovia_km;
const massimo = (id, da) => { let m = 0; for (let i = Math.max(0, da); i <= ora(); i++) m = Math.max(m, di(id, i).g); return m; };
// quanti sono andati da un luogo a un altro negli ultimi dodici mesi
const partiti = (a, b) => { let n = 0; for (let i = Math.max(0, ora() - 11); i <= ora(); i++) for (const [x, y, k] of (D().M[i] || {}).mig || []) if (x === a && (!b || y === b)) n += k; return n; };
const treno = (a, b) => ((D().M[ora()] || {}).T || []).some((x) => x.mo === "ferrovia" && (x.a === a || x.b === a) && (!b || x.a === b || x.b === b));

// ------------------------------------------------------------------ chi viene
const GENTE = {
  nives:  {n:"Nives",  l:"oasi",     f:1, che:["ha un podere a Oasi", "has a farm at Oasi"]},
  bruno:  {n:"Bruno",  l:"colle",    f:0, che:["scava a Colle Ferro", "digs at Colle Ferro"]},
  ettore: {n:"Ettore", l:"gualdo",   f:0, che:["ha un podere a Gualdo", "has a farm at Gualdo"]},
  irma:   {n:"Irma",   l:"capitale", f:1, che:["fa il pane nella Capitale", "bakes bread in the Capital"]},
  ada:    {n:"Ada",    l:"soglia",   f:1, che:["ha una bottega a Soglia", "keeps a shop at Soglia"]},
  piero:  {n:"Piero",  l:"altofiume", f:0, che:["ha un podere ad Altofiume", "has a farm at Altofiume"]},
  lisa:   {n:"Lisa",   l:"mezzavalle", f:1, che:["fa la maestra a Mezzavalle", "teaches school at Mezzavalle"]},
};
// la loro figura sta in gente.webp, una cella per uno in quest'ordine (la cuoce gioco/disegno/gente.py). Se non arriva, la scheda resta senza.
// Il numero è quanto vuoto c'è a destra nella cella: così ognuno tocca il bordo della scheda e nessuno copre le parole.
const VOLTI = {nives: .015, bruno: .069, ettore: .027, irma: .009, ada: .019, piero: .01, lisa: .063, vuota: .055};      // vuota: Irma col cesto vuoto, quando in città manca il pane
const figura = (chi, come) => `<i class="ud-gente ${come}" style="--k:${Object.keys(VOLTI).indexOf(chi)};--d:${VOLTI[chi]}" aria-hidden="true"></i>`;
const ferrovia = (a, b) => ["ferrovia", {a, b, mesi:18}];
const grano = (giorni) => ["divieto", {bene:"grano", verso:"import", giorni}];      // zero giorni: il divieto che c'è finisce oggi
const suGrano = ([, k, a]) => k === "divieto" && a.bene === "grano" && a.verso === "import";
const meseDi = (g) => Math.max(0, Math.floor(g / V.carta().mese) - 1);
// il divieto sul grano in vigore adesso, se c'è
const chiuso = (reg) => { const d = reg.filter(suGrano).pop(); return d && d[2].giorni && V.giorno() < d[0] + d[2].giorni ? d : null; };
const estremo = (id, da, f, cosa = (x) => x.g) => { let m = cosa(di(id, da)); for (let i = Math.max(0, da); i <= ora(); i++) m = f(m, cosa(di(id, i))); return m; };
const aperti = (tipo) => (x) => (x.c || {})[tipo] || 0;
// quanto c'era in cassa, mese per mese da quando la pagina è aperta: i mesi salvati non lo dicono
const casse = {}, unAnnoFa = (i) => { for (let k = i - 12; k > i - 18; k--) if (casse[k] != null) return casse[k]; return null; };

// ------------------------------------------------------------------ cosa dicono
// Ogni caso: chi; quando(i, reg) -> quanto pesa adesso (0: non viene); apre: la frase che si legge da lontano; dice: il
// resto; scelte: cosa può rispondere chi gioca; ritorni: dopo quanti mesi torna; torna(f, o): com'è andata, dai fatti, con
// o = lo stesso luogo nell'altra valle (null se l'altro motore non c'è). Chi è `urgente` non aspetta il suo turno e non bussa.
// salta(f): quel ritorno non si racconta. daPannello:false: il gesto fatto dal governo non apre il filo.
const CASI = {
  oasi: {
    chi:"nives",
    quando(i, reg){
      if (i < 12 || reg.some((r) => tocca(r, "oasi")) || di("oasi").g < 60) return 0;
      const p = di("oasi", i - 12).g; return di("oasi").g < p * 0.96 ? 1 + (p - di("oasi").g) / p * 6 : 0;
    },
    apre: () => t(`A Oasi siamo rimasti in ${num(adesso("oasi"))}.`, `There are ${num(adesso("oasi"))} of us left at Oasi.`),
    dice: (i) => [
      t(`Un anno fa eravamo ${num(di("oasi", i - 12).g)}. Da qui a Gualdo sono ${km("oasi", "gualdo")} chilometri di pista, e chi li fa per andarsene non li rifà per tornare.`,
        `A year ago we were ${num(di("oasi", i - 12).g)}. It's ${km("oasi", "gualdo")} kilometres of dirt track to Gualdo, and whoever takes it to leave doesn't take it back.`),
      t("C'è chi vuole i binari e chi vuole un'officina. Io ho un podere, e non vorrei restare l'ultima.",
        "Some want the railway, some want a factory. I have a farm, and I don't want to be the last one here.")],
    scelte: () => [
      {k:"binari", d:t("Vi porto i binari.", "I'll bring the railway."), costo:rotaie("oasi", "gualdo"), gesto:ferrovia("oasi", "gualdo"), r:t("Allora torno a dirlo. Non ci crederanno.", "Then I'll go and tell them. They won't believe it.")},
      {k:"officina", d:t("Vi apro un'officina.", "I'll open a factory."), costo:400000, subito:true, gesto:["impresa", {tipo:"officina", luogo:"oasi"}], r:t("Una basta. Grazie.", "One is enough. Thank you.")},
      {k:"prometto", r:t("Cinque anni. Me lo segno.", "Five years. I'll hold you to it.")},
      {k:"no", r:t("Lo immaginavo.", "I thought so.")}],
    no: ferrovia("oasi", "gualdo"), ritorni:[34, 120], luoghi:["oasi"],
    torna(f, o){
      const g = adesso("oasi"), g0 = f.foto.oasi.g, alto = massimo("oasi", f.m), p0 = (f.foto.oasi.c || {}).podere || 0, p = ne("oasi", "podere"), out = [];
      let apre;
      if (f.k === "binari"){
        apre = g > g0 * 1.15 ? t(`Eravamo ${num(g0)}. Adesso siamo ${num(g)}.`, `We were ${num(g0)}. Now we are ${num(g)}.`) : t(`Il treno c'è. Noi siamo ${num(g)}.`, `The train is there. There are ${num(g)} of us.`);
        if (alto > g * 1.25) out.push(t(`Col cantiere siamo arrivati a ${num(alto)}. Finiti i binari, in tanti sono ripartiti. Col treno si fa prima.`, `While they were building we got to ${num(alto)}. When the tracks were done, many left. It's quicker by train.`));
        if (p0 && p < p0) out.push(p ? t(`Dei ${p0} poderi ${p === 1 ? "ne resta uno" : "ne restano " + p}. Con le paghe del cantiere non veniva più nessuno a zappare.`, `Of the ${p0} farms, ${p === 1 ? "one is" : p + " are"} left. With what the railway paid, nobody came to hoe any more.`)
          : t("I poderi hanno chiuso tutti, anche il mio. Con le paghe del cantiere non veniva più nessuno a zappare.", "The farms have all closed, mine too. With what the railway paid, nobody came to hoe any more."));
      } else if (f.k === "officina"){
        const of = ne("oasi", "officina"), nata = Math.max(...Array.from({length:ora() - f.m + 1}, (_, j) => ne("oasi", "officina", f.m + j))) > 0;
        apre = !nata ? t("L'officina non è mai nata.", "The factory never opened.") : of ? t("L'officina lavora ancora.", "The factory is still running.") : t("L'officina ha chiuso.", "The factory has closed.");
        out.push(t(`Eravamo ${num(g0)}, adesso siamo ${num(g)}.`, `We were ${num(g0)}, now we are ${num(g)}.`));
        if (nata && !of && alto > g * 1.15) out.push(t(`L'anno buono eravamo ${num(alto)}.`, `In the good year we were ${num(alto)}.`));
      } else {
        apre = g < g0 * 0.97 ? t(`Adesso siamo in ${num(g)}.`, `There are ${num(g)} of us now.`) : t(`Siamo ancora ${num(g)}.`, `We are still ${num(g)}.`);
        out.push(g < g0 * 0.97 ? t(`Quando sono venuta da te eravamo ${num(g0)}. Non chiedo niente. Volevo dirtelo.`, `When I came to see you we were ${num(g0)}. I'm not asking for anything. I wanted you to know.`) : t("Ce la siamo cavata da soli.", "We managed on our own."));
      }
      return {apre, dice:out, ombra:o && duePaesi("oasi", g, o.oasi.g, f)};
    },
  },
  ferro: {
    chi:"bruno",
    // i suoi binari sono il gesto che sposta di più la valle: viene per primo, se l'apertura non li ha appena offerti
    quando: (i, reg) => i < 12 || di("colle").g < 800 || reg.some((r) => tocca(r, "colle")) || ne("colle", "miniera") < 4 ? 0 : prima && vistaApertura ? 1 : 3,
    apre: () => t("Il ferro c'è. Portarlo al mare costa troppo.", "The iron is there. Getting it to the sea costs too much."),
    dice: () => [
      t(`Abbiamo ${ne("colle", "miniera")} miniere, e tutto scende coi camion fino al fiume. Coi binari fino a Porto il viaggio costerebbe un terzo.`,
        `We have ${ne("colle", "miniera")} mines, and it all goes down to the river by truck. With a railway to Porto the trip would cost a third.`),
      t("Si scaverebbe il doppio, e verrebbe gente da tutta la valle.", "We'd dig twice as much, and people would come from all over the valley.")],
    scelte: () => [
      {k:"binari", d:t("Avrai i binari.", "You'll have your railway."), costo:rotaie("colle", "porto"), gesto:ferrovia("colle", "porto"), r:t("Lo dico giù al pozzo.", "I'll tell them down the shaft.")},
      {k:"prometto", r:t("Cinque anni. Il ferro non scappa.", "Five years. The iron isn't going anywhere.")},
      {k:"no", r:t("Allora si va avanti coi camion.", "Then we stick with the trucks.")}],
    no: ferrovia("colle", "porto"), ritorni:[44, 118], luoghi:["colle"],
    torna(f, o){
      const m0 = (f.foto.colle.c || {}).miniera || 0, m = ne("colle", "miniera"), g0 = f.foto.colle.g, g = adesso("colle"), alto = massimo("colle", f.m), out = [];
      let apre;
      if (f.k === "binari"){
        if (m > m0 * 1.2){ apre = t(`Avevamo ${m0} miniere. Adesso sono ${m}.`, `We had ${m0} mines. Now there are ${m}.`);
          out.push(t(`Eravamo ${num(g0)}, siamo ${num(g)}. Vengono da tutta la valle.`, `We were ${num(g0)}, we are ${num(g)}. They come from all over the valley.`)); }
        else if (m < m0 * 0.8){
          let mm = m0; for (let j = f.m; j <= ora(); j++) mm = Math.max(mm, ne("colle", "miniera", j));
          const resta = m ? m === 1 ? t("Resta una miniera", "One mine is left") : t(`Restano ${m} miniere`, `${m} mines are left`) : t("Le miniere sono tutte chiuse", "The mines are all closed");
          if (mm >= m0 * 1.5 && m <= mm * 0.2){ apre = t("Il ferro buono è finito.", "The good iron is gone.");
            out.push(t(`Abbiamo scavato in fretta. Eravamo arrivati a ${mm} miniere e ${num(alto)} persone. ${resta}, e siamo ${num(g)}.`, `We dug fast. We got up to ${mm} mines and ${num(alto)} people. ${resta}, and there are ${num(g)} of us.`)); }
          else { apre = t("Le miniere chiudono.", "The mines are closing."); out.push(t(`Erano ${m0}. ${resta}. Eravamo ${num(g0)}, siamo ${num(g)}.`, `There were ${m0}. ${resta}. We were ${num(g0)}, we are ${num(g)}.`)); } }
        else { apre = t(`Il treno c'è, e le miniere sono ${m}.`, `The train is there, and there are ${m} mines.`); out.push(t(`Eravamo ${num(g0)}, siamo ${num(g)}.`, `We were ${num(g0)}, we are ${num(g)}.`)); }
      } else {
        const poi = f.fatti > 0 && m >= m0;
        apre = m >= m0 ? t(`Le miniere sono ${poi ? "ancora" : "sempre"} ${m}.`, `There are still ${m} mines.`) : t(`Le miniere erano ${m0}. Ne restano ${m}.`, `There were ${m0} mines. ${m} are left.`);
        out.push(t(`Eravamo ${num(g0)}, siamo ${num(g)}. Si scava piano, ${poi ? "e il ferro c'è ancora" : "coi camion"}.`, `We were ${num(g0)}, we are ${num(g)}. We dig slowly, ${poi ? "and there is still iron" : "with the trucks"}.`));
      }
      let om = null;
      if (o){ const mo = (o.colle.c || {}).miniera || 0, go = o.colle.g;
        om = simili(m, mo) && simili(g, go) ? uguale(f) : `${se(f)} ${t(`a Colle Ferro ci sarebbero ${mo === 1 ? "una miniera" : mo ? mo + " miniere" : "solo miniere chiuse"} e ${num(go)} persone.`, `Colle Ferro would have ${mo === 1 ? "one mine" : mo ? mo + " mines" : "only closed mines"} and ${num(go)} people today.`)}`; }
      return {apre, dice:out, ombra:om};
    },
    salta: (f) => f.fatti > 0 && visti.finito && visti.finito.detto,       // la fine del ferro l'ha già detta
  },
  // ---- il grano di fuori: 24 prove in gioco/corsia/udienza/. Un anno di porto chiuso costa da undici a diciannovemila
  // persone alla valle, e a Gualdo, che lo chiede, il 14-19% della gente
  grano: {
    chi:"ettore", con:"irma",
    quando(i, reg){ if (i < 20 || reg.some(suGrano)) return 0; const p = ne("gualdo", "podere", i - 12) - ne("gualdo", "podere"); return p >= 2 ? 1 + p / 8 : 0; },
    apre(i){ const p = ne("gualdo", "podere", i - 12) - ne("gualdo", "podere");
      return p > 1 ? t(`In un anno Gualdo ha perso ${p} poderi.`, `Gualdo has lost ${p} farms in a year.`) : t("A Gualdo si chiude un podere dopo l'altro.", "At Gualdo one farm closes after another."); },
    dice: () => [t("Il grano che arriva con le navi costa meno del mio.", "The grain that comes by ship is cheaper than mine."),
      t("Chiudi il porto al grano di fuori. Un anno solo.", "Close the port to foreign grain. Just for a year.")],
    ribatte: () => t("Le navi portano il pane che ci manca. Se le fermi, in città si muore di fame.", "Those ships bring the bread we're short of. Stop them, and people in the city will starve."),
    scelte: () => [
      {k:"chiudo", d:t("Chiudo il porto al grano, per un anno.", "I'll close the port to grain for a year."), gesto:grano(360), r:t("Grazie. Vado a dirlo a casa.", "Thank you. I'll go and tell them at home."), dopo:t("Irma esce senza salutare.", "Irma leaves without a word.")},
      {k:"no", d:t("Il porto resta aperto.", "The port stays open."), r:t("Allora so già come va a finire.", "Then I know how this ends.")}],
    no: grano(360), ritorni:[24, 66], luoghi:["gualdo", "capitale"],
    torna(f, o){
      const P0 = aperti("podere")(f.foto.gualdo), P = ne("gualdo", "podere"), C0 = f.foto.capitale.g, C = adesso("capitale"), poderi = P === P0 ? t(`A Gualdo i poderi sono ancora ${P}.`, `Gualdo still has ${P} farms.`) : t(`I poderi di Gualdo erano ${P0}. Adesso sono ${P}.`, `There were ${P0} farms at Gualdo. Now there are ${P}.`);
      if (f.k === "no"){
        const w = di("gualdo").p / Math.max(1, f.foto.gualdo.p);
        let ombra = null; if (o){ const d = C - o.capitale.g; ombra = `${t("Se quell'anno avessi chiuso il porto, oggi", "Had you closed the port that year,")} ${simili(C, o.capitale.g) && Math.abs(d) < 400 ? t("sarebbe quasi uguale.", "today would be almost the same.") : t(`nella Capitale ci sarebbero ${num(Math.abs(d))} persone in ${d > 0 ? "meno" : "più"}.`, `there would be ${num(Math.abs(d))} ${d > 0 ? "fewer" : "more"} people in the Capital today.`)}`; }
        return {chi:"ettore", apre:poderi, ombra, dice:[f.fatti ? t("Continuo a seminare. È quello che so fare.", "I keep sowing. It's what I know how to do.") : w < 0.97 ? t("E chi lavora la terra prende meno di allora.", "And whoever works the land earns less than before.") : w > 1.05 ? t("Chi è rimasto guadagna un po' di più.", "Whoever stayed earns a little more.") : t("La paga è quella, più o meno.", "The pay is about the same.")]};
      }
      const r = V.gesti().find((y) => y[0] >= f.giorno && stesso(y, f.gesto)), fine = f.giorno + (r ? r[2].giorni : 360), riaperto = V.gesti().some((y) => suGrano(y) && !y[2].giorni && y[0] >= f.giorno && y[0] < fine);
      const basso = estremo("capitale", f.m, Math.min), fame = basso < C0 * 0.985, mai = t("Se non l'avessi mai chiuso, oggi", "Had you never closed it,");
      if (!f.fatti){
        let ombra = null; if (o){ const d = o.capitale.g - C; ombra = `${mai} ${Math.abs(d) < 400 ? t("sarebbe quasi uguale.", "today would be almost the same.") : t(`nella Capitale ci sarebbero ${num(Math.abs(d))} persone in ${d > 0 ? "più" : "meno"}.`, `there would be ${num(Math.abs(d))} ${d > 0 ? "more" : "fewer"} people in the Capital today.`)}`; }
        return {chi:"irma", mani:fame && "vuota", ombra, apre:!fame ? t("In città il pane è bastato.", "The bread held out in the city.") : riaperto ? t("Hai riaperto il porto. Per tanti era tardi.", "You opened the port. For many it was too late.") : t("Quell'anno in città il pane non c'era.", "That year there was no bread in the city."),
          dice:[fame ? t(`Eravamo ${num(C0)}, siamo scesi a ${num(basso)}. Io li conoscevo, quelli che facevano la fila.`, `We were ${num(C0)}, and we went down to ${num(basso)}. I knew the people in that queue.`) : t(`Eravamo ${num(C0)}, siamo ${num(C)}.`, `We were ${num(C0)}, we are ${num(C)}.`)]};
      }
      const alti = estremo("gualdo", f.m, Math.max, aperti("podere"));
      return {chi:"ettore", apre:alti > Math.max(P0, P) + 1 ? t(`Eravamo arrivati a ${alti} poderi. Adesso sono ${P}.`, `We got up to ${alti} farms. Now there are ${P}.`) : poderi,
        dice:[fame ? t("Quell'anno la fame è arrivata anche da noi.", "That year the hunger reached us too.") + (f.sua ? "" : t(" L'avevo chiesto io.", " And I was the one who asked.")) : t("Un anno di porto chiuso non ci ha cambiato la vita.", "A year with the port closed didn't change our lives.")],
        ombra:o && (simili(adesso("gualdo"), o.gualdo.g) && Math.abs(o.capitale.g - C) < 400 ? `${mai} ${t("sarebbe quasi uguale.", "today would be almost the same.")}` : `${mai} ${t(`a Gualdo sarebbero ${num(o.gualdo.g)} invece di ${num(adesso("gualdo"))}, e nella Capitale ${num(o.capitale.g)} invece di ${num(C)}.`, `Gualdo would have ${num(o.gualdo.g)} people today instead of ${num(adesso("gualdo"))}, and the Capital ${num(o.capitale.g)} instead of ${num(C)}.`)}`)};
    },
  },
  // la fame arriva dopo due mesi o dopo sei, secondo i granai: Irma viene quando la gente comincia a mancare, anche se il porto
  // l'ha chiuso il governo e non Ettore. Riaprire subito salva dai quattro ai cinquemila (riapre.py)
  fame: {
    chi:"irma", mani:"vuota", urgente:true, daPannello:false,
    allora(d){ const f = fili.find((y) => y.caso === "grano" && y.k === "chiudo" && Math.abs(y.m - meseDi(d[0])) < 3); return f ? f.foto.capitale.g : di("capitale", meseDi(d[0])).g; },      // lo stesso numero che dirà quando torna
    quando(i, reg, v){ const d = chiuso(reg); if (!d || v && v.m >= meseDi(d[0])) return 0; return adesso("capitale") < this.allora(d) * 0.985 ? 1 : 0; },
    apre: () => t("In città si muore di fame.", "People are starving in the city."),
    dice(){ const d = chiuso(V.gesti()); return [d ? t(`Quando hai chiuso il porto eravamo ${num(this.allora(d))}. Adesso siamo ${num(adesso("capitale"))}.`, `When you closed the port we were ${num(this.allora(d))}. Now we are ${num(adesso("capitale"))}.`) : t(`Siamo rimasti in ${num(adesso("capitale"))}.`, `There are ${num(adesso("capitale"))} of us left.`), t("Riaprilo.", "Open it.")]; },
    scelte: () => [
      {k:"riapro", d:t("Riapro il porto.", "I'll open the port."), gesto:grano(0), r:t("Oggi. Non domani.", "Today. Not tomorrow.")},
      {k:"resta", d:t("Il porto resta chiuso.", "The port stays closed."), r:t("Allora vieni tu a dirglielo.", "Then you come and tell them.")}],
  },
  // ---- Soglia: il treno del ferro la svuota, e quando il ferro finisce la riempie. Ada non chiede niente
  vanno: {
    chi:"ada",
    quando(i){ const n = partiti("soglia", "colle"); return i > 24 && treno("colle") && n >= 50 && di("soglia").g < di("soglia", i - 12).g * 0.975 ? 1 + n / 200 : 0; },
    apre: () => t("Vanno tutti alla miniera.", "They're all going to the mine."),
    dice: () => [t(`In un anno da Soglia sono partiti in ${num(partiti("soglia", "colle"))} per Colle Ferro. Qui siamo rimasti in ${num(adesso("soglia"))}.`, `In one year ${num(partiti("soglia", "colle"))} people left Soglia for Colle Ferro. There are ${num(adesso("soglia"))} of us left.`),
      t("Non ti chiedo niente. Del treno parlano tutti, di noi nessuno.", "I'm not asking for anything. Everyone talks about the train. No one talks about us.")],
    scelte: () => [{k:"sentita", d:t("Ti ho sentita.", "I hear you."), r:t("Bene.", "Good.")}],
  },
  tornano: {
    chi:"ada",
    quando(i){ return i > 36 && partiti("colle", "soglia") >= 100 && di("soglia").g > di("soglia", i - 12).g * 1.03 ? 2 : 0; },
    apre: () => t("Stanno tornando.", "They're coming back."),
    dice: () => [t(`In un anno da Colle Ferro sono scesi in ${num(partiti("colle", "soglia"))}. Adesso a Soglia siamo in ${num(adesso("soglia"))}.`, `In one year ${num(partiti("colle", "soglia"))} people came down from Colle Ferro. There are ${num(adesso("soglia"))} of us at Soglia now.`),
      t("Il ferro finisce. La terra era ancora qui.", "Iron runs out. The land was still here.")],
    scelte: () => [{k:"bene", d:t("Mi fa piacere.", "I'm glad."), r:t("Anche a me.", "So am I.")}],
  },
  // ---- due paesi, gli stessi soldi: Altofiume cresce col cantiere e poi cala, Mezzavalle cresce meno e resta
  binari2: {
    chi:"piero", con:"lisa",
    quando(i, reg){ const c = V.cassa(); return i < 12 || !c || reg.some((r) => tocca(r, "altofiume") || tocca(r, "mezzavalle")) || c.saldo < rotaie("mezzavalle", "capitale") * 1.1 || partiti("altofiume", "capitale") < 40 ? 0 : 1.5; },
    apre: () => t(`In un anno ${num(partiti("altofiume", "capitale"))} persone hanno lasciato Altofiume per la Capitale.`, `In one year ${num(partiti("altofiume", "capitale"))} people left Altofiume for the Capital.`),
    dice: () => [t("Portaci il treno. Se la città è vicina, magari qualcuno resta.", "Bring us the train. If the city is close, maybe some will stay.")],
    ribatte(i){ const a = di("mezzavalle", i - 12).g, b = adesso("mezzavalle"), c = V.cassa();
      return (b < a * 0.995 ? t(`Anche da Mezzavalle se ne vanno. Eravamo ${num(a)}, siamo ${num(b)}.`, `They're leaving Mezzavalle too. We were ${num(a)}, we are ${num(b)}.`) : t(`Anche da Mezzavalle: in un anno sono partiti in ${num(partiti("mezzavalle", "capitale"))}.`, `Mezzavalle too: ${num(partiti("mezzavalle", "capitale"))} left in one year.`))
        + (c && c.saldo < rotaie("mezzavalle", "capitale") + rotaie("altofiume", "capitale") ? t(" E i soldi per due ferrovie non li hai.", " And you don't have the money for two railways.") : ""); },
    scelte: () => [
      {k:"alto", d:t("Il treno va ad Altofiume.", "The train goes to Altofiume."), costo:rotaie("altofiume", "capitale"), gesto:ferrovia("altofiume", "capitale"), r:t("Grazie. Non te ne pentirai.", "Thank you. You won't regret it."), dopo:t("Lisa prende il cappello e se ne va.", "Lisa picks up her hat and goes.")},
      {k:"mezza", d:t("Il treno va a Mezzavalle.", "The train goes to Mezzavalle."), costo:rotaie("mezzavalle", "capitale"), gesto:ferrovia("mezzavalle", "capitale"), voce:"lisa", r:t("Lo dico ai ragazzi.", "I'll tell the children."), dopo:t("Piero non dice niente.", "Piero says nothing.")},
      {k:"no", d:t("A nessuno dei due.", "Neither of you."), r:t("Allora almeno siamo pari.", "Then at least we're even.")}],
    no: ferrovia("mezzavalle", "capitale"), ritorni:[32, 74], luoghi:["altofiume", "mezzavalle"],
    torna(f, o){
      const id = f.k === "alto" ? "altofiume" : "mezzavalle", chi = f.k === "alto" ? "piero" : "lisa", g0 = f.foto[id].g, g = adesso(id), alto = massimo(id, f.m), ombra = o && duePaesi(id, g, o[id].g, f);
      if (f.k === "no") return {chi, ombra, apre:t(`A Mezzavalle siamo in ${num(g)}.`, `There are ${num(g)} of us at Mezzavalle.`), dice:[t(`Eravamo ${num(g0)}. Ad Altofiume erano ${num(f.foto.altofiume.g)}, adesso sono ${num(adesso("altofiume"))}.`, `We were ${num(g0)}. Altofiume had ${num(f.foto.altofiume.g)} people, and now it has ${num(adesso("altofiume"))}.`), ...(f.fatti ? [t("Quando scendo in città ritrovo i miei alunni.", "When I go down to the city I meet my old pupils.")] : [])]};
      if (alto > g * 1.15 && g < g0 * 0.97) return {chi, ombra, apre:t("Il treno c'è. Lo prendono per andarsene.", "We have the train. They take it to leave."), dice:[t(`Prima del cantiere eravamo ${num(g0)}. Coi lavori siamo arrivati a ${num(alto)}, e adesso siamo ${num(g)}.`, `Before they started building we were ${num(g0)}. With the works we got up to ${num(alto)}, and now we are ${num(g)}.`)]};
      if (g >= g0 * 1.03) return {chi, ombra, apre:t(`Eravamo ${num(g0)}. Adesso siamo ${num(g)}.`, `We were ${num(g0)}. Now we are ${num(g)}.`), dice:[f.k === "alto" ? t("Non me l'aspettavo nemmeno io.", "Even I didn't expect it.") : t("A scuola ho dovuto aggiungere dei banchi.", "I had to add desks at school.")]};
      return {chi, ombra, apre:t(`Il treno passa. Siamo in ${num(g)}.`, `The train comes through. There are ${num(g)} of us.`), dice:[t(`Prima del cantiere eravamo ${num(g0)}.`, `Before they started building we were ${num(g0)}.`)]};
    },
  },
  // ---- il ferro è finito. Il sussidio del ministro è 0,4 della paga: raddoppiarlo tiene la gente due anni (+33/62%), poi la cassa
  // si svuota e le officine non vengono. Dopo sei anni, dal D22, la gente è fra il 17% in meno e il 27% in più secondo la strada (gioco/corsia/udienza/finito.py)
  finito: {
    chi:"bruno", daPannello:false,
    quando(i){
      const c = V.cassa(), m = ne("colle", "miniera"); if (i < 24 || di("colle").g < 3000 || !c || Math.abs(c.sussidio - 0.4) > 0.05 || fili.some((f) => f.caso === "ferro" && f.detta === FINE())) return 0;
      const mm = estremo("colle", 0, Math.max, aperti("miniera")); return mm >= 20 && m <= mm / 2 ? 6 : 0;
    },
    apre: () => FINE(),
    dice(){ const m = ne("colle", "miniera"), mm = estremo("colle", 0, Math.max, aperti("miniera")), c = V.cassa();
      return [t(`Avevamo ${mm} miniere, ${m === 1 ? "ne resta una" : m ? "ne restano " + m : "e hanno chiuso tutte"}. Siamo ancora in ${num(adesso("colle"))}, e qui non c'è altro lavoro.`, `We had ${mm} mines, and ${m === 1 ? "one is left" : m ? m + " are left" : "they have all closed"}. There are still ${num(adesso("colle"))} of us, and there's no other work here.`),
        t("Raddoppia il sussidio, finché troviamo qualcosa.", "Double the dole until we find something.") + (c && c.saldo > 8e6 ? t(" La cassa è piena.", " The treasury is full.") : "")]; },
    scelte: () => [
      {k:"sussidio", d:t("Raddoppio il sussidio.", "I'll double the dole."), nota:t("per tutta la valle", "for the whole valley"), gesto:["bilancio", {sussidio:0.8}], r:t("Lo dico su. Stasera si dorme.", "I'll tell them. Tonight they'll sleep.")},
      {k:"officina", d:t("Vi apro un'officina.", "I'll open a factory."), costo:400000, subito:true, gesto:["impresa", {tipo:"officina", luogo:"colle"}], get r(){ return t(`Una, per ${num(adesso("colle"))} persone.`, `One, for ${num(adesso("colle"))} people.`); }},
      {k:"no", d:t("Cercate lavoro altrove.", "Look for work elsewhere."), r:t("Allora si parte.", "Then we go.")}],
    no: ["bilancio", {sussidio:0.8}], ritorni:[26, 72], luoghi:["colle"],
    torna(f, o){
      const g0 = f.foto.colle.g, g = adesso("colle"), of = ne("colle", "officina"), c = V.cassa() || {}, rimasti = t(`Siamo rimasti in ${num(g)}.`, `There are ${num(g)} of us left.`), eravamo = t(`Eravamo ${num(g0)}.`, `We were ${num(g0)}.`);
      if (f.k === "officina") return {apre:of > 1 ? t(`Adesso le officine sono ${of}.`, `Now there are ${of} factories.`) : of ? t("L'officina lavora ancora.", "The factory is still running.") : t("L'officina ha chiuso.", "The factory has closed."), dice:[t(`Eravamo ${num(g0)}, siamo ${num(g)}.`, `We were ${num(g0)}, we are ${num(g)}.`)], ombra:o && duePaesi("colle", g, o.colle.g, f)};
      const lavoro = of > 2 ? t(`Adesso ci sono ${of} officine.`, `There are ${of} factories now.`) : t("Lavoro non ne è arrivato.", "No work has come."), come = f.detto === "no" ? t("Col sussidio doppio, oggi", "With the dole doubled,") : t("Col sussidio di prima, oggi", "With the old dole,");
      const meglio = o && f.detto !== "no" && o.colle.p > di("colle").p * 1.1, ombra = o && (simili(g, o.colle.g) ? `${come} ${t("sarebbe quasi uguale.", "today would be almost the same.")}` : `${come} ${t(`a Colle Ferro ci sarebbero ${num(o.colle.g)} persone${meglio ? ", e pagate meglio" : ""}.`, `Colle Ferro would have ${num(o.colle.g)} people today${meglio ? ", and better paid" : ""}.`)}`);
      if (f.fatti && g < 1000) return {apre:rimasti, ombra, dice:[f.detto === "no" ? t("Di giorno si sente il vento nelle gallerie.", "In the daytime you can hear the wind in the tunnels.") : (c.sussidio < 0.75 ? "" : c.pagati < 0.97 ? t("Il sussidio doppio c'è ancora, sulla carta. ", "The doubled dole is still there, on paper. ") : t("Il sussidio doppio c'è ancora. ", "The doubled dole is still there. ")) + t("Chi poteva partire è partito.", "Whoever could leave has left.")]};
      if (f.detto === "no") return {apre:rimasti, ombra, dice:[`${eravamo} ${t("Gli altri sono scesi a valle, chi in città e chi a Soglia.", "The others went down the valley, some to the city, some to Soglia.")}`, ...(of > 2 ? [lavoro] : [])]};
      if (c.sussidio < 0.75) return {apre:rimasti, ombra:null, dice:[t("Il sussidio doppio è durato poco.", "The doubled dole didn't last.") + " " + eravamo]};
      const vuota = c.saldo < 1e6, meno = c.pagati < 0.97;
      return {apre:g > g0 * 0.8 ? t(`Siamo ancora in ${num(g)}.`, `There are still ${num(g)} of us.`) : rimasti, ombra,
        dice:[`${g > g0 * 0.8 ? "" : eravamo + " "}${lavoro}${of > 2 ? "" : t(" Si vive di sussidio.", " We live on the dole.")}`, ...(meno ? [t("La cassa dello Stato è vuota, e il sussidio non arriva più intero.", "The treasury is empty, and the dole no longer comes in full.")] : vuota ? [t("E dicono che la cassa dello Stato è vuota.", "And they say the treasury is empty.")] : [])]};
    },
  },
  // ---- lo Stato è all'asciutto: niente tasse, troppe ferrovie insieme, o il sussidio raddoppiato. Il ministro smette prima di pagare i
  // servizi, poi i sussidi. Dal D22 rimettere il 10% basta dopo sei mesi senza tasse, non dopo due anni e mezzo al 5. Col 15, dopo sei anni, le officine sono da due a sei volte di più in quattro strade su cinque; dopo il sussidio doppio no (vuota.py)
  asciutto: {
    chi:"lisa", daPannello:false,
    quando(i){ const c = V.cassa(); return i >= 10 && c && c.copertura != null && c.saldo < 250000 && c.copertura < 0.25 ? 7 : 0; },
    apre: () => t("Lo Stato non paga più la scuola.", "The State has stopped paying for the school."),
    dice(){ const c = V.cassa() || {}, x = c.pagati, s = Math.max(0, Math.round(c.saldo / 1000) * 1000); return [
      (s < 5000 ? t("In cassa non c'è più niente.", "There's nothing left in the treasury.") : t(`In cassa sono rimasti ${soldi(s)}.`, `There's ${soldi(s)} left in the treasury.`))
        + (x < 0.02 ? t(" A chi cerca lavoro non arriva più un soldo.", " People out of work don't get a cent.") : x < 0.6 ? t(` A chi cerca lavoro arriva ${x < 0.4 ? "meno di " : ""}mezzo sussidio.`, ` People out of work get ${x < 0.4 ? "less than " : ""}half their dole.`) : x < 0.95 ? t(" Il sussidio non arriva più intero.", " The dole no longer comes in full.") : ""),
      t("Io ci vado lo stesso, tutte le mattine. Fino a quando, non lo so.", "I still go, every morning. I don't know for how long.")]; },
    scelte(){ const c = V.cassa() || {}, pc = (x) => Math.round(100 * x); return [
      {k:"tassa", se:c.tassa < 0.145, d:t("Alzo la tassa al 15%.", "I'll raise the tax to 15%."), nota:t(`adesso è ${pc(c.tassa) === 8 || pc(c.tassa) === 11 ? "all'" : pc(c.tassa) === 0 ? "a " : "al "}${pc(c.tassa) === 0 ? "zero" : pc(c.tassa) + "%"}`, `it's ${pc(c.tassa)}% now`), gesto:["bilancio", {tassa:0.15}], r:t("Non piacerà a nessuno. Ma la scuola resta aperta.", "Nobody will like it. But the school stays open.")},
      {k:"sussidio", se:c.sussidio > 0.3, d:c.sussidio > 0.5 ? t("Taglio il sussidio.", "I'll cut the dole.") : t("Dimezzo il sussidio.", "I'll halve the dole."), nota:t(`dal ${pc(c.sussidio)}% al 20% della paga`, `from ${pc(c.sussidio)}% to 20% of a wage`), gesto:["bilancio", {sussidio:0.2}], r:t("Allora paga chi non ha lavoro.", "So the ones without work will pay for it.")},
      {k:"no", d:t("Dovrete aspettare.", "You'll have to wait."), r:t("Stiamo già aspettando.", "We already are.")}]; },
    no: ["bilancio", {tassa:0.15}], ritorni:[24, 72], luoghi:["mezzavalle", "capitale"],
    torna(f, o){
      const c = V.cassa() || {}, paga = c.copertura > 0.9, conta = (L) => Object.values(L).reduce((s, x) => s + aperti("officina")(x), 0), tutte = (i) => conta((D().M[Math.max(0, Math.min(i, D().M.length - 1))] || {L:{}}).L);
      const N = tutte(ora()), N0 = tutte(f.m), No = o && conta(o), anni = Math.floor((ora() - f.m) / 12);
      const come = f.detto === "no" ? t("Con la tassa al 15%, oggi", "With the tax at 15%,") : f.k === "tassa" ? t("Con la tassa di prima, oggi", "With the old tax,") : t("Col sussidio di prima, oggi", "With the old dole,");
      const ombra = o && (Math.abs(No - N) <= Math.max(3, 0.1 * Math.max(N, No)) ? `${come} ${t("sarebbe quasi uguale.", "today would be almost the same.")}` : `${come} ${t(`le officine della valle sarebbero ${No} invece di ${N}.`, `the valley would have ${No} factories instead of ${N}.`)}`);
      if (!f.fatti) return paga ? {ombra, apre:t("Lo Stato paga di nuovo la scuola.", "The State is paying for the school again."), dice:[t("Il primo mese non ci credevo.", "The first month I didn't believe it.")]}
        : {ombra, apre:t("La scuola la teniamo aperta noi.", "We keep the school open ourselves."), dice:[t(`Sono ${["due", "due", "due", "tre", "quattro", "cinque"][anni] || anni} anni che lo Stato non ce la fa. I più grandi fanno lezione ai piccoli.`, `It's been ${["two", "two", "two", "three", "four", "five"][anni] || anni} years since the State could manage it. The older ones teach the little ones.`)]};
      const erano = t(`Quando sono venuta da te le officine della valle erano ${N0}. Adesso sono ${N}.`, `When I came to see you the valley had ${N0} factories. Now it has ${N}.`), ancora = paga ? [] : [t("E lo Stato non ce la fa ancora a pagarci.", "And the State still can't manage to pay us.")];
      if (N >= N0 * 1.3) return {ombra, apre:t("I miei alunni lavorano in officina.", "My old pupils work in the factories."), dice:[erano, ...ancora]};
      if (N <= N0 * 0.8) return {ombra, apre:t("Chi esce dalla mia scuola non trova posto.", "The ones who leave my school can't find work."), dice:[erano, ...ancora]};
      return {ombra, apre:paga ? t("La scuola va avanti.", "The school goes on.") : t("La scuola va avanti, non so come.", "The school goes on, I don't know how."), dice:[erano, ...ancora]};
    },
  },
  // ---- la cassa piena. Dal D22 le botteghe vivono di quello che la gente ha da spendere, e i soldi fermi dello Stato si sentono: Irma li vuole
  // in tasca alla gente, Lisa in medici e maestre. Sei anni dopo (piena.py, semi 1 e 2), dove non c'è la ferrovia del ferro: tassa al 5, paga +3,4/+3,1%;
  // servizi al 125%, +292/+282 persone. Sulla strada del ferro, finito il ferro, la tassa al 5 lascia lo Stato a secco (-61 officine): Lisa avvisa se la cassa scende già
  piena: {
    chi:"irma", con:"lisa", daPannello:false,
    quando(i){ const c = V.cassa(); return i >= 60 && c && c.saldo > 12e6 && Math.abs(c.tassa - 0.1) < 0.005 && c.servizi == null && c.copertura > 0.95 ? 1.2 : 0; },
    apre: () => t(`In cassa hai ${soldi(V.cassa().saldo)}.`, `You have ${soldi(V.cassa().saldo)} in the treasury.`),
    dice: () => [t("Sono soldi nostri. Di ogni dieci che guadagniamo, uno viene a te.", "That's our money. Out of every ten we earn, one goes to you."),
      t("Prendine la metà. La gente compra di più, e io assumo un garzone.", "Take half as much. People will buy more, and I can hire a baker's boy.")],
    ribatte(i){ const p = unAnnoFa(i), mm = estremo("colle", 0, Math.max, aperti("miniera"));
      return p && V.cassa().saldo < p - 3e5 ? t(`Un anno fa ne avevi ${soldi(p)}. Scendono già adesso: se ne prendi la metà, finiscono. Un medico costa meno.`, `A year ago you had ${soldi(p)}. It's going down already. Take half as much and it will run out. A doctor costs less.`)
        : t("Io ci pagherei un medico, e un'altra maestra.", "I'd spend it on a doctor, and another teacher.") + (mm < 20 ? "" : ne("colle", "miniera") > mm / 2 ? t(" E qualcosa lo terrei per quando a Colle finisce il ferro.", " And I'd keep some for when the iron runs out at Colle.") : t(" E qualcosa lo terrei: a Colle in tanti vivono di sussidio.", " And I'd keep some: a lot of people at Colle live on the dole.")); },
    scelte: () => [
      {k:"tassa", d:t("Abbasso la tassa al 5%.", "I'll cut the tax to 5%."), nota:t("allo Stato entra la metà", "the State takes in half as much"), gesto:["bilancio", {tassa:0.05}], r:t("Allora domani metto il cartello.", "Then the sign goes up tomorrow.")},
      {k:"servizi", d:t("Più medici e maestre.", "More doctors and teachers."), nota:t("costano un quarto in più", "they cost a quarter more"), gesto:["bilancio", {servizi:1.25}], voce:"lisa", r:t("Grazie. Comincio dal medico.", "Thank you. I'll start with the doctor."), dopo:t("Irma se ne va a infornare.", "Irma goes back to her oven.")},
      {k:"no", d:t("Li tengo da parte.", "I'll keep it in reserve."), r:t("Da parte per chi?", "In reserve for whom?")}],
    no: ["bilancio", {tassa:0.05}], ritorni:[24, 72], luoghi:["capitale", "mezzavalle"],
    torna(f, o){
      const c = V.cassa() || {}, secco = c.copertura < 0.9, M = D().M, tutti = (L) => Object.values(L).reduce((s, x) => s + x.g, 0), G = tutti(M[Math.min(ora(), M.length - 1)].L), G0 = tutti(M[f.m].L);
      const B = ne("capitale", "bottega"), B0 = aperti("bottega")(f.foto.capitale), p = di("capitale").p, hai = t(`In cassa adesso hai ${soldi(Math.max(0, c.saldo))}.`, `Now you have ${soldi(Math.max(0, c.saldo))} in the treasury.`);
      const botteghe = B === B0 ? t(`In città le botteghe sono ancora ${B}.`, `The city still has ${B} shops.`) : t(`In città le botteghe erano ${B0}. Adesso sono ${B}.`, `The city had ${B0} shops. Now it has ${B}.`);
      const come = f.detto === "no" ? t("Con la tassa al 5%, oggi", "With the tax at 5%,") : f.k === "tassa" ? t("Con la tassa di prima, oggi", "With the old tax,") : t("Coi servizi di prima, oggi", "With the old services,");
      let ombra = null; if (o){
        const g = tutti(o) - G, q = o.capitale.p, paga = Math.abs(q - p) > 0.01 * p && f.k !== "servizi" ? t(`in città una paga sarebbe di ${num(q)} $ l'anno invece di ${num(p)}`, `a wage in the city would be $${num(q)} a year instead of $${num(p)}`) : "", gente = Math.abs(g) >= 60 ? t(`nella valle ci sarebbero ${num(Math.abs(g))} persone in ${g > 0 ? "più" : "meno"}`, `the valley would have ${num(Math.abs(g))} ${g > 0 ? "more" : "fewer"} people`) : "";
        ombra = `${come} ${[paga, gente].filter(Boolean).join(t(", e ", ", and ")) || t("sarebbe quasi uguale", "today would be almost the same")}.`; }
      if (f.detto === "no") return {chi:"irma", ombra, apre:hai, dice:[c.saldo < 5e6 ? t("Meno male che li avevi tenuti.", "Just as well you kept it.") : t("Il garzone non l'ho preso.", "I never hired the boy."), botteghe]};
      if (f.k === "servizi") return {chi:"lisa", ombra, apre:secco ? t("Il medico non lo paghi più.", "You've stopped paying the doctor.") : f.fatti ? t("I bambini che ho visto nascere vengono a scuola.", "The children I saw born are in my school now.") : t("Il medico nuovo è arrivato.", "The new doctor has come."), dice:[t(`Nella valle eravamo ${num(G0)}, siamo ${num(G)}.`, `There were ${num(G0)} of us in the valley, now there are ${num(G)}.`), ...(c.saldo < 5e6 ? [hai] : [])]};
      return {chi:"irma", ombra, apre:secco ? t("Il garzone l'ho mandato via.", "I had to let the boy go.") : f.fatti ? t("Il garzone adesso fa il pane meglio di me.", "The boy bakes better than I do now.") : t("Il garzone l'ho preso.", "I hired the boy."), dice:[botteghe, secco ? t("La cassa è vuota, e chi aspettava il sussidio non compra più.", "The treasury is empty, and people waiting for the dole have stopped buying.") : hai]};
    },
  },
};
const FINE = () => t("Il ferro buono è finito.", "The good iron is gone.");
const tocca = ([, k, a], id) => k === "ferrovia" && (a.a === id || a.b === id) || k === "impresa" && a.tipo === "officina" && a.luogo === id;
const simili = (a, b) => Math.abs(a - b) <= Math.max(6, 0.05 * Math.max(a, b));
const parte = (x) => x > 0.45 ? t("la metà", "half") : x > 0.29 ? t("un terzo", "a third") : x > 0.22 ? t("un quarto", "a quarter") : x > 0.15 ? t("un quinto", "a fifth") : x > 0.08 ? t("un decimo", "a tenth") : t("poco", "a little");
const se = (f) => f.detto === "no" ? t("Coi binari, oggi", "With the railway,") : f.k === "officina" ? t("Senza quell'officina, oggi", "Without that factory,") : t("Senza quei binari, oggi", "Without that railway,");
const uguale = (f) => `${se(f)} ${t("sarebbe quasi uguale.", "today would be almost the same.")}`;
const duePaesi = (id, g, go, f) => simili(g, go) ? uguale(f) : `${se(f)} ${t(`a${/^A/.test(nome(id)) ? "d" : ""} ${nome(id)} ci vivrebbero ${num(go)} persone.`, `${num(go)} people would live at ${nome(id)} today.`)}`;

// ------------------------------------------------------------------ l'altra valle
// La stessa partita, dall'inizio, con la risposta contraria: il registro dei gesti meno quello (se hai detto sì), o con quello
// in più (se hai detto no). Il motore è deterministico, quindi ogni differenza viene da lì.
function apriOmbra(f, reg){
  let W = null, n = 0, fatti = 0, viva = true; const L = []; const attese = new Map();
  const chiudi = () => { viva = false; if (W) W.terminate(); W = null; for (const [, no] of attese.values()) no(new Error("chiusa")); attese.clear(); };
  const chiedi = (cosa, a) => new Promise((si, no) => { const id = ++n; attese.set(id, [si, no]); W.postMessage({id, cosa, ...a}); });
  const leve = f.detto === "no" ? [...reg, [f.giorno, f.gesto[0], completo(f.gesto)]].sort((a, b) => a[0] - b[0]) : reg.filter((r) => r !== f.riga(reg));
  const pacco = V.pacco && V.pacco(), su = (x) => new URL(x, location.href).href;
  W = new Worker(V.lavoratore(), {type:"module", name:"ombra"});
  W.onmessage = (e) => { const p = attese.get(e.data.id); attese.delete(e.data.id); if (p) e.data.errore ? p[1](new Error(e.data.errore)) : p[0](e.data.r); };
  W.onerror = () => chiudi();
  let pronta = chiedi("nuova", {seme:1, variante:"A", leve, motore:pacco ? {valle:su(pacco + "/valle.pyc"), viva:su(pacco + "/valle_viva.pyc")} : undefined});
  // porta l'altra valle fino al mese i compreso, e dice com'è fatta lì
  const fino = (i) => (pronta = pronta.then(async () => {
    while (viva && fatti <= i){ const k = Math.min(12, i + 1 - fatti), r = await chiedi("avanza", {giorni:k * V.carta().mese}); fatti += k; for (const m of r.mesi) L.push(m.L); }
    return viva ? L[i] : null;
  }));
  return {fino, chiudi};
}
const completo = ([k, a]) => k === "ferrovia" ? {...a, km:km(a.a, a.b)} : {...a};
const stesso = ([, k, a], [k2, b]) => k === k2 && (k === "ferrovia" ? [a.a, a.b].sort().join() === [b.a, b.b].sort().join() : k === "impresa" ? a.tipo === b.tipo && a.luogo === b.luogo : k === "divieto" ? a.bene === b.bene && a.verso === b.verso && !a.giorni === !b.giorni : k === "bilancio" ? Object.keys(b).every((v) => a[v] === b[v]) : false);

// ------------------------------------------------------------------ la scena
const CSS = `
#ud-luce,#ud-velo,#ud-bussa,#ud{position:fixed;z-index:8}
#ud-velo{inset:0;pointer-events:none;opacity:0;transition:opacity .9s ease;z-index:7}
#ud-velo.si{opacity:1;pointer-events:auto}
#ud-luce{left:0;top:0;width:260px;height:260px;margin:-130px 0 0 -130px;border-radius:50%;pointer-events:none;opacity:0;transition:opacity .7s ease;mix-blend-mode:soft-light;z-index:7;
  background:radial-gradient(circle,rgb(255 246 205 / 1) 0,rgb(255 226 140 / .75) 34%,rgb(255 214 110 / 0) 70%)}
#ud-luce.si{opacity:1;animation:ud-respira 2.6s ease-in-out infinite}
@keyframes ud-respira{50%{opacity:.62}}
#ud-bussa,#ud{font-family:var(--f-carta,"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif);color:var(--inchiostro,#2a2016);background:var(--grana,none) var(--foglio,#f7ecd1);
  border:1px solid var(--riga,rgb(42 32 22 / .16));border-radius:var(--angolo,3px);box-shadow:var(--ombra,0 1px 2px rgb(60 44 20 / .22),0 8px 24px rgb(60 44 20 / .2))}
#ud-bussa{left:0;top:0;width:max-content;max-width:calc(300px*var(--ui,1));display:flex;align-items:stretch;opacity:0;transform:translateY(8px);transition:opacity .35s ease,transform .45s cubic-bezier(.2,.8,.2,1);pointer-events:none}
#ud-bussa.si{opacity:1;transform:none;pointer-events:auto}
#ud-bussa .apri{all:unset;box-sizing:border-box;cursor:pointer;padding:11px 6px 11px 15px;display:block}
#ud-bussa .apri b{display:block;font-size:calc(var(--t3,18px)*var(--ui,1));line-height:1.25;font-weight:600;text-wrap:balance}
#ud-bussa .apri span{display:block;margin-top:4px;font-size:calc(var(--t1,13px)*var(--ui,1));color:var(--inchiostro2,#6a5840)}
#ud-bussa .apri u{display:inline-block;margin-top:9px;padding:5px 13px 6px;border-radius:999px;background:var(--tegola,#b5482f);color:#fff;text-decoration:none;font-size:calc(var(--t2,15px)*var(--ui,1));line-height:1.2}
#ud-bussa .ud-x{opacity:0;transition:opacity .2s} #ud-bussa:hover .ud-x,#ud-bussa .ud-x:focus-visible{opacity:1}
#ud-bussa:hover{background:var(--foglio2,#f1e6cc)}
#ud-bussa::after{content:"";position:absolute;width:13px;height:13px;background:inherit;border:solid var(--riga,rgb(42 32 22 / .16));border-width:0 1px 1px 0;left:var(--punta,50%);bottom:-7px;margin-left:-7px;transform:rotate(45deg)}
#ud-bussa.sotto::after{bottom:auto;top:-7px;border-width:1px 0 0 1px}
#ud-bussa.lontano::after{display:none}
.ud-x{all:unset;box-sizing:border-box;cursor:pointer;flex:none;width:32px;height:32px;display:grid;place-items:center;font-size:calc(var(--t3,18px)*var(--ui,1));line-height:1;color:var(--inchiostro2,#6a5840)}
.ud-x:hover{color:var(--inchiostro,#2a2016)}
#ud{right:max(28px,7vw);top:50%;width:min(calc(420px*var(--ui,1)),40vw);padding:24px 26px 20px;opacity:0;transform:translate(26px,-50%);transition:opacity .4s ease,transform .55s cubic-bezier(.2,.8,.2,1)}
#ud.si{opacity:1;transform:translate(0,-50%)}
#ud .ud-x{position:absolute;right:8px;top:8px}
#ud .chi{font-size:calc(var(--t2,15px)*var(--ui,1));color:var(--inchiostro2,#6a5840);padding-right:24px}
#ud .chi b{font-size:calc(var(--t3,18px)*var(--ui,1));color:var(--inchiostro,#2a2016);font-weight:600}
#ud h2{margin:12px 0 0;font-size:calc(var(--t4,24px)*var(--ui,1));line-height:1.22;font-weight:600;letter-spacing:-.005em;text-wrap:balance}
#ud p{margin:10px 0 0;font-size:calc(var(--t3,18px)*var(--ui,1));line-height:1.42;text-wrap:pretty}
#ud .altro{margin-top:14px;padding-top:12px;border-top:1px solid var(--riga,rgb(42 32 22 / .16))}
#ud .altro p{margin-top:4px}
#ud .risposte{display:grid;gap:8px;margin-top:20px}
#ud .risposte button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;justify-content:space-between;align-items:baseline;gap:14px;padding:10px 13px;font-size:calc(var(--t3,18px)*var(--ui,1));line-height:1.25;border:1px solid var(--riga,rgb(42 32 22 / .16));border-radius:var(--angolo,3px);background:rgb(255 255 255 / .38);transition:background .15s ease,border-color .15s ease}
#ud .risposte button:hover,#ud .risposte button:focus-visible{background:var(--foglio2,#f1e6cc);border-color:var(--grano,#c28a1e)}
#ud .risposte button small{flex:none;font-size:calc(var(--t1,13px)*var(--ui,1));color:var(--inchiostro2,#6a5840);text-align:right}
#ud .risposte button[disabled]{cursor:default;opacity:.5}
#ud .cassa{margin:12px 0 0;font-size:calc(var(--t1,13px)*var(--ui,1));color:var(--inchiostro2,#6a5840)}
#ud .ombra{margin-top:16px;padding:12px 14px;background:var(--foglio2,#f1e6cc);border-left:3px solid var(--grano,#c28a1e);font-size:calc(var(--t2,15px)*var(--ui,1));line-height:1.42;font-style:italic;min-height:21px;transition:opacity .6s ease}
#ud .ombra.muta{opacity:.45}
#ud .ombra small{display:block;margin-top:6px;font-size:calc(var(--t1,13px)*var(--ui,1));font-style:normal;color:var(--inchiostro2,#6a5840)}
#ud .fine{margin-top:18px;font-size:calc(var(--t3,18px)*var(--ui,1));font-style:italic}
.ud-gente{display:none}
.ud-volti .ud-gente{display:block;pointer-events:none;background:url(gente.webp) no-repeat;background-size:auto var(--h);--w:calc(var(--h)*424/780)}
.ud-volti #ud{--alta:min(calc(390px*var(--ui,1)),30vw)}
.ud-volti #ud .ud-gente{--h:var(--alta);position:absolute;right:calc(100% - var(--alta)*(var(--d) + .045));bottom:calc(var(--alta)*-.06);width:var(--w);height:var(--h);background-position:calc(var(--k)*var(--w)*-1) 0;opacity:0;transform:translate(-18px,10px);transition:opacity .45s ease .18s,transform .7s cubic-bezier(.2,.9,.25,1.12) .18s}
.ud-volti #ud .ud-gente.due{right:calc(100% + var(--alta)*(.385 - var(--d)));bottom:calc(var(--alta)*-.09);transition-delay:.42s}
.ud-volti #ud.si .ud-gente{opacity:1;transform:none}
.ud-volti #ud-bussa{max-width:min(calc(356px*var(--ui,1)),92vw)}
.ud-volti #ud-bussa .ud-gente{pointer-events:auto;cursor:pointer;--h:calc(208px*var(--ui,1));--l:calc(88px*var(--ui,1));flex:none;width:var(--l);margin:calc(-24px*var(--ui,1)) -8px 0 2px;background-position:left calc(var(--k)*var(--w)*-1 - (var(--w) - var(--l))/2) bottom calc(var(--h)*-.3)}
@media (max-height:760px){.ud-volti #ud{--alta:min(calc(322px*var(--ui,1)),30vw)}#ud{padding:18px 22px 16px}#ud h2{font-size:calc(21px*var(--ui,1))}#ud p{font-size:calc(16px*var(--ui,1))}#ud .risposte{margin-top:14px;gap:6px}#ud .risposte button{font-size:calc(16px*var(--ui,1));padding:8px 12px}}
@media (prefers-reduced-motion:reduce){#ud-luce.si{animation:none}#ud,#ud-bussa,#ud-velo,.ud-volti #ud .ud-gente{transition-duration:.01s}}
body.in-apertura #ud-bussa,body.in-apertura #ud{display:none}
body.ud-qui #invito{visibility:hidden}
`;
const el = (tag, id, html) => { const e = document.createElement(tag); if (id) e.id = id; if (html != null) e.innerHTML = html; return e; };
let luce, velo, bussa, carta;
let vistaApertura = false, spiegata = false, ombraRotta = false, stato = "quiete", chiParla = null, ultimoTocco = 0, fineUltima = 0, prima = true, ultimoLuogo = null, rifiuti = 0, scade = 0;
const fili = [], visti = {};                            // i fili aperti; quando un caso è già stato detto
const racconta = (d) => { try { dispatchEvent(new CustomEvent("valle-udienza", {detail:{g:V.giorno(), m:ora(), ...d}})); } catch (e) {} };
const occupato = () => document.body.classList.contains("in-apertura") || document.body.classList.contains("in-ripresa") || document.querySelector("#apertura,.foglio:not([hidden])") || V.aperto() || ["#governo", "#opere", "#tasti", "#parola"].some((s) => { const e = document.querySelector(s); return e && !e.hidden; });

function segui(){                                       // la luce e il biglietto stanno attaccati al paese, anche se la carta si muove
  if (stato === "quiete") return;
  const l = chiParla && GENTE[chiParla.chi].l, xy = l && V.dove(l);
  if (xy){
    const [x, y] = xy, W = innerWidth, H = innerHeight;
    luce.style.transform = `translate(${x}px,${y}px)`;
    if (stato === "ascolto") velo.style.background = `radial-gradient(circle at ${x}px ${y}px,rgb(24 18 8 / 0) 0,rgb(24 18 8 / 0) 130px,rgb(24 18 8 / .42) 460px)`;
    if (stato === "bussa"){
      if (performance.now() > (chiParla.poi || 0)){      // mentre aspetta gli anni passano: il numero è quello di adesso, lo stesso della carta
        chiParla.poi = performance.now() + 90; if (chiParla.rinfresca) chiParla.rinfresca();
        const b = bussa.querySelector(".apri b"), s = QA + chiParla.apre + QC; if (b && b.textContent !== s) b.textContent = s;
      }
      const w = bussa.offsetWidth, h = bussa.offsetHeight, su = 72 * Math.max(1, Math.min(1.5, H / 900)), sotto = y - h - su < 74, by = Math.max(66, Math.min(H - h - 104, sotto ? y + 40 : y - h - su));
      for (const n of document.querySelectorAll("#note > *")){ const r = n.getBoundingClientRect(); if (r.width && r.right + 10 < x && by + h > r.top - 8 && by < r.bottom + 8) chiParla.sx = Math.max(chiParla.sx || 14, r.right + 10); }   // non copre le notizie, e non salta quando cambiano
      const bx = Math.max(chiParla.sx < x ? chiParla.sx : 14, Math.min(W - w - 14, x - w / 2));
      bussa.style.left = bx + "px"; bussa.style.top = by + "px";
      bussa.classList.toggle("sotto", sotto); bussa.classList.toggle("lontano", x < 0 || x > W || y < 40 || y > H || Math.abs((sotto ? y + 40 : y - h - su) - by) > 30);
      bussa.style.setProperty("--punta", Math.max(16, Math.min(w - 16, x - bx)) + "px");
      bussa.style.visibility = occupato() ? "hidden" : "";
    }
  }
  requestAnimationFrame(segui);
}

// --------------------------------------------------------------- bussa
function vieneA(x){                                     // x: {chi, caso, apre, dice, scelte, filo, ombra}
  chiParla = x; stato = "bussa"; scade = performance.now() + 40000 / Math.min(FRETTA, 2);
  const G = GENTE[x.chi];
  bussa.innerHTML = `${figura(x.mani || x.chi, "")}<button class="apri" type="button"><b>${QA}${x.apre}${QC}</b><span>${G.n}, ${G.che[IT ? 0 : 1]}</span><u>${t("Ascolta", "Listen")}</u></button><button class="ud-x" type="button" aria-label="${t("non adesso", "not now")}" title="${t("non adesso", "not now")}">×</button>`;
  bussa.querySelector(".apri").onclick = bussa.querySelector(".ud-gente").onclick = () => ascolta(x);
  bussa.querySelector(".ud-x").onclick = () => { rifiuti++; racconta({a:"via", caso:x.caso, chi:x.chi}); vaVia(x, false); };
  requestAnimationFrame(segui);
  requestAnimationFrame(() => { if (stato === "bussa") bussa.classList.add("si"); if (stato !== "quiete"){ luce.classList.add("si"); document.body.classList.add("ud-qui"); } });
  racconta({a:x.entra ? "entra" : "bussa", caso:x.caso, chi:x.chi, torna:x.filo ? x.filo.k : undefined});
  if (x.entra) ascolta(x);
}
function vaVia(x, sentito){
  bussa.classList.remove("si"); luce.classList.remove("si"); velo.classList.remove("si"); document.body.classList.remove("ud-qui");
  stato = "quiete"; fineUltima = performance.now(); ultimoLuogo = GENTE[x.chi].l; chiParla = null;
  if (x.ombra) x.ombra.chiudi();
  if (!sentito && !x.filo) visti[x.caso] = {m:ora(), t:performance.now(), volte:((visti[x.caso] || {}).volte || 0) + 1};   // lasciato lì: se la cosa resta, ci riprova una volta sola, anni dopo
  if (x.filo && !sentito) x.filo.fatti++;
}

// --------------------------------------------------------------- parla
async function ascolta(x){
  if (x.rinfresca) x.rinfresca();                       // da quando ha bussato è passato del tempo: i numeri sono quelli di adesso
  stato = "ascolto"; rifiuti = 0; bussa.classList.remove("si");
  const andava = V.corre(); V.corri(false);
  const G = GENTE[x.chi], P = V.luogo(G.l);
  const Z = V.vista(), K = 2.1, s1 = Z.s / Z.k;
  if (P && !calma) V.vola(K, P.u + 0.17 * innerWidth / (s1 * K), P.v, 1500, 0.52);
  const cassa = V.cassa(), s = x.scelte || [{k:"ciao", d:t("Grazie di avermelo detto.", "Thank you for telling me."), r:""}];
  const costa = s.some((c) => c.costo);
  carta.innerHTML = `${figura(x.mani || x.chi, "")}${x.ribatte ? figura(x.con, "due") : ""}<button class="ud-x" type="button" aria-label="${t("lascia lì", "leave it")}" title="${t("lascia lì", "leave it")}">×</button>
    <div class="chi"><b>${G.n}</b>, ${G.che[IT ? 0 : 1]}${x.entra ? t(". Non ha bussato.", ". She didn't knock.") : ""}</div><h2>${QA}${x.apre}</h2>${x.dice.map((p, i) => `<p>${p}${i === x.dice.length - 1 ? QC : ""}</p>`).join("")}
    ${x.ribatte ? `<div class="altro"><div class="chi"><b>${GENTE[x.con].n}</b>, ${GENTE[x.con].che[IT ? 0 : 1]}</div><p>${QA}${x.ribatte}${QC}</p></div>` : ""}
    ${x.ombra ? `<div class="ombra muta">…</div>` : ""}
    <div class="risposte">${s.map((c, i) => {
      const d = c.d || (c.k === "prometto" ? t("Dammi cinque anni.", "Give me five years.") : t("No.", "No.")), poco = c.subito && cassa && cassa.saldo < c.costo;
      return `<button type="button" data-i="${i}"${poco ? " disabled" : ""}><span>${d}</span>${c.costo ? `<small>${soldi(c.costo)}${c.gesto[0] === "ferrovia" ? t(", più le paghe", ", plus wages") : ""}</small>` : c.k === "prometto" ? `<small>${t("è una promessa", "that's a promise")}</small>` : c.nota ? `<small>${c.nota}</small>` : ""}</button>`; }).join("")}</div>
    ${costa && cassa ? `<div class="cassa">${t("Nella cassa dello Stato:", "In the treasury:")} ${soldi(Math.max(0, Math.round(cassa.saldo / 1000) * 1000))}</div>` : ""}`;
  carta.hidden = false; void carta.offsetWidth; carta.classList.add("si"); velo.classList.add("si");
  racconta({a:"ascolta", caso:x.caso, chi:x.chi, torna:x.filo ? x.filo.k : undefined}); if (x.filo) Object.assign(x.filo, {detta:x.apre, sentito:ora()});
  if (x.ombra) Promise.race([x.ombra.fino(ora()), attesa(12000)]).catch(() => null).then((L) => {      // se il secondo motore tace, la riga sparisce e il racconto resta
    const b = carta.querySelector(".ombra"), r = L && x.rifai(L).ombra; if (!b) return;
    b.textContent = r || ""; b.hidden = !r; b.classList.remove("muta");
    if (r && !spiegata){ spiegata = true; b.append(el("small", "", t("Non è una stima: il gioco ha rigiocato la tua valle dal primo giorno, uguale in tutto il resto.", "Not a guess: the game replayed your valley from day one, with everything else the same."))); } if (!L){ ombraRotta = true; racconta({a:"ombra_no", caso:x.caso}); } });
  let chiuso = false;
  const finisci = async (c) => {
    if (chiuso) return; chiuso = true;
    removeEventListener("keydown", esc, true);
    if (c) await risponde(x, c);
    carta.classList.remove("si"); vaVia(x, !!c);
    if (!calma) Z.k === 1 ? V.vola(1, null, null, 1500) : V.vola(Z.k, Z.cu, Z.cv, 1500);
    if (andava) V.corri(true);
    await attesa(500); if (stato !== "ascolto") carta.hidden = true;
  };
  const esc = (e) => { if (e.key === "Escape"){ e.stopPropagation(); e.preventDefault(); racconta({a:"lascia", caso:x.caso, chi:x.chi}); finisci(null); } };
  addEventListener("keydown", esc, true);
  velo.onclick = carta.querySelector(".ud-x").onclick = () => { racconta({a:"lascia", caso:x.caso, chi:x.chi}); finisci(null); };
  carta.querySelectorAll(".risposte button").forEach((b) => { b.onclick = () => finisci(s[+b.dataset.i]); });
}
async function risponde(x, c){
  const caso = CASI[x.caso], i = ora(), box = carta.querySelector(".risposte"), giorno = V.giorno();
  box.querySelectorAll("button").forEach((b) => { b.disabled = true; });
  let r = null;
  if (c.gesto){ r = await (c.gesto[0] === "divieto" || c.gesto[0] === "bilancio" ? V.gesto : V.ordina)(c.gesto[0], c.gesto[1]); registro = null; }
  racconta({a:"risponde", caso:x.caso, chi:x.chi, r:c.k, ok:r ? +!!r.ok : undefined});
  const male = r && !r.ok;
  if (!x.filo || x.filo.k === "prometto") visti[x.caso] = {m:i, detto:c.k};
  if (x.filo) x.filo.fatti++;
  if (!male && caso.ritorni && (!x.filo || x.filo.k === "prometto") && c.k !== "ciao"){
    if (x.filo) x.filo.chiuso = true;
    fili.push(filo({caso:x.caso, chi:x.chi, k:c.k, detto:c.gesto ? "si" : c.k === "prometto" ? "prometto" : "no", gesto:c.gesto || (c.k === "prometto" ? null : caso.no), giorno:r && r.giorno != null ? r.giorno : giorno, m:i, foto:scatta(caso, i)}));
  }
  const dice = male ? t("Lo Stato non può: ", "The State can't: ") + (r.errore || "") : c.r;
  if (dice){ const d = el("div", "", `${male ? dice : (x.ribatte ? GENTE[c.voce || x.chi].n + ": " : "") + QA + dice + QC}${!male && c.dopo ? `<br>${c.dopo}` : ""}`); d.className = "fine"; box.replaceWith(d); await attesa(male ? 4200 : c.dopo ? 3000 : 1900); }
}

// --------------------------------------------------------------- chi tocca adesso
const gestoFatto = (C, reg, da = 0) => C.scelte().filter((c) => c.gesto).map((c) => [c, reg.find((y) => y[0] >= da && stesso(y, c.gesto))]).find((y) => y[1]);
const daGesto = (C, [c, r]) => { const m = Math.max(0, Math.floor(r[0] / V.carta().mese) - 1); return {detto:"si", k:c.k, gesto:c.gesto, giorno:r[0], m, foto:scatta(C, m)}; };
const scatta = (C, m) => Object.fromEntries(C.luoghi.map((l) => [l, JSON.parse(JSON.stringify(di(l, m)))]));
const filo = (x) => ({fatti:0, ...x, riga(reg){ return reg.find((y) => y[0] >= this.giorno && stesso(y, this.gesto)); }});
async function torna(f, reg){                           // un filo che ha finito il suo tempo
  const C = CASI[f.caso];
  if (f.detto !== "si"){                                // l'hai fatto dopo, anche dal pannello: da qui vale come un sì
    const y = gestoFatto(C, reg, f.giorno);
    if (y){ Object.assign(f, daGesto(C, y), {mantenuta:f.detto === "prometto", fatti:0}); return null; }
  }
  if (f.detto === "prometto"){
    if (ora() < f.m + 60) return null;
    const g = C.luoghi[0], g0 = f.foto[g].g, gg = adesso(g); f.fatti = 99;
    return {chi:f.chi, caso:f.caso, filo:f, apre:t("Avevi detto cinque anni.", "You said five years."),
      dice:[t(`Sono passati. ${gg < g0 * 0.97 ? `Eravamo ${num(g0)}, adesso siamo ${num(gg)}.` : `A ${nome(g)} siamo ${num(gg)}.`} Non so cosa dire, a casa.`, `They've gone by. ${gg < g0 * 0.97 ? `We were ${num(g0)}, now we are ${num(gg)}.` : `There are ${num(gg)} of us at ${nome(g)}.`} I don't know what to tell them at home.`)],
      scelte:C.scelte().filter((c) => c.k !== "prometto").map((c) => c.k === "no" ? {...c, d:t("Non posso mantenerla.", "I can't keep it."), r:t("Allora non prometterla più a nessuno.", "Then don't promise it to anyone again.")} : c)};
  }
  if (f.detto === "si" && !f.riga(reg)){ f.fatti = 99; return null; }
  if (ora() < Math.max(f.m + C.ritorni[f.fatti], (f.sentito ?? -99) + 48) || f.detto === "si" && f.gesto[0] === "ferrovia" && !treno(f.gesto[1].a, f.gesto[1].b)) return null;      // finché il treno non passa, non c'è niente da raccontare
  if (f.detto === "si" && f.detta && C.torna(f, null).apre === f.detta){ f.fatti++; return null; }      // la stessa storia non si racconta due volte
  if (C.salta && C.salta(f)){ f.fatti++; return null; }
  let ombra = null, L = null; const t0 = performance.now();
  if (!ombraRotta) try { ombra = apriOmbra(f, reg); L = await Promise.race([ombra.fino(ora()), attesa(45000)]); } catch (e) { L = null; }
  if (!L){ if (ombra) ombra.chiudi(); ombra = null; if (!ombraRotta) racconta({a:"ombra_no", caso:f.caso}); ombraRotta = true; } else racconta({a:"ombra", caso:f.caso, ms:Math.round(performance.now() - t0), mesi:ora()});
  const r = C.torna(f, null), kept = f.mantenuta && !f.fatti ? [t("Avevi promesso, e hai mantenuto.", "You promised, and you kept your word.")] : [];
  return {chi:r.chi || f.chi, mani:r.mani, caso:f.caso, filo:f, apre:r.apre, dice:[...kept, ...r.dice], ombra, rifai:(L2) => C.torna(f, L2),
    rinfresca(){ const r2 = C.torna(f, null); this.apre = r2.apre; this.dice = [...kept, ...r2.dice]; }};
}
let pensa = false, registro = null, registroFino = 0;
const nuovo = (k, c) => ({chi:c.chi, mani:c.mani, con:c.con, caso:k, get apre(){ return c.apre(ora()); }, get dice(){ return c.dice(ora()); }, get ribatte(){ return c.ribatte && c.ribatte(ora()); }, scelte:c.scelte().filter((s) => s.se !== false)});
// --------------------------------------------------------------- per salva.js: chi ha chiesto cosa, e cosa gli hai risposto
const salva = () => ({fili:fili.map((f) => ({caso:f.caso, chi:f.chi, k:f.k, detto:f.detto, giorno:f.giorno, m:f.m, fatti:f.detto === "prometto" && chiParla && chiParla.filo === f ? 0 : f.fatti, detta:f.detta, sentito:f.sentito, mantenuta:f.mantenuta, chiuso:f.chiuso, sua:f.sua})),
  visti:Object.fromEntries(Object.entries(visti).map(([k, v]) => [k, {m:v.m, volte:v.volte, detto:v.detto}])), rifiuti, prima, ultimoLuogo, spiegata, vistaApertura});
function riprendi(s){                                   // i gesti e le foto si rifanno dalla valle di adesso: dal browser arriva solo chi, cosa e quando
  fineUltima = performance.now(); registro = null; if (!s) return;
  try {
    const F = [];
    for (const f of s.fili){ const C = CASI[f.caso]; if (!C || !GENTE[f.chi] || !(f.m >= 0 && f.m <= ora())) continue; const c = C.scelte().find((y) => y.k === f.k); if (!c) continue;
      F.push(filo({...f, gesto:f.detto === "prometto" ? null : c.gesto || C.no, foto:scatta(C, f.m)})); }
    fili.push(...F);
    for (const [k, v] of Object.entries(s.visti)) if (CASI[k]) visti[k] = {...v, t:performance.now()};
    rifiuti = +s.rifiuti || 0; prima = s.prima !== false; ultimoLuogo = s.ultimoLuogo || null; spiegata = !!s.spiegata; vistaApertura = !!s.vistaApertura;
  } catch (e) { racconta({a:"errore", m:"fili: " + String(e && e.message || e).slice(0, 160)}); }
}
// le promesse ancora in piedi al mese i, in una riga ciascuna: è il motivo per tornare
const CONTA = IT ? ["", "Ne è passato uno.", "Ne sono passati due.", "Ne sono passati tre.", "Ne sono passati quattro."] : ["", "One has gone by.", "Two have gone by.", "Three have gone by.", "Four have gone by."];
const promesse = (s, i) => ((s && s.fili) || []).filter((f) => f.detto === "prometto" && !f.chiuso && !f.fatti && GENTE[f.chi]).map((f) => {
  const G = GENTE[f.chi], a = Math.floor((i - f.m) / 12);
  return t(`A ${G.n}, di ${nome(G.l)}, hai chiesto cinque anni.`, `You asked ${G.n}, from ${nome(G.l)}, for five years.`) + "\n" + (a < 1 ? t("Il primo non è ancora passato.", "The first isn't over yet.") : a > 4 ? t("Sono passati.", "They've gone by.") : CONTA[a]);
});
async function giro(){
  const adesso = performance.now(), inCassa = V.cassa(); if (inCassa) casse[ora()] = inCassa.saldo;
  if (stato === "bussa"){ if (chiParla.ombra) chiParla.ombra.fino(ora()).catch(() => {}); if (occupato()) scade += 1000; else if (adesso > scade){ rifiuti++; racconta({a:"scade", caso:chiParla.caso, chi:chiParla.chi}); vaVia(chiParla, false); } return; }
  if (stato !== "quiete" || pensa || occupato() || !V.corre() || !V.motore() || V.motore() === "rotto" || document.hidden) return;
  const fermo = (adesso - ultimoTocco) * FRETTA, urge = fermo > 1500 && (adesso - fineUltima) * FRETTA > 2500 && Object.entries(CASI).find(([k, C]) => C.urgente && C.quando(ora(), V.gesti(), visti[k]) > 0);
  if (urge){ vieneA({...nuovo(...urge), entra:true}); return; }
  if (fermo < 4500) return;
  const passati = (adesso - fineUltima) * FRETTA, pausa = prima ? 7000 : 26000 * (rifiuti >= 3 ? 5 : 1);   // a chi manda via tre volte di fila si bussa molto meno
  if (passati < Math.min(pausa, 13000)) return;
  pensa = true;
  try {
    if (!registro || adesso > registroFino){ const p = await V.partita(); registro = (p && p.registro) || []; registroFino = adesso + 10000 / FRETTA; }
    const reg = registro, i = ora();
    for (const [k, C] of Object.entries(CASI)) if (C.daPannello !== false && !fili.some((f) => f.caso === k)){ const y = gestoFatto(C, reg); if (y){ fili.push(filo({caso:k, chi:C.chi, ...daGesto(C, y), sua:true})); visti[k] = {m:i, detto:y[0].k}; } }
    for (const f of [...fili].sort((a, b) => (GENTE[a.chi].l === ultimoLuogo) - (GENTE[b.chi].l === ultimoLuogo))) if (!f.chiuso && f.fatti < (f.detto === "prometto" ? 1 : CASI[f.caso].ritorni.length)){
      const x = await torna(f, reg); if (!x) continue;
      if (occupato() || stato !== "quiete"){ if (x.ombra) x.ombra.chiudi(); if (f.detto === "prometto") f.fatti = 0; return; }
      vieneA(x); return;
    }
    if (passati < pausa) return;
    const pronti = Object.entries(CASI).filter(([k, c]) => !c.urgente && (!visti[k] || !visti[k].detto && visti[k].volte < 2 && i > visti[k].m + 36 && (adesso - visti[k].t) * FRETTA > 150000)).map(([k, c]) => [c.quando(i, reg), k, c]).filter((y) => y[0] > 0).sort((a, b) => (GENTE[a[2].chi].l === ultimoLuogo) - (GENTE[b[2].chi].l === ultimoLuogo) || b[0] - a[0]);   // se può, mai lo stesso paese due volte di fila
    if (!pronti.length || occupato()) return;
    const [, k, c] = pronti[0]; prima = false;
    vieneA(nuovo(k, c));
  } catch (e) { racconta({a:"errore", m:String(e && e.message || e).slice(0, 200)}); } finally { pensa = false; }
}

addEventListener("valle-pronta", () => {
  V = window.valle;
  if (!V || !V.dati || !V.partita) return;              // una pagina più vecchia: niente udienza, e niente di rotto
  document.head.append(el("style", "", CSS));
  luce = el("div", "ud-luce"); velo = el("div", "ud-velo"); bussa = el("div", "ud-bussa"); carta = el("div", "ud"); carta.hidden = true; carta.setAttribute("role", "dialog");
  document.body.append(velo, luce, bussa, carta);
  const volti = new Image(); volti.fetchPriority = "low"; volti.onload = () => document.documentElement.classList.add("ud-volti"); volti.src = "gente.webp";
  fineUltima = performance.now();
  const tocco = (e) => { if (!(e.target && e.target.closest && e.target.closest("#ud,#ud-bussa"))) ultimoTocco = performance.now(); };
  for (const k of ["pointerdown", "keydown", "wheel"]) addEventListener(k, tocco, {capture:true, passive:true});
  // il conto della prima visita parte quando l'apertura è finita
  const aspetta = setInterval(() => { if (document.querySelector("#apertura") || document.body.classList.contains("in-apertura")){ vistaApertura = true; fineUltima = performance.now(); return; } if (!prima) clearInterval(aspetta); }, 300);
  setInterval(giro, Math.max(250, 1000 / FRETTA));
  window.udienza = {fili, casi:CASI, stato: () => stato, salva, riprendi, promesse};
}, {once:true});
})();
