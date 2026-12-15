// fasce: dalle celle della cornice alle nazioni, con curve di Bézier

const PUNTI_CURVA = 30;

// nazione scelta: le sue 12 fasce; solo categoria: fasce verso tutte le nazioni
function disegnaFasce() {
  // nazione ingrandita: niente fasce, si vede la nazione
  if (zoomNazione) {
    return;
  }
  if (nazioneScelta) {
    fasceNazione(nazioneScelta);
  } else if (categoriaScelta) {
    fasceCategoria(categoriaScelta);
  }
}

// punto della nazione sullo schermo (dove c'è la sigla)
function puntoNazione(c) {
  let paese = findCountry(c);
  return suSchermo(paese[4], paese[5]);
}

// da dove parte la fascia: bordo interno della cella
function bordoCella(cella) {
  if (cella.lato == 'bottom') {
    return height - CORNICE;
  }
  return CORNICE;
}

// una fascia per categoria, larga quanto le proteste nella nazione
function fasceNazione(c) {
  let arrivo = puntoNazione(c);
  let celle = celleCornice();

  // la categoria più grande ha la fascia più larga
  let massimo = 1;
  for (let i = 0; i < celle.length; i++) {
    massimo = max(massimo, protesteDi(c, celle[i].id));
  }

  noStroke();
  for (let i = 0; i < celle.length; i++) {
    let cella = celle[i];
    let n = protesteDi(c, cella.id);
    if (n > 0) {
      let larga = (cella.w - 32) * n / massimo;
      let partenza = { x: cella.x + cella.w / 2, y: bordoCella(cella) };

      // con una categoria scelta le altre fasce si vedono appena
      let colore = color(State.mot(cella.id).color);
      colore.setAlpha(150);
      if (categoriaScelta && categoriaScelta != cella.id) {
        colore.setAlpha(30);
      }
      fill(colore);
      fascia(partenza, arrivo, max(larga, 1), max(larga * 0.2, 1));
    }
  }
}

// dalla cella della categoria a ogni nazione, una accanto all'altra
function fasceCategoria(cat) {
  let celle = celleCornice();
  let cella = null;
  for (let i = 0; i < celle.length; i++) {
    if (celle[i].id == cat) {
      cella = celle[i];
    }
  }

  // nazioni da ovest a est, così le fasce si incrociano poco
  let voci = [];
  for (let i = 0; i < PAESI.length; i++) {
    let c = PAESI[i][0];
    if (dati[c] && protesteDi(c, cat) > 0) {
      voci.push({ n: protesteDi(c, cat), punto: puntoNazione(c) });
    }
  }
  voci.sort((a, b) => a.punto.x - b.punto.x);

  // la cella si divide tra le nazioni: più proteste, fascia più larga
  let totale = totaleCategoria(cat);
  let x = cella.x + 16;
  let colore = color(State.mot(cat).color);
  colore.setAlpha(140);
  noStroke();
  fill(colore);
  for (let i = 0; i < voci.length; i++) {
    let larga = (cella.w - 32) * voci[i].n / totale;
    let partenza = { x: x + larga / 2, y: bordoCella(cella) };
    fascia(partenza, voci[i].punto, max(larga, 0.8), max(larga * 0.3, 0.8));
    x += larga;
  }
}

// due curve di Bézier, una per bordo, chiuse in una forma
function fascia(a, b, largaA, largaB) {
  // i punti di controllo stanno a metà altezza: la fascia scende dritta e poi curva
  let yMezzo = (a.y + b.y) / 2;

  beginShape();
  // bordo sinistro, dalla cella alla nazione
  for (let i = 0; i <= PUNTI_CURVA; i++) {
    let t = i / PUNTI_CURVA;
    let x = bezierPoint(a.x - largaA / 2, a.x - largaA / 2, b.x - largaB / 2, b.x - largaB / 2, t);
    let y = bezierPoint(a.y, yMezzo, yMezzo, b.y, t);
    vertex(x, y);
  }
  // bordo destro, dalla nazione alla cella
  for (let i = PUNTI_CURVA; i >= 0; i--) {
    let t = i / PUNTI_CURVA;
    let x = bezierPoint(a.x + largaA / 2, a.x + largaA / 2, b.x + largaB / 2, b.x + largaB / 2, t);
    let y = bezierPoint(a.y, yMezzo, yMezzo, b.y, t);
    vertex(x, y);
  }
  endShape(CLOSE);
}
