// .team della home: presentazione, nomi e ruoli

// stesso ordine del Figma, due colonne
const GRUPPO = [
  { nome: 'Leonardo Bortolotti', ruolo: ['Image Research, Editing'] },
  { nome: 'Leonardo P. Campan', ruolo: ['Creative Coding,', 'Prototyping & Data Visualization'] },
  { nome: 'Mara Garofano', ruolo: ['Concept Development,', 'Data Processing & Visualization'] },
  { nome: 'Nicola Preda', ruolo: ['Creative Coding,', 'Technical Research'] },
  { nome: 'Simone Riboldi', ruolo: ['Visual Design,', 'Typography & Copywriting'] },
  { nome: 'Giulia Stucchi', ruolo: ['Graphic Design,', 'Image Research & Retouching'] }
];

function disegnaTeam() {
  titoloHome('.team', 209, 5748);

  // due paragrafi senza riga vuota in mezzo, testo leggero
  paragrafiHome([
    'We are a group of second-year students of #Communication #Design at *Politecnico *di *Milano.',
    'This project was developed as part of the *Computer *Graphics *Laboratory course, within section C2, exploring the possibilities of data visualization and interactive visual storytelling.'
  ], 209, 5837, 355, 0, 300);

  for (let i = 0; i < GRUPPO.length; i++) {
    let x = 731 + (i % 2) * 313;
    let y = 5835 + floor(i / 2) * 313;

    stile(fontTesto, 21, 800, NERO);
    spaziatura(-0.945);
    textAlign(LEFT, CENTER);
    text(GRUPPO[i].nome, x, y + 17);

    stile(fontTesto, 18, 300, 0);
    spaziatura(0);
    for (let j = 0; j < GRUPPO[i].ruolo.length; j++) {
      text(GRUPPO[i].ruolo[j], x, y + 45 + j * 24);
    }
  }

  pillola('EXPLORE THE MAP', 209, 6654, 188, 55, 'mappa');
}
