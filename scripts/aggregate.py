# Aggrega il CSV ACLED in conteggi anno × micro × paese per la pagina fasce.html
import pandas as pd, json, sys
src, out = sys.argv[1], sys.argv[2]
EN = {  # macro inglese -> (id, [micro inglesi nell'ordine m?.1 … m?.6])
 'Politics and democracy': ('m1', ['Against the government','Resignations and corruption','Pro-government and parties','Political reforms','Disputed elections','Democratic rights']),
 'Labour and economy': ('m2', ['Wages and pensions','Jobs','Working conditions and precarity','Unions and strikes','Cost of living and energy','Taxation and austerity']),
 'Civil rights and liberties': ('m3', ['Free speech and press','LGBTQ+ rights','Racial discrimination','Human rights','Freedom of association','Personal freedoms']),
 'Women and gender': ('m4', ['Violence against women','Harassment and sexual violence','Abortion and reproductive rights','Gender equality','Gender discrimination','Feminist mobilisations']),
 'Justice and security': ('m5', ['Police violence','Arrests and detention','Justice for victims','Judicial system','Crime and insecurity','Impunity of authorities']),
 'Environment, agriculture and resources': ('m6', ['Climate and environmentalism','Pollution and waste','Nature and animals','Energy and extraction','Agriculture and fishing','Land and water']),
 'Education and healthcare': ('m7', ['Cost of and access to education','School reforms and cuts','Students, teachers and schools','Access to healthcare','Healthcare workers','Pandemic and vaccines']),
 'Housing, public services and transport': ('m8', ['Rents and evictions','Water, electricity and gas','Services and privatisation','Public transport','Major infrastructure','Roads and mobility']),
 'Migration and refugees': ('m9', ['Reception of migrants','Against immigration','Deportations','Borders','Refugee rights','Citizenship']),
 'Identity, autonomy and religion': ('m10', ['Independence and autonomy','Nationalism','Ethnic groups and minorities','Religious freedom','Religious conflicts','Symbols and monuments']),
 'War and international politics': ('m11', ['Against war','Support for one side','International solidarity','Interventions and occupations','Diplomacy','Sanctions']),
 'Community, memory and local area': ('m12', ['Commemorations and mourning','Historical anniversaries','Solidarity with arrestees','Local government','Spaces and neighbourhoods','Local safety']),
}
ISO = {'Albania':'AL','Andorra':'AD','Austria':'AT','Belarus':'BY','Belgium':'BE','Bosnia and Herzegovina':'BA','Bulgaria':'BG','Croatia':'HR','Cyprus':'CY','Czech Republic':'CZ','Denmark':'DK','Estonia':'EE','Finland':'FI','France':'FR','Germany':'DE','Greece':'GR','Hungary':'HU','Iceland':'IS','Ireland':'IE','Italy':'IT','Kosovo':'XK','Latvia':'LV','Liechtenstein':'LI','Lithuania':'LT','Luxembourg':'LU','Malta':'MT','Moldova':'MD','Monaco':'MC','Montenegro':'ME','Netherlands':'NL','North Macedonia':'MK','Norway':'NO','Poland':'PL','Portugal':'PT','Romania':'RO','Russia':'RU','San Marino':'SM','Serbia':'RS','Slovakia':'SK','Slovenia':'SI','Spain':'ES','Sweden':'SE','Switzerland':'CH','Ukraine':'UA','United Kingdom':'GB','Vatican City':'VA'}
SUB = {(mac, mic): f'{mid}.{i+1}' for mac, (mid, mics) in EN.items() for i, mic in enumerate(mics)}

df = pd.read_csv(src, sep=';', dtype=str, keep_default_na=False, usecols=['year','country','macro','micro'])
n = len(df)
df['sub'] = [SUB.get((a, b)) for a, b in zip(df.macro, df.micro)]
df['cty'] = df.country.map(ISO)
excl_cat = df[df['sub'].isna()].macro.value_counts().to_dict()
excl_cty = df[df['cty'].isna()].country.value_counts().to_dict()
ok = df.dropna(subset=['sub', 'cty'])
agg = ok.groupby(['year', 'sub', 'cty']).size().reset_index(name='n')
rows = [[int(r.year), r.sub, r.cty, int(r.n)] for r in agg.itertuples()]
meta = {
  'source': 'ACLED — Armed Conflict Location & Event Data',
  'file': src.split('/')[-1],
  'events_total': n,
  'events_used': int(ok.shape[0]),
  'excluded_categories': excl_cat,
  'excluded_countries': excl_cty,
  'years': sorted(int(y) for y in ok.year.unique()),
  'date_min': None, 'date_max': None,
}
d = pd.read_csv(src, sep=';', dtype=str, keep_default_na=False, usecols=['event_date'])
meta['date_min'], meta['date_max'] = d.event_date.min(), d.event_date.max()
js = ('// Dati veri: eventi ACLED (proteste) aggregati per anno × sottocategoria × paese.\n'
      '// Generato da scripts/aggregate.py a partire da ' + meta['file'] + '.\n'
      '// Ogni riga: [anno, id sottocategoria, ISO2, numero di eventi]\n'
      'window.ACLED_META = ' + json.dumps(meta, ensure_ascii=False) + ';\n'
      'window.ACLED_ROWS = ' + json.dumps(rows, separators=(',', ':')) + ';\n')
open(out, 'w').write(js)
print(json.dumps(meta, ensure_ascii=False, indent=1)); print('rows', len(rows), 'KB', len(js)//1024)
