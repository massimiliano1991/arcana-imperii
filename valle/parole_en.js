// The words of the page, in English. Same keys as parole_it.js; the news of the world is written by the engine (parole.py).
(window.PAROLE = window.PAROLE || {}).en = (() => {
  const n = (x) => Math.round(x).toLocaleString("en-GB", {useGrouping:"always"});
  const dec = (x, c) => x.toLocaleString("en-GB", {maximumFractionDigits:c});
  const mesi = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const tipo = {podere:["farm","farms"], miniera:["mine","mines"], officina:["factory","factories"], bottega:["shop","shops"], quartiere:["quarter","quarters"],
    banchina:["wharf","wharves"], ufficio:["office","offices"], cantiere:["building site","building sites"]};
  const un = (k) => k === "ufficio" ? "an office" : "a " + (tipo[k] ? tipo[k][0] : k), a = (L) => L === "Capitale" || L === "Oasi" ? "in the " + (L === "Oasi" ? "oasis" : "capital") : "in " + L;
  const su = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const soldi = (x) => (x < 0 ? "−" : "") + "$" + ((y) => y >= 1e9 ? dec(y / 1e9, 2) + "bn" : y >= 1e6 ? dec(y / 1e6, y >= 1e7 ? 1 : 2) + "m" : n(y))(Math.abs(x));
  const durata = (m) => { if (!(m > 0)) return "a few weeks"; const A = Math.floor(m / 12), M = m % 12, tm = `${M} ${M === 1 ? "month" : "months"}`; return !A ? tm : `${A} ${A === 1 ? "year" : "years"}` + (M ? ` and ${tm}` : ""); };
  const mesiN = (x) => x == null || !isFinite(x) ? "many" : x >= 10 ? n(x) : dec(x, 1);
  const quando = (i) => `${mesi[i % 12]} of year ${Math.floor(i / 12) + 1}`;
  const voce = {tassa:"tax", sussidio:"dole", servizi:"services", riserva:"reserve"};
  return {
    n, soldi, durata, mesiN, mesi, tipo, un, a, quando,
    quandoC: (i) => `year ${Math.floor(i / 12) + 1}, ${mesi[i % 12]}`,
    data: (i) => [`Year ${Math.floor(i / 12) + 1}`, mesi[i % 12]],
    aggiusta: (x) => x || "",
    pagina: {
      titolo:"The valley", apre:"The valley is opening…", aiuto:"Keys, and who made it", chiudi:"Close (Esc)", suono:"The sound of the valley",
      play:"Play (Space)", pausa:"Pause (Space)", v1:"Slow", v2:"Normal", v3:"Fast", tempo:"Time",
      governo:"Government", opere:"Works",
      abitanti:"people", paga:"pay, a year", grano:"a tonne of grain",
      stato:"The State can open", ferrovia:"A railway from here to", tira:"Lay the railway", storia:"What happened here",
      gsotto:"taxes, help and bans for the whole valley", decidi:"Decide", divieto:"At the border", vieta:"Ban", divImport:"imports of", divExport:"exports of", vietato:"Ban", per:"for", mesi:"months",
      osotto:"what you have built", operet:"The works of the State",
      tasti:"How to play", t_luogo:"click a place", d_luogo:"what goes on there, and what you can open", t_spazio:"Space", d_spazio:"stops time, and starts it again", d_vel:"slow, normal, fast", d_mese:"one month back, one month on",
      d_governo:"the government", d_opere:"the works of the State", t_mappa:"wheel, drag", d_mappa:"zoom and move the map", d_zero:"the whole valley", d_esc:"closes",
      chi:"Who made it", chi_noi:"Vera and Massimiliano",
      invito:"<b>You are the State.</b> Click a town to open something there or lay a railway. Taxes and bans are in the <b>government</b>.",
      invitoT:"<b>You are the State.</b> Tap a town to open something there. Taxes and bans are in the <b>government</b>.",
    },
    corre: (m) => `The valley is opening: ${m} months go by…`, nonAperta: (e) => "The valley did not open: " + e, nonPartito: (e) => "The engine did not start: " + (e || "error in the worker"),
    fermato: (e) => "The engine stopped: " + e, senzaMotore:"the engine is not there", siSveglia:"The world is still waking up: your order leaves as soon as it is awake.",
    quale: {porto:"the port on the sea", capitale:"the capital", colle:"the iron town", oasi:"the oasis beyond the plateau", altofiume:"the town furthest upriver"}, qualeAltro:"a town on the river",
    nessuno:"nobody", vuota:"empty", inUnAnno: (d) => `${d} in a year`, niente:"There is nothing here yet.", nienteStoria:"Nothing yet: let some time go by.", volte: (k) => `${k} times, like this one`,
    piu: (x) => `${x} at most`, daQuando:"since you govern", anni: (k) => `${k} years`,
    inCassa: (x) => `in the treasury <b>${x}</b>`,
    fa: {podere:"A farm: grain from the land.", miniera:"A mine: iron ore, where there is some left.", officina:"A factory: turns ore into goods.", bottega:"A shop: sells to the people here.", banchina:"A wharf: loads and unloads cargo.", quartiere:"A quarter: homes for those who come."},
    ferroviaNome: (A, B) => `the ${A}–${B} railway`, opera: (k, L) => `${un(k)} ${a(L)}`,
    ferroviaCosto: (km, tot) => `${km} km: <b>${tot}</b> of rails over 18 months, plus the workers' pay.`,
    ordine: (cosa, i) => `<b>Order given:</b> ${cosa}. It starts on the first of ${quando(i)}.`,
    fatto: (cosa, i, ferr) => `<b>Done:</b> ${cosa}${ferr ? ", works begin" : ""} in ${quando(i)}. Look for the gold flag on the map.`,
    nonNasce: (cosa, x) => `<b>It does not open:</b> ${cosa}: ${x || "the world did not take it."}`, nonPuo: (x) => `<b>The State cannot:</b> ${x}`,
    voci: {tassa:["Tax","on wages and profits"], sussidio:["Dole","for those looking for work, as a share of pay"], servizi:["Services","roads, doctors, guards, schools: how much the State puts in"], riserva:["Reserve","money the minister does not touch"]},
    capi: {tassa:["nothing","everything"], sussidio:["nothing","twice the pay"], servizi:["nothing","everything"], riserva:["nothing","ten years of dole"]},
    valore: (v, x) => v === "riserva" ? `${(+x).toFixed(0)} ${Math.round(x) === 1 ? "month" : "months"}` : `${Math.round(100 * x)}%`, avanza:"what is left over",
    ilMinistro: (x) => "the minister's rule: " + x, alMinistro:"give it back to the minister", alMinistroT:"The minister takes it back, with the usual rule",
    chi: {min:"the minister decides", tu:"you decide", torna:"back to the minister", prendi:"you take it", cambi:"you change it"},
    cassaRiga: (s, m, p) => `<b>${s}</b> in the treasury.` + (m ? ` Enough for <b>${m} months</b> of dole.` : "") + (p < 99.5 ? ` Last month you paid <b>${Math.round(p)}%</b> of it.` : ""),
    fiducia: (f, x) => `<b>${f} in a hundred</b> trust the State.` + (x >= 1 ? ` Of every $100 earned, $${x} is hidden from it.` : ""),
    pSussNessuno:"Nobody asked for it last month.", pSussZero:"It is zero today: the first month you pay it will tell what it costs.",
    pSuss: (m1) => `It costs <b>${m1} a month</b>.`, pSussCambia: (m1, m0, mesi1) => `<b>${m1} a month</b> instead of ${m0}. ` + (mesi1 ? `Today's treasury lasts <b>${mesi1} months</b>.` : ""),
    pRisTua:"It only matters when the minister decides the services.", pRis: (mesi, tiene, sopra) => `Keeps <b>${tiene}</b>, plus a month of building works. ` + (sopra ? `The rest, ${sopra}, goes to services.` : "The treasury does not reach it: nothing goes to services."),
    cambiVuoto:"Move a ruler to change something.", cambio: (v, da_, a_) => `${voce[v] || v} ${da_ ? da_ + " → " : ""}<b>${a_}</b>`, cambioMin: (v) => `${voce[v] || v} <b>to the minister</b>`,
    deciso: (cosa, i) => `<b>Decided:</b> ${cosa}, from the first of ${quando(i)}.`, vietato: (verso, bene, m, i) => `<b>Banned:</b> ${bene} ${verso === "import" ? "imports" : "exports"} for ${m} ${m === 1 ? "month" : "months"}, from the first of ${quando(i)}.`,
    inVigore: (verso, bene, i) => `No ${bene} ${verso === "import" ? "imports" : "exports"} until the first of ${quando(i)}.`, togli:"Lift the ban", tolto: (verso, bene, i) => `<b>Lifted:</b> the ban on ${bene} ${verso === "import" ? "imports" : "exports"}, from the first of ${quando(i)}.`,
    bene: {grano:"grain", minerale:"ore", manufatti:"goods"},
    titolo(e, k, L){
      const t = {"filone.meta":`${L}: the ore runs low`, "filone.finito":`${L} is out of good ore`, "migrazione.mondo":"Many take the ship", "migrazione.mondo_smette":"Hardly anyone leaves now", "migrazione.arrivi":"People come from abroad",
        "figli.meno":"Fewer children are born", "figli.piu":"More children are born", "fiducia.meno":"People trust the State less", "fiducia.piu":"People trust the State more", "nero.piu":"More work off the books", "nero.meno":"Less work off the books",
        "servizi.posti":"The offices", "servizi.strade":"The roads", "servizi.salute":"The doctors", "servizi.ordine":"The guards", "servizi.scuola":"The schools", "servizi.fermata":"It could open, and does not", "leva.ferrovia_ferma":"The railway works stop",
        "credito.stretta":"The bank tightens", "credito.riapre":"The bank lends again", "credito.facile":"Easy money", "credito.tagli":"Savings are cut",
        "cassa.servizi":"The State stops paying", "cassa.riserva":"The minister opens the reserve", "cassa.vuota":"The coffers are empty", "leva.garanzia":"The State vouches for everyone", "leva.garanzia_via":"The State vouches no more", "credito.promessa":"The State breaks its word", "servizi.lavori":"Work on the roads",
        "campi.partono":`Leaving the fields ${a(L)}`, "campi.stretti":`Fields too small ${a(L)}`, "campi.tornano":`Back to the fields ${a(L)}`, "migrazione.nave":"Farmers take the ship", "migrazione.rimesse":"Money from far away", "case.affitto":`Rents ${a(L)}`, "borsa.vuota":"Out of work, out of money", "campi.vuoti":"Hands are running short", "botteghe.meno":`Shops shut ${a(L)}`, "cassa.pane":"The promised bread never came", "pane.conto":"What the State's bread costs"}[e.c];
      if (t) return t;
      if (e.t === "leva") return "The State cannot";
      if (e.t === "legame") return "The railway opens";
      if (e.t === "filone") return `${L}: the ore`;
      if (e.t === "fame") return `Hunger ${a(L)}`;
      if (e.t === "migrazione") return `People leave ${L}`;
      if (e.k === "cantiere") return e.t === "nascita" ? "Work starts on the railway" : "The rails have arrived";
      if (!tipo[e.k]) return L;
      if (e.o != null) return e.t === "nascita" ? `The State opens ${un(e.k)} ${a(L)}` : `The State's ${tipo[e.k][0]} ${a(L)} closes`;
      return su(k > 1 ? `${k} ${tipo[e.k][1]}` : un(e.k)) + (e.t === "nascita" ? (k > 1 ? " open " : " opens ") : (k > 1 ? " close " : " closes ")) + a(L);
    },
    nRifiuto:"The order cost nothing.", nCantiere:"The State pays for it, month by month.", nFerrovia: (x, d) => `It cost the State <b>${x}</b> over ${d}.`, nOpera: (x) => `The State put in <b>${x}</b>.`,
    nOperaChiusa: (x, r, d) => `The State had put in <b>${x}</b>` + (r ? `, and got <b>${r}</b> back` : ", and got nothing back") + `. It lasted ${d}.`,
    nGente: (L, x, y) => `<b>${x}</b> people live ${a(L)} now; a year ago ${y}.`, nQui: (x, k, y) => `<b>${x}</b> ${x === 1 ? tipo[k][0] : tipo[k][1]} here now; a year ago ${y}.`,
    spesi:"spent", inPiedi:"standing", chiuse:"closed", oFerrovia: (A, B) => `${A}–${B} railway`, oNome: (k, L) => `${su(tipo[k] ? tipo[k][0] : k)} ${a(L)}`,
    oCantiere: (d, x) => `being built for ${d}, <b>${x}</b> so far`, oAperta: (d, x) => `open for ${d}, cost <b>${x}</b>`, oViva: (d, x) => `standing for ${d}, cost <b>${x}</b>`,
    oChiusa: (anno, d, x, r) => `closed in year ${anno}, after ${d}. It cost <b>${x}</b>, ` + (r ? `<b>${r}</b> came back.` : "nothing came back."), oRifiuto:"An order the world did not take", oNiente:"The State has not built anything yet.",
    nOpere: (k) => `${k} ${k === 1 ? "work" : "works"}`,
    cVuoto:"Nobody lives here.", cPiu:"More people than a year ago.", cMeno:"Fewer people than a year ago.", cPari:"As many people as a year ago.", cClic:"Click to know why.", cAb: (x) => `${x} people`,
    modo: {fiume:"The river", strada:"The road", montagna:"The mountain road", pista:"The track", ferrovia:"The railway"}, fra: (A, B) => `from ${A} to ${B}, `,
    alMese: (x, b) => `${x} t of ${b} a month`, piena:"It is full: carriers ask for more.", nessunoPorta:"Nobody carries anything on it now.",
    colle:"the people of the valley", futuro:"still to be lived", gente: (x) => `${x} people`, pCantiere:"work starts on the railway", pApre:"the railway opens", pFame:"hunger", pOpera: (x) => `the State opens: ${x}`,
    anno: String, titoloGente: (d) => `${d} in a year`,
  };
})();
