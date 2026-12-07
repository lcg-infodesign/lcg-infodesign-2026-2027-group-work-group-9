// =====================================================================
//  Dati di base: categorie (macro e micro), paesi, anni.
//  I numeri delle proteste non sono qui: stanno in acled-data.js.
// =====================================================================

// ---------- Categorie: 12 macro × 6 micro ----------
// Accorpate dalle 18 categorie tematiche del codebook (la 99 "Non determinabile" resta fuori).
// `codes` = sottocategorie originali che confluiscono in ogni micro (vedi CATEGORIE.md).

// costruisce una macro-categoria con le sue 6 micro; ogni micro riceve un id del tipo 'm2.5'
function CAT(id, short, full, color, microList) {
  const micro = [];
  for (let i = 0; i < microList.length; i++) {
    micro.push({
      id: id + '.' + (i + 1),
      macro: id,
      short: microList[i][0],
      full: microList[i][1],
      codes: microList[i][2],
    });
  }
  return { id: id, short: short, full: full, color: color, micro: micro };
}

// colori: una tinta diversa per ogni macro, scuri abbastanza da leggersi sul bianco (dai colori di sistema
// Apple "contrasto alto", ritoccati). Prima erano i colori Apple standard:
// m1 #0088ff · m2 #ff8d28 · m3 #ff2d55 · m4 #cb30e0 · m5 #6155f5 · m6 #34c759 · m7 #00c3d0 · m8 #00c8b3 ·
// m9 #ffcc00 · m10 #ac7f5e · m11 #ff383c · m12 #00c0e8
const MOTIVI = [
  CAT('m1', 'Politica', 'Politica e democrazia', '#1e6ef4', [
    ['Contro il governo', 'Opposizione al governo e proteste antigovernative', ['01.01', '01.06']],
    ['Dimissioni e corruzione', 'Dimissioni di leader e corruzione politica', ['01.04', '01.05']],
    ['Pro governo e partiti', 'Sostegno al governo, sostegno o opposizione a partiti', ['01.02', '01.07']],
    ['Riforme politiche', 'Riforme e decisioni politiche', ['01.03']],
    ['Elezioni contestate', 'Brogli, risultati contestati, richiesta di nuove elezioni', ['02.01', '02.02', '02.03']],
    ['Diritti democratici', 'Diritto di voto, difesa delle istituzioni, partecipazione politica', ['02.04', '02.05', '02.06']],
  ]),
  CAT('m2', 'Lavoro ed economia', 'Lavoro ed economia', '#e8740c', [
    ['Salari e pensioni', 'Aumenti salariali, pensioni e previdenza', ['03.01', '03.07']],
    ['Posti di lavoro', 'Licenziamenti, perdita del lavoro, chiusure aziendali', ['03.02', '03.08']],
    ['Condizioni e precarietà', 'Condizioni di lavoro e precarietà', ['03.03', '03.06']],
    ['Sindacati e scioperi', 'Diritti sindacali, scioperi, contrattazione collettiva', ['03.04', '03.05']],
    ['Carovita ed energia', 'Inflazione, prezzi di carburanti ed energia', ['04.01', '04.02', '04.06']],
    ['Fisco e austerità', 'Tasse, crisi, austerità, disuguaglianza, sussidi', ['04.03', '04.04', '04.05', '04.07', '04.08']],
  ]),
  CAT('m3', 'Diritti civili', 'Diritti civili e libertà', '#d6338f', [
    ['Espressione e stampa', 'Libertà di espressione e di stampa, censura', ['05.01', '05.02']],
    ['Diritti LGBTQ+', 'Diritti LGBTQ+', ['05.03']],
    ['Discriminazione razziale', 'Discriminazione razziale', ['05.04']],
    ['Diritti umani', 'Diritti umani', ['05.05']],
    ['Libertà di associazione', 'Libertà di associazione', ['05.06']],
    ['Libertà personali', 'Restrizioni delle libertà personali', ['05.07']],
  ]),
  CAT('m4', 'Donne e genere', 'Donne e genere', '#b02fc2', [
    ['Violenza sulle donne', 'Violenza contro le donne', ['06.01']],
    ['Molestie e violenza sessuale', 'Molestie e violenza sessuale', ['06.05']],
    ['Aborto e riproduzione', 'Diritto all\'aborto e diritti riproduttivi', ['06.02', '06.06']],
    ['Parità di genere', 'Parità di genere', ['06.03']],
    ['Discriminazione di genere', 'Discriminazione di genere', ['06.04']],
    ['Mobilitazioni femministe', 'Mobilitazioni femministe generiche', ['06.07']],
  ]),
  CAT('m5', 'Giustizia', 'Giustizia e sicurezza', '#564ade', [
    ['Violenza della polizia', 'Violenza e abusi della polizia', ['07.01']],
    ['Arresti e detenzioni', 'Arresti e detenzioni', ['07.02']],
    ['Giustizia per le vittime', 'Richiesta di giustizia per le vittime', ['07.03']],
    ['Sistema giudiziario', 'Corruzione giudiziaria e riforme della giustizia', ['07.04', '07.06']],
    ['Criminalità e insicurezza', 'Criminalità e insicurezza', ['07.05']],
    ['Impunità delle autorità', 'Impunità e responsabilità delle autorità', ['07.07']],
  ]),
  CAT('m6', 'Ambiente', 'Ambiente, agricoltura e risorse', '#008932', [
    ['Clima ed ecologismo', 'Cambiamento climatico e attivismo ecologista', ['08.01', '08.07']],
    ['Inquinamento e rifiuti', 'Inquinamento atmosferico e idrico, gestione dei rifiuti', ['08.02', '08.06']],
    ['Natura e animali', 'Deforestazione, aree naturali, tutela degli animali', ['08.03', '08.04', '08.08']],
    ['Energia ed estrazione', 'Progetti energetici contestati, miniere e attività estrattive', ['08.05', '12.08']],
    ['Agricoltura e pesca', 'Prezzi, sussidi, politiche agricole, diritti degli agricoltori, pesca e allevamento', ['12.01', '12.02', '12.03', '12.05', '12.06']],
    ['Terra e acqua', 'Accesso alla terra e gestione delle risorse idriche', ['12.04', '12.07']],
  ]),
  CAT('m7', 'Istruzione e sanità', 'Istruzione e sanità', '#7fa800', [
    ['Costi e accesso allo studio', 'Tasse scolastiche e universitarie, accesso all\'istruzione', ['09.01', '09.06']],
    ['Riforme e tagli alla scuola', 'Riforme dell\'istruzione, tagli, chiusure di scuole', ['09.02', '09.03', '09.05']],
    ['Studenti, docenti, istituti', 'Condizioni di studenti e docenti, gestione degli istituti', ['09.04', '09.07']],
    ['Accesso alla sanità', 'Accesso alle cure, chiusura di ospedali, finanziamenti', ['10.01', '10.02', '10.07']],
    ['Personale sanitario', 'Condizioni del personale sanitario', ['10.03']],
    ['Pandemia e vaccini', 'Politiche vaccinali, lockdown, emergenze sanitarie', ['10.04', '10.05', '10.06']],
  ]),
  CAT('m8', 'Casa e servizi', 'Casa, servizi pubblici e trasporti', '#008575', [
    ['Affitti e sfratti', 'Affitti, costo degli alloggi, sfratti, edilizia abitativa', ['11.01', '11.02', '11.03']],
    ['Acqua, luce, gas', 'Fornitura di acqua, elettricità e riscaldamento', ['11.04', '11.05']],
    ['Servizi e privatizzazioni', 'Interruzione dei servizi essenziali, privatizzazioni', ['11.06', '11.07']],
    ['Trasporto pubblico', 'Tariffe, qualità e chiusure del trasporto pubblico', ['16.01', '16.02', '16.03']],
    ['Grandi infrastrutture', 'Costruzione di infrastrutture', ['16.04']],
    ['Strade e mobilità', 'Sicurezza stradale, traffico, politiche della mobilità', ['16.05', '16.06', '16.07']],
  ]),
  CAT('m9', 'Migrazione', 'Migrazione e rifugiati', '#e0a800', [
    ['Accoglienza', 'Accoglienza dei migranti e condizioni dei centri', ['13.01', '13.06']],
    ['Contro l\'immigrazione', 'Opposizione all\'immigrazione', ['13.02']],
    ['Espulsioni', 'Espulsioni e deportazioni', ['13.03']],
    ['Frontiere', 'Politiche di frontiera', ['13.04']],
    ['Diritti dei rifugiati', 'Diritti dei rifugiati', ['13.05']],
    ['Cittadinanza', 'Regolarizzazione e cittadinanza', ['13.07']],
  ]),
  CAT('m10', 'Identità', 'Identità, autonomia e religione', '#956d51', [
    ['Indipendenza e autonomia', 'Indipendenza nazionale e autonomia territoriale', ['14.01', '14.02']],
    ['Nazionalismo', 'Nazionalismo', ['14.03']],
    ['Etnie e minoranze', 'Identità etnica e culturale, tutela delle minoranze', ['14.04', '14.07']],
    ['Libertà religiosa', 'Libertà religiosa', ['14.05']],
    ['Conflitti religiosi', 'Conflitti religiosi', ['14.06']],
    ['Simboli e monumenti', 'Controversie su simboli e monumenti', ['14.08']],
  ]),
  CAT('m11', 'Guerra', 'Guerra e politica internazionale', '#e9152d', [
    ['Contro la guerra', 'Opposizione alla guerra, disarmo e pace', ['15.01', '15.07']],
    ['Sostegno a una parte', 'Sostegno a una parte in conflitto', ['15.02']],
    ['Solidarietà internazionale', 'Solidarietà con popolazioni straniere', ['15.03']],
    ['Interventi e occupazioni', 'Interventi militari e occupazione territoriale', ['15.04', '15.05']],
    ['Diplomazia', 'Politica estera e diplomazia', ['15.06']],
    ['Sanzioni', 'Sanzioni internazionali', ['15.08']],
  ]),
  CAT('m12', 'Comunità e memoria', 'Comunità, memoria e territorio', '#1a9bd7', [
    ['Commemorazioni e lutto', 'Commemorazione di vittime, funerali, manifestazioni di ricordo', ['17.01', '17.03', '17.06']],
    ['Anniversari storici', 'Anniversari storici', ['17.02']],
    ['Solidarietà e arrestati', 'Solidarietà con persone o movimenti, sostegno ad arrestati', ['17.04', '17.05']],
    ['Amministrazioni locali', 'Decisioni delle amministrazioni locali, servizi municipali', ['18.01', '18.05']],
    ['Spazi e quartieri', 'Gestione degli spazi pubblici, problemi di quartiere', ['18.02', '18.03']],
    ['Sicurezza e territorio', 'Sicurezza delle comunità, controversie territoriali locali', ['18.04', '18.06']],
  ]),
];

// ---------- Icone delle macro (Google Material Symbols, Outlined, spessore 300) ----------
// nome dell'icona su https://fonts.google.com/icons; il font si carica in index.html (solo queste icone)
const ICONE = { m1: 'how_to_vote', m2: 'work', m3: 'front_hand', m4: 'female', m5: 'gavel', m6: 'eco',
  m7: 'school', m8: 'apartment', m9: 'luggage', m10: 'fingerprint', m11: 'public', m12: 'groups' };
for (const m of MOTIVI) m.icon = ICONE[m.id];

// ---------- Nomi inglesi (come nel CSV ACLED) ----------
// [macro, nome breve per l'anello quando quello completo non ci sta, [6 micro]]
const CAT_EN = {
  m1:  ['Politics and democracy', 'Politics', ['Against the government', 'Resignations and corruption', 'Pro-government and parties', 'Political reforms', 'Disputed elections', 'Democratic rights']],
  m2:  ['Labour and economy', 'Labour', ['Wages and pensions', 'Jobs', 'Working conditions and precarity', 'Unions and strikes', 'Cost of living and energy', 'Taxation and austerity']],
  m3:  ['Civil rights and liberties', 'Civil rights', ['Free speech and press', 'LGBTQ+ rights', 'Racial discrimination', 'Human rights', 'Freedom of association', 'Personal freedoms']],
  m4:  ['Women and gender', 'Gender', ['Violence against women', 'Harassment and sexual violence', 'Abortion and reproductive rights', 'Gender equality', 'Gender discrimination', 'Feminist mobilisations']],
  m5:  ['Justice and security', 'Justice', ['Police violence', 'Arrests and detention', 'Justice for victims', 'Judicial system', 'Crime and insecurity', 'Impunity of authorities']],
  m6:  ['Environment, agriculture and resources', 'Environment', ['Climate and environmentalism', 'Pollution and waste', 'Nature and animals', 'Energy and extraction', 'Agriculture and fishing', 'Land and water']],
  m7:  ['Education and healthcare', 'Education & health', ['Cost of and access to education', 'School reforms and cuts', 'Students, teachers and schools', 'Access to healthcare', 'Healthcare workers', 'Pandemic and vaccines']],
  m8:  ['Housing, public services and transport', 'Housing & services', ['Rents and evictions', 'Water, electricity and gas', 'Services and privatisation', 'Public transport', 'Major infrastructure', 'Roads and mobility']],
  m9:  ['Migration and refugees', 'Migration', ['Reception of migrants', 'Against immigration', 'Deportations', 'Borders', 'Refugee rights', 'Citizenship']],
  m10: ['Identity, autonomy and religion', 'Identity', ['Independence and autonomy', 'Nationalism', 'Ethnic groups and minorities', 'Religious freedom', 'Religious conflicts', 'Symbols and monuments']],
  m11: ['War and international politics', 'War', ['Against war', 'Support for one side', 'International solidarity', 'Interventions and occupations', 'Diplomacy', 'Sanctions']],
  m12: ['Community, memory and local area', 'Community', ['Commemorations and mourning', 'Historical anniversaries', 'Solidarity with arrestees', 'Local government', 'Spaces and neighbourhoods', 'Local safety']],
};
// Sostituisce i nomi italiani di categorie e sottocategorie con quelli inglesi (chiamata da index.html)
function useEnglishCategories() {
  for (const m of MOTIVI) {
    const en = CAT_EN[m.id];          // [nome completo, nome breve, [6 micro]]
    m.full = en[0];
    m.short = en[1];
    for (let i = 0; i < m.micro.length; i++) {
      m.micro[i].short = en[2][i];
      m.micro[i].full = en[2][i];
    }
  }
}

// ---------- Paesi del continente europeo ----------
// [iso2, iso3, nome, peso (≈ popolazione in milioni), lat, lon]
// lat/lon = punto in cui la mappa scrive la sigla del paese (il suo centro "visivo")
const PAESI = [
  ['AL','ALB','Albania',2.8, 41.1, 20.0],
  ['AD','AND','Andorra',0.08, 42.55, 1.6],
  ['AT','AUT','Austria',9.1, 47.6, 14.1],
  ['BY','BLR','Belarus',9.2, 53.6, 28.0],
  ['BE','BEL','Belgium',11.8, 50.6, 4.6],
  ['BA','BIH','Bosnia and Herzegovina',3.2, 44.2, 17.8],
  ['BG','BGR','Bulgaria',6.4, 42.7, 25.3],
  ['HR','HRV','Croatia',3.9, 45.4, 16.0],
  ['CY','CYP','Cyprus',0.9, 35.0, 33.2],
  ['CZ','CZE','Czechia',10.9, 49.8, 15.4],
  ['DK','DNK','Denmark',5.9, 56.0, 9.3],
  ['EE','EST','Estonia',1.4, 58.7, 25.5],
  ['FI','FIN','Finland',5.6, 62.5, 26.0],
  ['FR','FRA','France',68.4, 46.6, 2.4],
  ['DE','DEU','Germany',84.5, 51.1, 10.4],
  ['GR','GRC','Greece',10.4, 39.3, 22.0],
  ['HU','HUN','Hungary',9.6, 47.1, 19.4],
  ['IS','ISL','Iceland',0.4, 64.9, -18.6],
  ['IE','IRL','Ireland',5.3, 53.2, -8.0],
  ['IT','ITA','Italy',58.9, 42.8, 12.6],
  ['XK','XKX','Kosovo',1.6, 42.6, 20.9],
  ['LV','LVA','Latvia',1.9, 56.9, 24.9],
  ['LI','LIE','Liechtenstein',0.04, 47.15, 9.55],
  ['LT','LTU','Lithuania',2.9, 55.3, 23.9],
  ['LU','LUX','Luxembourg',0.7, 49.8, 6.1],
  ['MT','MLT','Malta',0.6, 35.9, 14.4],
  ['MD','MDA','Moldova',2.5, 47.2, 28.5],
  ['MC','MCO','Monaco',0.04, 43.738, 7.4246],
  ['ME','MNE','Montenegro',0.6, 42.75, 19.3],
  ['NL','NLD','Netherlands',17.9, 52.2, 5.5],
  ['MK','MKD','North Macedonia',1.8, 41.6, 21.7],
  ['NO','NOR','Norway',5.5, 61.0, 9.0],
  ['PL','POL','Poland',36.7, 52.0, 19.4],
  ['PT','PRT','Portugal',10.6, 39.6, -8.0],
  ['RO','ROU','Romania',19.0, 45.9, 25.0],
  ['RU','RUS','Russia',110, 55.5, 40.0],
  ['SM','SMR','San Marino',0.03, 43.94, 12.46],
  ['RS','SRB','Serbia',6.6, 44.1, 20.8],
  ['SK','SVK','Slovakia',5.4, 48.7, 19.6],
  ['SI','SVN','Slovenia',2.1, 46.1, 14.9],
  ['ES','ESP','Spain',48.6, 40.2, -3.6],
  ['SE','SWE','Sweden',10.5, 60.5, 15.5],
  ['CH','CHE','Switzerland',8.9, 46.8, 8.2],
  ['UA','UKR','Ukraine',33, 49.0, 31.4],
  ['GB','GBR','United Kingdom',68.3, 53.0, -1.8],
  ['VA','VAT','Vatican City',0.001, 41.9, 12.45],
];

// Microstati: troppo piccoli per essere cliccati sulla mappa
const MICROSTATI = ['AD', 'LI', 'MC', 'SM', 'VA'];

// ---------- Anni ----------
const ANNI = [2020, 2021, 2022, 2023, 2024, 2025];
