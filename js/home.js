// home dal Figma "Sito · desktop 1441": misure del frame largo 1440, scalate alla finestra

const LARGO_FIGMA = 1440;
const ALTO_HOME = 6800;       // fine della home, poi la mappa
const NERO = '#1c1c1e';

let scala = 1;
let imgHome = {};

// immagini esportate dal Figma
async function caricaHome() {
  let nomi = ['nastro-sx', 'nastro-dx', 'striscia', 'folla', 'data', 'categorie', 'places', 'limits', 'resources'];
  for (let i = 0; i < nomi.length; i++) {
    imgHome[nomi[i]] = await loadImage('img/home/' + nomi[i] + '.png');
  }
}

// tutta la home, spostata dallo scroll e scalata
function disegnaHome() {
  scala = width / LARGO_FIGMA;
  pulsanti = [];

  push();
  translate(0, -scrollPagina);
  scale(scala);
  disegnaHero();
  disegnaAbout();
  disegnaMethod();
  disegnaTeam();
  pop();

  // dove iniziano le sezioni, in pixel
  inizio.hero = 0;
  inizio.about = 1420 * scala;
  inizio.method = 2150 * scala;
  inizio.team = 5700 * scala;
  inizio.mappa = ALTO_HOME * scala;
}

function disegnaHero() {
  // strisce rosse ai lati del titolo
  image(imgHome['nastro-sx'], 0, 205, 299, 170);
  image(imgHome['nastro-dx'], 1141, 185, 299, 190);

  stile(fontTitoli, 144, 400, NERO);
  textAlign(LEFT, CENTER);
  text('EUROPE', 339, 229);
  text(' PROTEST', 394, 356);
  textSize(72);
  text('in', 319, 337);

  stile(fontTesto, 22, 400, NERO);
  spaziatura(13.2);
  textAlign(CENTER, CENTER);
  text('THE ROOTS OF DISSENT', 727, 440);

  spaziatura(-0.945);
  textSize(21);
  text(nfc(numeri.proteste) + ' protests in ' + numeri.nazioni + ' European countries,', 720, 518);
  text('from January 2020 to November 2025.', 720, 550);
  // corsivo finto, il nostro Inter non ha il corsivo
  push();
  translate(720, 583);
  shearX(-0.2);
  text('What moves people to take to the streets, and where?', 0, 0);
  pop();
  spaziatura(0);

  // folla sopra la striscia rossa, si vede solo la parte alta della foto
  image(imgHome.striscia, -45, 624, 1530, 822);
  image(imgHome.folla, -1, 609, 1442, 814, 0, 0, 2500, 1412);

  pillola('START EXPLORING', 626, 645, 188, 55, 'mappa');
}

function disegnaAbout() {
  titoloHome('.about', 205, 1469);
  titoletto('THE PROJECT', 209, 1623);
  paragrafiHome([
    'Every day, somewhere in Europe, people take to the streets. Some march for higher wages or against rising energy prices, others for climate action, women’s rights, peace or the right to a home. Most of these protests never make the headlines, yet together they tell a story of what Europeans care about and what they are no longer willing to accept.',
    'Through an interactive visual narrative, this project explores the #motivations #behind #protests #in #Europe. It starts from ' + nfc(numeri.proteste) + ' demonstrations recorded in ' + numeri.nazioni + ' countries between January 2020 and November 2025.'
  ], 209, 1661, 501, 21);
  paragrafiHome([
    'Each protest is sorted by the cause that brought people together, grouped into ' + numeri.categorie + ' broad themes, from work and economy to environment, migration, civil rights and international politics. On the map, every country shows the relative weight of each motivation, so shared concerns stand out next to national specificities.',
    'Years marked by the pandemic, the war in Ukraine, the cost-of-living crisis and the climate emergency all left a trace in the streets. Explore the map to follow these shifts, compare countries and discover the issues that unite or divide Europe.'
  ], 835, 1661, 501, 21);
}

// nav del Figma, ferma in alto
function disegnaNav() {
  if (!navVisibile()) {
    return;
  }
  scala = width / LARGO_FIGMA;
  ALTEZZA_NAV = 110 * scala;

  // fondo bianco solo quando si scorre
  if (scrollPagina > 8) {
    noStroke();
    fill(255, 240);
    rect(0, 0, width, ALTEZZA_NAV);
  }

  push();
  scale(scala);
  stile(fontTesto, 13, 800, NERO);
  spaziatura(-0.325);
  textAlign(LEFT, CENTER);
  text('EUROPE IN PROTEST', 103, 71);

  voceNav('ABOUT', 939, 'about', false);
  voceNav('METHOD', 1044, 'method', false);
  voceNav('TEAM', 1148, 'team', false);
  voceNav('EXPLORE', 1252, 'mappa', true);
  spaziatura(0);
  pop();
}

// una voce della nav, scura se piena
function voceNav(testo, x, meta, piena) {
  let colore = NERO;
  noStroke();
  if (piena) {
    fill(NERO);
    rect(x, 58, 83.4, 25.8, 13);
    colore = 255;
  }
  stile(fontTesto, 13, 500, colore);
  textAlign(CENTER, CENTER);
  text(testo, x + 41.7, 71);
  aggiungiPulsante(x * scala, 58 * scala, 83.4 * scala, 25.8 * scala, meta);
}

// bottone nero arrotondato dentro la pagina
function pillola(testo, x, y, w, h, meta) {
  noStroke();
  fill(NERO);
  rect(x, y, w, h, h / 2);
  stile(fontTesto, 13, 500, 255);
  spaziatura(-0.325);
  textAlign(CENTER, CENTER);
  text(testo, x + w / 2, y + h / 2);
  spaziatura(0);
  bottone(x, y, w, h, meta);
}

// area cliccabile in misure Figma, dentro la pagina
function bottone(x, y, w, h, meta) {
  return aggiungiPulsante(x * scala, y * scala - scrollPagina, w * scala, h * scala, meta);
}

// titolo come .about, .method, .team
function titoloHome(testo, x, y) {
  stile(fontTitoli, 89, 400, NERO);
  textAlign(LEFT, CENTER);
  text(testo, x, y + 44.5);
}

// DATA, CATEGORIES ... maiuscolo nero pieno
function titoletto(testo, x, y) {
  stile(fontTesto, 25, 900, NERO);
  spaziatura(1.25);
  textAlign(LEFT, CENTER);
  text(testo, x, y + 17);
  spaziatura(0);
}

// paragrafi Inter 21 su righe alte 34, salto = spazio tra i paragrafi
function paragrafiHome(testi, x, y, larghezza, salto, peso = 400) {
  stile(fontTesto, 21, peso, NERO);
  spaziatura(-0.945);
  pesoTesto = peso;
  // il testo sta in mezzo alla riga
  y += (34 - 21 * 1.21) / 2;
  for (let i = 0; i < testi.length; i++) {
    y = paragrafo(testi[i], x, y, larghezza, 34) + salto;
  }
  pesoTesto = 300;
  spaziatura(0);
  return y;
}
