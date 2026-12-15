// dettaglio: sottocategorie e nazione ingrandita

// c = nazione, null = Europa: proteste delle 6 sottocategorie
function sottocategorie(c, m) {
  let voci = [];
  for (let i = 0; i < m.micro.length; i++) {
    let n = 0;
    for (let j = 0; j < State.records.length; j++) {
      let r = State.records[j];
      if ((c == null || r.cty == c) && r.sub == m.micro[i].id) {
        n += r.value;
      }
    }
    voci.push({ nome: m.micro[i].full, valore: n, colore: m.color });
  }
  return voci;
}

// nazione ingrandita col doppio clic, null = tutta l'Europa
let zoomNazione = null;

// bordi in lat/lon della nazione: parte più grande e isole vicine (non quelle lontane)
function confiniNazione(c) {
  let pezzi = [];
  let grande = [];
  let poligoni = geoPolygons(EUROPE_GEO);
  for (let i = 0; i < poligoni.length; i++) {
    if (poligoni[i].properties.iso2 == c) {
      pezzi.push(poligoni[i].outer);
      if (poligoni[i].outer.length > grande.length) {
        grande = poligoni[i].outer;
      }
    }
  }

  let b = bordiDi(grande);
  let vicino = 4;   // gradi
  for (let i = 0; i < pezzi.length; i++) {
    let p = bordiDi(pezzi[i]);
    if (p.west < b.east + vicino && p.east > b.west - vicino && p.south < b.north + vicino && p.north > b.south - vicino) {
      b.west = min(b.west, p.west);
      b.east = max(b.east, p.east);
      b.north = max(b.north, p.north);
      b.south = min(b.south, p.south);
    }
  }
  return b;
}

// rettangolo in lat/lon che contiene un contorno
function bordiDi(contorno) {
  let b = { west: 180, east: -180, north: -90, south: 90 };
  for (let i = 0; i < contorno.length; i++) {
    b.west = min(b.west, contorno[i].lon);
    b.east = max(b.east, contorno[i].lon);
    b.north = max(b.north, contorno[i].lat);
    b.south = min(b.south, contorno[i].lat);
  }
  return b;
}

// quello che la mappa deve inquadrare
function inquadratura() {
  if (zoomNazione) {
    return confiniNazione(zoomNazione);
  }
  return INQUADRATURA;
}

// doppio clic su una nazione: la ingrandisce
function doubleClicked() {
  if (!mappaPiena()) {
    return;
  }
  let c = nazioneIn(mouseX, mouseY - mappaY());
  if (c) {
    if (c != zoomNazione) {
      regioneScelta = null;
    }
    zoomNazione = c;
    nazioneScelta = c;
    calcolaLayout();
    aggiornaPannello();
    redraw();
  }
}

// torna a tutta l'Europa
function tornaEuropa() {
  regioneScelta = null;
  nazioneScelta = null;
  zoomNazione = null;
  calcolaLayout();
  aggiornaPannello();
  redraw();
}
