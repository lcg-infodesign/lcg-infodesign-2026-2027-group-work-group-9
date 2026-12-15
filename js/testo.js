// paragrafi e lettere distanziate

// peso del testo normale, la home usa 400
let pesoTesto = 300;
// spazio in più tra le lettere, in pixel
let traccia = 0;

// spazio tra le lettere come nel Figma (letter spacing)
function spaziatura(px) {
  traccia = px;
  drawingContext.letterSpacing = px + 'px';
}

// *parola = grassetto, #parola = bianco su fondo nero
function paragrafo(testo, x, y, larghezza, interlinea) {
  textAlign(LEFT, TOP);
  let spazio = textSize() * 0.28 + traccia;
  let xParola = x;
  let parole = testo.split(' ');
  let colore = drawingContext.fillStyle;

  for (let i = 0; i < parole.length; i++) {
    let parola = parole[i];
    let segno = parola[0];
    let grassetto = segno == '*' || segno == '#';
    if (grassetto) {
      parola = parola.substring(1);
    }

    // la punteggiatura finale resta normale
    let coda = '';
    let ultima = parola[parola.length - 1];
    if (grassetto && (ultima == ',' || ultima == '.' || ultima == ':')) {
      coda = ultima;
      parola = parola.substring(0, parola.length - 1);
    }

    let peso = pesoTesto;
    if (grassetto) {
      peso = 700;
    }
    textWeight(peso);
    let wParola = textWidth(parola);
    textWeight(pesoTesto);
    let wCoda = textWidth(coda);

    if (xParola + wParola + wCoda > x + larghezza) {
      xParola = x;
      y += interlinea;
    }

    // fondo nero, unito alla parola dopo se anche lei è evidenziata
    if (segno == '#') {
      let w = wParola + 4;
      let dopo = parole[i + 1];
      if (dopo != undefined && dopo[0] == '#') {
        w += wCoda + spazio;
      }
      noStroke();
      fill(0);
      rect(xParola - 2, y - 2, w, textSize() * 1.21 + 2);
      fill(255);
    }

    textWeight(peso);
    text(parola, xParola, y);
    fill(colore);
    textWeight(pesoTesto);
    text(coda, xParola + wParola, y);
    xParola += wParola + wCoda + spazio;
  }
  return y + interlinea;
}

