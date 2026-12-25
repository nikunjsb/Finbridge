const goethe = 'https://www.goethe.de/ins/de/en/';
const cube = {
  name: 'Languages Cube', url: 'https://www.languagescube.com/',
  detail: 'German A1, A2 and B1. Ask about the next batch and fees.',
  contact: 'https://wa.me/message/57E5CH4LZMHCG1'
};
const localCentres = [
  ["Aachen", "www.vhs-aachen.de/"],
  ["Dortmund", "vhs.dortmund.de/programm/sprachfoerderung-deutsch"],
  ["Essen", "www.vhs-essen.de/kurse_und_veranstaltungen/deutsch_als_fremdsprache___german_courses/deutsch_als_fremdsprache.de.html"],
  ["Duisburg", "www.vhs-duisburg.de/programm/kurse/deutsch-als-zweitsprache"],
  ["Augsburg", "www.vhs-augsburg.de/programm/sprachen?themenwelt=sprachen&thema=deutsch-integration-482-CAT-KAT200"],
  ["Regensburg", "www.vhs-regensburg.de/deutsch"],
  ["Würzburg", "www.vhs-wuerzburg.info/sprachen"],
  ["Kiel", "www.foerde-vhs.de/programm/sprachen-und-integration"],
  ["Rostock", "www.vhs-hro.de/"],
  ["Erfurt", "www.erfurt.de/ef/de/leben/bildung/vhs/"],
  ["Bielefeld", "www.vhs-bielefeld.de/programm/integration"],
  ["Wiesbaden", "www.vhs-wiesbaden.de/kurse/deutsch"],
  ["Darmstadt", "www.darmstadt-vhs.de/deutsch-lernen"],

  [
    "Leipzig",
    "www.vhs-leipzig.de/programm/deutsch-und-integration"
  ],
  [
    "Stuttgart",
    "vhs-stuttgart.de/deutsch-integration-kursliste"
  ],
  [
    "Frankfurt am Main",
    "vhs.frankfurt.de/de/deutschkurs"
  ],
  [
    "Nürnberg",
    "bz.nuernberg.de/programm/ding/deutsch"
  ],
  [
    "Düsseldorf",
    "vhs.duesseldorf.de/programm/kategorie/208"
  ],
  [
    "Dresden",
    "vhs-dresden.de/fachbereich/sprachen-und-verstaendigung"
  ],
  [
    "Göttingen",
    "vhs-goettingen.de/aktuelles/detailansicht/deutsch-lernen-an-der-vhs"
  ],
  [
    "Karlsruhe",
    "www.vhs-karlsruhe.de/p/deutsch-699-CAT-KAT491"
  ],
  [
    "Magdeburg",
    "www.vhs.magdeburg.de/programm/sprachen/kategorie/3"
  ],
  [
    "Bonn",
    "vhs-bonn.de/themen/deutsch-integration"
  ],
  [
    "Freiburg",
    "www.vhs-freiburg.de/kurse/deutsch-lernen"
  ],
  [
    "Potsdam",
    "www.potsdam.de/de/volkshochschule-vhs-im-bildungsforum-potsdam"
  ],
  [
    "Bremen",
    "www.vhs-bremen.de/veranstaltungen/deutsch/deutschkurse/"
  ],
  [
    "Bamberg",
    "www.vhs-bamberg.de/p/programmbereiche/sprachen/deutsch-502-CAT-KAT4575926"
  ],
  [
    "Hamburg",
    "www.vhs-hamburg.de/deutsch/integrationskurse-intensivkurse/informationen-haeufig-gestellte-fragen-745"
  ],
  [
    "Cologne (Köln)",
    "www.koelner-vhs.de/deutsch-integration/deutsch-fremdsprache/intensivkurse/kategorie/Deutsch%2Bund%2BIntegration/2"
  ],
  [
    "Erlangen",
    "www.vhs-erlangen.de/p/sprachen/deutsch-als-fremdsprache/deutschkurse-a1-a2-b1-einmal-in-der-woche-480-CAT-KAT426"
  ],
  [
    "Hannover",
    "www.vhs-hannover.de/vhs-programm/deutsch-integration/deutschkurse"
  ],
  [
    "Münster",
    "kurse.vhs-muenster.de/p/sprachen-und-laender-558-CAT-KAT4175269"
  ],
  [
    "Mannheim",
    "www.abendakademie-mannheim.de/programm/deutsch-als-fremdsprachezweitsprache"
  ],
  [
    "Mainz",
    "www.vhs-mainz.de/"
  ]
];
const localNames = {
  Mannheim:'Mannheimer Abendakademie (VHS)',
  Nürnberg:'Bildungszentrum Nürnberg (VHS)',
  'Cologne (Köln)':'Kölner VHS'
};
export const classrooms = [
  ...localCentres.map(([city,path])=>({
    city, name:localNames[city] || 'VHS '+city,
    url:'https://'+path,
    detail:'Local adult education centre. Look for Deutsch or Integration and check level, placement test, fees and classroom address.'
  })),
  {city: 'Berlin', name: 'Berliner Volkshochschulen (VHS)', detail: 'Explore German and integration courses across the twelve district adult education centres.', url: 'https://www.berlin.de/vhs/kurse/deutsch-integration/deutsch-und-integrationsangebote/'},
  {city: 'Berlin', name: 'Goethe-Institut Berlin', detail: 'German classroom courses in Berlin.', url: goethe + 'ort/ber.html'},
  {city: 'Heidelberg', name: 'vhs Heidelberg', detail: 'German courses at the local adult education centre.', url: 'https://www.vhs-hd.de/fachbereich/gesamtprogramm/deutsch'},
  {city: 'Kalyan West, India', ...cube},
  {city: 'Mannheim', name: 'Goethe-Institut Mannheim', detail: 'German classroom courses in Mannheim.', url: goethe + 'ort/man.html'},
  {city: 'Munich (München)', name: 'Münchner Volkshochschule (MVHS)', detail: 'Browse German courses and check the classroom location for each listing.', url: 'https://www.mvhs.de/kurse/deutsch-integration/deutschkurse-460-CAT-KAT19234'},
  {city: 'Munich (München)', name: 'Goethe-Institut Munich', detail: 'German classroom courses in Munich.', url: goethe + 'ort/mue.html'}
];
classrooms.sort((a,b)=>a.city.localeCompare(b.city,'de'));
export const online = [
  {name: 'Goethe-Institut', detail: 'Compare online group courses and independent study options.', url: goethe + 'kur/typ.html'},
  {name: 'Lingoda', detail: 'Live German lessons online in small groups or one-to-one.', url: 'https://www.lingoda.com/en/german/'},
  cube
];

export const courseCities = [...new Set(classrooms.map(item => item.city))];
export function courseFinder() {
  const cities = courseCities;
  return `<section id="germanCourses"><div class="sectionhead"><h2>Find German classes</h2></div>
    <div class="card"><p>Looking for a certificate or citizenship test? <a class="biglink" href="#language/exams">German exams and test centres →</a></p><p>Browse selected schools below. For towns outside this list, use the nationwide directories.</p><div role="tablist" aria-label="Class format">
    ${['In person','Online'].map((label, i) => `<button type="button" role="tab" class="button${i ? ' secondary' : ''}" id="courseTab${i}" aria-controls="coursePanel" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${label}</button>`).join(' ')}
    </div><div role="tabpanel" id="coursePanel" aria-labelledby="courseTab0">
    <div id="courseLocation"><label class="field">Classroom location<select id="courseCity"><option value="">All cities</option>${cities.map(city => `<option>${city}</option>`).join('')}</select></label></div>
    <label class="field">Search classes<input type="search" id="courseSearch" placeholder="City, VHS or provider"></label>
    <p id="courseDirectories">A Volkshochschule (VHS) is a local adult education centre. For any German town, <a href="https://www.volkshochschule.de/vhs-welt/meine-vhs-finden/index.php">find your nearest VHS</a> or enter “Deutsch” and your postcode in the <a href="https://www.volkshochschule.de/kursfinder">nationwide course finder</a>. For integration courses, use <a href="https://bamf-navi.bamf.de/en/Themen/Integrationskurse/">BAMF</a>. Confirm dates and places with the provider.</p>
    <p role="status" id="courseCount"></p><div class="grid two" id="courseMatches"></div>
</div></div></section>`;
}

export function mountCourseFinder() {
  const root = document.getElementById('germanCourses');
  const get = id => root.querySelector('#' + id);
  const tabs = [...root.querySelectorAll('[role=tab]')];
  const city = get('courseCity'), query = get('courseSearch');
  const normalize = text => text.toLowerCase().replace(/ae/g,'a').replace(/oe/g,'o').replace(/ue/g,'u').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  let isOnline = false;
  const terms = ['', ''];
  function update() {
    const words = normalize(query.value.trim()).split(/\s+/);
    const matches = (isOnline ? online : classrooms).filter(item => {
      const text = normalize([item.name, item.city, item.detail, item.name.toLowerCase().includes('vhs') || item.name.includes('Volkshochschule') ? 'VHS Volkshochschule' : ''].join(' '));
      return (isOnline || !city.value || city.value === item.city) && words.every(word => text.includes(word));
    });
    get('courseCount').textContent = matches.length ? matches.length + (matches.length === 1 ? ' provider' : ' providers') : 'No local match. Clear your filters or use the VHS and BAMF directories above to search by postcode.';
    get('courseMatches').innerHTML = matches.map(item => `<article class="card"><h3>${item.name}</h3><b>${isOnline ? 'Online' : item.city}</b><p>${item.detail}</p><a href="${item.url}">View courses at ${item.name}</a>${item.contact ? ` · <a href="${item.contact}">Message Languages Cube on WhatsApp</a>` : ''}</article>`).join('');
  }
  function select(index) {
    terms[Number(isOnline)] = query.value;
    isOnline = index === 1;
    query.value = terms[index];
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(index === i));
      tab.tabIndex = index === i ? 0 : -1;
      tab.classList.toggle('secondary', i !== index);
    });
    get('coursePanel').setAttribute('aria-labelledby', tabs[index].id);
    get('courseLocation').hidden = get('courseDirectories').hidden = isOnline;
    update();
  }
  tabs.forEach((tab, i) => {
    tab.onclick = () => select(i);
    tab.onkeydown = event => {
      const next = {ArrowLeft: 1-i, ArrowRight: 1-i, Home: 0, End: 1}[event.key];
      if (next === undefined) return;
      event.preventDefault();
      select(next);
      tabs[next].focus();
    };
  });
  city.onchange = query.oninput = update;
  update();
}
