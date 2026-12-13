// paragrafi e lettere distanziate

// le parole con * davanti sono in grassetto
function paragrafo(testo, x, y, larghezza, interlinea) {
  textAlign(LEFT, TOP);
  let spazio = textSize() * 0.28;
  let xParola = x;
  let parole = testo.split(' ');

  for (let i = 0; i < parole.length; i++) {
    let parola = parole[i];
    let grassetto = parola[0] == '*';
    if (grassetto) {
      parola = parola.substring(1);
    }

    let coda = '';
    let ultima = parola[parola.length - 1];
    if (grassetto && (ultima == ',' || ultima == '.')) {
      coda = ultima;
      parola = parola.substring(0, parola.length - 1);
    }

    let peso = 300;
    if (grassetto) {
      peso = 700;
    }
    textWeight(peso);
    let wParola = textWidth(parola);
    textWeight(300);
    let wCoda = textWidth(coda);

    if (xParola + wParola + wCoda > x + larghezza) {
      xParola = x;
      y += interlinea;
    }

    textWeight(peso);
    text(parola, xParola, y);
    textWeight(300);
    text(coda, xParola + wParola, y);
    xParola += wParola + wCoda + spazio;
  }
  return y + interlinea;
}

// maiuscolo con lettere distanziate
function spaziato(testo, x, y, spazio) {
  textAlign(LEFT, TOP);
  testo = testo.toUpperCase();
  let lettera = textWidth('M') + spazio;
  for (let i = 0; i < testo.length; i++) {
    text(testo[i], x + i * lettera, y);
  }
}
