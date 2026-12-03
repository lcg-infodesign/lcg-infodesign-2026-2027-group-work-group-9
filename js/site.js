
const explore = document.getElementById('explore');
const nav = document.querySelector('.site-nav');

// ---------- cornice e pannello solo sulla mappa ----------
// Viene chiamata a ogni scorrimento (e quando cambia la finestra)
function onScroll() {
  const top = explore.getBoundingClientRect().top;     // distanza del bordo di Explore dall'alto dello schermo

  // la mappa riempie lo schermo: si vedono cornice e pannello, sparisce la barra di navigazione (css/site.css)
  document.body.classList.toggle('in-explore', top < 20);
  // appena si scorre, una linea sotto la barra di navigazione
  nav.classList.toggle('scrolled', window.scrollY > 8);
}

window.addEventListener('scroll', onScroll);
window.addEventListener('resize', onScroll);
onScroll();

// ---------- numeri dai dati ----------
// numero con la virgola delle migliaia, come nei testi inglesi (199126 → "199,126")
function formatNumber(n) {
  return n.toLocaleString('en-US');
}

// la chiama setup() in sketch.js quando i dati del CSV sono pronti
function writeNumbers() {
  const totals = {};                    // categoria → proteste in tutta Europa
  let all = 0;
  for (const r of State.records) {
    if (!totals[r.mot]) totals[r.mot] = 0;
    totals[r.mot] += r.value;
    all += r.value;
  }

  let subcategories = 0;
  for (const m of MOTIVI) subcategories += m.micro.length;

  // ogni elemento con data-stat="nome" riceve il valore corrispondente
  const stats = {
    protests: formatNumber(all),
    countries: PAESI.length,
    categories: MOTIVI.length,
    subcategories: subcategories,
  };
  for (const el of document.querySelectorAll('[data-stat]')) {
    const value = stats[el.dataset.stat];
    if (value !== undefined) el.textContent = value;
  }

  // la barra della hero: le 12 categorie, ognuna larga quanto le sue proteste
  const sorted = MOTIVI.slice();        // una copia, per non cambiare l'ordine di MOTIVI
  sorted.sort((a, b) => totals[b.id] - totals[a.id]);

  let bar = '';
  for (const m of sorted) {
    const n = totals[m.id];
    const percent = Math.round(n / all * 100);
    bar += `<i style="flex:${n} 0 0;background:${m.color}" title="${m.full}: ${formatNumber(n)} (${percent}%)"></i>`;
  }
  document.querySelector('.hero .share').innerHTML = bar;
}
