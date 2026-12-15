// fasce: dalle celle della cornice alle nazioni, con curve di Bézier

const PUNTI_CURVA = 30;

let crescita = 1;       // 0 → 1: quanto sono lunghe le fasce
let sceltaFasce = '';   // scelta del disegno precedente

// scelta cambiata: le fasce ripartono da zero e crescono
function animaFasce() {
  let scelta = nazioneScelta + '/' + categoriaScelta + '/' + zoomNazione + '/' + regioneScelta + '/' + confronto;
  if (scelta != sceltaFasce) {
    sceltaFasce = scelta;
    crescita = 0;
  }
  crescita = lerp(crescita, 1, 0.12);
  if (crescita > 0.995) {
    crescita = 1;
  }
}

// nazione (o regione) scelta: le sue 12 fasce; con la sola categoria la mappa si colora
function disegnaFasce() {
  if (zoomNazione) {
    fasceRegioni();
  } else if (nazioneScelta && confronto) {
    coppia(dati[nazioneScelta].mac, puntoNazione(nazioneScelta), dati[confronto].mac, puntoNazione(confronto));
  } else if (nazioneScelta) {
    fasceVerso(puntoNazione(nazioneScelta), dati[nazioneScelta].mac, 0, 0);
  }
}

// dentro la nazione ingrandita le fasce vanno alle regioni
function fasceRegioni() {
  let c = zoomNazione;
  if (regioneScelta && confronto) {
    coppia(datoRegione(c, regioneScelta).mac, puntoRegione(regioneScelta), datoRegione(c, confronto).mac, puntoRegione(confronto));
  } else if (regioneScelta) {
    fasceVerso(puntoRegione(regioneScelta), datoRegione(c, regioneScelta).mac, 0, 0);
  }
}

// punto della nazione sullo schermo (dove c'è la sigla)
function puntoNazione(c) {
  let paese = findCountry(c);
  return suSchermo(paese[4], paese[5]);
}

// media dei punti del pezzo più grande della regione
function puntoRegione(nome) {
  let contorno = [];
  for (let i = 0; i < formeRegioni.length; i++) {
    let f = formeRegioni[i];
    if (f.nome == nome && f.contorni[0].length > contorno.length) {
      contorno = f.contorni[0];
    }
  }
  let x = 0;
  let y = 0;
  for (let i = 0; i < contorno.length; i++) {
    x += contorno[i].x;
    y += contorno[i].y;
  }
  return { x: x / contorno.length, y: y / contorno.length };
}

// da dove parte la fascia: bordo interno della cella
function bordoCella(cella) {
  if (cella.lato == 'bottom') {
    return height - CORNICE;
  }
  return CORNICE;
}

// proteste di una categoria (0 se non ci sono)
function numero(mac, id) {
  if (mac[id] == undefined) {
    return 0;
  }
  return mac[id];
}

// due aree a confronto: stessa scala, una parte da sinistra e una da destra
function coppia(macA, puntoA, macB, puntoB) {
  let massimo = 1;
  let celle = celleCornice();
  for (let i = 0; i < celle.length; i++) {
    massimo = max(massimo, numero(macA, celle[i].id), numero(macB, celle[i].id));
  }
  fasceVerso(puntoA, macA, massimo, -1);
  fasceVerso(puntoB, macB, massimo, 1);
}

// una fascia per categoria verso il punto, larga quanto le proteste
// massimo 0 = la categoria più grande riempie la cella; lato -1/1 = mezza cella
function fasceVerso(arrivo, mac, massimo, lato) {
  let celle = celleCornice();
  if (massimo == 0) {
    massimo = 1;
    for (let i = 0; i < celle.length; i++) {
      massimo = max(massimo, numero(mac, celle[i].id));
    }
  }

  noStroke();
  for (let i = 0; i < celle.length; i++) {
    let cella = celle[i];
    let n = numero(mac, cella.id);
    if (n > 0) {
      let spazio = cella.w - 32;
      if (lato != 0) {
        spazio = spazio / 2;
      }
      let larga = spazio * n / massimo;
      let partenza = { x: cella.x + cella.w / 2 + lato * cella.w / 4, y: bordoCella(cella) };

      // con una categoria scelta le altre fasce si vedono appena
      let colore = color(State.mot(cella.id).color);
      colore.setAlpha(150);
      // nel confronto la seconda area è più chiara, come nel pannello
      if (lato == 1) {
        colore.setAlpha(70);
      }
      if (categoriaScelta && categoriaScelta != cella.id) {
        colore.setAlpha(30);
      }
      fill(colore);
      fascia(partenza, arrivo, max(larga, 1), max(larga * 0.2, 1));
    }
  }
}

// due curve di Bézier, una per bordo, chiuse in una forma
// la curva si ferma a t = crescita: così la fascia si allunga
function fascia(a, b, largaA, largaB) {
  // i punti di controllo stanno a metà altezza: la fascia scende dritta e poi curva
  let yMezzo = (a.y + b.y) / 2;

  beginShape();
  // bordo sinistro, dalla cella alla nazione
  for (let i = 0; i <= PUNTI_CURVA; i++) {
    let t = i / PUNTI_CURVA * crescita;
    let x = bezierPoint(a.x - largaA / 2, a.x - largaA / 2, b.x - largaB / 2, b.x - largaB / 2, t);
    let y = bezierPoint(a.y, yMezzo, yMezzo, b.y, t);
    vertex(x, y);
  }
  // bordo destro, dalla nazione alla cella
  for (let i = PUNTI_CURVA; i >= 0; i--) {
    let t = i / PUNTI_CURVA * crescita;
    let x = bezierPoint(a.x + largaA / 2, a.x + largaA / 2, b.x + largaB / 2, b.x + largaB / 2, t);
    let y = bezierPoint(a.y, yMezzo, yMezzo, b.y, t);
    vertex(x, y);
  }
  endShape(CLOSE);
}
