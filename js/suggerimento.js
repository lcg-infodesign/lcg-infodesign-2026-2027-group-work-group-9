// nazione sotto il mouse: bordo nero e riquadro con il numero

let nazioneSopra = null;

function aggiornaSopra() {
  let c = null;
  if (!zoomNazione && pulsanteIn(mouseX, mouseY) == -1 && !dentroPannello(mouseX, mouseY)) {
    c = nazioneIn(mouseX, mouseY);
  }
  // ridisegna solo se serve: il riquadro segue il mouse
  if (c || nazioneSopra) {
    nazioneSopra = c;
    redraw();
  }
}

// bordo nero sopra tutte le altre nazioni
function bordoSopra() {
  for (let i = 0; i < forme.length; i++) {
    if (nazioneSopra && forme[i].iso2 == nazioneSopra) {
      noFill();
      stroke(0);
      strokeWeight(1.5);
      disegnaForma(forme[i]);
    }
  }
}

function disegnaSuggerimento() {
  if (!nazioneSopra) {
    return;
  }
  let c = nazioneSopra;
  let nome = State.countryName(c);
  let riga = nfc(valoreNazione(c)) + ' protests · ';
  if (categoriaScelta) {
    riga += State.mot(categoriaScelta).full + ' · ';
  }
  riga += '2020–2025';
  let aiuto = 'click to see all its ribbons';

  textFont(fontTesto);
  textSize(13);
  textWeight(700);
  let largoNome = textWidth(nome);
  textWeight(400);
  let w = max(30 + largoNome + textWidth(' (' + State.label(c) + ')'), textWidth(riga)) + 24;
  let h = 76;

  // accanto al mouse, senza uscire dalla mappa
  let x = mouseX + 14;
  let y = mouseY + 14;
  if (x + w > riquadro.x + riquadro.w) {
    x = mouseX - 14 - w;
  }
  if (y + h > riquadro.y + riquadro.h) {
    y = mouseY - 14 - h;
  }

  stroke(TESTO);
  strokeWeight(1);
  fill(245, 245, 250);
  rect(x, y, w, h);

  if (bandiere[c]) {
    image(bandiere[c], x + 12, y + 13, 18, 12);
  }
  noStroke();
  fill(TESTO);
  textAlign(LEFT, TOP);
  textWeight(700);
  text(nome, x + 36, y + 11);
  textWeight(400);
  text(' (' + State.label(c) + ')', x + 36 + largoNome, y + 11);
  text(riga, x + 12, y + 31);
  fill(110);
  textSize(12);
  text(aiuto, x + 12, y + 51);
}
