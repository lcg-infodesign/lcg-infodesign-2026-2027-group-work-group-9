// la pagina è più alta del canvas: si disegna tutto spostato in su di scrollPagina

// altezza della nav, cambia con la scala in disegnaNav
let ALTEZZA_NAV = 56;

let scrollPagina = 0;
let obiettivo = null;
let inizio = { hero: 0, about: 0, method: 0, team: 0, mappa: 3000 };

let pulsanti = [];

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

// la home del Figma (home.js, metodo.js, team.js)
function disegnaSito() {
  disegnaHome();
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
