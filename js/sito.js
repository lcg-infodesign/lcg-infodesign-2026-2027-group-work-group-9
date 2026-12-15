// la home è in HTML e CSS (index.html, css/style.css): qui numeri, pulsanti del canvas e rotella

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

// scrive i numeri nei testi: <span data-statistica="proteste">
function scriviNumeri() {
  let voci = selectAll('[data-statistica]');
  for (let i = 0; i < voci.length; i++) {
    let nome = voci[i].attribute('data-statistica');
    voci[i].html(nfc(numeri[nome]));
  }
}

// la ✕ nasconde il riquadro "How to read the map"
function chiudiIstruzioni() {
  select('#istruzioni').hide();
}

// salva un'area cliccabile del canvas
function aggiungiPulsante(x, y, w, h, meta) {
  pulsanti.push({ x: x, y: y, w: w, h: h, meta: meta });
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

// sopra il pannello la rotella scorre il pannello, se è più lungo dello schermo; altrimenti la pagina
function mouseWheel(event) {
  if (dentroPannello(mouseX, mouseY) && altezzaContenuto > pannello.h) {
    scorriPannello(event.delta);
    redraw();
    return false;
  }
}
