// confronto: Shift + clic aggiunge una seconda nazione (o regione, nella nazione ingrandita)

let confronto = null;

// Shift + clic su un'area diversa da quella scelta: la confronta, di nuovo la toglie
function scegliConfronto(area, scelta) {
  if (area == scelta) {
    return;
  }
  if (area == confronto) {
    confronto = null;
  } else {
    confronto = area;
  }
  aggiornaPannello();
  redraw();
}

function chiudiConfronto() {
  confronto = null;
  aggiornaPannello();
  redraw();
}

// le due aree: nome, bandiera, categorie e totale
function areeConfronto() {
  if (zoomNazione) {
    let c = zoomNazione;
    let a = datoRegione(c, regioneScelta);
    let b = datoRegione(c, confronto);
    return [
      { nome: regioneScelta, bandiera: bandiere[c], mac: a.mac, tot: a.tot },
      { nome: confronto, bandiera: bandiere[c], mac: b.mac, tot: b.tot }
    ];
  }
  return [
    { nome: State.countryName(nazioneScelta), bandiera: bandiere[nazioneScelta], mac: dati[nazioneScelta].mac, tot: dati[nazioneScelta].tot },
    { nome: State.countryName(confronto), bandiera: bandiere[confronto], mac: dati[confronto].mac, tot: dati[confronto].tot }
  ];
}

// scheda con le due aree: la prima scura, la seconda chiara, come le barre
function schedaConfronto() {
  let aree = areeConfronto();
  let y = yTesto;
  let x = pannello.x + PAD_SINISTRA;

  if (zoomNazione) {
    briciole([['Europe', 'europa'], [State.countryName(zoomNazione), 'nazione'], ['Compare', '']], y);
  } else {
    briciole([['Europe', 'europa'], ['Compare', '']], y);
  }
  nomeConfronto(aree[0], y + 45, 0);
  nomeConfronto(aree[1], y + 89, '#8e8e93');

  // la × chiude il confronto
  stile(fontTesto, 16, 400, TESTO_CHIARO);
  textAlign(RIGHT, CENTER);
  text('×', x + larghezzaTesto(), y + 108);
  pulsantePannello(x + larghezzaTesto() - 20, y + 94, 24, 28, 'chiudiConfronto');

  // i due totali affiancati
  for (let i = 0; i < 2; i++) {
    let xt = x + i * 126;
    etichettaPiccola('protests', xt, y + 145);
    stile(fontMono, 28, 400, TESTO);
    text(nfc(aree[i].tot), xt, y + 170);
  }

  // per ogni categoria due barre, sulla stessa scala
  let ids = ordineAlfabetico();
  let massimo = 1;
  for (let i = 0; i < ids.length; i++) {
    massimo = max(massimo, numero(aree[0].mac, ids[i]), numero(aree[1].mac, ids[i]));
  }
  let larga = larghezzaTesto();
  let yRiga = y + 205;
  for (let i = 0; i < ids.length; i++) {
    let m = State.mot(ids[i]);

    if (m.id == categoriaScelta) {
      noStroke();
      fill('#e5e5ea');
      rect(x - 6, yRiga - 3, larga + 12, 47, 6);
    }
    fill(m.color);
    textFont(fontIcone);
    textSize(17);
    textAlign(LEFT, CENTER);
    text(m.icon, x, yRiga + 9);
    stile(fontTesto, 12, 400, TESTO);
    text(accorcia(m.full, larga - 24), x + 24, yRiga + 9);

    for (let j = 0; j < 2; j++) {
      let n = numero(aree[j].mac, m.id);
      let yb = yRiga + 22 + j * 9;
      fill('#e5e5ea');
      rect(x, yb, larga - 56, 6);
      let colore = color(m.color);
      if (j == 1) {
        colore.setAlpha(110);
      }
      fill(colore);
      rect(x, yb, (larga - 56) * n / massimo, 6);
      stile(fontMono, 10, 400, TESTO_CHIARO);
      textAlign(RIGHT, CENTER);
      text(nfc(n), x + larga, yb + 3);
    }
    pulsantePannello(x, yRiga, larga, 44, m.id);
    yRiga += 49;
  }
  yTesto = yRiga;
}

// nome su un rettangolo (nero o grigio) con la bandiera
function nomeConfronto(area, y, fondo) {
  let x = pannello.x + PAD_SINISTRA;
  stile(fontMono, 21, 400, 255);
  spaziatura(1.785);
  let parole = accorcia(area.nome.toUpperCase(), larghezzaTesto() - 60);
  fill(fondo);
  rect(x - 5, y, textWidth(parole) + 39, 38);
  if (area.bandiera) {
    image(area.bandiera, x, y + 12, 21, 14);
  }
  fill(255);
  text(parole, x + 29, y + 19);
  spaziatura(0);
}
