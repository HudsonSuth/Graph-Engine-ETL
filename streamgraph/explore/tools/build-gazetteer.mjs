// Builds explore/shared/gazetteer.js from the Natural Earth columns already stored in
// explore/demos/geo/fixture.json (public domain). No network. No new packages.
// One curated city (Reading) is appended so the common-word guard has a real place to accept
// when the name is capitalized. Its centroid is rounded to 0.01 degree.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(dirname(fileURLToPath(import.meta.url))));
const fixture = JSON.parse(readFileSync(join(root, 'explore/demos/geo/fixture.json'), 'utf8'));
const POP_MIN = 300000;

const DISPLAY = {
  'United States of America': 'United States',
  'Dem. Rep. Congo': 'Democratic Republic of the Congo',
  'S. Sudan': 'South Sudan',
  'Central African Rep.': 'Central African Republic',
  'Bosnia and Herz.': 'Bosnia and Herzegovina',
  'Dominican Rep.': 'Dominican Republic',
  'Eq. Guinea': 'Equatorial Guinea',
  'eSwatini': 'Eswatini',
  'W. Sahara': 'Western Sahara',
  'Solomon Is.': 'Solomon Islands',
  'Falkland Is.': 'Falkland Islands',
  'N. Cyprus': 'Northern Cyprus',
  'Fr. S. Antarctic Lands': 'French Southern and Antarctic Lands',
};

const COUNTRY_ALIASES = {
  'United States of America': ['United States', 'USA', 'U.S.A.', 'U.S.', 'US'],
  'United Kingdom': ['UK', 'U.K.', 'Britain', 'Great Britain'],
  'United Arab Emirates': ['UAE', 'U.A.E.'],
  'Dem. Rep. Congo': ['Democratic Republic of the Congo', 'DR Congo', 'DRC', 'Congo-Kinshasa'],
  'Congo': ['Republic of the Congo', 'Congo-Brazzaville'],
  'S. Sudan': ['South Sudan'],
  'Central African Rep.': ['Central African Republic', 'CAR'],
  'Bosnia and Herz.': ['Bosnia and Herzegovina', 'Bosnia'],
  'Dominican Rep.': ['Dominican Republic'],
  'Eq. Guinea': ['Equatorial Guinea'],
  'Guinea-Bissau': ['Guinea Bissau'],
  "Côte d'Ivoire": ["Cote d'Ivoire", 'Ivory Coast'],
  'Czechia': ['Czech Republic'],
  'North Macedonia': ['Macedonia'],
  'eSwatini': ['Eswatini', 'Swaziland'],
  'Myanmar': ['Burma'],
  'Timor-Leste': ['East Timor'],
  'Russia': ['Russian Federation'],
  'Syria': ['Syrian Arab Republic'],
  'Vietnam': ['Viet Nam'],
  'South Korea': ['Republic of Korea'],
  'North Korea': ['DPRK'],
  'China': ["People's Republic of China", 'PRC'],
  'Iran': ['Islamic Republic of Iran'],
  'Tanzania': ['United Republic of Tanzania'],
  'Moldova': ['Republic of Moldova'],
  'Gambia': ['The Gambia'],
  'Bahamas': ['The Bahamas'],
  'Kyrgyzstan': ['Kyrgyz Republic'],
  'Slovakia': ['Slovak Republic'],
  'Netherlands': ['Holland'],
  'Laos': ['Lao PDR'],
  'Brunei': ['Brunei Darussalam'],
  'W. Sahara': ['Western Sahara'],
  'Solomon Is.': ['Solomon Islands'],
  'Falkland Is.': ['Falkland Islands'],
  'N. Cyprus': ['Northern Cyprus'],
  'Cape Verde': ['Cabo Verde'],
};

const DEMONYMS = {
  France: ['French'],
  Turkey: ['Turkish'],
  Russia: ['Russian'],
  Ukraine: ['Ukrainian'],
  Israel: ['Israeli'],
  Palestine: ['Palestinian'],
  Syria: ['Syrian'],
  Iran: ['Iranian'],
  Iraq: ['Iraqi'],
  Afghanistan: ['Afghan'],
  Lebanon: ['Lebanese'],
  Egypt: ['Egyptian'],
  Sudan: ['Sudanese'],
  Yemen: ['Yemeni'],
  Somalia: ['Somali'],
  Ethiopia: ['Ethiopian'],
  Nigeria: ['Nigerian'],
  China: ['Chinese'],
  India: ['Indian'],
  Pakistan: ['Pakistani'],
  'United Kingdom': ['British'],
  Germany: ['German'],
  Italy: ['Italian'],
  Spain: ['Spanish'],
  Mexico: ['Mexican'],
  Canada: ['Canadian'],
  Japan: ['Japanese'],
  Australia: ['Australian'],
  Greece: ['Greek'],
  Poland: ['Polish'],
  Kenya: ['Kenyan'],
  Haiti: ['Haitian'],
  Libya: ['Libyan'],
  Mali: ['Malian'],
  Niger: ['Nigerien'],
  Chad: ['Chadian'],
  'Gaza City': ['Gazan'],
  'South Korea': ['South Korean'],
  'North Korea': ['North Korean'],
};

const CITY_ALIASES = {
  'Gaza City': ['Gaza', 'Gaza Strip'],
  'Washington, D.C.': ['Washington DC', 'Washington, DC'],
  Kyiv: ['Kiev'],
  Odessa: ['Odesa'],
  Sanaa: ["Sana'a"],
  'Port-au-Prince': ['Port au Prince'],
};

const REGIONS = [
  { name: 'Scotland', from: 'Edinburgh', aliases: ['Scotland'] },
  { name: 'England', from: 'London', aliases: ['England'] },
  { name: 'Wales', from: 'Cardiff', aliases: ['Wales'] },
  { name: 'Northern Ireland', from: 'Belfast', aliases: ['Northern Ireland'] },
  { name: 'West Bank', from: 'Ramallah', aliases: ['West Bank'] },
  { name: 'Crimea', from: 'Sevastopol', aliases: ['Crimea'] },
  { name: 'Donbas', from: 'Donetsk', aliases: ['Donbas', 'Donbass'] },
  { name: 'Kashmir', from: 'Srinagar', aliases: ['Kashmir'] },
];

const ANCHORS = new Set(REGIONS.map(region => region.from));
const NO_FOLD = new Set(['male', 'nice', 'mobile', 'split', 'bath', 'derby', 'reading', 'turkey', 'polish', 'french', 'spanish', 'german', 'indian']);

function norm(value) {
  return String(value || '').replace(/\s+/g, ' ').trim();
}

function fold(value) {
  return value.normalize('NFD').replace(/\p{M}/gu, '');
}

function addAlias(list, seen, alias) {
  const text = norm(alias);
  if (text.length < 2) return;
  const key = text.toLowerCase();
  if (seen.has(key)) return;
  seen.add(key);
  list.push(text);
}

const countries = fixture.countries.map(row => ({
  a3: row[0], name: norm(row[1]), lat: row[2], lon: row[3],
})).filter(row => Number.isFinite(row.lat) && Number.isFinite(row.lon) && row.name);

const places = fixture.places.map(row => ({
  name: norm(row[1]), lat: row[2], lon: row[3], country: norm(row[5]), pop: Number(row[6]) || 0, capital: row[7] === 1,
})).filter(row => row.name && Number.isFinite(row.lat) && Number.isFinite(row.lon));

const keptCities = new Map();
for (const place of places) {
  if (!(place.capital || place.pop >= POP_MIN || ANCHORS.has(place.name))) continue;
  const key = place.name.toLowerCase();
  const prev = keptCities.get(key);
  if (!prev || place.pop > prev.pop || (place.pop === prev.pop && place.capital && !prev.capital)) keptCities.set(key, place);
}

const entries = [];
const primary = new Set();

for (const country of countries) {
  const name = DISPLAY[country.name] || country.name;
  const aliases = [];
  const seen = new Set();
  addAlias(aliases, seen, name);
  addAlias(aliases, seen, country.name);
  for (const alias of COUNTRY_ALIASES[country.name] || []) addAlias(aliases, seen, alias);
  for (const alias of DEMONYMS[country.name] || DEMONYMS[name] || []) addAlias(aliases, seen, alias);
  const folded = fold(name);
  if (folded !== name && !NO_FOLD.has(folded.toLowerCase())) addAlias(aliases, seen, folded);
  entries.push({ name, kind: 'country', lat: country.lat, lon: country.lon, aliases });
  primary.add(name.toLowerCase());
}

const covered = new Set(entries.flatMap(entry => entry.aliases.map(alias => alias.toLowerCase())));
for (const place of places) {
  if (!place.capital || !place.country || place.country.includes('(') || /S\.A\.R/i.test(place.country)) continue;
  if (covered.has(place.country.toLowerCase())) continue;
  if (keptCities.has(place.country.toLowerCase())) continue;
  const aliases = [];
  const seen = new Set();
  addAlias(aliases, seen, place.country);
  for (const alias of COUNTRY_ALIASES[place.country] || []) addAlias(aliases, seen, alias);
  for (const alias of DEMONYMS[place.country] || []) addAlias(aliases, seen, alias);
  entries.push({ name: place.country, kind: 'country', lat: place.lat, lon: place.lon, aliases });
  covered.add(place.country.toLowerCase());
  primary.add(place.country.toLowerCase());
}

for (const place of keptCities.values()) {
  const aliases = [];
  const seen = new Set();
  addAlias(aliases, seen, place.name);
  for (const alias of CITY_ALIASES[place.name] || []) addAlias(aliases, seen, alias);
  for (const alias of DEMONYMS[place.name] || []) addAlias(aliases, seen, alias);
  const folded = fold(place.name);
  if (folded !== place.name && !NO_FOLD.has(folded.toLowerCase())) addAlias(aliases, seen, folded);
  entries.push({ name: place.name, kind: 'city', lat: place.lat, lon: place.lon, aliases });
  primary.add(place.name.toLowerCase());
}

const byCity = new Map([...keptCities.values()].map(place => [place.name, place]));
for (const region of REGIONS) {
  const from = byCity.get(region.from);
  if (!from) throw new Error(`region anchor missing: ${region.from}`);
  const aliases = [];
  const seen = new Set();
  for (const alias of region.aliases) addAlias(aliases, seen, alias);
  entries.push({ name: region.name, kind: 'region', lat: from.lat, lon: from.lon, aliases });
  primary.add(region.name.toLowerCase());
}

entries.push({
  name: 'Reading',
  kind: 'city',
  lat: 51.45,
  lon: -0.98,
  aliases: ['Reading'],
});

for (const entry of entries) {
  entry.aliases = entry.aliases.filter(alias => {
    const key = alias.toLowerCase();
    if (key === entry.name.toLowerCase()) return true;
    return !primary.has(key) || key === entry.name.toLowerCase();
  });
}

entries.sort((a, b) => a.name.localeCompare(b.name) || a.kind.localeCompare(b.kind));
for (const entry of entries) {
  if (entry.lat === 0 && entry.lon === 0) throw new Error(`null island: ${entry.name}`);
}

const body = entries.map(entry => `  ${JSON.stringify({ name: entry.name, kind: entry.kind, lat: entry.lat, lon: entry.lon, aliases: entry.aliases })}`).join(',\n');
const file = `// Local place centroids for approximate RSS matching. Built by explore/tools/build-gazetteer.mjs.
// Countries and cities are Natural Earth label points already vendored in explore/demos/geo/fixture.json
// (public domain). Region rows reuse a city centroid from that same file. Reading is the one curated
// city: a public-domain centroid rounded to 0.01 degree, included so a capitalized "Reading" can match
// and a lowercase "reading" can be rejected. This module does not fetch anything.
export const GAZETTEER = [
${body},
];
`;
writeFileSync(join(root, 'explore/shared/gazetteer.js'), file);
const kinds = {};
for (const entry of entries) kinds[entry.kind] = (kinds[entry.kind] || 0) + 1;
console.log('wrote', entries.length, kinds);
