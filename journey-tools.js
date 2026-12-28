import { classrooms } from './german-courses.js?v=bdaf19d5d21e';
import { regions } from './student-city-apps.js?v=cfecb1f624d2';
import { countries, countryHref } from './country-data.js?v=d99b1afd0346';

// Use the same names as the course finder and the same operators as the transport map.
const portals = [
  ['Berlin','https://service.berlin.de/dienstleistung/120686/'],
  ['Erlangen','https://erlangen.de/service/365'],
  ['Frankfurt am Main','https://frankfurt.de/leistungen/Umzug-8958631/Abmeldungen-Ummeldungen-Anmeldungen-8958634/Anmeldung-einer-Wohnung'],
  ['Heidelberg','https://www.heidelberg.de/%2CLds/-/Verfahrensbeschreibung/wohnsitz-anmelden/vbid6020109'],
  ['Mannheim','https://www.mannheim.de/de/service-bieten/buergerdienste/buergerservice/dienstleistungen/meldeangelegenheiten/an-und-ummeldung-eines-wohnsitzes'],
  ['Munich (München)','https://stadt.muenchen.de/service/info/burgerburo-orleansplatz/1064395/','München (Munich)'],
  ['Nürnberg','https://www.nuernberg.de/internet/stadtportal/behoerdenwegweiser/dienstleistung/wohnungswechsel.html','Nürnberg (Nuremberg)']
];
export const cities = portals.map(([name,registration,alias=name])=>{
  const [,operator,transport]=regions.flatMap(r=>r[2]).find(r=>r[0].split(', ').includes(alias));
  const school=classrooms.find(c=>c.city===name);
  return {name,registration,operator,transport,school};
});

export function localServices(){
  return `<section class="card local-services"><label class="field">Local services by city<select id="arrivalCity">
  <option value="">Choose a city</option>${cities.map(c=>`<option>${c.name}</option>`).join('')}</select></label>
  <div aria-live="polite" id="cityLinks"></div></section>`;
}
const key='atlas.services.city';
let selected='';
export function mountServices(){
  const picker=document.getElementById('arrivalCity');
  const select=picker || document.getElementById('courseCity');
  if(!select)return;
  try {selected=localStorage.getItem(key)||''} catch {}
  function draw(){
    const city=cities.find(c=>c.name===selected);
    select.value=picker&&!city?'':selected;
    if(!picker)return;
    const links=document.getElementById('cityLinks');
    links.replaceChildren();
    const rows=city?[
      ['Register your address',city.registration],
      [city.name+' service portal',new URL(city.registration).origin+'/'],
      ['Transport · '+city.operator,city.transport],
      ['German classes · '+city.school.name,city.school.url],
      ['Registration help · Federal portal','https://verwaltung.bund.de/leistungsverzeichnis/DE/leistung/99115005104001']
    ]:[['Find a public office','https://verwaltung.bund.de/leistungsverzeichnis/DE/leistung/99115005104001'],['Find German classes','#language/courses'],['Transport apps','#guide/everyday-apps']];
    for(const [label,url] of rows){
      const a=document.createElement('a');
      a.href=url;a.textContent=label+' ↗';links.append(a);
    }
  }
  draw();
  select.addEventListener('change',()=>{
    selected=select.value;
    try{localStorage.setItem(key,selected)}catch{}
    draw();
  });
}

const exitSteps=[
  ['home','Record meter readings, photograph the handover and agree where the landlord should send the deposit statement.'],
  ['address','If you move out without taking another home in Germany, arrange Abmeldung within two weeks of moving out. Keep the confirmation.'],
  ['cover','Ask your health insurer to confirm the final coverage date in writing. Check that the next policy starts in time.'],
  ['bank','Test bank access with your new phone number. Plan for final bills, the deposit refund and any tax payments.'],
  ['tax','Save your last payslips and tax certificates. Give the tax office a reliable address for later notices.'],
  ['pension','Download your German pension history and ask your provider about continuing contributions from abroad.']
];
export function departure(country,state){
  const prefix='exit:'+country.slug+':';
  return `<section class="card exit-plan"><h2>Before leaving Germany for ${country.name}</h2>
  <nav aria-label="Change destination">${countries.map(c=>c===country?`<strong aria-current="page">${c.name}</strong>`:`<a href="${countryHref(c,5)}">${c.name}</a>`).join('')}</nav>
  <p>Progress is separate for each destination on this device.</p>
  ${exitSteps.map(([id,text])=>`<label><input type="checkbox" data-exit="${prefix+id}" ${state[prefix+id]?'checked':''}><span>${text}</span></label>`).join('')}
  <a href="https://www.gesetze-im-internet.de/bmg/__17.html">German deregistration rules</a> · <a href="${countryHref(country,2)}">Bank accounts</a> · <a href="${countryHref(country,4)}">Tax residence</a></section>`;
}
