/* le 3 città più popolose di ogni nazione (coordinate di natural earth)
   ogni città: [nome, lat, lon, capitale (1/0)] */
const CITTA = {"AD":[["Andorra la Vella",42.5,1.5165,1]],"AL":[["Tirana",41.3275,19.8189,1],["Durrës",41.3178,19.4482,0],["Elbasan",41.1215,20.0838,0]],"AT":[["Vienna",48.202,16.3647,1],["Graz",47.0778,15.41,0],["Linz",48.3192,14.2888,0]],"BA":[["Sarajevo",43.85,18.383,1],["Banja Luka",44.7804,17.18,0],["Tuzla",44.5505,18.68,0]],"BE":[["Brussels",50.8353,4.3314,1],["Antwerp",51.2223,4.4131,0],["Ghent",51.03,3.7,0]],"BG":[["Sofia",42.6853,23.3147,1],["Plovdiv",42.154,24.754,0],["Varna",43.2156,27.8953,0]],"BY":[["Minsk",53.9019,27.5647,1],["Gomel",52.43,31.0,0],["Vitebsk",55.1887,30.1853,0]],"CH":[["Zurich",47.3819,8.5481,0],["Geneva",46.21,6.14,0],["Basel",47.5804,7.59,0]],"CY":[["Nicosia",35.1667,33.3666,1],["Limassol",34.6754,33.0333,0],["Larnaca",34.917,33.636,0]],"CZ":[["Prague",50.0853,14.464,1],["Brno",49.2004,16.61,0],["Ostrava",49.8304,18.25,0]],"DE":[["Berlin",52.5238,13.3996,1],["Hamburg",53.552,9.9981,0],["Munich",48.1319,11.573,0]],"DK":[["Copenhagen",55.6805,12.5615,1],["Aarhus",56.1572,10.2107,0],["Odense",55.4004,10.3833,0]],"EE":[["Tallinn",59.4339,24.728,1],["Tartu",58.3839,26.7099,0],["Narva",59.3776,28.1603,0]],"ES":[["Madrid",40.402,-3.6853,1],["Barcelona",41.3852,2.1814,0],["Valencia",39.487,-0.402,0]],"FI":[["Helsinki",60.1775,24.9322,1],["Espoo",60.2055,24.6559,0],["Tampere",61.5,23.75,0]],"FR":[["Paris",48.8686,2.3314,1],["Marseille",43.2919,5.3731,0],["Lyon",45.772,4.8281,0]],"GB":[["London",51.5019,-0.1187,1],["Birmingham",52.4769,-1.9219,0],["Glasgow",55.8764,-4.2527,0]],"GR":[["Athens",37.9853,23.7314,1],["Thessaloniki",40.6981,22.8831,0],["Patras",38.23,21.73,0]],"HR":[["Zagreb",45.8,16.0,1],["Split",43.5204,16.47,0],["Rijeka",45.33,14.45,0]],"HU":[["Budapest",47.502,19.0814,1],["Debrecen",47.5305,21.63,0],["Szeged",46.2504,20.15,0]],"IE":[["Dublin",53.335,-6.2509,1],["Cork",51.8986,-8.4958,0],["Limerick",52.6647,-8.623,0]],"IS":[["Reykjavík",64.15,-21.95,1],["Kópavogur",64.1123,-21.9124,0],["Hafnarfjörður",64.0671,-21.9377,0]],"IT":[["Rome",41.8979,12.4813,1],["Milan",45.4719,9.2031,0],["Naples",40.842,14.2431,0]],"LI":[["Vaduz",47.1337,9.5167,1]],"LT":[["Vilnius",54.6834,25.3166,1],["Kaunas",54.9504,23.88,0],["Klaipėda",55.7204,21.1199,0]],"LU":[["Luxembourg",49.6117,6.13,1],["Esch-sur-Alzette",49.4958,5.9806,0],["Differdange",49.5242,5.8914,0]],"LV":[["Riga",56.95,24.1,1],["Daugavpils",55.88,26.51,0],["Liepāja",56.51,21.01,0]],"MC":[["Monaco",43.7311,7.4197,1]],"MD":[["Chișinău",47.005,28.8577,1],["Tiraspol",46.8531,29.64,0],["Bălți",47.7591,27.9053,0]],"ME":[["Podgorica",42.466,19.2663,1],["Nikšić",42.7731,18.9445,0],["Pljevlja",43.3567,19.3584,0]],"MK":[["Skopje",42.0,21.4335,1],["Kumanovo",42.1322,21.7144,0],["Bitola",41.0391,21.3395,0]],"MT":[["Valletta",35.8997,14.5147,1]],"NL":[["Amsterdam",52.3519,4.9147,1],["Rotterdam",51.9219,4.478,0],["The Hague",52.08,4.27,0]],"NO":[["Oslo",59.9186,10.748,1],["Bergen",60.391,5.3245,0],["Trondheim",63.4167,10.4167,0]],"PL":[["Warsaw",52.2519,20.9981,1],["Kraków",50.0619,19.9581,0],["Łódź",51.7769,19.4494,0]],"PT":[["Lisbon",38.7247,-9.1468,1],["Porto",41.152,-8.6219,0],["Braga",41.555,-8.4213,0]],"RO":[["Bucharest",44.4353,26.098,1],["Cluj-Napoca",46.7884,23.5984,0],["Iași",47.1683,27.5749,0]],"RS":[["Belgrade",44.8206,20.466,1],["Novi Sad",45.2504,19.8499,0],["Niš",43.3304,21.9,0]],"RU":[["Moscow",55.7541,37.6136,1],["Saint Petersburg",59.941,30.3141,0],["Nizhny Novgorod",56.335,43.9981,0]],"SE":[["Stockholm",59.3527,18.0954,1],["Gothenburg",57.75,12.0,0],["Malmö",55.5833,13.0333,0]],"SI":[["Ljubljana",46.0553,14.515,1],["Maribor",46.5405,15.65,0],["Celje",46.2309,15.2604,0]],"SK":[["Bratislava",48.15,17.117,1],["Košice",48.7304,21.25,0],["Prešov",48.9997,21.2394,0]],"SM":[["San Marino",43.9361,12.4418,1]],"UA":[["Kyiv",50.4353,30.5147,1],["Kharkiv",50.0019,36.2481,0],["Odesa",46.492,30.7081,0]],"VA":[["Vatican City",41.9033,12.4534,1]],"XK":[["Pristina",42.6667,21.166,1],["Prizren",42.2293,20.7501,0],["Peja",42.6603,20.3107,0]]};

// le 3 città della nazione ingrandita: un punto nero (la capitale con l'anello) e il nome accanto
function disegnaCitta() {
  if (!zoomNazione || CITTA[zoomNazione] == undefined) {
    return;
  }
  let citta = CITTA[zoomNazione];
  textFont(fontTesto);
  textSize(12);
  textWeight(600);
  strokeJoin(ROUND);
  for (let i = 0; i < citta.length; i++) {
    let nome = citta[i][0];
    let p = suSchermo(citta[i][1], citta[i][2]);
    let capitale = citta[i][3] == 1;

    fill(TESTO);
    stroke(255);
    strokeWeight(1.5);
    if (capitale) {
      circle(p.x, p.y, 9);
      noStroke();
      fill(255);
      circle(p.x, p.y, 3);
    } else {
      circle(p.x, p.y, 7);
    }

    // nome a destra del punto, a sinistra se esce dalla mappa; bianco col contorno nero
    let aDestra = p.x + 8 + textWidth(nome) < riquadro.x + riquadro.w - 4;
    let x = p.x - 8;
    textAlign(RIGHT, CENTER);
    if (aDestra) {
      x = p.x + 8;
      textAlign(LEFT, CENTER);
    }
    noFill();
    stroke(0);
    strokeWeight(3);
    text(nome, x, p.y);
    noStroke();
    fill(255);
    text(nome, x, p.y);
  }
}
