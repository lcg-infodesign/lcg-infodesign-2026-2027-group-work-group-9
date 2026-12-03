// =====================================================================
//  state.js: i dati ACLED in una forma comoda da leggere, più tre funzioni
//  per trovare una categoria o il nome di una nazione.
//  readData() la chiama setup() in sketch.js, appena è caricato data/proteste.csv.
// =====================================================================

const State = {
  records: [],                        // una riga per anno × sottocategoria × nazione: { year, mot, sub, cty, value }
};

// trasforma le righe del CSV (year, subcategory, country, protests → 2023, m2.5, IT, 120)
// in oggetti con nomi chiari. La macro-categoria è la parte dell'id prima del punto: 'm2.5' → 'm2'
function readData(table) {
  for (let i = 0; i < table.getRowCount(); i++) {
    const sub = table.getString(i, 'subcategory');
    State.records.push({
      year: table.getNum(i, 'year'),
      mot: sub.split('.')[0],
      sub: sub,
      cty: table.getString(i, 'country'),
      value: table.getNum(i, 'protests'),
    });
  }
}

// la macro-categoria con questo id ('m1' … 'm12'), presa da MOTIVI (js/data.js)
State.mot = function (id) {
  for (const m of MOTIVI) {
    if (m.id === id) return m;
  }
  return null;
};

// la riga di PAESI di una nazione: [iso2, iso3, nome, peso, lat, lon]
function findCountry(iso2) {
  for (const p of PAESI) {
    if (p[0] === iso2) return p;
  }
  return null;
}

// il nome della nazione ('IT' → 'Italy')
State.countryName = function (iso2) {
  return findCountry(iso2)[2];
};

// la sigla a 3 lettere della nazione ('IT' → 'ITA')
State.label = function (iso2) {
  return findCountry(iso2)[1];
};
