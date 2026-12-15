// riquadro "How to read the map"

let istruzioniAperte = true;
let istruzioni;

const MARGINE_ISTRUZIONI = 28;

// le parole con * davanti sono in grassetto
const PARAGRAFI = [
  '*Click *on a country to visualize the *volume *of *protests associated with each macro-category.',
  '*Select a macro-category to explore its prevalence across European countries.',
  '*Shift *+ *click a second country, or a second region, to compare them.'
];

function disegnaIstruzioni() {
  if (!istruzioniAperte) {
    return;
  }
  istruzioni = { x: riquadro.x + 30, y: CORNICE + 30, w: 340, h: 400 };
  let x = istruzioni.x;
  let y = istruzioni.y;

  noStroke();
  fill(0, 30);
  rect(x, y + 5, istruzioni.w, istruzioni.h, 28);

  stroke(TESTO);
  strokeWeight(1);
  fill(255);
  rect(x, y, istruzioni.w, istruzioni.h, 28);

  let c = pulsanteChiudi();
  noFill();
  circle(c.x, c.y, 32);
  noStroke();
  fill(TESTO);
  textFont(fontTesto);
  textWeight(400);
  textSize(14);
  textAlign(CENTER, CENTER);
  text('✕', c.x, c.y);

  textFont(fontTitoli);
  textSize(40);
  textAlign(LEFT, TOP);
  text('How to', x + MARGINE_ISTRUZIONI, y + MARGINE_ISTRUZIONI);
  text('read the map', x + MARGINE_ISTRUZIONI, y + MARGINE_ISTRUZIONI + 38);

  textFont(fontTesto);
  textSize(17);
  let yRiga = y + MARGINE_ISTRUZIONI + 96;
  let larghezza = istruzioni.w - 2 * MARGINE_ISTRUZIONI;
  for (let i = 0; i < PARAGRAFI.length; i++) {
    yRiga = paragrafo(PARAGRAFI[i], x + MARGINE_ISTRUZIONI, yRiga, larghezza, 25) + 16;
  }
}

// centro della X
function pulsanteChiudi() {
  return { x: istruzioni.x + istruzioni.w - 34, y: istruzioni.y + 34 };
}

function dentroIstruzioni(x, y) {
  if (!istruzioniAperte) {
    return false;
  }
  return x >= istruzioni.x && x <= istruzioni.x + istruzioni.w && y >= istruzioni.y && y <= istruzioni.y + istruzioni.h;
}

function sopraChiudi(x, y) {
  if (!istruzioniAperte) {
    return false;
  }
  let c = pulsanteChiudi();
  return dist(x, y, c.x, c.y) <= 16;
}

// la X chiude il riquadro
function clicIstruzioni(x, y) {
  if (sopraChiudi(x, y)) {
    istruzioniAperte = false;
    redraw();
  }
}
