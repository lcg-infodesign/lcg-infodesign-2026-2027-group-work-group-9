// clic, tasti e cursore

// mano sopra quello che si può cliccare (niente hover sulla mappa)
function mouseMoved() {
  let x = mouseX;
  let y = mouseY - mappaY();
  let sopra = pulsanteIn(mouseX, mouseY) != -1;
  if (!sopra && !sopraNav(mouseY)) {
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

  let regione = regioneIn(x, y);
  if (regione) {
    scegliRegione(regione);
    return;
  }

  // il mare non cambia niente: all'Europa si torna dal percorso o con Esc
  let c = nazioneIn(x, y);
  if (c && c != nazioneScelta) {
    nazioneScelta = c;
    regioneScelta = null;
    aggiornaPannello();
    redraw();
  }
}

// pulsante: torna all'Europa, sceglie una categoria o scorre a una sezione
function usaPulsante(meta) {
  if (meta == 'europa') {
    tornaEuropa();
  } else if (meta == 'nazione') {
    tornaNazione();
  } else if (State.mot(meta)) {
    cambiaCategoria(meta);
  } else {
    vaiA(meta);
  }
}

// Esc: torna all'Europa
function keyPressed() {
  if (key == 'Escape') {
    categoriaScelta = null;
    tornaEuropa();
  }
}
