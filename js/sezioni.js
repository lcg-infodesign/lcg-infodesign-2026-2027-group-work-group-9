// sezioni del sito: ogni funzione parte da y e restituisce dove finisce

const GRUPPO = ['Simone Riboldi', 'Leonardo Bortolotti', 'Giulia Stucchi', 'Mara Garofano', 'Leonardo P. Campan', 'Nicola Preda'];

const ABOUT = [
  'Through an *interactive *visual *narrative, this project explores the motivations behind collective mobilization in Europe, examining how they evolve over *time and how their *distribution varies across European countries.',
  'By comparing *nations and *years, the visualization reveals the relative weight of different *protest *motivations, highlighting shared concerns, contrasting patterns and national specificities.',
  'A more detailed exploration allows users to uncover the *different *reasons behind protests and understand how they shape action within each country.',
  'From a broader European overview to a deeper national perspective, the aim is to understand what drives *collective *mobilization, how its *motivations *change over time, and ultimately why Europe takes to the streets.'
];

// prima schermata con il titolo
function sezioneHero(y) {
  let altezza = max(height, 640);
  let grande = constrain(width * 0.1, 64, 160);

  let contenuto = grande * 1.8 + 24 + 22 + 40 + 54 + 40 + 10;
  let yc = y + (altezza - contenuto) / 2 + ALTEZZA_NAV / 2;

  noStroke();
  fill(TESTO);
  textFont(fontTitoli);
  textWeight(400);
  textAlign(LEFT, BASELINE);
  textSize(grande);
  text('EUROPE', xColonna, yc + grande * 0.8);
  textSize(grande / 2);
  text('in', xColonna, yc + grande * 1.7);
  let rientro = textWidth('in') + grande * 0.12;
  textSize(grande);
  text('PROTEST', xColonna + rientro, yc + grande * 1.7);
  yc += grande * 1.8 + 24;

  textFont(fontMono);
  textSize(22);
  spaziato('The roots of dissent', xColonna, yc, 6);
  yc += 22 + 40;

  let voci = [[nfc(numeri.proteste), 'protests'], [numeri.nazioni, 'countries'], [numeri.categorie, 'categories']];
  let x = xColonna;
  for (let i = 0; i < voci.length; i++) {
    fill(TESTO);
    textFont(fontTesto);
    textAlign(LEFT, TOP);
    textWeight(600);
    textSize(32);
    text(voci[i][0], x, yc);
    let w = textWidth('' + voci[i][0]);

    fill(TESTO_CHIARO);
    textWeight(400);
    textSize(13);
    text(voci[i][1], x, yc + 38);
    x += max(w, textWidth(voci[i][1])) + 48;
  }
  yc += 54 + 40;

  barraCategorie(xColonna, yc, min(720, larghezzaColonna));

  let yInvito = y + altezza - 80;
  fill(TESTO_CHIARO);
  textSize(12);
  textAlign(CENTER, TOP);
  text('Scroll to continue', width / 2, yInvito);
  stroke(LINEA);
  line(width / 2, yInvito + 24, width / 2, yInvito + 52);
  aggiungiPulsante(width / 2 - 70, yInvito, 140, 52, 'about');

  return y + altezza;
}

// barra divisa per categoria
function barraCategorie(x, y, larghezza) {
  let voci = [];
  for (let i = 0; i < MOTIVI.length; i++) {
    voci.push({ valore: numeri.perCategoria[MOTIVI[i].id], colore: MOTIVI[i].color });
  }
  voci.sort(dalPiuGrande);

  let spazio = larghezza - 2 * (voci.length - 1);
  noStroke();
  for (let i = 0; i < voci.length; i++) {
    let w = spazio * voci[i].valore / numeri.proteste;
    fill(voci[i].colore);
    rect(x, y, w, 10, 2);
    x += w + 2;
  }
}

function sezioneAbout(y) {
  y += 120;
  y = titoloSezione('make', 'NOISE.', y, true);
  y = paragrafi(ABOUT, y);
  return y + 120 - 16;
}

// foto e nomi del gruppo
function sezioneTeam(y) {
  let inizio = y;
  let fine = y + altezzaTeam;

  noStroke();
  fill(GRIGIO);
  rect(0, inizio, width, fine - inizio);

  y += 120;
  y = titoloSezione('the', 'TEAM', y, false);
  fill(TESTO);
  textFont(fontMono);
  textSize(22);
  spaziato('The mind behind the project', xColonna, y, 6);
  y += 22 + 32;

  y = paragrafi(['Hi! We are second-year students of *Communication *Design from section C2 of the *Computer *Graphics *Laboratory course at *Politecnico *di *Milano.'], y);
  y += 16;

  let colonne = 3;
  if (width < 760) {
    colonne = 2;
  }
  let lato = (larghezzaColonna - 24 * (colonne - 1)) / colonne;
  for (let i = 0; i < GRUPPO.length; i++) {
    let x = xColonna + (i % colonne) * (lato + 24);
    let yRiga = y + floor(i / colonne) * (lato + 70);

    fill('#e5e5ea');
    rect(x, yRiga, lato, lato, 12);

    fill(TESTO);
    textFont(fontTesto);
    textAlign(LEFT, TOP);
    textWeight(600);
    textSize(15);
    text(GRUPPO[i], x, yRiga + lato + 12);
    fill(TESTO_CHIARO);
    textWeight(400);
    textSize(14);
    text('Role', x, yRiga + lato + 34);
  }
  y += ceil(GRUPPO.length / colonne) * (lato + 70) + 8;

  y = paragrafi(['*Six *minds, one collective project.'], y);

  // altezza giusta al prossimo disegno
  altezzaTeam = y + 120 - 16 - inizio;
  return inizio + altezzaTeam;
}

// fonte, categorie e luoghi
function sezioneMethod(y) {
  y += 120;
  y = titoloSezione('the', 'METHOD', y, false);

  y = sottotitoloMethod('Source', y);
  y = paragrafi([
    'This data visualization draws from the dataset *ACLED */ *Armed *Conflict *Location *& *Event *Data, which records protests reported globally in the news and by local partners.',
    'ACLED counts *events, not people. Coverage depends on how widely protests are reported not on how many took part of it.'
  ], y);

  y = sottotitoloMethod('Categories', y);
  y = paragrafi([
    'We selected ' + nfc(numeri.proteste) + ' protests held in *' + numeri.nazioni + ' *European *countries between January *2020 and 5 November *2025.',
    'Each protest is sorted by *what *people *took *to *the *streets *for. We merged the 18 thematic categories of our codebook into ' + numeri.categorie + ' macro categories, each split into 6 subcategories, ' + numeri.sottocategorie + ' in total.'
  ], y);

  y = sottotitoloMethod('Places', y);
  y = paragrafi(['Protests are counted by country. Country borders come from *Natural *Earth (1:50m scale). Crimea is drawn as part of Ukraine, as in the ACLED data.'], y);

  y += 16;
  textFont(fontTesto);
  textWeight(600);
  textSize(15);
  let w = textWidth('Start exploring') + 40;
  let sopra = aggiungiPulsante(xColonna, y, w, 44, 'mappa');
  stroke(LINEA);
  if (sopra) {
    fill(GRIGIO);
  } else {
    noFill();
  }
  rect(xColonna, y, w, 44, 10);
  noStroke();
  fill(TESTO);
  textAlign(LEFT, CENTER);
  text('Start exploring', xColonna + 20, y + 22);

  return y + 44 + 120;
}

function sottotitoloMethod(testo, y) {
  y += 48 - 16;
  noStroke();
  fill(TESTO);
  textFont(fontTitoli);
  textWeight(400);
  textSize(48);
  textAlign(LEFT, TOP);
  text(testo, xColonna, y);
  return y + 58 + 12;
}

// titolo grande, su una o due righe
function titoloSezione(prima, seconda, y, aCapo) {
  noStroke();
  fill(TESTO);
  textFont(fontTitoli);
  textWeight(400);
  textAlign(LEFT, BASELINE);

  if (aCapo) {
    textSize(96);
    text(prima, xColonna, y + 76);
    text(seconda, xColonna, y + 76 + 86);
    return y + 2 * 86 + 32;
  }
  textSize(67);
  text(prima, xColonna, y + 76);
  let rientro = textWidth(prima) + 18;
  textSize(96);
  text(seconda, xColonna + rientro, y + 76);
  return y + 86 + 32;
}

// più paragrafi uno sotto l'altro
function paragrafi(testi, y) {
  noStroke();
  fill(TESTO);
  textFont(fontTesto);
  textSize(19);
  let larghezza = min(650, larghezzaColonna);
  for (let i = 0; i < testi.length; i++) {
    y = paragrafo(testi[i], xColonna, y, larghezza, 29) + 16;
  }
  return y;
}
