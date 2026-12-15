// bandiere e dati delle nazioni nel pannello (dati in schede.js)

let bandiere = {};

// bandiere (country-flag-icons), una per nazione
async function caricaBandiere() {
  for (let i = 0; i < PAESI.length; i++) {
    let c = PAESI[i][0];
    try {
      bandiere[c] = await loadImage('img/bandiere/' + c + '.svg');
    } catch (errore) {
      bandiere[c] = null;
    }
  }
}

// 10 px, maiuscolo, grigio
function etichettaPiccola(testo, x, y) {
  stile(fontTesto, 10, 400, TESTO_CHIARO);
  spaziatura(0.4);
  text(testo.toUpperCase(), x, y);
  spaziatura(0);
}

// due colonne: etichetta piccola e valore sotto
function quattroDati(voci, y) {
  for (let i = 0; i < voci.length; i++) {
    let x = pannello.x + PAD_SINISTRA + (i % 2) * 126;
    let yDato = y + 209 + floor(i / 2) * 41;
    etichettaPiccola(voci[i][0], x, yDato + 7);
    stile(fontTesto, 14, 500, TESTO);
    text(voci[i][1], x, yDato + 25);
  }
}

// capitale, popolazione, superficie, età mediana
function datiNazione(c, y) {
  let s = SCHEDE_NAZIONI[c];
  if (s == undefined) {
    return;
  }
  let eta = '—';
  if (s.eta_mediana) {
    eta = round(s.eta_mediana) + ' years';
  }
  quattroDati([['Capital', s.capitale], ['Population', popolazioneBreve(s.popolazione)], ['Area', superficieBreve(s.superficie)], ['Median age', eta]], y);
}

// le stesse voci sommate per le nazioni del dataset
function datiEuropa(y) {
  let quante = 0;
  let persone = 0;
  let area = 0;
  let anni = 0;
  let personeConEta = 0;
  for (let i = 0; i < PAESI.length; i++) {
    let s = SCHEDE_NAZIONI[PAESI[i][0]];
    if (dati[PAESI[i][0]] && s) {
      quante++;
      persone += s.popolazione;
      // della Russia conta solo la parte europea
      if (s.superficie_europea) {
        area += s.superficie_europea;
      } else {
        area += s.superficie;
      }
      if (s.eta_mediana) {
        anni += s.eta_mediana * s.popolazione;
        personeConEta += s.popolazione;
      }
    }
  }
  quattroDati([['Countries', quante], ['Population', popolazioneBreve(persone)], ['Area', superficieBreve(area)], ['Median age', round(anni / personeConEta) + ' years']], y);
}

// 59500000 → 59.5 million
function popolazioneBreve(n) {
  if (n >= 1000000) {
    return round(n / 1000000, 1) + ' million';
  }
  return nfc(n);
}

// 301340 → 301,340 km² (il Vaticano resta coi decimali)
function superficieBreve(n) {
  if (n < 1) {
    return n + ' km²';
  }
  return nfc(round(n)) + ' km²';
}

