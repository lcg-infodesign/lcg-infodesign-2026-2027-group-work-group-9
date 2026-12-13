// la pagina è più alta del canvas: si disegna tutto spostato in su di scrollPagina

const ALTEZZA_NAV = 56;
const VOCI_NAV = [['Home', 'hero'], ['Team', 'team'], ['Method', 'method'], ['Explore', 'mappa']];

let scrollPagina = 0;
let obiettivo = null;
let inizio = { hero: 0, about: 0, team: 0, method: 0, mappa: 3000 };
let altezzaTeam = 1200;

let margine = 32;
let xColonna;
let larghezzaColonna;

let pulsanti = [];
let pulsanteSotto = -1;

let numeri;

// numeri usati nei testi del sito
function contaNumeri() {
  numeri = { proteste: 0, nazioni: PAESI.length, categorie: MOTIVI.length, sottocategorie: 0, perCategoria: {} };

  for (let i = 0; i < MOTIVI.length; i++) {
    numeri.perCategoria[MOTIVI[i].id] = 0;
    numeri.sottocategorie += MOTIVI[i].micro.length;
  }
  for (let i = 0; i < State.records.length; i++) {
    let r = State.records[i];
    numeri.perCategoria[r.mot] += r.value;
    numeri.proteste += r.value;
  }
}

// le sezioni una sotto l'altra
function disegnaSito() {
  margine = 32;
  if (width < 760) {
    margine = 16;
  }
  larghezzaColonna = min(width, 1120) - 2 * margine;
  xColonna = (width - larghezzaColonna) / 2;
  pulsanti = [];

  let y = -scrollPagina;
  inizio.hero = y + scrollPagina;
  y = sezioneHero(y);
  inizio.about = y + scrollPagina;
  y = sezioneAbout(y);
  inizio.team = y + scrollPagina;
  y = sezioneTeam(y);
  inizio.method = y + scrollPagina;
  y = sezioneMethod(y);
  inizio.mappa = y + scrollPagina;
}

// barra in alto con i link
function disegnaNav() {
  if (!navVisibile()) {
    return;
  }
  noStroke();
  fill(255, 235);
  rect(0, 0, width, ALTEZZA_NAV);
  if (scrollPagina > 8) {
    stroke(LINEA);
    line(0, ALTEZZA_NAV, width, ALTEZZA_NAV);
  }

  noStroke();
  fill(TESTO);
  textFont(fontTitoli);
  textWeight(400);
  textSize(18);
  textAlign(LEFT, CENTER);
  text('Europe in Protest', margine, ALTEZZA_NAV / 2);
  aggiungiPulsante(margine, 10, textWidth('Europe in Protest'), 36, 'hero');

  textFont(fontTesto);
  textWeight(500);
  textSize(14);
  textAlign(CENTER, CENTER);
  let x = width - margine;
  for (let i = VOCI_NAV.length - 1; i >= 0; i--) {
    let esplora = VOCI_NAV[i][1] == 'mappa';
    if (width < 760 && !esplora) {
      continue;
    }
    let testo = VOCI_NAV[i][0].toUpperCase();
    let w = textWidth(testo) + 24;
    x -= w;
    let sopra = aggiungiPulsante(x, 12, w, 32, VOCI_NAV[i][1]);

    noStroke();
    if (esplora) {
      fill(TESTO);
    } else if (sopra) {
      fill(GRIGIO);
    } else {
      noFill();
    }
    rect(x, 12, w, 32, 8);

    if (esplora) {
      fill(255);
    } else if (sopra) {
      fill(TESTO);
    } else {
      fill(TESTO_CHIARO);
    }
    text(testo, x + w / 2, ALTEZZA_NAV / 2);
    x -= 4;
  }
}

// salva un'area cliccabile, dice se il mouse è sopra
function aggiungiPulsante(x, y, w, h, meta) {
  pulsanti.push({ x: x, y: y, w: w, h: h, meta: meta });
  return mouseX >= x && mouseX <= x + w && mouseY >= y && mouseY <= y + h;
}

// pulsante sotto il punto, o -1
function pulsanteIn(x, y) {
  for (let i = pulsanti.length - 1; i >= 0; i--) {
    let p = pulsanti[i];
    if (x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h) {
      return i;
    }
  }
  return -1;
}

// dove inizia la mappa sullo schermo
function mappaY() {
  return inizio.mappa - scrollPagina;
}

// la mappa occupa tutto lo schermo
function mappaPiena() {
  return scrollPagina >= inizio.mappa - 1;
}

function navVisibile() {
  return scrollPagina < inizio.mappa - 20;
}

function sopraNav(y) {
  return navVisibile() && y < ALTEZZA_NAV;
}

// scroll del pannello o della pagina
function mouseWheel(event) {
  if (mappaPiena() && dentroPannello(mouseX, mouseY)) {
    scorriPannello(event.delta);
  } else {
    obiettivo = null;
    scrollPagina = constrain(scrollPagina + event.delta, 0, inizio.mappa);
  }
  redraw();
  return false;
}

// scorre fino a una sezione
function vaiA(meta) {
  obiettivo = constrain(inizio[meta], 0, inizio.mappa);
  loop();
}

// a ogni disegno si avvicina un po' all'obiettivo
function animaScorrimento() {
  if (obiettivo == null) {
    return;
  }
  scrollPagina = lerp(scrollPagina, obiettivo, 0.15);
  if (abs(scrollPagina - obiettivo) < 1) {
    scrollPagina = obiettivo;
    obiettivo = null;
    noLoop();
  }
}
