// mappa delle proteste

const INQUADRATURA = { west: -25, east: 44, north: 67, south: 34.6 };

const CORNICE = 50;

let forme = [];
let vista;
let riquadro;

let dati = {};                // nazione → { tot, mac }

let nazioneScelta = null;
let categoriaScelta = null;
let nazioneSotto = null;

let fontTitoli;
let fontMono;
let fontTesto;

// carica dati e font, poi crea il canvas
async function setup() {
  let tabella = await loadTable('data/proteste.csv', ',', 'header');
  readData(tabella);
  fontIcone = await loadFont('fonts/material-symbols.ttf');
  fontTitoli = await loadFont('fonts/RubikDirt-Regular.ttf');
  fontMono = await loadFont('fonts/CutiveMono-Regular.ttf');
  fontTesto = await loadFont('fonts/Inter.ttf');

  let canvas = createCanvas(windowWidth, windowHeight);
  canvas.mousePressed(clic);

  sommaProteste();
  contaNumeri();

  calcolaLayout();
  aggiornaPannello();
  noLoop();
  // prima prova: misura le altezze delle sezioni
  draw();
}

// finestra ridimensionata: ricalcola tutto
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  calcolaLayout();
  draw();
  redraw();
}

// totali per nazione e per categoria
function sommaProteste() {
  for (let i = 0; i < State.records.length; i++) {
    let r = State.records[i];

    if (dati[r.cty] == undefined) {
      dati[r.cty] = { tot: 0, mac: {} };
    }
    if (dati[r.cty].mac[r.mot] == undefined) {
      dati[r.cty].mac[r.mot] = 0;
    }

    dati[r.cty].tot += r.value;
    dati[r.cty].mac[r.mot] += r.value;
  }
}

// posizione di pannello e mappa, contorni in pixel
function calcolaLayout() {
  let terzo = (width - 2 * CORNICE) / 3;
  pannello = { x: CORNICE + 15, y: CORNICE + 15, w: terzo - 15, h: height - 2 * CORNICE - 30 };

  riquadro = {
    x: CORNICE + terzo,
    y: CORNICE,
    w: width - 2 * CORNICE - terzo,
    h: height - 2 * CORNICE,
  };

  vista = p5.geo.fitView(INQUADRATURA, riquadro.w, riquadro.h, { padding: 16 });
  vista.width = riquadro.w;
  vista.height = riquadro.h;

  forme = [];
  let poligoni = geoPolygons(EUROPE_GEO);

  for (let i = 0; i < poligoni.length; i++) {
    let poly = poligoni[i];
    let contorni = [inPixel(poly.outer)];

    for (let j = 0; j < poly.holes.length; j++) {
      contorni.push(inPixel(poly.holes[j]));
    }

    forme.push({ iso2: poly.properties.iso2, poly: poly, contorni: contorni });
  }
}

// da lat/lon a pixel
function inPixel(contorno) {
  let minLon = 180;
  let maxLon = -180;

  for (let i = 0; i < contorno.length; i++) {
    minLon = min(minLon, contorno[i].lon);
    maxLon = max(maxLon, contorno[i].lon);
  }

  // solo la Russia supera i 180°
  let russia = maxLon - minLon > 180;

  let punti = [];
  for (let i = 0; i < contorno.length; i++) {
    let lon = contorno[i].lon;
    if (russia && lon < 0) {
      lon = 179.9;
    }
    punti.push(suSchermo(contorno[i].lat, lon));
  }

  return punti;
}

// da lat/lon a punto sullo schermo
function suSchermo(lat, lon) {
  let p = p5.geo.project(lat, lon, vista);
  return { x: p.x + riquadro.x, y: p.y + riquadro.y };
}

// da punto sullo schermo a lat/lon
function inLatLon(x, y) {
  return p5.geo.unproject(x - riquadro.x, y - riquadro.y, vista);
}

// sito, mappa sotto le sezioni, nav sopra a tutto
function draw() {
  background(255);
  animaScorrimento();
  disegnaSito();

  if (mappaY() < height) {
    push();
    translate(0, mappaY());
    beginClip();
    rect(0, 0, width, height);
    endClip();
    disegnaMappa();
    pop();
  }
  disegnaNav();
}

function disegnaMappa() {
  for (let i = 0; i < forme.length; i++) {
    let forma = forme[i];

    fill(coloreNazione(forma.iso2));
    if (forma.iso2 && (forma.iso2 == nazioneScelta || forma.iso2 == nazioneSotto)) {
      stroke(0);
      strokeWeight(1.5);
    } else {
      stroke(255);
      strokeWeight(0.7);
    }

    beginShape();
    for (let j = 0; j < forma.contorni.length; j++) {
      let contorno = forma.contorni[j];
      beginContour();
      for (let k = 0; k < contorno.length; k++) {
        vertex(contorno[k].x, contorno[k].y);
      }
      endContour(CLOSE);
    }
    endShape();
  }

  noStroke();
  fill(0);
  textFont(fontTesto);
  textWeight(400);
  textAlign(CENTER, CENTER);
  textSize(9);
  for (let i = 0; i < PAESI.length; i++) {
    let p = suSchermo(PAESI[i][4], PAESI[i][5]);
    if (p.x > riquadro.x) {
      text(PAESI[i][1], p.x, p.y);
    }
  }

  disegnaPannello();
  disegnaCornice();
  disegnaIstruzioni();
}

// più proteste, colore più scuro (scala a radice quadrata)
function coloreNazione(c) {
  if (dati[c] == undefined) {
    return color(247);
  }

  let scuro = color(108);
  if (categoriaScelta) {
    scuro = color(State.mot(categoriaScelta).color);
  }

  let t = sqrt(valoreDi(c) / valoreMassimo());
  let colore = lerpColor(color(225), scuro, t);

  if (nazioneScelta && c != nazioneScelta) {
    colore.setAlpha(110);
  }
  return colore;
}

// il valore più alto fra le nazioni
function valoreMassimo() {
  let m = 1;
  for (let i = 0; i < PAESI.length; i++) {
    if (dati[PAESI[i][0]]) {
      m = max(m, valoreDi(PAESI[i][0]));
    }
  }
  return m;
}

// proteste della nazione, o solo della categoria scelta
function valoreDi(c) {
  if (categoriaScelta) {
    return protesteDi(c, categoriaScelta);
  }
  return dati[c].tot;
}

// proteste di una nazione in una categoria
function protesteDi(c, cat) {
  if (dati[c].mac[cat] == undefined) {
    return 0;
  }
  return dati[c].mac[cat];
}

// nazione sotto il punto, o null
function nazioneIn(x, y) {
  if (x < riquadro.x || x > riquadro.x + riquadro.w || y < riquadro.y || y > riquadro.y + riquadro.h) {
    return null;
  }

  let q = inLatLon(x, y);
  for (let i = 0; i < forme.length; i++) {
    let forma = forme[i];
    if (dati[forma.iso2] && p5.geo.containsLatLon(forma.poly, q.lat, q.lon)) {
      return forma.iso2;
    }
  }
  return null;
}

// evidenzia quello che c'è sotto il mouse
function mouseMoved() {
  // posizione del mouse dentro la mappa
  let x = mouseX;
  let y = mouseY - mappaY();

  let p = pulsanteIn(mouseX, mouseY);
  let c = null;
  let cella = null;
  if (p == -1 && !sopraNav(mouseY)) {
    c = nazioneIn(x, y);
    cella = cellaIn(x, y);
  }
  if (c != nazioneSotto || cella != cellaSotto || p != pulsanteSotto) {
    nazioneSotto = c;
    cellaSotto = cella;
    pulsanteSotto = p;
    redraw();
  }
  if (p != -1 || c || cella || sopraChiudi(x, y)) {
    cursor(HAND);
  } else {
    cursor(ARROW);
  }
}

// pulsanti, istruzioni, cornice e infine nazioni
function clic() {
  let p = pulsanteIn(mouseX, mouseY);
  if (p != -1) {
    vaiA(pulsanti[p].meta);
    return;
  }
  if (sopraNav(mouseY)) {
    return;
  }

  let x = mouseX;
  let y = mouseY - mappaY();
  if (dentroIstruzioni(x, y)) {
    clicIstruzioni(x, y);
    return;
  }
  if (dentroPannello(x, y)) {
    return;
  }

  let cella = cellaIn(x, y);
  if (cella) {
    cambiaCategoria(cella);
    return;
  }

  // stessa nazione o mare: torna all'Europa
  let c = nazioneIn(x, y);
  if (c == nazioneScelta) {
    nazioneScelta = null;
  } else {
    nazioneScelta = c;
  }
  aggiornaPannello();
  redraw();
}

// Esc: torna all'Europa
function keyPressed() {
  if (key == 'Escape') {
    nazioneScelta = null;
    categoriaScelta = null;
    aggiornaPannello();
    redraw();
  }
}
