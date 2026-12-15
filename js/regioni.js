// regioni: dettaglio dentro la nazione ingrandita

let poligoniRegioni = [];     // confini di tutte le regioni (data/regioni.json)
let datiRegioni = {};         // nazione → regione → { tot, mac, sub }
let formeRegioni = [];        // regioni della nazione ingrandita, in pixel
let regioneScelta = null;

// carica i due file; se mancano il sito funziona lo stesso, senza regioni
async function caricaRegioni() {
  try {
    let tabella = await loadTable('data/regioni.csv', ',', 'header');
    let geo = await loadJSON('data/regioni.json');
    sommaRegioni(tabella);
    poligoniRegioni = geoPolygons(geo);
  } catch (errore) {
    poligoniRegioni = [];
    datiRegioni = {};
  }
}

// totali per regione, per categoria e per sottocategoria
function sommaRegioni(tabella) {
  for (let i = 0; i < tabella.getRowCount(); i++) {
    let c = tabella.getString(i, 'country');
    let nome = tabella.getString(i, 'region');
    let sub = tabella.getString(i, 'subcategory');
    let n = tabella.getNum(i, 'protests');

    if (datiRegioni[c] == undefined) {
      datiRegioni[c] = {};
    }
    if (datiRegioni[c][nome] == undefined) {
      datiRegioni[c][nome] = { tot: 0, mac: {}, sub: {} };
    }

    let r = datiRegioni[c][nome];
    r.tot += n;
    aggiungi(r.mac, sub.split('.')[0], n);
    aggiungi(r.sub, sub, n);
  }
}

// somma n alla voce, anche se non c'è ancora
function aggiungi(oggetto, chiave, n) {
  if (oggetto[chiave] == undefined) {
    oggetto[chiave] = 0;
  }
  oggetto[chiave] += n;
}

// numeri di una regione (zero se non ha proteste)
function datoRegione(c, nome) {
  if (datiRegioni[c] && datiRegioni[c][nome]) {
    return datiRegioni[c][nome];
  }
  return { tot: 0, mac: {}, sub: {} };
}

// proteste della regione: tutte o della categoria scelta
function valoreRegione(c, nome) {
  let r = datoRegione(c, nome);
  if (categoriaScelta) {
    if (r.mac[categoriaScelta] == undefined) {
      return 0;
    }
    return r.mac[categoriaScelta];
  }
  return r.tot;
}

// contorni in pixel delle regioni della nazione ingrandita
function calcolaRegioni() {
  formeRegioni = [];
  if (!zoomNazione) {
    return;
  }

  for (let i = 0; i < poligoniRegioni.length; i++) {
    let poly = poligoniRegioni[i];
    if (poly.properties.iso2 == zoomNazione) {
      let contorni = [inPixel(poly.outer)];
      for (let j = 0; j < poly.holes.length; j++) {
        contorni.push(inPixel(poly.holes[j]));
      }
      formeRegioni.push({ nome: poly.properties.name, poly: poly, contorni: contorni });
    }
  }
}

// regioni sopra la nazione; quella scelta per ultima, col bordo nero
function disegnaRegioni() {
  let massimo = massimoRegioni();
  let scelta = [];

  for (let i = 0; i < formeRegioni.length; i++) {
    let forma = formeRegioni[i];
    fill(coloreRegione(forma.nome, massimo));
    stroke(255);
    strokeWeight(0.7);
    disegnaContorni(forma.contorni);
    if (forma.nome == regioneScelta) {
      scelta.push(forma);
    }
  }

  // una regione può avere più pezzi (isole)
  noFill();
  stroke(0);
  strokeWeight(1.5);
  for (let i = 0; i < scelta.length; i++) {
    disegnaContorni(scelta[i].contorni);
  }
}

function disegnaContorni(contorni) {
  beginShape();
  for (let j = 0; j < contorni.length; j++) {
    beginContour();
    for (let k = 0; k < contorni[j].length; k++) {
      vertex(contorni[j][k].x, contorni[j][k].y);
    }
    endContour(CLOSE);
  }
  endShape();
}

// il valore più alto fra le regioni della nazione
function massimoRegioni() {
  let m = 1;
  for (let i = 0; i < formeRegioni.length; i++) {
    m = max(m, valoreRegione(zoomNazione, formeRegioni[i].nome));
  }
  return m;
}

// come la mappa: radice quadrata, grigio o colore della categoria
function coloreRegione(nome, massimo) {
  let n = valoreRegione(zoomNazione, nome);
  if (n == 0) {
    return color(247);
  }

  let scuro = color(108);
  if (categoriaScelta) {
    scuro = color(State.mot(categoriaScelta).color);
  }
  return lerpColor(color(225), scuro, sqrt(n / massimo));
}

// regione sotto il punto, o null
function regioneIn(x, y) {
  if (formeRegioni.length == 0) {
    return null;
  }
  if (x < riquadro.x || x > riquadro.x + riquadro.w || y < riquadro.y || y > riquadro.y + riquadro.h) {
    return null;
  }

  let q = inLatLon(x, y);
  for (let i = 0; i < formeRegioni.length; i++) {
    if (p5.geo.containsLatLon(formeRegioni[i].poly, q.lat, q.lon)) {
      return formeRegioni[i].nome;
    }
  }
  return null;
}

// clic su una regione: la sceglie
function scegliRegione(nome) {
  if (nome != regioneScelta) {
    regioneScelta = nome;
    nazioneScelta = zoomNazione;
    aggiornaPannello();
    redraw();
  }
}

// dal percorso: torna alla nazione
function tornaNazione() {
  regioneScelta = null;
  nazioneScelta = zoomNazione;
  aggiornaPannello();
  redraw();
}

// scheda della regione, come quella della nazione
function schedaRegione(c, nome) {
  percorsoRegione(c, nome);
  etichetta(nome);

  let r = datoRegione(c, nome);
  let m = null;
  if (categoriaScelta) {
    m = State.mot(categoriaScelta);
  }

  yTesto += 8;
  stile(fontTesto, 42, 600, TESTO);
  scriviRighe(nfc(valoreRegione(c, nome)), 46, 0);

  if (m) {
    nota(m.full + ', 2020–2025');
  } else {
    nota('protests, 2020–2025');
  }
  nota(classificaRegione(c, nome));

  // categoria scelta: le sue 6 sottocategorie nella regione
  if (m) {
    sottotitolo('Subcategories');
    let voci = [];
    for (let i = 0; i < m.micro.length; i++) {
      let n = r.sub[m.micro[i].id];
      if (n == undefined) {
        n = 0;
      }
      voci.push({ nome: m.micro[i].full, valore: n, colore: m.color });
    }
    voci.sort(dalPiuGrande);
    elenco(voci, false);
  }

  sottotitolo('By category');
  let voci = [];
  let ids = ordineAlfabetico();
  for (let i = 0; i < ids.length; i++) {
    let k = State.mot(ids[i]);
    let n = r.mac[k.id];
    if (n == undefined) {
      n = 0;
    }
    voci.push({ nome: k.full, valore: n, colore: k.color, id: k.id });
  }
  elenco(voci, true);
}

// Europe / France / Île-de-France: i primi due sono cliccabili
function percorsoRegione(c, nome) {
  stile(fontTesto, 14, 400, TESTO);
  let x = pannello.x + PAD_SINISTRA;
  let y = yTesto + 10;
  let pezzi = [['Europe', 'europa'], [State.countryName(c), 'nazione']];

  for (let i = 0; i < pezzi.length; i++) {
    let w = textWidth(pezzi[i][0]);
    fill(TESTO);
    noStroke();
    text(pezzi[i][0], x, y);
    stroke(TESTO);
    line(x, y + 9, x + w, y + 9);
    noStroke();
    pulsantePannello(x, y - 10, w, 20, pezzi[i][1]);
    fill(TESTO_CHIARO);
    // textWidth non conta gli spazi: la barra ha 8 px per lato
    text('/', x + w + 8, y);
    x += w + 16 + textWidth('/');
  }

  // il nome lungo si accorcia
  let spazio = pannello.x + PAD_SINISTRA + larghezzaTesto() - x;
  text(accorcia(nome, spazio), x, y);
  yTesto += 30;
}

// posizione tra le regioni della nazione e percentuale della nazione
function classificaRegione(c, nome) {
  let mio = datoRegione(c, nome).tot;
  let posizione = 1;
  let quante = 0;
  let tutte = 0;
  for (let k in datiRegioni[c]) {
    let n = datiRegioni[c][k].tot;
    if (n > mio) {
      posizione++;
    }
    tutte += n;
    quante++;
  }

  let testo = ordinale(posizione) + ' of ' + quante + ' regions';
  if (tutte > 0) {
    testo += ' · ' + round(mio / tutte * 1000) / 10 + '% of ' + State.countryName(c);
  }
  return testo;
}
