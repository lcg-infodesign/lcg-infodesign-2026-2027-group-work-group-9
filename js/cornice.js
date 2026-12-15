// cornice: le 12 categorie sopra e sotto la mappa, in ordine alfabetico

const GRIGIO = '#f2f2f7';
const LINEA = '#d1d1d6';
const TESTO = '#1c1c1e';
const TESTO_CHIARO = '#6c6c70';

let fontIcone;

// id delle categorie in ordine alfabetico del nome inglese
function ordineAlfabetico() {
  let lista = MOTIVI.slice();
  lista.sort((a, b) => a.full.localeCompare(b.full));
  let ids = [];
  for (let i = 0; i < lista.length; i++) {
    ids.push(lista[i].id);
  }
  return ids;
}

// posizione delle 12 celle: 6 sopra e 6 sotto
function celleCornice() {
  let celle = [];
  let ids = ordineAlfabetico();
  // solo sopra e sotto la mappa, accanto al pannello
  let larga = (width - pannello.w) / 6;

  for (let i = 0; i < 6; i++) {
    let x = pannello.w + i * larga;
    celle.push({ id: ids[i], lato: 'top', x: x, y: 0, w: larga, h: CORNICE });
    celle.push({ id: ids[i + 6], lato: 'bottom', x: x, y: height - CORNICE, w: larga, h: CORNICE });
  }
  return celle;
}

function disegnaCornice() {
  noStroke();
  fill(GRIGIO);
  rect(pannello.w, 0, width, CORNICE);
  rect(pannello.w, height - CORNICE, width, CORNICE);

  let celle = celleCornice();
  for (let i = 0; i < celle.length; i++) {
    disegnaCella(celle[i]);
  }

  stroke(LINEA);
  strokeWeight(1);
  line(pannello.w, CORNICE, width, CORNICE);
  line(pannello.w, height - CORNICE, width, height - CORNICE);
}

// cella: icona, nome, numero e la barra del colore
function disegnaCella(cella) {
  let m = State.mot(cella.id);

  noStroke();
  if (categoriaScelta == cella.id) {
    fill('#ebe8e2');
    rect(cella.x, cella.y, cella.w, cella.h);
  }

  stroke(LINEA);
  strokeWeight(1);
  if (cella.x > pannello.w) {
    line(cella.x, cella.y, cella.x, cella.y + cella.h);
  }

  noStroke();
  fill(m.color);
  let cy = cella.y + 19;
  if (cella.lato == 'top') {
    rect(cella.x + 16, cella.y + cella.h - 9, cella.w - 32, 4, 3);
  } else {
    rect(cella.x + 16, cella.y + 5, cella.w - 32, 4, 3);
    cy = cella.y + cella.h - 19;
  }

  let n = totaleCategoria(cella.id);
  if (regioneScelta) {
    n = numero(datoRegione(zoomNazione, regioneScelta).mac, cella.id);
  } else if (nazioneScelta) {
    n = protesteDi(nazioneScelta, cella.id);
  }

  push();
  translate(cella.x + cella.w / 2, cy);
  scriviCella(m, nfc(n), cella.w - 24);
  pop();
}

// icona, nome e numero centrati
function scriviCella(m, numero, spazio) {
  textFont(fontTesto);
  textSize(12);
  textWeight(400);
  let fisso = 20 + 8 + 8 + textWidth(numero);
  let nome = accorcia(m.full, spazio - fisso);

  let x = -(fisso + textWidth(nome)) / 2;
  textAlign(LEFT, CENTER);

  fill(m.color);
  textFont(fontIcone);
  textSize(18);
  text(m.icon, x, 0);

  textFont(fontTesto);
  textSize(12);
  fill(TESTO);
  text(nome, x + 28, 0);
  fill(TESTO_CHIARO);
  text(numero, x + 28 + textWidth(nome) + 8, 0);
}

// categoria sotto il punto, o null
function cellaIn(x, y) {
  let celle = celleCornice();
  for (let i = 0; i < celle.length; i++) {
    let c = celle[i];
    if (x >= c.x && x <= c.x + c.w && y >= c.y && y <= c.y + c.h) {
      return c.id;
    }
  }
  return null;
}

// stessa categoria: la toglie
function cambiaCategoria(id) {
  if (categoriaScelta == id) {
    categoriaScelta = null;
  } else {
    categoriaScelta = id;
  }
  aggiornaPannello();
  redraw();
}
