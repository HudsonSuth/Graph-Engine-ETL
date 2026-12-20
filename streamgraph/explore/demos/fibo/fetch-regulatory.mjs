// Rebuild the small EDGAR, FDIC, and FFIEC fixtures. The demo itself reads the committed files.
// SEC requests prefer SEC_USER_AGENT (a descriptive agent with contact information). This file never stores that value.
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = join(dirname(fileURLToPath(import.meta.url)), 'fixtures');
const FALLBACK_UA = 'StreamGraph-FIBO-demo/0.1 (public-domain slice retrieval; no contact email configured)';

function secUa() {
  const ua = process.env.SEC_USER_AGENT;
  return typeof ua === 'string' && ua.trim() ? ua.trim() : FALLBACK_UA;
}

async function getJson(url, { sec = false } = {}) {
  const headers = { accept: 'application/json' };
  if (sec) {
    headers['user-agent'] = secUa();
    headers['accept-encoding'] = 'gzip, deflate';
  }
  const res = await fetch(url, { headers, redirect: 'follow' });
  if (!res.ok) throw new Error(`HTTP ${res.status} from ${url}`);
  return res.json();
}

function fyFact(concept) {
  const usd = concept?.units?.USD || [];
  return usd.filter(x => x.fp === 'FY' && (x.form === '10-K' || x.form === '10-K/A') && x.end === '2025-12-31').at(-1) || null;
}

const submissions = await getJson('https://data.sec.gov/submissions/CIK0000831001.json', { sec: true });
const facts = await getJson('https://data.sec.gov/api/xbrl/companyfacts/CIK0000831001.json', { sec: true });
const keep = ['Assets', 'Liabilities', 'StockholdersEquity', 'Revenues', 'NetIncomeLoss'];
const trimmedFacts = { cik: facts.cik, entityName: facts.entityName, facts: { 'us-gaap': {} } };
for (const name of keep) {
  const concept = facts.facts['us-gaap'][name];
  const row = fyFact(concept);
  if (!row) throw new Error(`SEC company facts missing FY 2025 ${name}`);
  trimmedFacts.facts['us-gaap'][name] = { label: concept.label, description: concept.description, units: { USD: [row] } };
}
writeFileSync(join(DIR, 'edgar/companyfacts-CIK0000831001.json'), `${JSON.stringify(trimmedFacts, null, 2)}\n`);
writeFileSync(join(DIR, 'edgar/submissions-CIK0000831001.json'), `${JSON.stringify({
  cik: submissions.cik, name: submissions.name, tickers: submissions.tickers, exchanges: submissions.exchanges,
  ein: submissions.ein, lei: submissions.lei, sic: submissions.sic, sicDescription: submissions.sicDescription,
  stateOfIncorporation: submissions.stateOfIncorporation, fiscalYearEnd: submissions.fiscalYearEnd,
  entityType: submissions.entityType, category: submissions.category,
  filings: { recent: Object.fromEntries(['accessionNumber', 'filingDate', 'reportDate', 'form', 'primaryDocument'].map(k => [k, (submissions.filings?.recent?.[k] || []).slice(0, 2)])) },
}, null, 2)}\n`);

const inst = await getJson('https://api.fdic.gov/banks/institutions?filters=CERT:7213&fields=NAME,CERT,FED_RSSD,CITY,STALP,ACTIVE,ASSET,DEP,OFFICES,BKCLASS,CHARTER,REGAGNT,ADDRESS,ZIP,STNAME,WEBADDR,ESTYMD,INSDATE&limit=1');
const fin = await getJson('https://api.fdic.gov/banks/financials?filters=CERT:7213&fields=CERT,RSSDID,REPDTE,ASSET,DEP,EQ,NETINC,LIAB,ROA,ROE&sort_by=REPDTE&sort_order=DESC&limit=1');
const main = await getJson('https://api.fdic.gov/banks/locations?filters=CERT:7213%20AND%20MAINOFF:1&fields=CERT,NAME,OFFNAME,ADDRESS,CITY,STALP,ZIP,SERVTYPE,UNINUM,MAINOFF&limit=1');
const branches = await getJson('https://api.fdic.gov/banks/locations?filters=CERT:7213%20AND%20MAINOFF:0&fields=CERT,NAME,OFFNAME,ADDRESS,CITY,STALP,ZIP,SERVTYPE,UNINUM,MAINOFF&limit=2');
const slim = doc => ({ meta: { total: doc.meta.total, index: doc.meta.index, filters: doc.meta.parameters?.filters }, data: doc.data.map(row => row.data) });
writeFileSync(join(DIR, 'fdic/bundle.json'), `${JSON.stringify({
  institution: slim(inst), financials: slim(fin),
  locations: { mainOffice: slim(main), branches: slim(branches) },
  units: { financials: 'USD thousands, FDIC BankFind / SDI', 'institution.ASSET': 'USD thousands', 'institution.DEP': 'USD thousands' },
}, null, 2)}\n`);

console.log('Wrote EDGAR and FDIC fixtures. FFIEC NIC hierarchy is retrieved from the institution profile in a browser because ffiec.gov returns a CAPTCHA to scripted downloads.');
