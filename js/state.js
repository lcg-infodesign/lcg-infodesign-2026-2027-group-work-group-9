// =====================================================================
//  state.js: i dati ACLED in una forma comoda da leggere, più tre funzioni
//  per trovare una categoria o il nome di una nazione.
//  Va caricato dopo data.js e acled-data.js (vedi index.html).
// =====================================================================

const State = {
  records: [],                        // una riga per anno × sottocategoria × nazione: { year, mot, sub, cty, value }
};

// trasforma le righe di acled-data.js ([anno, 'm2.5', 'IT', 120]) in oggetti con nomi chiari.
// La macro-categoria è la parte dell'id prima del punto: 'm2.5' → 'm2'
for (const row of ACLED_ROWS) {
  const sub = row[1];
  State.records.push({
    year: row[0],
    mot: sub.split('.')[0],
    sub: sub,
    cty: row[2],
    value: row[3],
  });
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
