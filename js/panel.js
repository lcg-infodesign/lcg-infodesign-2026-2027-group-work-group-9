// pannello di sinistra, uguale per Europa e nazione

let pannello;
let scorrimento = 0;
let altezzaContenuto = 0;
let yTesto = 0;

const PAD_SINISTRA = 18;
const PAD_DESTRA = 20;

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
  if (regioneScelta) {
    schedaRegione(zoomNazione, regioneScelta);
  } else {
    schedaArea(nazioneScelta);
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

// c = nazione, null = tutta l'Europa
function schedaArea(c) {
  let nome = 'Europe';
  if (c) {
    nome = State.countryName(c);
  }

  percorso(c);
  etichetta(nome);

  // numero grande: tutto, o solo la categoria scelta
  let m = null;
  let totale = totaleArea(c, null);
  if (categoriaScelta) {
    m = State.mot(categoriaScelta);
    totale = totaleArea(c, categoriaScelta);
  }
  yTesto += 8;
  stile(fontTesto, 42, 600, TESTO);
  scriviRighe(nfc(totale), 46, 0);

  if (m) {
    nota(m.full + ', 2020–2025');
  } else {
    nota('protests, 2020–2025');
  }
  if (c) {
    nota(classifica(c));
  }

  // categoria scelta: le sue 6 sottocategorie in quest'area
  if (m) {
    sottotitolo('Subcategories');
    let voci = sottocategorie(c, m);
    voci.sort(dalPiuGrande);
    elenco(voci, false);
  }

  sottotitolo('By category');
  let voci = [];
  let ids = ordineAlfabetico();
  for (let i = 0; i < ids.length; i++) {
    let k = State.mot(ids[i]);
    voci.push({ nome: k.full, valore: totaleArea(c, k.id), colore: k.color, id: k.id });
  }
  elenco(voci, true);
}

// Europe / Francia: Europe è cliccabile e torna all'Europa
function percorso(c) {
  stile(fontTesto, 14, 400, TESTO_CHIARO);
  let x = pannello.x + PAD_SINISTRA;
  let y = yTesto + 10;
  if (c) {
    fill(TESTO);
    text('Europe', x, y);
    let w = textWidth('Europe');
    stroke(TESTO);
    line(x, y + 9, x + w, y + 9);
    noStroke();
    pulsantePannello(x, y - 10, w, 20, 'europa');
    fill(TESTO_CHIARO);
    text('  /  ' + State.countryName(c), x + w, y);
  } else {
    text('Europe', x, y);
  }
  yTesto += 30;
}

// nome bianco su etichetta nera
function etichetta(nome) {
  stile(fontTitoli, 32, 400, 255);
  let x = pannello.x + PAD_SINISTRA;
  let w = min(textWidth(nome.toUpperCase()) + 20, larghezzaTesto());
  fill(0);
  rect(x, yTesto, w, 44);
  fill(255);
  text(accorcia(nome.toUpperCase(), w - 20), x + 10, yTesto + 23);
  yTesto += 44;
}

// proteste di nazione (o Europa), tutte o di una categoria
function totaleArea(c, cat) {
  if (c) {
    if (cat) {
      return protesteDi(c, cat);
    }
    return dati[c].tot;
  }
  if (cat) {
    return totaleCategoria(cat);
  }
  let s = 0;
  for (let i = 0; i < PAESI.length; i++) {
    if (dati[PAESI[i][0]]) {
      s += dati[PAESI[i][0]].tot;
    }
  }
  return s;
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

// righe con nome, numero e barra; cliccabili = scelgono la categoria
function elenco(voci, cliccabili) {
  let x = pannello.x + PAD_SINISTRA;
  let larghezza = larghezzaTesto();
  let massimo = 1;
  for (let i = 0; i < voci.length; i++) {
    massimo = max(massimo, voci[i].valore);
  }

  for (let i = 0; i < voci.length; i++) {
    let v = voci[i];
    let y = yTesto + 4;

    // la categoria scelta ha un fondo
    if (cliccabili && v.id == categoriaScelta) {
      noStroke();
      fill('#e5e5ea');
      rect(x - 6, y - 3, larghezza + 12, 34, 6);
    }
    if (cliccabili) {
      pulsantePannello(x, y - 3, larghezza, 34, v.id);
    }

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
    rect(x, y + 22, larghezza * v.valore / massimo, 4, 2);

    yTesto += 34;
  }
}

// area cliccabile del pannello, sullo schermo e solo se visibile
function pulsantePannello(x, y, w, h, meta) {
  if (y + h > pannello.y && y < pannello.y + pannello.h) {
    aggiungiPulsante(x, y + mappaY(), w, h, meta);
  }
}

// per sort(): dal valore più grande
function dalPiuGrande(a, b) {
  return b.valore - a.valore;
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
