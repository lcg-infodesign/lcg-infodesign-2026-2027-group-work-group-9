// mappa delle proteste

const INQUADRATURA = { west: -25, east: 44, north: 67, south: 34.6 };

const CORNICE = 50;

let forme = [];
let vista;
let riquadro;

let dati = {};                // nazione → { tot, mac }

let nazioneScelta = null;
let categoriaScelta = null;

let fontTitoli;
let fontMono;
let fontTesto;

// carica dati e font, poi crea il canvas
async function setup() {
  let tabella = await loadTable('data/proteste.csv', ',', 'header');
  readData(tabella);
  await caricaRegioni();
  fontIcone = await loadFont('fonts/material-symbols.ttf');
  fontTitoli = await loadFont('fonts/RubikDirt-Regular.ttf');
  fontMono = await loadFont('fonts/ABCMaxiSharpMono-Regular-Trial.woff2');
  fontTesto = await loadFont('fonts/Inter.ttf');
  await caricaBandiere();

  // il canvas riempie la sezione della mappa
  let sezione = select('#explore');
  let canvas = createCanvas(sezione.width, sezione.height);
  canvas.parent(sezione);
  canvas.mousePressed(clic);
  select('#chiudi_istruzioni').mousePressed(chiudiIstruzioni);

  sommaProteste();
  contaNumeri();
  scriviNumeri();

  calcolaLayout();
  aggiornaPannello();
  noLoop();
  leggiIndirizzo();
  redraw();
}

// finestra ridimensionata: ricalcola tutto
function windowResized() {
  let sezione = select('#explore');
  resizeCanvas(sezione.width, sezione.height);
  calcolaLayout();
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
  // pannello alto quanto la mappa, largo 3 colonne della griglia
  let largo = max(260, width * 292 / 1440);
  pannello = { x: 0, y: 0, w: largo, h: height };

  riquadro = {
    x: largo,
    y: CORNICE,
    w: width - largo,
    h: height - 2 * CORNICE,
  };

  vista = p5.geo.fitView(inquadratura(), riquadro.w, riquadro.h, { padding: 16 });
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

  calcolaRegioni();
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

// la mappa; si ridisegna a ogni frame solo finché le fasce crescono
function draw() {
  background(255);
  pulsanti = [];
  animaFasce();
  disegnaMappa();

  if (crescita == 1) {
    noLoop();
  } else {
    loop();
  }
}

function disegnaMappa() {
  for (let i = 0; i < forme.length; i++) {
    let forma = forme[i];

    fill(coloreNazione(forma.iso2));
    // la nazione scelta ha il bordo, se non ha le regioni
    if (forma.iso2 && (forma.iso2 == nazioneScelta || forma.iso2 == confronto) && formeRegioni.length == 0) {
      stroke(0);
      strokeWeight(1.5);
    } else {
      stroke(255);
      strokeWeight(0.7);
    }

    disegnaForma(forma);
  }
  bordoSopra();

  // nazione ingrandita: le sue regioni
  disegnaRegioni();

  // fasce sopra le nazioni, sotto le sigle e il pannello
  disegnaFasce();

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

  // nella nazione ingrandita, sopra le sigle
  disegnaCitta();

  disegnaPannello();
  disegnaCornice();
  disegnaSuggerimento();
}

function disegnaForma(forma) {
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

// più proteste, colore più scuro (scala a radice quadrata)
function coloreNazione(c) {
  if (dati[c] == undefined) {
    return color(247);
  }

  // con le fasce la mappa resta grigia
  if (nazioneScelta) {
    if (c == nazioneScelta || c == confronto) {
      return color(170);
    }
    return color(225);
  }

  // solo categoria: dal grigio chiaro al colore della categoria
  let scuro = color(108);
  if (categoriaScelta) {
    scuro = color(State.mot(categoriaScelta).color);
  }
  let t = sqrt(valoreNazione(c) / valoreMassimo());
  return lerpColor(color(225), scuro, t);
}

// proteste della nazione: tutte o della categoria scelta
function valoreNazione(c) {
  if (categoriaScelta) {
    return protesteDi(c, categoriaScelta);
  }
  return dati[c].tot;
}

// il valore più alto fra le nazioni
function valoreMassimo() {
  let m = 1;
  for (let i = 0; i < PAESI.length; i++) {
    if (dati[PAESI[i][0]]) {
      m = max(m, valoreNazione(PAESI[i][0]));
    }
  }
  return m;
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
