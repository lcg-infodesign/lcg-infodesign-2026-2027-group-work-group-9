// indirizzo della pagina (index.html#IT) e clic sul mare

// letta subito, prima che setup() riscriva l'indirizzo
let siglaIniziale = location.hash.replace('#', '').toUpperCase();

// scrive la nazione scelta in fondo all'indirizzo, così il link si può condividere
function scriviIndirizzo() {
  let fondo = '';
  if (nazioneScelta) {
    fondo = '#' + nazioneScelta;
  }
  history.replaceState(null, '', location.pathname + fondo);
}

// all'avvio: con una sigla nell'indirizzo sceglie la nazione e va alla mappa
function leggiIndirizzo() {
  let c = siglaIniziale;
  if (dati[c]) {
    nazioneScelta = c;
    window.scrollTo(0, document.body.scrollHeight);
    aggiornaPannello();
  }
}

// clic sul mare o fuori dalla nazione ingrandita: un passo indietro
function passoIndietro() {
  if (confronto) {
    confronto = null;
  } else if (regioneScelta) {
    regioneScelta = null;
    nazioneScelta = zoomNazione;
  } else if (zoomNazione && categoriaScelta) {
    categoriaScelta = null;
  } else if (zoomNazione) {
    zoomNazione = null;
    calcolaLayout();
  } else if (nazioneScelta) {
    nazioneScelta = null;
  } else if (categoriaScelta) {
    categoriaScelta = null;
  }
  aggiornaPannello();
  redraw();
}

// punto dentro il rettangolo della mappa
function dentroRiquadro(x, y) {
  return x >= riquadro.x && x <= riquadro.x + riquadro.w && y >= riquadro.y && y <= riquadro.y + riquadro.h;
}
