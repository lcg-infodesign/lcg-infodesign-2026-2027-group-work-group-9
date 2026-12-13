// pannello di sinistra

let pannello;
let scorrimento = 0;
let altezzaContenuto = 0;
let yTesto = 0;

const PAD_SINISTRA = 18;
const PAD_DESTRA = 20;

// sceglie la scheda: nazione, categoria o Europa
function disegnaPannello() {
  stroke(LINEA);
  strokeWeight(1);
  fill(GRIGIO);
  rect(pannello.x, pannello.y, pannello.w, pannello.h, 12);

  push();
  beginClip();
  rect(pannello.x, pannello.y + 1, pannello.w, pannello.h - 2, 12);
  endClip();

  yTesto = pannello.y + 20 - scorrimento;
  if (nazioneScelta) {
    schedaNazione(nazioneScelta);
  } else if (categoriaScelta) {
    schedaCategoria(categoriaScelta);
  } else {
    schedaEuropa();
  }
  altezzaContenuto = yTesto + scorrimento - pannello.y + 24;
  pop();
}

// nuova scheda: torna in cima
function aggiornaPannello() {
  scorrimento = 0;
}

function dentroPannello(x, y) {
  return x >= pannello.x && x <= pannello.x + pannello.w && y >= pannello.y && y <= pannello.y + pannello.h;
}

// scroll dentro il pannello, senza uscire dal contenuto
function scorriPannello(delta) {
  let massimo = max(0, altezzaContenuto - pannello.h);
  scorrimento = constrain(scorrimento + delta, 0, massimo);
}

// scheda iniziale: tutta l'Europa
function schedaEuropa() {
  let voci = [];
  let tot = 0;
  for (let i = 0; i < PAESI.length; i++) {
    let c = PAESI[i][0];
    if (dati[c]) {
      voci.push({ nome: State.countryName(c), valore: dati[c].tot, colore: '#8e8e93' });
      tot += dati[c].tot;
    }
  }

  titolo('Europe', tot);
  nota('Click a category to colour the countries by it, or a country to see its numbers.');
  sottotitolo('What moves Europe to the streets?');
  graficoAnni(null);
  sottotitolo('Countries with the most protests');
  elenco(voci, 10);
}

// scheda di una categoria: le nazioni
function schedaCategoria(cat) {
  let m = State.mot(cat);
  let voci = [];
  for (let i = 0; i < PAESI.length; i++) {
    let c = PAESI[i][0];
    if (dati[c] && protesteDi(c, cat) > 0) {
      voci.push({ nome: State.countryName(c), valore: protesteDi(c, cat), colore: m.color });
    }
  }

  titolo(m.full, totaleCategoria(cat));
  sottotitolo('Countries');
  elenco(voci, voci.length);
}

// scheda di una nazione: anni e categorie
function schedaNazione(c) {
  let voci = [];
  for (let i = 0; i < MOTIVI.length; i++) {
    let m = MOTIVI[i];
    if (protesteDi(c, m.id) > 0) {
      voci.push({ nome: m.full, valore: protesteDi(c, m.id), colore: m.color });
    }
  }

  titolo(State.countryName(c), dati[c].tot);
  nota(classifica(c));

  // con una categoria scelta: le sue 6 sottocategorie
  if (categoriaScelta && protesteDi(c, categoriaScelta) > 0) {
    let m = State.mot(categoriaScelta);
    sottotitolo(m.short + ' in detail');
    elenco(sottocategorie(c, m), 6);
  }

  sottotitolo('What moves ' + State.countryName(c) + ' to the streets?');
  graficoAnni(c);
  sottotitolo('By category');
  elenco(voci, voci.length);
}

// proteste delle 6 sottocategorie in una nazione
function sottocategorie(c, m) {
  let voci = [];
  for (let i = 0; i < m.micro.length; i++) {
    let n = 0;
    for (let j = 0; j < State.records.length; j++) {
      let r = State.records[j];
      if (r.cty == c && r.sub == m.micro[i].id) {
        n += r.value;
      }
    }
    voci.push({ nome: m.micro[i].full, valore: n, colore: m.color });
  }
  return voci;
}

// nome e numero grande
function titolo(nome, totale) {
  yTesto += 16;
  stile(fontTitoli, 36, 400, TESTO);
  scriviRighe(nome, 38, 0);

  yTesto += 8;
  stile(fontTesto, 42, 600, TESTO);
  scriviRighe(nfc(totale), 46, 0);

  nota('protests, 2020–2025');
}

function nota(testo) {
  yTesto += 4;
  stile(fontTesto, 15, 300, TESTO_CHIARO);
  scriviRighe(testo, 20, 0);
}

function sottotitolo(testo) {
  yTesto += 20;
  stile(fontMono, 14, 400, TESTO_CHIARO);
  scriviRighe(testo.toUpperCase(), 18, 2);
  yTesto += 6;
}

// righe con nome, numero e barra
function elenco(voci, quante) {
  voci.sort(dalPiuGrande);
  let x = pannello.x + PAD_SINISTRA;
  let larghezza = larghezzaTesto();

  for (let i = 0; i < min(quante, voci.length); i++) {
    let v = voci[i];
    let y = yTesto + 4;

    stile(fontTesto, 14, 400, TESTO_CHIARO);
    textAlign(RIGHT, CENTER);
    text(nfc(v.valore), x + larghezza, y + 10);
    let spazioNome = larghezza - textWidth(nfc(v.valore)) - 8;

    stile(fontTesto, 15, 400, TESTO);
    textAlign(LEFT, CENTER);
    text(accorcia(v.nome, spazioNome), x, y + 10);

    noStroke();
    fill('#e5e5ea');
    rect(x, y + 22, larghezza, 4, 2);
    fill(v.colore);
    rect(x, y + 22, larghezza * v.valore / voci[0].valore, 4, 2);

    yTesto += 34;
  }
}

// per sort(): dal valore più grande
function dalPiuGrande(a, b) {
  return b.valore - a.valore;
}

// barre per anno, divise per categoria
function graficoAnni(c) {
  let totali = [];
  let perCategoria = [];
  for (let i = 0; i < ANNI.length; i++) {
    totali.push(0);
    perCategoria.push({});
  }

  for (let i = 0; i < State.records.length; i++) {
    let r = State.records[i];
    if (c == null || r.cty == c) {
      let a = ANNI.indexOf(r.year);
      if (perCategoria[a][r.mot] == undefined) {
        perCategoria[a][r.mot] = 0;
      }
      perCategoria[a][r.mot] += r.value;
      totali[a] += r.value;
    }
  }

  let massimo = max(totali);
  let x0 = pannello.x + PAD_SINISTRA;
  let colonna = (larghezzaTesto() - 5 * 8) / 6;
  let base = yTesto + 8 + 21 + 4 + 130;

  for (let i = 0; i < ANNI.length; i++) {
    let x = x0 + i * (colonna + 8);
    let alta = map(totali[i], 0, massimo, 0, 130);

    let y = base;
    noStroke();
    for (let j = 0; j < MOTIVI.length; j++) {
      let n = perCategoria[i][MOTIVI[j].id];
      if (n != undefined) {
        let h = alta * n / totali[i];
        fill(MOTIVI[j].color);
        rect(x, y - h, colonna, h);
        y -= h;
      }
    }

    stile(fontTesto, 12, 400, TESTO_CHIARO);
    textAlign(CENTER, CENTER);
    text(nfc(totali[i]), x + colonna / 2, base - alta - 4 - 10);

    stile(fontTesto, 13, 400, TESTO);
    textAlign(CENTER, CENTER);
    text(ANNI[i], x + colonna / 2, base + 4 + 10);
  }

  yTesto = base + 4 + 21 + 4;
}

// posizione e percentuale della nazione
function classifica(c) {
  let posizione = 1;
  let tutte = 0;
  let quante = 0;
  for (let i = 0; i < PAESI.length; i++) {
    let k = PAESI[i][0];
    if (dati[k]) {
      if (dati[k].tot > dati[c].tot) {
        posizione++;
      }
      tutte += dati[k].tot;
      quante++;
    }
  }
  let percentuale = round(dati[c].tot / tutte * 1000) / 10;
  return ordinale(posizione) + ' of ' + quante + ' countries · ' + percentuale + '% of Europe';
}

// 1 → 1st, 2 → 2nd, 3 → 3rd, 4 → 4th, 21 → 21st
function ordinale(n) {
  if (n % 10 == 1 && n != 11) {
    return n + 'st';
  } else if (n % 10 == 2 && n != 12) {
    return n + 'nd';
  } else if (n % 10 == 3 && n != 13) {
    return n + 'rd';
  }
  return n + 'th';
}

// proteste di una categoria in tutta Europa
function totaleCategoria(cat) {
  let s = 0;
  for (let i = 0; i < PAESI.length; i++) {
    if (dati[PAESI[i][0]]) {
      s += protesteDi(PAESI[i][0], cat);
    }
  }
  return s;
}

// font, dimensione, peso e colore insieme
function stile(font, dimensione, peso, colore) {
  noStroke();
  fill(colore);
  textFont(font);
  textSize(dimensione);
  textWeight(peso);
  textAlign(LEFT, CENTER);
}

function larghezzaTesto() {
  return pannello.w - PAD_SINISTRA - PAD_DESTRA;
}

// larghezza del testo, anche spaziato
function misura(testo, spazio) {
  if (spazio == 0) {
    return textWidth(testo);
  }
  return testo.length * (textWidth('M') + spazio);
}

// va a capo quando la riga è troppo lunga
function scriviRighe(testo, interlinea, spazio) {
  let parole = testo.split(' ');
  let riga = parole[0];
  for (let i = 1; i < parole.length; i++) {
    if (misura(riga + ' ' + parole[i], spazio) > larghezzaTesto()) {
      scriviRiga(riga, interlinea, spazio);
      yTesto += interlinea;
      riga = parole[i];
    } else {
      riga = riga + ' ' + parole[i];
    }
  }
  scriviRiga(riga, interlinea, spazio);
  yTesto += interlinea;
}

function scriviRiga(riga, interlinea, spazio) {
  let x = pannello.x + PAD_SINISTRA;
  let y = yTesto + interlinea / 2;
  if (spazio == 0) {
    text(riga, x, y);
  } else {
    // font a larghezza fissa: ogni lettera è larga come una M
    let lettera = textWidth('M') + spazio;
    for (let i = 0; i < riga.length; i++) {
      text(riga[i], x, y);
      x += lettera;
    }
  }
}

// taglia il testo con … se non ci sta
function accorcia(testo, spazio) {
  if (textWidth(testo) <= spazio) {
    return testo;
  }
  while (testo.length > 1 && textWidth(testo + '…') > spazio) {
    testo = testo.substring(0, testo.length - 1);
  }
  return testo + '…';
}
