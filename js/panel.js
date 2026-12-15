// pannello di sinistra: colonna grigia alta quanto la mappa

let pannello;
let scorrimento = 0;
let altezzaContenuto = 0;
let yTesto = 0;

const PAD_SINISTRA = 20;
const PAD_DESTRA = 21;
const INIZIO_RIGHE = 313;     // le righe partono sempre qui

function disegnaPannello() {
  noStroke();
  fill(GRIGIO);
  rect(pannello.x, pannello.y, pannello.w, pannello.h);
  stroke(LINEA);
  strokeWeight(1);
  line(pannello.x + pannello.w, pannello.y, pannello.x + pannello.w, pannello.y + pannello.h);

  push();
  beginClip();
  rect(pannello.x, pannello.y, pannello.w, pannello.h);
  endClip();

  yTesto = pannello.y - scorrimento;
  if (confronto) {
    schedaConfronto();
  } else if (regioneScelta) {
    schedaRegione(zoomNazione, regioneScelta);
  } else if (categoriaScelta) {
    schedaCategoria(categoriaScelta, nazioneScelta);
  } else {
    schedaArea(nazioneScelta);
  }
  altezzaContenuto = yTesto + scorrimento - pannello.y + 28;
  pop();
}

// spazio in più tra le lettere, in pixel
function spaziatura(px) {
  drawingContext.letterSpacing = px + 'px';
}

// nuova scheda: torna in cima
function aggiornaPannello() {
  scorrimento = 0;
  scriviIndirizzo();
}

function dentroPannello(x, y) {
  return x >= pannello.x && x <= pannello.x + pannello.w && y >= pannello.y && y <= pannello.y + pannello.h;
}

// scroll dentro il pannello, senza uscire dal contenuto
function scorriPannello(delta) {
  let massimo = max(0, altezzaContenuto - pannello.h);
  scorrimento = constrain(scorrimento + delta, 0, massimo);
}

// c = nazione, null = tutta l'Europa: totale, dati e le 12 categorie
function schedaArea(c) {
  let y = yTesto;
  if (c) {
    briciole([['Europe', 'europa'], [State.countryName(c), '']], y);
    testa(State.countryName(c), bandiere[c], null, y);
    totale(totaleArea(c, null), y);
    datiNazione(c, y);
  } else {
    briciole([['Europe', '']], y);
    testa('Europe', null, null, y);
    totale(totaleArea(null, null), y);
    datiEuropa(y);
  }

  let voci = [];
  let ids = ordineAlfabetico();
  for (let i = 0; i < ids.length; i++) {
    let k = State.mot(ids[i]);
    voci.push({ nome: k.full, valore: totaleArea(c, k.id), colore: k.color, icona: k.icon, id: k.id });
  }
  righe(voci, y + INIZIO_RIGHE, true);
}

// categoria scelta, in Europa o in una nazione: le sue sottocategorie
function schedaCategoria(cat, c) {
  let m = State.mot(cat);
  let y = yTesto;
  if (c) {
    briciole([['Europe', 'europa'], [State.countryName(c), 'chiudiCategoria'], [m.full, '']], y);
  } else {
    briciole([['Europe', 'europa'], [m.full, '']], y);
  }
  testa(m.full, null, m.icon, y);
  totale(totaleArea(c, cat), y);

  // solo quelle con proteste, in ordine alfabetico
  let voci = [];
  let tutte = sottocategorie(c, m);
  for (let i = 0; i < tutte.length; i++) {
    if (tutte[i].valore > 0) {
      voci.push(tutte[i]);
    }
  }
  voci.sort((a, b) => a.nome.localeCompare(b.nome));
  if (voci.length == 0) {
    stile(fontTesto, 12, 400, TESTO_CHIARO);
    text('No protests on this theme.', pannello.x + PAD_SINISTRA, y + 230);
    yTesto = y + 240;
    return;
  }
  righe(voci, y + 230, false);
}

// Europe / Italy: tutti cliccabili tranne l'ultimo
function briciole(voci, y) {
  let x = pannello.x + PAD_SINISTRA;
  for (let i = 0; i < voci.length; i++) {
    let ultima = i == voci.length - 1;
    if (ultima) {
      stile(fontTesto, 12, 500, TESTO);
      text(accorcia(voci[i][0], pannello.x + pannello.w - PAD_DESTRA - x), x, y + 23);
    } else {
      stile(fontTesto, 12, 400, TESTO_CHIARO);
      text(voci[i][0], x, y + 23);
      let w = textWidth(voci[i][0]);
      pulsantePannello(x, y + 14, w, 18, voci[i][1]);
      fill(LINEA);
      text('/', x + w + 6, y + 23);
      x += w + 17;
    }
  }
}

// nome bianco su rettangolo nero, con la bandiera o l'icona davanti
function testa(nome, bandiera, icona, y) {
  let x = pannello.x + PAD_SINISTRA;
  let dentro = 0;
  if (bandiera || icona) {
    dentro = 29;
  }

  stile(fontMono, 21, 400, 255);
  spaziatura(1.785);
  let parole = accorcia(nome.toUpperCase(), larghezzaTesto() - dentro);
  let w = textWidth(parole) + dentro;
  fill(0);
  rect(x - 5, y + 45, w + 10, 38);

  if (bandiera) {
    image(bandiera, x, y + 57, 21, 14);
  }
  if (icona) {
    fill(255);
    textFont(fontIcone);
    textSize(21);
    text(icona, x, y + 64);
    textFont(fontMono);
    textSize(21);
  }
  fill(255);
  text(parole, x + dentro, y + 64);
  spaziatura(0);
}

// "PROTESTS" piccolo e sotto il numero grande
function totale(n, y) {
  let x = pannello.x + PAD_SINISTRA;
  etichettaPiccola(n == 1 ? 'protest' : 'protests', x, y + 145);
  stile(fontMono, 40, 400, TESTO);
  text(nfc(n), x, y + 176);
  yTesto = y + 190;
}

// icona, nome, barra su traccia grigia e numero a destra
function righe(voci, y, cliccabili) {
  let x = pannello.x + PAD_SINISTRA;
  let larga = larghezzaTesto();
  let massimo = 1;
  for (let i = 0; i < voci.length; i++) {
    massimo = max(massimo, voci[i].valore);
  }

  for (let i = 0; i < voci.length; i++) {
    let v = voci[i];

    // la categoria scelta ha un fondo
    if (cliccabili && v.id == categoriaScelta) {
      noStroke();
      fill('#e5e5ea');
      rect(x - 6, y - 3, larga + 12, 41, 6);
    }

    let xNome = x;
    if (v.icona) {
      noStroke();
      fill(v.colore);
      textFont(fontIcone);
      textSize(17);
      textAlign(LEFT, CENTER);
      text(v.icona, x, y + 9);
      xNome = x + 24;
    }
    stile(fontTesto, 12, 400, TESTO);
    text(accorcia(v.nome, x + larga - xNome), xNome, y + 9);

    fill('#e5e5ea');
    rect(x, y + 24, larga - 56, 8);
    fill(v.colore);
    rect(x, y + 24, (larga - 56) * v.valore / massimo, 8);

    stile(fontMono, 11, 400, TESTO_CHIARO);
    textAlign(RIGHT, CENTER);
    text(nfc(v.valore), x + larga, y + 28);

    if (cliccabili) {
      pulsantePannello(x, y, larga, 39, v.id);
    }
    y += 43;
  }
  yTesto = y;
}

// area cliccabile del pannello, solo se visibile
function pulsantePannello(x, y, w, h, meta) {
  if (y + h > pannello.y && y < pannello.y + pannello.h) {
    aggiungiPulsante(x, y, w, h, meta);
  }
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
