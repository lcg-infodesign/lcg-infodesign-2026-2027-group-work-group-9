//  sketch.js: la mappa (p5 + p5.geo).
//  Le nazioni sono colorate in base alle proteste; la cornice intorno contiene
//  le 12 categorie e il pannello a sinistra mostra i numeri di ciò che si sceglie.

const SIDES = {// dove sta ogni categoria nella cornice
  top: ['m1', 'm2', 'm3', 'm4'],
  right: ['m5', 'm6'],
  bottom: ['m7', 'm8', 'm9', 'm10'],
  left: ['m11', 'm12'],
};
const VIEW = { west: -25, east: 44, north: 67, south: 34.6 };// la parte d'Europa da inquadrare
const FRAME = 50;// spessore della cornice (px)

let shapes = [];// le nazioni: { iso2, poly (lat/lon), rings (px) }
let view, area;// proiezione di p5.geo e rettangolo della mappa sullo schermo
let DATA = {};// nazione → { tot, mac: { categoria → proteste } }
let selCountry = null;// nazione scelta
let selCat = null;// categoria scelta
let hover = null;// nazione sotto il mouse


async function setup() {
  const table = await loadTable('data/proteste.csv', ',', 'header');
  readData(table);                  

  const canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent('stage');
  canvas.mousePressed(clickMap);      // solo i clic sulla mappa: cornice e pannello stanno sopra il canvas
  textFont('Inter Tight');

  // somma le proteste per nazione e per categoria
  for (const r of State.records) {
    if (!DATA[r.cty]) DATA[r.cty] = { tot: 0, mac: {} };     // prima riga di questa nazione
    if (!DATA[r.cty].mac[r.mot]) DATA[r.cty].mac[r.mot] = 0;  // prima riga di questa categoria
    DATA[r.cty].tot += r.value;
    DATA[r.cty].mac[r.mot] += r.value;
  }

  buildFrame();
  layout();
  updatePanel();
  writeNumbers();                     
  noLoop();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  layout();
  redraw();
}

// la mappa occupa lo spazio a destra del pannello: si calcola la proiezione e si
// trasformano i confini delle nazioni da lat/lon a pixel una volta sola
function layout() {
  const panel = (width - 2 * FRAME) / 4;                // il pannello è un quarto dello spazio dentro la cornice
  // la larghezza del pannello va al css (variabile --pw in fasce.css): il pannello è HTML, non è nel canvas
  document.documentElement.style.setProperty('--pw', panel - 5 + 'px');

  area = { x: FRAME + panel, y: FRAME, w: width - 2 * FRAME - panel, h: height - 2 * FRAME };
  // fitView dà centro e zoom per inquadrare VIEW; project() vuole anche la misura, quindi la aggiungiamo
  view = p5.geo.fitView(VIEW, area.w, area.h, { padding: 16 });
  view.width = area.w;
  view.height = area.h;

  shapes = [];
  for (const poly of geoPolygons(EUROPE_GEO)) {
    // ogni forma ha un contorno esterno e, a volte, dei buchi: li mettiamo tutti in "rings"
    const rings = [toPixels(poly.outer)];
    for (const hole of poly.holes) rings.push(toPixels(hole));
    shapes.push({ iso2: poly.properties.iso2, poly: poly, rings: rings });
  }
}

// trasforma un contorno di punti lat/lon in punti in pixel.
// La Russia passa da +180° a −180° di longitudine: i suoi punti negativi si fermano a 179,9°,
// così il suo estremo est resta fuori dallo schermo a destra invece di attraversare la mappa
function toPixels(ring) {
  let minLon = 180;
  let maxLon = -180;
  for (const q of ring) {
    minLon = min(minLon, q.lon);
    maxLon = max(maxLon, q.lon);
  }
  const wraps = maxLon - minLon > 180;  // vero solo per la Russia

  const points = [];
  for (const q of ring) {
    let lon = q.lon;
    if (wraps && lon < 0) lon = 179.9;
    points.push(toScreen(q.lat, lon));
  }
  return points;
}

// da latitudine/longitudine a pixel dello schermo, e ritorno
function toScreen(lat, lon) {
  const p = p5.geo.project(lat, lon, view);
  return { x: p.x + area.x, y: p.y + area.y };
}
function toLatLon(x, y) {
  return p5.geo.unproject(x - area.x, y - area.y, view);
}

// ---------------------------------------------------------------------
//  DISEGNO
// ---------------------------------------------------------------------
function draw() {
  clear();
  strokeWeight(0.7);

  // le nazioni
  for (const s of shapes) {
    fill(countryColor(s.iso2));
    stroke(255);
    if (s.iso2 && (s.iso2 === selCountry || s.iso2 === hover)) { stroke(0); strokeWeight(1.5); }
    beginShape();
    for (const ring of s.rings) {
      beginContour();
      for (const p of ring) vertex(p.x, p.y);
      endContour(CLOSE);
    }
    endShape();
    strokeWeight(0.7);
  }

  // le sigle
  noStroke();
  fill(0);
  textAlign(CENTER, CENTER);
  textSize(9);
  for (const paese of PAESI) {         // [iso2, iso3, nome, peso, lat, lon] (js/data.js)
    const p = toScreen(paese[4], paese[5]);
    if (p.x > area.x) text(paese[1], p.x, p.y);   // non sotto il pannello
  }
}

// colore di una nazione: grigio (o il colore della categoria scelta), più scuro con più proteste.
// La scala è a radice quadrata (sqrt), così le nazioni più grandi non schiacciano le altre
function countryColor(c) {
  if (!DATA[c]) return color(247);                     // nazione senza dati
  const value = selCat ? DATA[c].mac[selCat] || 0 : DATA[c].tot;
  const t = sqrt(value / maxValue());
  const dark = selCat ? color(State.mot(selCat).color) : color(108);
  const col = lerpColor(color(225), dark, t);
  if (selCountry && c !== selCountry) col.setAlpha(110);   // con una nazione scelta, le altre più chiare
  return col;
}

// il valore più alto fra le nazioni (in tutto, o per la categoria scelta)
function maxValue() {
  let m = 1;
  for (const c in DATA) m = max(m, selCat ? DATA[c].mac[selCat] || 0 : DATA[c].tot);
  return m;
}

// ---------------------------------------------------------------------
//  CORNICE (le 12 categorie) E PANNELLO
//  Sono HTML (posizionati dal css), scritti con select() e .html() di p5
// ---------------------------------------------------------------------

// scrive le 12 categorie nella cornice e dice cosa fare al clic su ognuna
function buildFrame() {
  let html = '';
  for (const side in SIDES) {
    html += `<div class="band ${side}">`;
    for (const id of SIDES[side]) {
      const m = State.mot(id);
      html += `<div class="macro" data-m="${id}"><span class="ms" style="color:${m.color}">${m.icon}</span>` +
        `<div class="t"><span>${m.full}</span><b></b></div></div>`;
    }
    html += `</div>`;
  }
  select('#frame').html(html);

  for (const m of MOTIVI) {
    select(`.macro[data-m="${m.id}"]`).mouseClicked(() => {
      selCat = selCat === m.id ? null : m.id;          // di nuovo la stessa: la si toglie
      updatePanel();
      redraw();
    });
  }
}

// riscrive il pannello di sinistra e i numeri nella cornice
function updatePanel() {
  let html;
  if (selCountry) html = countryHTML(selCountry);
  else if (selCat) html = categoryHTML(selCat);
  else html = europeHTML();
  select('#detail').html(html);

  for (const m of MOTIVI) {
    const n = selCountry ? DATA[selCountry].mac[m.id] || 0 : totalOf(m.id);
    select(`.macro[data-m="${m.id}"] b`).html(nfc(n));
    select(`.macro[data-m="${m.id}"]`).style('background', selCat === m.id ? '#ebe8e2' : '');
  }
}

// le proteste di una categoria in tutta Europa
function totalOf(cat) {
  let s = 0;
  for (const c in DATA) s += DATA[c].mac[cat] || 0;
  return s;
}

// una riga con nome, numero e barretta (per gli elenchi del pannello)
function row(label, value, maxV, col) {
  return `<div class="mrow"><span>${label}</span><b>${nfc(value)}</b>` +
    `<div class="track"><i style="width:${value / maxV * 100}%;background:${col}"></i></div></div>`;
}

// le tre schede del pannello: tutta l'Europa, una categoria, una nazione.
// Gli elenchi si ordinano dal più grande al più piccolo con sort((a, b) => b − a)
function europeHTML() {
  const list = Object.keys(DATA).sort((a, b) => DATA[b].tot - DATA[a].tot);
  let tot = 0;
  for (const c of list) tot += DATA[c].tot;
  let html = `<h2>Europe</h2><div class="big">${nfc(tot)}</div><div class="note">protests, 2020–2025</div>` +
    `<p class="note">Click a category to colour the countries by it, or a country to see its numbers.</p>` +
    `<h3>Countries with the most protests</h3>`;
  for (const c of list.slice(0, 10)) html += row(State.countryName(c), DATA[c].tot, DATA[list[0]].tot, '#8e8e93');
  return html;
}

function categoryHTML(cat) {
  const m = State.mot(cat);
  const list = Object.keys(DATA).filter(c => DATA[c].mac[cat]).sort((a, b) => DATA[b].mac[cat] - DATA[a].mac[cat]);
  let html = `<h2>${m.full}</h2><div class="big">${nfc(totalOf(cat))}</div><div class="note">protests, 2020–2025</div>` +
    `<h3>Countries</h3>`;
  for (const c of list) html += row(State.countryName(c), DATA[c].mac[cat], DATA[list[0]].mac[cat], m.color);
  return html;
}

function countryHTML(c) {
  const d = DATA[c];
  const cats = MOTIVI.filter(m => d.mac[m.id]).sort((a, b) => d.mac[b.id] - d.mac[a.id]);
  let html = `<h2>${State.countryName(c)}</h2><div class="big">${nfc(d.tot)}</div><div class="note">protests, 2020–2025</div>` +
    `<h3>By category</h3>`;
  for (const m of cats) html += row(m.full, d.mac[m.id], d.mac[cats[0].id], m.color);
  return html;
}

// ---------------------------------------------------------------------
//  MOUSE E TASTIERA
// ---------------------------------------------------------------------

// la nazione sotto il punto (x, y) dello schermo, o null
function countryAt(x, y) {
  if (x < area.x || x > area.x + area.w || y < area.y || y > area.y + area.h) return null;   // fuori dalla mappa
  const q = toLatLon(x, y);
  for (const s of shapes) {
    if (DATA[s.iso2] && p5.geo.containsLatLon(s.poly, q.lat, q.lon)) return s.iso2;
  }
  return null;
}

// il mouse sopra una nazione: contorno nero e cursore a manina, per far capire che si può cliccare
function mouseMoved() {
  const c = countryAt(mouseX, mouseY);
  if (c !== hover) {
    hover = c;
    cursor(c ? HAND : ARROW);
    redraw();
  }
}

// clic sul canvas (vedi setup): sceglie la nazione
function clickMap() {
  const c = countryAt(mouseX, mouseY);
  selCountry = c === selCountry ? null : c;             // clic sul mare (c = null) o di nuovo sulla stessa: la si toglie
  updatePanel();
  redraw();
}

// Esc: si torna all'inizio
function keyPressed() {
  if (key === 'Escape') {
    selCountry = null;
    selCat = null;
    updatePanel();
    redraw();
  }
}
