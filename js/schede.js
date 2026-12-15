/* scheda di ogni nazione: capitale, popolazione, superficie (km²), età mediana
   fonti:
    - popolazione ed età mediana: onu, world population prospects 2024 (stime per il 2023), tramite
      our world in data (ourworldindata.org: grafici "population" e "median-age"). come nei dati onu, cipro è
      l'isola intera, la moldavia comprende la transnistria e la serbia non comprende il kosovo
      (kosovo: popolazione di our world in data)
    - capitale e superficie (totale, francia: solo metropolitana): cia world factbook
      (github.com/factbook/factbook.json), testo accorciato
    - superficie_europea (solo russia): la parte a ovest degli urali, circa 3.969.100 km². la usa la superficie
      dell'europa intera (la scheda della russia mostra invece la superficie totale) */
const SCHEDE_NAZIONI = {
  AL: { capitale: "Tirana", popolazione: 2811660, superficie: 28748, eta_mediana: 36.3 },
  AD: { capitale: "Andorra la Vella", popolazione: 80869, superficie: 468, eta_mediana: 43.2 },
  AT: { capitale: "Vienna", popolazione: 9130434, superficie: 83871, eta_mediana: 43.1 },
  BY: { capitale: "Minsk", popolazione: 9115679, superficie: 207600, eta_mediana: 40.5 },
  BE: { capitale: "Brussels", popolazione: 11712891, superficie: 30528, eta_mediana: 41.4 },
  BA: { capitale: "Sarajevo", popolazione: 3185072, superficie: 51197, eta_mediana: 44.9 },
  BG: { capitale: "Sofia", popolazione: 6795805, superficie: 110879, eta_mediana: 44.3 },
  HR: { capitale: "Zagreb", popolazione: 3896023, superficie: 56594, eta_mediana: 44.8 },
  CY: { capitale: "Nicosia", popolazione: 1344981, superficie: 9251, eta_mediana: 37.8 },
  CZ: { capitale: "Prague", popolazione: 10809722, superficie: 78867, eta_mediana: 42.7 },
  DK: { capitale: "Copenhagen", popolazione: 5948134, superficie: 43094, eta_mediana: 41.2 },
  EE: { capitale: "Tallinn", popolazione: 1367195, superficie: 45228, eta_mediana: 41.9 },
  FI: { capitale: "Helsinki", popolazione: 5601185, superficie: 338145, eta_mediana: 42.8 },
  FR: { capitale: "Paris", popolazione: 66438828, superficie: 551500, eta_mediana: 41.8 },
  DE: { capitale: "Berlin", popolazione: 84548233, superficie: 357022, eta_mediana: 45.1 },
  GR: { capitale: "Athens", popolazione: 10242910, superficie: 131957, eta_mediana: 45.7 },
  HU: { capitale: "Budapest", popolazione: 9686465, superficie: 93028, eta_mediana: 43.3 },
  IS: { capitale: "Reykjavik", popolazione: 387559, superficie: 103000, eta_mediana: 35.8 },
  IE: { capitale: "Dublin", popolazione: 5196629, superficie: 70273, eta_mediana: 38.4 },
  IT: { capitale: "Rome", popolazione: 59499452, superficie: 301340, eta_mediana: 47.5 },
  XK: { capitale: "Pristina", popolazione: 1700039, superficie: 10887, eta_mediana: 31.4 },
  LV: { capitale: "Riga", popolazione: 1882399, superficie: 64589, eta_mediana: 43.1 },
  LI: { capitale: "Vaduz", popolazione: 39622, superficie: 160, eta_mediana: 44.2 },
  LT: { capitale: "Vilnius", popolazione: 2854104, superficie: 65300, eta_mediana: 42.1 },
  LU: { capitale: "Luxembourg", popolazione: 665101, superficie: 2586, eta_mediana: 38.9 },
  MT: { capitale: "Valletta", popolazione: 532964, superficie: 316, eta_mediana: 40.3 },
  MD: { capitale: "Chisinau", popolazione: 3067072, superficie: 33851, eta_mediana: 37.8 },
  MC: { capitale: "Monaco", popolazione: 38979, superficie: 2, eta_mediana: 54.4 },
  ME: { capitale: "Podgorica", popolazione: 633553, superficie: 13812, eta_mediana: 39.3 },
  NL: { capitale: "Amsterdam", popolazione: 18092526, superficie: 41543, eta_mediana: 41.4 },
  MK: { capitale: "Skopje", popolazione: 1831800, superficie: 25713, eta_mediana: 40.3 },
  NO: { capitale: "Oslo", popolazione: 5519167, superficie: 323802, eta_mediana: 39.5 },
  PL: { capitale: "Warsaw", popolazione: 38762847, superficie: 312685, eta_mediana: 41.3 },
  PT: { capitale: "Lisbon", popolazione: 10430735, superficie: 92090, eta_mediana: 46.2 },
  RO: { capitale: "Bucharest", popolazione: 19118482, superficie: 238391, eta_mediana: 42.6 },
  RU: { capitale: "Moscow", popolazione: 145440502, superficie: 17098242, superficie_europea: 3969100, eta_mediana: 39.5 },
  SM: { capitale: "San Marino", popolazione: 33761, superficie: 61, eta_mediana: 47.4 },
  RS: { capitale: "Belgrade", popolazione: 6773204, superficie: 77474, eta_mediana: 43.9 },
  SK: { capitale: "Bratislava", popolazione: 5518057, superficie: 49035, eta_mediana: 41.3 },
  SI: { capitale: "Ljubljana", popolazione: 2118394, superficie: 20273, eta_mediana: 43.9 },
  ES: { capitale: "Madrid", popolazione: 47911583, superficie: 505370, eta_mediana: 44.9 },
  SE: { capitale: "Stockholm", popolazione: 10551493, superficie: 450295, eta_mediana: 39.9 },
  CH: { capitale: "Bern", popolazione: 8870564, superficie: 41277, eta_mediana: 42.3 },
  UA: { capitale: "Kyiv", popolazione: 37732833, superficie: 603550, eta_mediana: 42.0 },
  GB: { capitale: "London", popolazione: 68682965, superficie: 243610, eta_mediana: 39.8 },
  VA: { capitale: "Vatican City", popolazione: 501, superficie: 0.44, eta_mediana: 59.6 },
};
