// Le parole della pagina, in italiano. Una lingua in più è un file come questo, con le stesse chiavi, e una riga in index.html.
// Le notizie del mondo le scrive il motore (gioco/motore/luoghi/parole.py): qui ci sono i titoli, i bottoni e i fogli.
(window.PAROLE = window.PAROLE || {}).it = (() => {
  const n = (x) => Math.round(x).toLocaleString("it-IT", {useGrouping:"always"});
  const dec = (x, c) => x.toLocaleString("it-IT", {maximumFractionDigits:c});
  const mesi = ["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"];
  const tipo = {podere:["podere","poderi"], miniera:["miniera","miniere"], officina:["officina","officine"], bottega:["bottega","botteghe"], quartiere:["quartiere","quartieri"],
    banchina:["banchina","banchine"], ufficio:["ufficio","uffici"], cantiere:["cantiere","cantieri"]};
  const un = (k) => k === "officina" ? "un'officina" : /^(miniera|bottega|banchina)$/.test(k) ? "una " + k : "un " + (tipo[k] ? tipo[k][0] : k);
  const a = (L) => L === "Capitale" ? "nella Capitale" : L === "Oasi" ? "all'Oasi" : /^[Aa]/.test(L) ? "ad " + L : "a " + L, da = (L) => L === "Capitale" ? "dalla Capitale" : L === "Oasi" ? "dall'Oasi" : "da " + L;
  const su = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const soldi = (x) => Math.abs(x) >= 1e9 ? dec(x / 1e9, 2) + " mld $" : Math.abs(x) >= 1e6 ? dec(x / 1e6, Math.abs(x) >= 1e7 ? 1 : 2) + " mln $" : n(x) + " $";
  const durata = (m) => { if (!(m > 0)) return "poche settimane"; const A = Math.floor(m / 12), M = m % 12, tm = `${M} ${M === 1 ? "mese" : "mesi"}`; return !A ? tm : `${A} ${A === 1 ? "anno" : "anni"}` + (M ? ` e ${tm}` : ""); };
  const mesiN = (x) => x == null || !isFinite(x) ? "tanti" : x >= 10 ? n(x) : dec(x, 1);
  const quando = (i) => `${mesi[i % 12]} dell'anno ${Math.floor(i / 12) + 1}`;
  const voce = {tassa:"tassa", sussidio:"sussidio", servizi:"servizi", riserva:"riserva"};
  return {
    n, soldi, durata, mesiN, mesi, tipo, un, a, quando,
    quandoC: (i) => `anno ${Math.floor(i / 12) + 1}, ${mesi[i % 12]}`,
    data: (i) => [`Anno ${Math.floor(i / 12) + 1}`, mesi[i % 12]],
    // il registro del motore, aggiustato a vista dove l'italiano zoppica
    aggiusta: (x) => (x || "").replace(/\bil manufatti qui vale\b/g, "i manufatti qui valgono").replace(/\buna officina\b/g, "un'officina").replace(/\ba (A[a-zà-ù])/g, "ad $1").replace(/\ba Oasi\b/g, "all'Oasi").replace(/\bda Oasi\b/g, "dall'Oasi").replace(/\b([Aa]|[Dd]a|[Dd]i) Capitale\b/g, (t, p) => ({a:"nella", A:"Nella", da:"dalla", Da:"Dalla", di:"della", Di:"Della"})[p] + " Capitale"),
    pagina: {
      titolo:"La valle", apre:"La valle si apre…", aiuto:"Tasti, e chi l'ha fatta", chiudi:"Chiudi (Esc)", suono:"Il suono della valle",
      play:"Avanti (Spazio)", pausa:"Pausa (Spazio)", v1:"Piano", v2:"Normale", v3:"Veloce", tempo:"Il tempo",
      governo:"Il governo", opere:"Opere",
      abitanti:"abitanti", paga:"paga all'anno", grano:"una tonnellata di grano",
      stato:"Lo Stato può aprire", ferrovia:"Una ferrovia da qui a", tira:"Tira la ferrovia", storia:"Cosa è successo qui",
      gsotto:"le tasse, gli aiuti e i divieti di tutta la valle", decidi:"Decidi", divieto:"Alla frontiera", vieta:"Vieta", divImport:"di importare", divExport:"di esportare", vietato:"Vieta", per:"per", mesi:"mesi",
      osotto:"quello che hai costruito tu", operet:"Le opere dello Stato",
      tasti:"Come si gioca", t_luogo:"clicca un luogo", d_luogo:"cosa ci succede, e cosa puoi aprire", t_spazio:"Spazio", d_spazio:"ferma il tempo, e lo fa ripartire", d_vel:"piano, normale, veloce", d_mese:"un mese indietro, un mese avanti",
      d_governo:"il governo", d_opere:"le opere dello Stato", t_mappa:"rotella, trascina", d_mappa:"avvicina e sposta la mappa", d_zero:"tutta la valle", d_esc:"chiude",
      chi:"Chi l'ha fatta", chi_noi:"Vera e Massimiliano",
      invito:"<b>Sei lo Stato.</b> Clicca un paese per aprirci qualcosa o tirare una ferrovia. Tasse e divieti stanno nel <b>governo</b>.",
      invitoT:"<b>Sei lo Stato.</b> Tocca un paese per aprirci qualcosa. Tasse e divieti stanno nel <b>governo</b>.",
    },
    // l'avvio
    corre: (m) => `La valle si apre: faccio passare ${m} mesi…`, nonAperta: (e) => "La valle non si è aperta: " + e, nonPartito: (e) => "Il motore non è partito: " + (e || "errore nel worker"),
    fermato: (e) => "Il motore si è fermato: " + e, senzaMotore:"il motore non c'è", siSveglia:"Il mondo si sta ancora svegliando: il tuo ordine parte appena è sveglio.",
    // il luogo
    quale: {porto:"il porto sul mare", capitale:"la capitale", colle:"il paese del ferro", oasi:"l'oasi oltre l'altopiano", altofiume:"il paese più a monte"}, qualeAltro:"un paese sul fiume",
    nessuno:"nessuno", vuota:"vuota", inUnAnno: (d) => `${d} in un anno`, niente:"Qui non c'è ancora niente.", nienteStoria:"Ancora niente: lascia passare il tempo.", volte: (k) => `${k} volte, come questa`,
    piu: (x) => `al massimo ${x}`, daQuando:"da quando governi", anni: (k) => `${k} anni`,
    inCassa: (x) => `in cassa <b>${x}</b>`,
    fa: {podere:"Un podere: grano dalla terra.", miniera:"Una miniera: ferro, dove c'è ancora.", officina:"Un'officina: dal ferro fa manufatti.", bottega:"Una bottega: vende a chi abita qui.", banchina:"Una banchina: carica e scarica le merci.", quartiere:"Un quartiere: case per chi arriva."},
    ferroviaNome: (A, B) => `la ferrovia ${A}–${B}`, opera: (k, L) => `${un(k)} ${a(L)}`,
    ferroviaCosto: (km, tot) => `${km} km: <b>${tot}</b> di rotaie, in 18 mesi, più la paga degli operai.`,
    ordine: (cosa, i) => `<b>Ordine dato:</b> ${cosa}. Parte il primo di ${quando(i)}.`,
    fatto: (cosa, i, ferr) => `<b>Fatto:</b> ${cosa}${ferr ? ", il cantiere apre" : ""} ${/^[aeiou]/.test(mesi[i % 12]) ? "ad" : "a"} ${quando(i)}. Sulla mappa ha la bandierina d'oro.`,
    nonNasce: (cosa, x) => `<b>Non nasce:</b> ${cosa}: ${x || "il mondo non l'ha preso."}`, nonPuo: (x) => `<b>Lo Stato non può:</b> ${x}`,
    // il governo
    voci: {tassa:["Tassa","su paghe e guadagni"], sussidio:["Sussidio","a chi cerca lavoro, in parte della paga"], servizi:["Servizi","strade, medici, guardie, scuole: quanto mette lo Stato"], riserva:["Riserva","i soldi che il ministro non tocca"]},
    capi: {tassa:["niente","tutto"], sussidio:["niente","il doppio della paga"], servizi:["niente","tutto"], riserva:["niente","dieci anni di sussidi"]},
    valore: (v, x) => v === "riserva" ? `${(+x).toFixed(0)} ${Math.round(x) === 1 ? "mese" : "mesi"}` : `${Math.round(100 * x)}%`, avanza:"quel che avanza",
    ilMinistro: (x) => "la regola del ministro: " + x, alMinistro:"ridalla al ministro", alMinistroT:"Il ministro la riprende, con la regola di sempre",
    chi: {min:"decide il ministro", tu:"decidi tu", torna:"torna al ministro", prendi:"la prendi tu", cambi:"la cambi tu"},
    cassaRiga: (s, m, p) => `In cassa <b>${s}</b>.` + (m ? ` Bastano per <b>${m} mesi</b> di sussidi.` : "") + (p < 99.5 ? ` Il mese scorso ne hai pagato il <b>${Math.round(p)}%</b>.` : ""),
    fiducia: (f, x) => `Si fidano dello Stato <b>${f} su cento</b>.` + (x >= 1 ? ` Di ogni 100 $ guadagnati, ${x} li nascondono.` : ""),
    pSussNessuno:"L'ultimo mese nessuno l'ha chiesto.", pSussZero:"Oggi è zero: quanto costa lo dirà il primo mese che lo paghi.",
    pSuss: (m1) => `Costa <b>${m1} al mese</b>.`, pSussCambia: (m1, m0, mesi1) => `<b>${m1} al mese</b> invece di ${m0}. ` + (mesi1 ? `La cassa di oggi basta per <b>${mesi1} mesi</b>.` : ""),
    pRisTua:"Serve solo quando i servizi li decide il ministro.", pRis: (mesi, tiene, sopra) => `Tiene <b>${tiene}</b>, più un mese di cantieri. ` + (sopra ? `Il resto, ${sopra}, va ai servizi.` : "La cassa non ci arriva: ai servizi non va niente."),
    cambiVuoto:"Sposta un righello per cambiare.", cambio: (v, da_, a_) => `${voce[v] || v} ${da_ ? da_ + " → " : ""}<b>${a_}</b>`, cambioMin: (v) => `${voce[v] || v} <b>al ministro</b>`,
    deciso: (cosa, i) => `<b>Deciso:</b> ${cosa}, dal primo di ${quando(i)}.`, vietato: (verso, bene, m, i) => `<b>Vietato</b> ${verso === "import" ? "importare" : "esportare"} ${bene} per ${m} ${m === 1 ? "mese" : "mesi"}, dal primo di ${quando(i)}.`,
    inVigore: (verso, bene, i) => `Vietato ${verso === "import" ? "importare" : "esportare"} ${bene} fino al primo di ${quando(i)}.`, togli:"Togli il divieto", tolto: (verso, bene, i) => `<b>Tolto</b> il divieto di ${verso === "import" ? "importare" : "esportare"} ${bene}, dal primo di ${quando(i)}.`,
    bene: {grano:"grano", minerale:"minerale", manufatti:"manufatti"},
    // le notizie
    titolo(e, k, L){
      const t = {"filone.meta":`${su(a(L))} il ferro cala`, "filone.finito":`${L} senza ferro buono`, "migrazione.mondo":"In tanti prendono la nave", "migrazione.mondo_smette":"Non parte quasi più nessuno", "migrazione.arrivi":"Arriva gente da fuori",
        "figli.meno":"Nascono meno bambini", "figli.piu":"Nascono più bambini", "fiducia.meno":"La gente si fida meno dello Stato", "fiducia.piu":"La gente si fida di più", "nero.piu":"Più lavoro in nero", "nero.meno":"Meno lavoro in nero",
        "servizi.posti":"Gli uffici", "servizi.strade":"Le strade", "servizi.salute":"I medici", "servizi.ordine":"Le guardie", "servizi.scuola":"La scuola", "servizi.fermata":"Poteva aprire, e non apre", "leva.ferrovia_ferma":"La ferrovia si ferma",
        "credito.stretta":"La cassa stringe", "credito.riapre":"La cassa torna a prestare", "credito.facile":"Soldi facili", "credito.tagli":"I risparmi si accorciano",
        "cassa.servizi":"Lo Stato smette di pagare", "cassa.riserva":"Il ministro apre la riserva", "cassa.vuota":"La cassa è vuota", "leva.garanzia":"Lo Stato promette per tutti", "leva.garanzia_via":"Lo Stato non garantisce più", "credito.promessa":"Lo Stato non paga la promessa", "servizi.lavori":"I lavori alle strade",
        "campi.partono":`Lasciano i campi ${a(L)}`, "campi.stretti":`${su(a(L))} il campo non basta`, "campi.tornano":`${su(a(L))} si torna ai campi`, "migrazione.nave":"I contadini prendono la nave", "migrazione.rimesse":"Soldi da chi è lontano", "case.affitto":`Gli affitti ${a(L)}`, "borsa.vuota":"Senza lavoro e senza più soldi", "campi.vuoti":"Le braccia sono finite", "botteghe.meno":`Botteghe chiuse ${a(L)}`, "cassa.pane":"Il pane promesso non c'è", "pane.conto":"Quanto costa il pane dello Stato"}[e.c];
      if (t) return t;
      if (e.t === "leva") return "Lo Stato non può";
      if (e.t === "legame") return "Apre la ferrovia";
      if (e.t === "filone") return `${L}, il ferro`;
      if (e.t === "fame") return `Fame ${a(L)}`;
      if (e.t === "migrazione") return `Si parte ${da(L)}`;
      if (e.k === "cantiere") return e.t === "nascita" ? "Comincia la ferrovia" : "I binari sono arrivati";
      if (!tipo[e.k]) return L;
      if (e.o != null) return e.t === "nascita" ? `Lo Stato apre ${un(e.k)} ${a(L)}` : `Chiude ${un(e.k)} dello Stato ${a(L)}`;
      return (e.t === "nascita" ? (k > 1 ? `Nascono ${k} ${tipo[e.k][1]}` : `Nasce ${un(e.k)}`) : (k > 1 ? `Chiudono ${k} ${tipo[e.k][1]}` : `Chiude ${un(e.k)}`)) + " " + a(L);
    },
    nRifiuto:"L'ordine non è costato niente.", nCantiere:"La paga lo Stato, mese per mese.", nFerrovia: (x, d) => `È costata allo Stato <b>${x}</b> in ${d}.`, nOpera: (x) => `Lo Stato ci ha messo <b>${x}</b>.`,
    nOperaChiusa: (x, r, d) => `Lo Stato ci aveva messo <b>${x}</b>` + (r ? `, e ne sono tornati <b>${r}</b>` : ", e non è tornato niente") + `. Ha retto ${d}.`,
    nGente: (L, x, y) => `${su(a(L))} ora abitano in <b>${x}</b>, un anno fa in ${y}.`, nQui: (x, k, y) => `Qui ora <b>${x}</b> ${x === 1 ? tipo[k][0] : tipo[k][1]}, un anno fa ${y}.`,
    // le opere
    spesi:"spesi", inPiedi:"in piedi", chiuse:"chiuse", oFerrovia: (A, B) => `Ferrovia ${A}–${B}`, oNome: (k, L) => `${su(tipo[k] ? tipo[k][0] : k)} ${a(L)}`,
    oCantiere: (d, x) => `in cantiere da ${d}, finora <b>${x}</b>`, oAperta: (d, x) => `aperta da ${d}, costata <b>${x}</b>`, oViva: (d, x) => `in piedi da ${d}, costo <b>${x}</b>`,
    oChiusa: (anno, d, x, r) => `chiusa nell'anno ${anno}, dopo ${d}. Costo <b>${x}</b>, ` + (r ? `tornati <b>${r}</b>.` : "tornato niente."), oRifiuto:"Un ordine che il mondo non ha preso", oNiente:"Lo Stato non ha ancora costruito niente.",
    nOpere: (k) => `${k} ${k === 1 ? "opera" : "opere"}`,
    // i cartigli del mouse
    cVuoto:"Non ci vive nessuno.", cPiu:"Più gente di un anno fa.", cMeno:"Meno gente di un anno fa.", cPari:"La gente è quella di un anno fa.", cClic:"Clicca per sapere perché.", cAb: (x) => `${x} abitanti`,
    modo: {fiume:"Il fiume", strada:"La strada", montagna:"La strada di montagna", pista:"La pista", ferrovia:"La ferrovia"}, fra: (A, B) => `fra ${A} e ${B}, `,
    alMese: (x, b) => `${x} t di ${b} al mese`, piena:"È piena: chi porta chiede di più.", nessunoPorta:"Adesso nessuno ci porta niente.",
    // il tempo
    colle:"la gente della valle", futuro:"ancora da vivere", gente: (x) => `${x} abitanti`, pCantiere:"comincia la ferrovia", pApre:"apre la ferrovia", pFame:"fame", pOpera: (x) => `lo Stato apre: ${x}`,
    anno: String, titoloGente: (d) => `${d} in un anno`,
  };
})();
