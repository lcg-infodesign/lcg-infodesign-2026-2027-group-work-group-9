// clic, tasti e cursore

// mano sopra quello che si può cliccare (niente hover sulla mappa)
function mouseMoved() {
  let x = mouseX;
  let y = mouseY;
  let sopra = pulsanteIn(mouseX, mouseY) != -1;
  if (!sopra) {
    sopra = nazioneIn(x, y) != null || cellaIn(x, y) != null || sopraChiudi(x, y);
  }
  if (sopra) {
    cursor(HAND);
  } else {
    cursor(ARROW);
  }
}

// pulsanti, istruzioni, cornice e infine nazioni
function clic() {
  let p = pulsanteIn(mouseX, mouseY);
  if (p != -1) {
    usaPulsante(pulsanti[p].meta);
    return;
  }

  let x = mouseX;
  let y = mouseY;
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

  // Shift + clic: seconda regione o nazione da confrontare
  let regione = regioneIn(x, y);
  if (regione && keyIsDown(SHIFT) && regioneScelta) {
    scegliConfronto(regione, regioneScelta);
    return;
  }
  if (regione) {
    confronto = null;
    scegliRegione(regione);
    return;
  }

  // fuori dalla nazione ingrandita o sul mare: un passo indietro
  let c = nazioneIn(x, y);
  if (c == null || (zoomNazione && c != zoomNazione)) {
    if (dentroRiquadro(x, y)) {
      passoIndietro();
    }
    return;
  }

  if (zoomNazione) {
    return;
  }
  if (keyIsDown(SHIFT) && nazioneScelta) {
    scegliConfronto(c, nazioneScelta);
    return;
  }
  if (c != nazioneScelta) {
    confronto = null;
    nazioneScelta = c;
    regioneScelta = null;
    aggiornaPannello();
    redraw();
  }
}

// pulsante: torna indietro, chiude o sceglie una categoria
function usaPulsante(meta) {
  if (meta == 'europa') {
    tornaEuropa();
  } else if (meta == 'nazione') {
    tornaNazione();
  } else if (meta == 'chiudiConfronto') {
    chiudiConfronto();
  } else if (meta == 'chiudiCategoria') {
    cambiaCategoria(categoriaScelta);
  } else if (State.mot(meta)) {
    cambiaCategoria(meta);
  }
}

// Esc: torna all'Europa
function keyPressed() {
  if (key == 'Escape') {
    categoriaScelta = null;
    tornaEuropa();
  }
}
