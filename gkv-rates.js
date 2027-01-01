// GKV-Spitzenverband Krankenkassenliste. The date describes the snapshot, not each fund's start date.
export const checked = '1 January 2027';
export const directory = 'https://www.gkv-spitzenverband.de/krankenkassenliste.pdf';
const rows = [
  ["aok-niedersachsen", "AOK Niedersachsen", 2.98, "Niedersachsen"],
  ["aok-hessen", "AOK Hessen", 2.98, "Hessen"],
  ["aokbw", "AOK Baden-Württemberg", 2.99, "Baden-Württemberg"],
  ["aok-bayern", "AOK Bayern", 2.69, "Bayern"],
  ["aok-bremen-bremerhaven", "AOK Bremen / Bremerhaven", 3.29, "Bremen"],
  ["aok-nordost", "AOK Nordost", 3.5, "Berlin, Brandenburg, Mecklenburg-Vorpommern"],
  ["aok-nordwest", "AOK NordWest", 2.99, "Nordrhein-Westfalen, Schleswig-Holstein"],
  ["aok-plus", "AOK PLUS", 3.1, "Sachsen, Thüringen"],
  ["aok-rheinland-hamburg", "AOK Rheinland/Hamburg", 3.29, "Hamburg, Nordrhein-Westfalen"],
  ["aok-rheinland-pfalz-saarland", "AOK Rheinland-Pfalz/Saarland", 2.47, "Rheinland-Pfalz, Saarland"],
  ["aok-sachsen-anhalt", "AOK Sachsen-Anhalt", 2.89, "Sachsen-Anhalt"],
  ["audi", "Audi BKK", 2.6, "Germany-wide"],
  ["bahn-bkk", "BAHN-BKK", 3.65, "Germany-wide"],
  ["barmer", "BARMER", 3.29, "Germany-wide"],
  ["bergische-krankenkasse", "BERGISCHE KRANKENKASSE", 3.79, "Hamburg, Hessen, Nordrhein-Westfalen"],
  ["bertelsmann-bkk", "Bertelsmann BKK", 3.2, "Baden-Württemberg, Bayern, Berlin, Hamburg, Hessen, Mecklenburg-Vorpommern, Niedersachsen, Nordrhein-Westfalen, Sachsen, Thüringen"],
  ["betriebskrankenkasse-der-g-m-pfaff-ag", "Betriebskrankenkasse der G.M. Pfaff AG", 2.78, "Rheinland-Pfalz, Schleswig-Holstein, Thüringen"],
  ["betriebskrankenkasse-ewe", "Betriebskrankenkasse EWE", 3.19, "Employees of the affiliated company only"],
  ["betriebskrankenkasse-miele", "Betriebskrankenkasse Miele", 3.2, "Employees of the affiliated company only"],
  ["betriebskrankenkasse-mobil", "Betriebskrankenkasse Mobil", 3.89, "Germany-wide"],
  ["betriebskrankenkasse-pricewaterhousecoopers", "Betriebskrankenkasse PricewaterhouseCoopers", 2.8, "Employees of the affiliated company only"],
  ["betriebskrankenkasse-technoform", "Betriebskrankenkasse Technoform", 3.49, "Baden-Württemberg, Bayern, Niedersachsen, Rheinland-Pfalz"],
  ["big-direkt-gesund", "BIG direkt gesund", 3.69, "Germany-wide"],
  ["bkk-akzo-nobel-bayern", "BKK Akzo Nobel Bayern", 3.39, "Bayern"],
  ["bkk-b-braun-aesculap", "BKK B. Braun Aesculap", 3.65, "Employees of the affiliated company only"],
  ["bkk-deutsche-bank-ag", "BKK Deutsche Bank AG", 3.4, "Employees of the affiliated company only"],
  ["bkk-diakonie", "BKK Diakonie", 3.8, "Baden-Württemberg, Bayern, Berlin, Brandenburg, Bremen, Hamburg, Hessen, Mecklenburg-Vorpommern, Niedersachsen, Nordrhein-Westfalen, Rheinland-Pfalz, Sachsen, Sachsen-Anhalt, Schleswig-Holstein"],
  ["bkk-euregio", "BKK EUREGIO", 3.39, "Hamburg, Nordrhein-Westfalen"],
  ["bkk-evm", "BKK evm", 2.5, "Employees of the affiliated company only"],
  ["bkk-exklusiv", "BKK exklusiv", 3.49, "Bremen, Mecklenburg-Vorpommern, Niedersachsen, Nordrhein-Westfalen, Sachsen-Anhalt, Schleswig-Holstein"],
  ["bkk-faber-castell-partner", "BKK Faber-Castell & Partner", 2.48, "Bayern"],
  ["bkk-firmus", "BKK firmus", 2.18, "Baden-Württemberg, Bayern, Berlin, Bremen, Hamburg, Hessen, Niedersachsen, Nordrhein-Westfalen, Sachsen, Sachsen-Anhalt"],
  ["bkk-freudenberg", "BKK Freudenberg", 2.99, "Baden-Württemberg, Bayern, Berlin, Hessen, Niedersachsen, Nordrhein-Westfalen, Rheinland-Pfalz, Sachsen"],
  ["bkk-gildemeister-seidensticker", "BKK GILDEMEISTER SEIDENSTICKER", 3.4, "Germany-wide"],
  ["bkk-groz-beckert", "BKK Groz-Beckert", 4.2, "Employees of the affiliated company only"],
  ["bkk-herkules", "BKK Herkules", 3.48, "Bayern, Hessen, Niedersachsen"],
  ["bkk-linde", "BKK Linde", 2.99, "Germany-wide"],
  ["bkk-mahle", "BKK MAHLE", 4.2, "Employees of the affiliated company only"],
  ["bkk-melitta-hmr", "bkk melitta hmr", 3.9, "Baden-Württemberg, Bayern, Brandenburg, Bremen, Hessen, Niedersachsen, Nordrhein-Westfalen, Sachsen, Sachsen-Anhalt, Schleswig-Holstein"],
  ["bkk-mkk-meine-krankenkasse", "BKK mkk - meine krankenkasse", 3.5, "Germany-wide"],
  ["bkk-mtu", "BKK MTU", 2.8, "Employees of the affiliated company only"],
  ["bkk-pfalz", "BKK Pfalz", 3.9, "Germany-wide"],
  ["bkk-provita", "BKK ProVita", 3.79, "Germany-wide"],
  ["bkk-public", "BKK Public", 2.5, "Hamburg, Niedersachsen, Nordrhein-Westfalen"],
  ["bkk-rieker-ricosta-weisser", "BKK Rieker.RICOSTA.Weisser", 4.2, "Employees of the affiliated company only"],
  ["bkk-salzgitter", "BKK Salzgitter", 3.5, "Employees of the affiliated company only"],
  ["bkk-scheufelen", "BKK Scheufelen", 3.99, "Baden-Württemberg"],
  ["bkk-schwarzwald-baar-heuberg", "BKK Schwarzwald-Baar-Heuberg", 2.79, "Baden-Württemberg"],
  ["bkk-vdn", "BKK VDN", 3.19, "Hamburg, Nordrhein-Westfalen, Sachsen"],
  ["bkk-verbundplus", "BKK VerbundPlus", 3.89, "Germany-wide"],
  ["bkk-werra-meissner", "BKK WERRA-MEISSNER", 4.35, "Bayern, Hessen"],
  ["bkk-wirtschaft-und-finanzen", "BKK WIRTSCHAFT UND FINANZEN", 3.99, "Baden-Württemberg, Bayern, Berlin, Brandenburg, Bremen, Hamburg, Hessen, Niedersachsen, Nordrhein-Westfalen, Rheinland-Pfalz, Saarland, Sachsen"],
  ["bkk-durkoppadler", "BKK_DürkoppAdler", 3.88, "Nordrhein-Westfalen"],
  ["bkk24", "BKK24", 4.39, "Germany-wide"],
  ["bkk-wurth", "BKK-Würth", 3.4, "Employees of the affiliated company only"],
  ["bmw-bkk", "BMW BKK", 2.9, "Employees of the affiliated company only"],
  ["bosch-bkk", "Bosch BKK", 3.18, "Baden-Württemberg, Bayern, Berlin, Brandenburg, Hamburg, Hessen, Mecklenburg-Vorpommern, Niedersachsen, Nordrhein-Westfalen, Rheinland-Pfalz, Saarland, Sachsen, Sachsen-Anhalt, Thüringen"],
  ["continentale-betriebskrankenkasse", "Continentale Betriebskrankenkasse", 3.33, "Germany-wide"],
  ["dak", "DAK-Gesundheit", 3.2, "Germany-wide"],
  ["debeka-bkk", "Debeka BKK", 3.25, "Germany-wide"],
  ["energie-betriebskrankenkasse", "energie-Betriebskrankenkasse", 3.98, "Germany-wide"],
  ["ey-betriebskrankenkasse", "EY Betriebskrankenkasse", 2.75, "Employees of the affiliated company only"],
  ["hkk", "hkk (Handelskrankenkasse)", 2.59, "Germany-wide"],
  ["heimat-krankenkasse", "Heimat Krankenkasse", 3.9, "Germany-wide"],
  ["hek", "HEK - Hanseatische Krankenkasse", 2.89, "Germany-wide"],
  ["ikk-die-innovationskasse", "IKK - Die Innovationskasse", 4.3, "Germany-wide"],
  ["ikk-classic", "IKK classic", 3.85, "Germany-wide"],
  ["ikk-gesund-plus", "IKK gesund plus", 3.39, "Germany-wide"],
  ["ikk-sudwest", "IKK Südwest", 3.87, "Hessen, Rheinland-Pfalz, Saarland"],
  ["karl-mayer-bkk", "KARL MAYER BKK", 2.99, "Employees of the affiliated company only"],
  ["kkh-kaufmannische-krankenkasse", "KKH (Kaufmännische Krankenkasse)", 3.78, "Germany-wide"],
  ["knappschaft", "KNAPPSCHAFT", 4.3, "Germany-wide"],
  ["koenig-bauer-bkk", "Koenig & Bauer BKK", 3.18, "Employees of the affiliated company only"],
  ["krones-betriebskrankenkasse", "Krones Betriebskrankenkasse", 2.2, "Employees of the affiliated company only"],
  ["mercedes-benz-bkk", "Mercedes-Benz BKK", 3.2, "Employees of the affiliated company only"],
  ["merck-bkk", "Merck BKK", 3.97, "Employees of the affiliated company only"],
  ["mhplus-betriebskrankenkasse", "mhplus Betriebskrankenkasse", 3.86, "Baden-Württemberg, Bayern, Berlin, Bremen, Hamburg, Hessen, Mecklenburg-Vorpommern, Niedersachsen, Nordrhein-Westfalen, Rheinland-Pfalz, Saarland, Sachsen, Schleswig-Holstein, Thüringen"],
  ["novitas-bkk", "novitas bkk", 3.6, "Germany-wide"],
  ["pronova-bkk", "Pronova BKK", 3.7, "Germany-wide"],
  ["r-v-betriebskrankenkasse", "R+V Betriebskrankenkasse", 3.49, "Germany-wide"],
  ["salus-bkk", "Salus BKK", 3.29, "Germany-wide"],
  ["securvita-bkk", "SECURVITA BKK", 3.9, "Baden-Württemberg, Bayern, Berlin, Brandenburg, Hamburg, Hessen, Mecklenburg-Vorpommern, Niedersachsen, Nordrhein-Westfalen, Rheinland-Pfalz, Sachsen, Sachsen-Anhalt, Schleswig-Holstein, Thüringen"],
  ["sbk-siemens-betriebskrankenkasse", "SBK (Siemens-Betriebskrankenkasse)", 3.8, "Germany-wide"],
  ["skd-bkk", "SKD BKK", 3.65, "Baden-Württemberg, Bayern, Berlin, Bremen, Hamburg, Hessen, Niedersachsen, Nordrhein-Westfalen, Saarland, Sachsen, Schleswig-Holstein"],
  ["sudzucker-bkk", "Südzucker BKK", 3.5, "Employees of the affiliated company only"],
  ["tk", "Techniker Krankenkasse (TK)", 2.69, "Germany-wide"],
  ["tui-bkk", "TUI BKK", 2.5, "Germany-wide"],
  ["viactiv-krankenkasse", "VIACTIV Krankenkasse", 4.19, "Germany-wide"],
  ["vivida-bkk", "vivida bkk", 3.79, "Germany-wide"],
  ["wmf-bkk", "WMF BKK", 2.85, "Germany-wide"],
  ["zf-bkk", "ZF BKK", 3.4, "Baden-Württemberg, Bayern, Berlin, Brandenburg, Bremen, Hamburg, Hessen, Niedersachsen, Nordrhein-Westfalen, Rheinland-Pfalz, Saarland, Sachsen, Sachsen-Anhalt, Thüringen"],
];
const insurerSources = {
  "barmer": "https://www.barmer.de/ueberuns/verwaltungsrat/sitzungen/berichte-und-termine-2026-1491120",
  "aokbw": "https://www.aok.de/pp/bw/pm/beitragssatz-2027/",
  "aok-niedersachsen": "https://www.aok.de/pp/niedersachsen/pm/aok-niedersachsen-senkt-den-beitragssatz/",
  "aok-hessen": "https://www.aok.de/pp/hessen/nachricht/haushaltsplaene-verabschiedet/",
  "aok-bayern": "https://www.aok.de/pp/bayern/pm/verwaltungsrat-der-aok-bayern-beschliesst-stabilen-zusatzbeitrag-fuer-2027/",
  "aok-bremen-bremerhaven": "https://www.aok.de/pk/bremen/news/zusatzbeitrag-bleibt-2027-stabil/",
  "aok-nordost": "https://www.aok.de/pp/nordost/pm/haushalt-zusatzbeitrag/",
  "aok-nordwest": "https://www.aok.de/pk/nordwest/news/stabiler-zusatzbeitrag-fuer-2027/",
  "aok-plus": "https://www.aok.de/pk/plus/beitragssatz-2027/",
  "aok-rheinland-hamburg": "https://www.aok.de/pp/rh/pm/finanzierung-der-gesetzlichen-krankenversicherung-dauerhaft-sichern/",
  "aok-rheinland-pfalz-saarland": "https://www.aok.de/pp/rps/pm/zusatzbeitrag-2027/",
  "aok-sachsen-anhalt": "https://www.aok.de/pp/sachsen-anhalt/pm/zusatzbeitrag-der-aok-sachsen-anhalt-bleibt-stabil/",
  "audi": "https://www.audibkk.de/portale/presse/default-583df158e2d1a6eb2e58fb1ebaf92bc2",
  "dak": "https://www.dak.de/presse/bundesthemen/politik-unternehmensnachrichten/dak-gesundheit-haelt-beitragssatz-2027-stabil_241038",
  "hkk": "https://www.hkk.de/presse/pressemitteilungen/2026-12-17-preisfuehrerschaft-2027",
  "ikk-classic": "https://www.ikk-classic.de/presse/pressemitteilungen/zusatzbeitrag-2027-bleibt-stabil",
  "sbk-siemens-betriebskrankenkasse": "https://www.sbk.org/presse/sbk-senkt-zusatzbeitrag-versicherte-profitieren-ab-2027-direkt/",
  "tk": "https://www.tk.de/presse/themen/gesundheitssystem/selbstverwaltung/zusatzbeitrag-2027-stabil-2231500",
  "kkh-kaufmannische-krankenkasse": "https://www.kkh.de/presse/pressemeldungen/beitrag2027",
  "ikk-sudwest": "https://www.ikk-suedwest.de/2026/12/ikk-suedwest-baut-zusatzleistungen-2027-aus/",
  "bahn-bkk": "https://www.bahn-bkk.de/die-bahn-bkk/presse/pressemitteilung-10-12-2026.html",
  "big-direkt-gesund": "https://www.big-direkt.de/de/verwaltungsrat-beschliesst-big-direkt-gesund-senkt-zusatzbeitrag-auf-339-prozent",
  "pronova-bkk": "https://www.pronovabkk.de/fuer-firmen/wissen-zur-sozialversicherung/beitrags-und-rechengroessen/"
};
// GKV-Spitzenverband, 1 January 2027. Historical IDs remain available for comparisons.
const januaryRates = {
  "aok-niedersachsen": 2.79,
  "aok-hessen": 3.18,
  "aokbw": 2.99,
  "aok-bayern": 2.69,
  "aok-bremen-bremerhaven": 3.29,
  "aok-nordost": 3.5,
  "aok-nordwest": 2.99,
  "aok-plus": 3.38,
  "aok-rheinland-hamburg": 3.29,
  "aok-rheinland-pfalz-saarland": 2.68,
  "aok-sachsen-anhalt": 2.89,
  "audi": 2.6,
  "bahn-bkk": 3.1,
  "barmer": 3.29,
  "bergische-krankenkasse": 3.79,
  "bertelsmann-bkk": 3.2,
  "betriebskrankenkasse-der-g-m-pfaff-ag": 2.78,
  "betriebskrankenkasse-ewe": 2.99,
  "betriebskrankenkasse-miele": 3.48,
  "betriebskrankenkasse-mobil": 3.69,
  "betriebskrankenkasse-pricewaterhousecoopers": 2.8,
  "betriebskrankenkasse-technoform": 3.49,
  "big-direkt-gesund": 3.39,
  "bkk-akzo-nobel-bayern": 3.39,
  "bkk-b-braun-aesculap": 3.4,
  "bkk-deutsche-bank-ag": 3.4,
  "bkk-diakonie": 3.8,
  "bkk-euregio": 3.39,
  "bkk-evm": 2.5,
  "bkk-exklusiv": 3.19,
  "bkk-faber-castell-partner": 2.78,
  "bkk-firmus": 2.48,
  "bkk-freudenberg": 2.99,
  "bkk-gildemeister-seidensticker": 3.4,
  "bkk-groz-beckert": 4.2,
  "bkk-herkules": 3.48,
  "bkk-linde": 2.99,
  "bkk-mahle": 4.2,
  "bkk-melitta-hmr": 3.6,
  "bkk-mkk-meine-krankenkasse": 3.5,
  "bkk-mtu": 2.8,
  "bkk-provita": 3.79,
  "bkk-public": 2.8,
  "bkk-salzgitter": 2.9,
  "bkk-scheufelen": 3.99,
  "bkk-schwarzwald-baar-heuberg": 3.29,
  "bkk-vdn": 3.59,
  "bkk-verbundplus": 3.59,
  "bkk-werra-meissner": 4.35,
  "bkk-wirtschaft-und-finanzen": 3.99,
  "bkk-durkoppadler": 3.88,
  "bkk24": 3.84,
  "bkk-wurth": 3.4,
  "bmw-bkk": 2.4,
  "bosch-bkk": 3.18,
  "continentale-betriebskrankenkasse": 3.33,
  "dak": 3.2,
  "debeka-bkk": 3.25,
  "energie-betriebskrankenkasse": 3.64,
  "ey-betriebskrankenkasse": 2.75,
  "hkk": 2.59,
  "heimat-krankenkasse": 3.9,
  "hek": 2.89,
  "ikk-die-innovationskasse": 4.3,
  "ikk-classic": 3.85,
  "ikk-gesund-plus": 3.39,
  "ikk-sudwest": 3.87,
  "karl-mayer-bkk": 3.75,
  "kkh-kaufmannische-krankenkasse": 3.78,
  "knappschaft": 3.5,
  "koenig-bauer-bkk": 3.18,
  "krones-betriebskrankenkasse": 2.65,
  "mercedes-benz-bkk": 3.2,
  "merck-bkk": 3.27,
  "mhplus-betriebskrankenkasse": 3.54,
  "novitas-bkk": 3.6,
  "pronova-bkk": 3.6,
  "r-v-betriebskrankenkasse": 3.49,
  "salus-bkk": 3.29,
  "securvita-bkk": 3.9,
  "sbk-siemens-betriebskrankenkasse": 3.29,
  "skd-bkk": 3.65,
  "sudzucker-bkk": 3.5,
  "tk": 2.69,
  "tui-bkk": 2.7,
  "viactiv-krankenkasse": 3.89,
  "vivida-bkk": 3.59,
  "wmf-bkk": 3.25,
  "zf-bkk": 3.4
};
const successors = {'bkk-pfalz':'bkk-mkk-meine-krankenkasse','bkk-rieker-ricosta-weisser':'bkk-firmus'};
export const funds = rows.map(([id,name,rate,scope])=>{
  const successor = successors[id];
  const next = januaryRates[successor || id];
  if (!Number.isFinite(next)) throw new Error('Missing January rate for '+id);
  const mergedInto = successor && rows.find(row=>row[0]===successor)[1];
  return {id,name,rate,scope,next,source:insurerSources[id] || directory,mergedInto,evidence:successor?'merged':'confirmed'};
});
const escape = s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;');
const percentage = n=>n.toFixed(2)+'%';
export function rateReference(plan) {
  if(plan.next===undefined) return '2027 unverified here. The estimate uses the 2026 rate unless you enter a rate from your notice.';
  const link=(plan.mergedInto?'Now '+escape(plan.mergedInto)+' · ':'')+'<a target="_blank" rel="noopener noreferrer" href="'+plan.source+'">1 Jan 2027 · '+percentage(plan.next)+' ↗</a>';
  return plan.evidence==='reported' ? link+' · Reported by a comparison service. Check your notice before relying on this figure.' : link;
}

function rateRow(plan, interactive) {
  const change = Math.round(((plan.next ?? plan.rate)-plan.rate)*100);
  const difference = change===0 ? 'Unchanged' : (change>0?'+':'−')+(Math.abs(change)/100).toFixed(2)+' pp';
  const status = plan.mergedInto ? 'Now '+escape(plan.mergedInto) : plan.source===directory?'GKV':'Insurer';
  const next = plan.next===undefined ? 'Pending' :
    '<b>'+percentage(plan.next)+'</b><small><a target="_blank" rel="noopener noreferrer" href="'+plan.source+'">'+status+' ↗</a></small>';
  return '<tr data-rate-id="'+plan.id+'"><th scope="row">'+escape(plan.name)+'<small>'+(plan.mergedInto?'Former fund':escape(plan.scope))+'</small></th>'+
    '<td>'+percentage(plan.rate)+'</td><td>'+next+'</td><td>'+(plan.next===undefined?'—':difference)+'</td>'+
    (interactive?'<td><button class="quiet" type="button" data-compare="'+plan.id+'" aria-label="Compare '+escape(plan.name)+'">Compare</button></td>':'')+'</tr>';
}

export function rateDirectory(interactive=false) {
  const listed=funds.filter(f=>f.next!==undefined).sort((a,b)=>a.next-b.next || a.name.localeCompare(b.name,'de'));
  const confirmed=listed.filter(f=>f.evidence==='confirmed').length;
  const unlisted=funds.filter(f=>f.next===undefined);
  const rows=interactive ? [...listed,...unlisted] : listed;
  return '<section class="card" id="gkvDirectory" aria-labelledby="gkvHeading"><h2 id="gkvHeading">2027 additional contribution rates</h2>'+
    '<p>The <b>Zusatzbeitrag</b> is added to the standard 14.6% health insurance rate. Employees and employers generally split both equally. Care insurance is separate.</p>'+
    '<details><summary>What does a rate change cost me?</summary><p>For a regular employee with €4,000 in monthly pay subject to health contributions, a drop from 3.65% to 3.10% reduces the employee share by €11 a month before tax effects. The calculation is €4,000 × 0.0055 ÷ 2. Compare the same salary and billing period. Special employment rules can change the split.</p></details>'+
    '<p><b>'+confirmed+' current funds</b> · '+(listed.length-confirmed)+' former names for comparison. GKV directory checked '+checked+'.</p><p>BKK Pfalz is now part of mkk. BKK Rieker.RICOSTA.Weisser joined BKK firmus. Select the former name to compare your old and new rates.</p>'+
    (interactive?'<div class="formgrid"><label class="field">Search insurer or region<input type="search" placeholder="e.g. TK, Bayern" id="gkvSearch" maxlength="100"></label>'+
      '<label class="field">Fund status<select id="gkvEvidence"><option value="">All names</option><option value="confirmed">Current funds</option><option value="merged">Merged funds</option></select></label></div>'+
      '<p id="gkvCount" class="muted" role="status"></p>':'')+
    '<div class="tax-payroll-scroll" style="max-height:24rem" tabindex="0" role="region" aria-label="Scrollable list of insurer rates">'+
    '<table class="tax-payroll-table" style="min-width:0"><thead style="position:sticky;top:0"><tr><th scope="col">Insurer</th><th scope="col">Dec 2026</th><th scope="col">Jan 2027</th><th scope="col">Change</th>'+(interactive?'<th scope="col">Alternative</th>':'')+
    '</tr></thead><tbody>'+rows.map(f=>rateRow(f,interactive)).join('')+'</tbody></table></div>'+
    '<p class="muted">Changes are in percentage points (pp). Check whether you can join in your region. '+
    '<a href="'+directory+'" target="_blank" rel="noopener noreferrer">GKV directory ↗</a> · <a href="https://www.bundesgesundheitsministerium.de/beitraege" target="_blank" rel="noopener noreferrer">How contributions work ↗</a></p>'+
    '</section>';
}

const normalise = text=>text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
export function mountRateDirectory(root, form) {
  if(!root || root.dataset.mounted) return;
  root.dataset.mounted='true';
  const search=root.querySelector('#gkvSearch'), evidence=root.querySelector('#gkvEvidence');
  const rows=[...root.querySelectorAll('[data-rate-id]')].map(row=>{
    const plan=funds.find(f=>f.id===row.dataset.rateId);
    return {row,plan,terms:normalise(plan.name+' '+plan.scope)};
  });
  const update=()=>{
    const query=normalise(search.value.trim());
    let count=0;
    for (const {row,plan,terms} of rows){
      row.hidden=!terms.includes(query)||Boolean(evidence.value&&plan.evidence!==evidence.value);
      if(!row.hidden) count++;
    }
    root.querySelector('.tax-payroll-scroll').scrollTop=0;
    root.querySelector('#gkvCount').textContent=count?count+' of '+rows.length+' entries. Choose Compare to set the alternative plan below.':'No matches. Try another name or evidence filter.';
  };
  search.oninput=update;
  evidence.onchange=update;
  root.onclick=event=>{
    const button=event.target.closest('button[data-compare]');
    if(!button) return;
    const target=form.elements.namedItem('next');
    target.value=button.dataset.compare;
    target.dispatchEvent(new Event('change',{bubbles:true}));
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'center'});
  };
  update();
}

export function fundOptions(selected='',showRate=false){
  return funds.map(f=>'<option value="'+f.id+'"'+(selected===f.id?' selected':'')+'>'+escape(f.name)+
    ((f.mergedInto?' → '+escape(f.mergedInto):'')+(showRate?' · 2027 '+percentage(f.next):''))+'</option>').join('')+
    '<option disabled>SVLFG · separate agricultural scheme</option>';
}

export function salaryFundField(p){
  return '<label class="field">Statutory health insurer<select name="fund" data-manual="'+(p.fundManual?'yes':'no')+'"><option value="">Manual rate / unsure</option>'+
    fundOptions(p.fund)+'</select></label>'+
    '<div style="grid-column:1/-1;min-width:0" class="muted" id="fundNote" aria-live="polite"></div>';
}

export function updateFund(form,changed=''){
  const {fund,year,rate,nextRate}=form.elements;
  if(changed==='year'||changed==='fund')fund.dataset.manual='no';
  const note=form.querySelector('#fundNote');
  const plan=funds.find(f=>f.id===fund.value);
  const reference='<a href="'+directory+'" target="_blank" rel="noopener">GKV rates · '+checked+' ↗</a>';
  const compare=year.value==='compare';
  const later=year.value==='2027'||compare;
  if(!plan){
    if(changed==='fund'){rate.value='';nextRate.value='';}
    note.innerHTML='Enter only the additional rate (Zusatzbeitrag). The calculator includes the standard 14.6% separately. '+reference;
    return;
  }
  if(year.value==='2025'){
    if(changed==='year'||changed==='fund')rate.value='';
    note.textContent='Enter the additional rate from your 2025 payslip. This directory covers December 2026 and January 2027.';
    return;
  }
  const main=year.value==='2027'?plan.next??plan.rate:plan.rate;
  const future=plan.next??plan.rate;
  if(changed==='fund'||changed==='year'||(!changed&&fund.dataset.manual!=='yes')){
    rate.value=main.toFixed(2);
    nextRate.value=compare?future.toFixed(2):'';
  }
  const custom=rate.value===''||Number(rate.value)!==main||(compare&&Number(nextRate.value||rate.value)!==future);
  fund.dataset.manual=custom?'yes':'no';
  const message=custom?'Using your edited rate. Choose another fund and switch back to reset. ': '';
  const published=later?' · '+rateReference(plan):'';
  note.innerHTML=message+(plan.mergedInto?'Former fund':escape(plan.scope))+'. '+reference+' · '+plan.rate.toFixed(2)+'%'+published+
    (compare?' Edit 2027 under Advanced.':' Edit the rate below if your notice differs.');
}
