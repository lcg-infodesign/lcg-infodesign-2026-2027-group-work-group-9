// .method della home: cinque blocchi alternati a immagini

function disegnaMethod() {
  // immagini ritagliate, esportate dal Figma
  image(imgHome.data, 653, 2200, 787, 656);
  image(imgHome.categorie, 0, 2760, 853, 704);
  image(imgHome.places, 593, 3488, 847, 738);
  image(imgHome.limits, 0, 4208, 809, 757);
  image(imgHome.resources, 522, 4408, 918, 1652);

  titoloHome('.method', 205, 2200);

  titoletto('DATA', 209, 2353);
  paragrafiHome([
    'Every event on the map comes from #ACLED (Armed Conflict Location & Event Data), which records protests reported in the news and by local partners.',
    'We use ' + nfc(numeri.proteste) + ' protests held in ' + numeri.nazioni + ' European countries between January 2020 and 5 November 2025. The remaining events are left out because they have no category or took place in territories outside these countries.'
  ], 209, 2388, 417, 34);

  titoletto('CATEGORIES', 938, 2979);
  paragrafiHome([
    'Each protest is sorted by what people took to the streets for. We merged the 18 thematic categories of our codebook into #' + numeri.categorie + ' #macro #categories, each split into 6 subcategories (' + numeri.sottocategorie + ' in all).',
    'Protests whose cause could not be determined are not counted. Each category has its own colour and icon, used in the frame around the map.'
  ], 939, 3019, 397, 34);

  titoletto('PLACES', 209, 3501);
  paragrafiHome([
    'Country borders come from #Natural #Earth, and regional borders from #geoBoundaries. Each protest is placed in the first-level region given by ACLED and matched to a boundary by name.',
    'Where the two did not line up, we grouped regions into larger units (Ireland’s counties into its four provinces). The few regions with no matching boundary are not drawn on the map; the side panel notes them.'
  ], 209, 3540, 396, 34);

  titoletto('LIMITS', 938, 4336);
  paragrafiHome([
    '#ACLED #counts #events, #not #people: a protest of ten weighs as much as one of a hundred thousand. Coverage depends on how widely protests are reported, so some countries and regions may be undercounted.',
    'Sorting a protest into a category is an interpretation, and many protests are about more than one thing. The map shows where people protested and about what. It does not show how many took part or what the protests achieved.'
  ], 938, 4373, 396, 34);

  titoletto('RESOURCES', 209, 5105);
  paragrafiHome([
    'The map is drawn with #p5.js and #p5.geo, with animated numbers by NumberFlow and icons from Google’s Material Symbols.',
    'The data was cleaned and aggregated with Python scripts written for this project. Protest data: ACLED, acleddata.com. Boundaries: Natural Earth (public domain) and geoBoundaries (open licence).'
  ], 207, 5142, 396, 34);

  pillola('EXPLORE THE MAP', 209, 5559, 188, 55, 'mappa');
}
