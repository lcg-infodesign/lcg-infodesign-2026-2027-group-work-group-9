// righe del CSV e funzioni per cercare categorie e nazioni

const State = {
  records: [],
};

// 'm2.5' → macro 'm2'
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

State.mot = function (id) {
  for (const m of MOTIVI) {
    if (m.id === id) return m;
  }
  return null;
};

// riga di PAESI con quel codice
function findCountry(iso2) {
  for (const p of PAESI) {
    if (p[0] === iso2) return p;
  }
  return null;
}

State.countryName = function (iso2) {
  return findCountry(iso2)[2];
};

State.label = function (iso2) {
  return findCountry(iso2)[1];
};
