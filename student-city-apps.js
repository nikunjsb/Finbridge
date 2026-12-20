// Group places only when the linked planner covers them. Campus ticket notes are institution-specific.
export const regions = [
  ['Baden-Württemberg', 'BW Baden Wuerttemberg', [
    ['Mannheim, Heidelberg', 'myVRN', 'https://www.vrn.de/service/apps/companion/index.html'],
    ['Stuttgart, Esslingen, Ludwigsburg', 'VVS app', 'https://www.vvs.de/service/apps-dienste/vvs-mobil'],
    ['Karlsruhe', 'KVV.regiomove', 'https://www.kvv.de/mobilitaet/regiomove.html'],
    ['Freiburg im Breisgau', 'VAG mobil', 'https://www.vag-freiburg.de/tickets-kaufen/mobilticket'],
    ['Tübingen, Ulm, Konstanz, Reutlingen, Heilbronn', 'bwegt', 'https://www.bwegt.de/service/app']
  ]],
  ['Bayern / Bavaria', '', [
    ['Erlangen, Nürnberg (Nuremberg), Fürth', 'VGN Fahrplan & Tickets', 'https://www.vgn.de/service/app/', 'FAU students can buy the discounted Bavarian Deutschlandticket separately. Check eligibility and ordering instructions before purchasing.', [['FAU student travel', 'https://www.fau.eu/studying/student-life/student-mobility/'], ['Erlangen Mensa menu', 'https://www.werkswelt.de/index.php?id=lmpl&setlang=de']]],
    ['München (Munich), Garching', 'MVV journey planner and app', 'https://www.mvv-muenchen.de/fahrt-planen/fahrtinformationen/uebersicht-fahrplanauskunft', '', [['Munich campus menus', 'https://www.studierendenwerk-muenchen-oberbayern.de/gastronomie/standorte-und-oeffnungszeiten/muenchen/']]],
    ['Bamberg, Bayreuth', 'VGN Fahrplan & Tickets', 'https://www.vgn.de/service/app/'],
    ['Augsburg', 'meinAVV', 'https://www.avv-augsburg.de/service/app-meinavv'],
    ['Regensburg, Würzburg, Ingolstadt, Passau', 'MoBY for Bavaria', 'https://www.bayernportal.de/dokumente/leistung/873313220433?locale=de']
  ]],
  ['Berlin', '', [
    ['Berlin', 'VBB Bus & Bahn', 'https://www.vbb.de/unterwegs-im-vbb/fahrplanauskunft-in-app-web/vbb-app-bus-bahn/', 'At Freie Universität Berlin, eligible students access the mobile semester ticket through the S-Bahn Berlin app. The FU Campuscard alone is insufficient for travel.', [['FU Berlin ticket instructions', 'https://www.fu-berlin.de/en/studium/studieren/studienorganisation/semesterticket/Deutschlandsemesterticket/index.html'], ['Berlin Mensa menus and app', 'https://www.stw.berlin/en/student-canteens/']]]
  ]],
  ['Brandenburg', '', [
    ['Frankfurt (Oder)', 'VBB Bus & Bahn', 'https://www.vbb.de/unterwegs-im-vbb/fahrplanauskunft-in-app-web/vbb-app-bus-bahn/', 'For the Viadrina campus on the Polish border, use the Berlin-Brandenburg network.', [['Frankfurt (Oder) campus menus', 'https://studierendenwerk-ostbrandenburg.de/essen-frankfurt-oder/']]],
    ['Potsdam, Cottbus, Brandenburg an der Havel, Eberswalde', 'VBB Bus & Bahn', 'https://www.vbb.de/unterwegs-im-vbb/fahrplanauskunft-in-app-web/vbb-app-bus-bahn/']
  ]],
  ['Bremen', '', [
    ['Bremen, Bremerhaven', 'VBN ticket apps and FahrPlaner', 'https://www.vbn.de/tickets/ticket-apps-im-vergleich']
  ]],
  ['Hamburg', '', [
    ['Hamburg', 'hvv apps for routes and tickets', 'https://www.hvv.de/app', '', [['HAW Hamburg campus dining and menus', 'https://www.haw-hamburg.de/studium/campusleben/essen-und-trinken/']]]
  ]],
  ['Hessen / Hesse', '', [
    ['Frankfurt am Main', 'RMVgo', 'https://www.rmv.de/c/de/tickets/kauf/app-rmvgo', 'Goethe University lists the Deutschlandsemesterticket in its winter 2026/27 semester contribution. Check your entitlement before ordering a separate subscription.', [['Goethe University semester contribution', 'https://www.uni-frankfurt.de/de/studium/studienorganisation/studierendenservice/studium-weiterfuehren-beenden'], ['Frankfurt campus menus', 'https://www.swffm.de/essen-trinken/speiseplaene']]],
    ['Darmstadt, Gießen, Marburg, Wiesbaden, Offenbach', 'RMVgo', 'https://www.rmv.de/c/de/tickets/kauf/app-rmvgo'],
    ['Kassel', 'NVV transport apps', 'https://www.nvv.de/tickets/kaufmoeglichkeiten/app']
  ]],
  ['Mecklenburg-Vorpommern', 'Mecklenburg Western Pomerania', [
    ['Rostock', 'VVW App', 'https://www.verkehrsverbund-warnow.de/tarife-tickets/mobile-ticketing.html'],
    ['Greifswald, Wismar, Stralsund, Neubrandenburg', 'MV FÄHRT GUT', 'https://www.vmv-mbh.de/en/fahrplanauskunft-mv-de-vmvsl3plus-triplngde/']
  ]],
  ['Niedersachsen / Lower Saxony', '', [
    ['Hannover (Hanover)', 'FahrPlaner', 'https://www.fahrplaner.de/die-app', '', [['Hannover Mensa menu and Studi|Futter app', 'https://www.studentenwerk-hannover.de/essen/mensen-und-cafes/Hauptmensa']]],
    ['Göttingen, Braunschweig, Osnabrück, Hildesheim, Lüneburg, Clausthal-Zellerfeld', 'FahrPlaner', 'https://www.fahrplaner.de/die-app'],
    ['Oldenburg', 'VBN ticket apps and FahrPlaner', 'https://www.vbn.de/tickets/ticket-apps-im-vergleich']
  ]],
  ['Nordrhein-Westfalen / North Rhine-Westphalia', 'NRW', [
    ['Köln (Cologne), Bonn', 'VRS App', 'https://www.vrs.de/verbindungen/die-vrs-app', '', [['Cologne campus menus', 'https://www.kstw.de/gastronomie']]],
    ['Aachen, Münster, Bielefeld, Paderborn, Siegen', 'mobil.nrw', 'https://www.mobil.nrw/fahren/app.html'],
    ['Düsseldorf, Dortmund, Bochum, Essen, Duisburg, Wuppertal, Hagen', 'VRR App', 'https://www.vrr.de/fahrplan-mobilitaet/vrr-app/']
  ]],
  ['Rheinland-Pfalz / Rhineland-Palatinate', 'RLP', [
    ['Mainz', 'Mainzer Mobilität', 'https://www.mainzer-mobilitaet.de/de-de/fahrplaene/app'],
    ['Trier', 'VRT App', 'https://www.vrt-info.de/fahrt-planen/vrt-app'],
    ['Koblenz', 'VRM Fahrplan & Ticket', 'https://www.vrminfo.de/fahrplan/fahrplaene/vrm-fahrplan-ticket-app/'],
    ['Kaiserslautern, Landau, Ludwigshafen', 'myVRN', 'https://www.vrn.de/service/apps/companion/index.html']
  ]],
  ['Saarland', '', [
    ['Saarbrücken, Homburg', 'Saarfahrplan app', 'https://www.saarbahn.de/start/saarvv_app', '', [['Saarbrücken Mensa menu', 'https://www.stw-saarland.de/gastro/mensa-saarbruecken/']]]
  ]],
  ['Sachsen / Saxony', '', [
    ['Leipzig', 'LeipzigMOVE', 'https://www.l.de/verkehrsbetriebe/fahren/leipzigmove/'],
    ['Dresden, Chemnitz, Freiberg, Zwickau', 'MOOVME regional transport', 'https://sachsen.vvo-online.de/de/tarif-tickets/ticketkauf/Moovme-8815.cshtml']
  ]],
  ['Sachsen-Anhalt / Saxony-Anhalt', '', [
    ['Magdeburg, Halle (Saale), Merseburg, Dessau, Köthen', 'INSA journey planner', 'https://www.insa.de/']
  ]],
  ['Schleswig-Holstein', '', [
    ['Kiel, Lübeck, Flensburg', 'NAH.SH app', 'https://www.nah.sh/de/fahrplan/die-nah-sh-app/']
  ]],
  ['Thüringen / Thuringia', '', [
    ['Erfurt, Jena, Weimar', 'VMT app', 'https://www.vmt-thueringen.de/fahrt-planen/vmt-app/'],
    ['Ilmenau, Nordhausen, Schmalkalden', 'Bus & Bahn Thüringen regional planner', 'https://www.bus-bahn-thueringen.de/fahrplaene/liste_fahrplaene/']
  ]]
];

const sourceLink = ([label, url]) => `<a href="${url.replaceAll('&', '&amp;')}">${label.replaceAll('&', '&amp;')}</a>`;

function cityRow([cities, planner, url, note, links = []]) {
  return `<li data-campus-cities="${cities}"><b>${cities}</b><br>${sourceLink([planner, url])}${note ? `<p>${note}</p>` : ''}${links.length ? `<p>${links.map(sourceLink).join(' · ')}</p>` : ''}</li>`;
}

export const campusGuide = `<section class="card guidebody" id="appsCampusFinder" aria-labelledby="appsCampusHeading">
  <h2 id="appsCampusHeading">Studying in Germany? Find your campus</h2>
  <p><strong>Before buying a travel pass,</strong> open your university’s semester-ticket page. Check what your semester contribution covers, who is eligible, how to activate the ticket and what to show during inspection. The app for planning a journey can differ from the one that holds your ticket.</p>
  <p><strong>For lunch between lectures,</strong> look up your campus canteen (<i lang="de">Mensa</i>) and its menu (<i lang="de">Speiseplan</i>). Check the student price, opening hours and payment method at that location. For self-catering, compare grocery offers near your campus or shared flat.</p>
  <div id="appsCampusSearch" hidden><label class="field">Find a city or federal state<input type="search" id="appsCampusQuery" placeholder="Try Berlin, Erlangen, Frankfurt or NRW" autocomplete="off"></label><p role="status" id="appsCampusStatus"></p></div>
  <details id="appsCampusList"><summary>Browse campus cities in all 16 federal states</summary>
  ${regions.map(([state, aliases, rows]) => `<details data-campus-state="${state} ${aliases}"><summary>${state}</summary><ul>${rows.map(cityRow).join('')}</ul></details>`).join('')}
  </details>
  <p><b>Any other campus town?</b> Enter your town in the <a href="https://www.studierendenwerke.de/deutsches-studierendenwerk/studentenwerke/studierendenwerke-a-z">national student services finder</a> and follow its dining links. For transport, choose your state in the <a href="https://www.delfi.de/de/leistungen-produkte/ihre-fahrplanauskunft/">official public transport directory</a> or enter your actual stops in the <a href="https://de.efa.de/auskunft/">nationwide journey planner</a>.</p>
</section>`;

export function normaliseCity(value) {
  return value.toLowerCase().replaceAll('ß','ss').normalize('NFD').replace(/\p{M}/gu,'').replace(/([aou])e/g,'$1').replace(/[^a-z0-9]+/g,' ').trim();
}

export function mountCampusFinder(root) {
  const input = root.querySelector('#appsCampusQuery');
  if (!input) return;
  const list = root.querySelector('#appsCampusList');
  const status = root.querySelector('#appsCampusStatus');
  root.querySelector('#appsCampusSearch').hidden = false;
  input.addEventListener('input', () => {
    const words = normaliseCity(input.value).split(' ').filter(Boolean);
    let visible = 0;
    for (const state of list.querySelectorAll('[data-campus-state]')) {
      let matches = 0;
      for (const row of state.querySelectorAll('[data-campus-cities]')) {
        const terms = normaliseCity(state.dataset.campusState + ' ' + row.dataset.campusCities);
        row.hidden = !words.every(word => terms.includes(word));
        if (!row.hidden) matches++;
      }
      state.hidden = matches === 0;
      state.open = words.length > 0 && matches > 0;
      visible += matches;
    }
    list.open = words.length > 0 && visible > 0;
    status.textContent = !words.length ? '' : visible ? 'Matching campus areas: ' + visible : 'No listed campus matches. Use the nationwide links below or search by federal state.';
  });
}
