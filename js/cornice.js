// cornice: le 12 categorie intorno alla mappa

const LATI = {
  top: ['m1', 'm2', 'm3', 'm4'],
  right: ['m5', 'm6'],
  bottom: ['m7', 'm8', 'm9', 'm10'],
  left: ['m11', 'm12'],
};

const GRIGIO = '#f2f2f7';
const LINEA = '#d1d1d6';
const TESTO = '#1c1c1e';
const TESTO_CHIARO = '#6c6c70';

let fontIcone;
let cellaSotto = null;

// posizione delle 12 celle
function celleCornice() {
  let celle = [];
  let largaSopra = (width - 2 * CORNICE) / 4;
  let altaLato = (height - 2 * CORNICE) / 2;

  for (let i = 0; i < 4; i++) {
    let x = CORNICE + i * largaSopra;
    celle.push({ id: LATI.top[i], lato: 'top', x: x, y: 0, w: largaSopra, h: CORNICE });
    celle.push({ id: LATI.bottom[i], lato: 'bottom', x: x, y: height - CORNICE, w: largaSopra, h: CORNICE });
  }
  for (let i = 0; i < 2; i++) {
    let y = CORNICE + i * altaLato;
    celle.push({ id: LATI.left[i], lato: 'left', x: 0, y: y, w: CORNICE, h: altaLato });
    celle.push({ id: LATI.right[i], lato: 'right', x: width - CORNICE, y: y, w: CORNICE, h: altaLato });
  }
  return celle;
}

function disegnaCornice() {
  noStroke();
  fill(GRIGIO);
  rect(0, 0, width, CORNICE);
  rect(0, height - CORNICE, width, CORNICE);
  rect(0, CORNICE, CORNICE, height - 2 * CORNICE);
  rect(width - CORNICE, CORNICE, CORNICE, height - 2 * CORNICE);

  let celle = celleCornice();
  for (let i = 0; i < celle.length; i++) {
    disegnaCella(celle[i]);
  }

  stroke(LINEA);
  strokeWeight(1);
  line(0, CORNICE, width, CORNICE);
  line(0, height - CORNICE, width, height - CORNICE);
  line(CORNICE, CORNICE, CORNICE, height - CORNICE);
  line(width - CORNICE, CORNICE, width - CORNICE, height - CORNICE);
}

// cella con il testo girato sui lati
function disegnaCella(cella) {
  let m = State.mot(cella.id);

  noStroke();
  if (categoriaScelta == cella.id) {
    fill('#ebe8e2');
    rect(cella.x, cella.y, cella.w, cella.h);
  } else if (cellaSotto == cella.id) {
    fill('#e5e5ea');
    rect(cella.x, cella.y, cella.w, cella.h);
  }

  stroke(LINEA);
  strokeWeight(1);
  if (cella.lato == 'top' || cella.lato == 'bottom') {
    if (cella.x > CORNICE) {
      line(cella.x, cella.y, cella.x, cella.y + cella.h);
    }
  } else if (cella.y > CORNICE) {
    line(cella.x, cella.y, cella.x + cella.w, cella.y);
  }

  noStroke();
  fill(m.color);
  let cx = cella.x + cella.w / 2;
  let cy = cella.y + cella.h / 2;
  let angolo = 0;
  let lunghezza = cella.w;

  if (cella.lato == 'top') {
    rect(cella.x + 16, cella.y + cella.h - 9, cella.w - 32, 4, 3);
    cy = cella.y + 19;
  } else if (cella.lato == 'bottom') {
    rect(cella.x + 16, cella.y + 5, cella.w - 32, 4, 3);
    cy = cella.y + cella.h - 19;
  } else if (cella.lato == 'left') {
    rect(cella.x + cella.w - 9, cella.y + 16, 4, cella.h - 32, 3);
    cx = cella.x + 19;
    angolo = -HALF_PI;
    lunghezza = cella.h;
  } else {
    rect(cella.x + 5, cella.y + 16, 4, cella.h - 32, 3);
    cx = cella.x + cella.w - 19;
    angolo = HALF_PI;
    lunghezza = cella.h;
  }

  let n = totaleCategoria(cella.id);
  if (nazioneScelta) {
    n = protesteDi(nazioneScelta, cella.id);
  }

  push();
  translate(cx, cy);
  rotate(angolo);
  scriviCella(m, nfc(n), lunghezza - 24);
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
