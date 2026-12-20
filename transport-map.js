import { regions, normaliseCity } from './student-city-apps.js?v=cfecb1f624d2';

// Label positions in the local map's viewBox. Offset small city states into the margins.
const labels = {
  BW:[161,418], BY:[270,401], BE:[391,135,335,192], BB:[360,225],
  HB:[49,95,137,154], HH:[103,46,188,125], HE:[145,300], MV:[278,107],
  NI:[160,189], NW:[74,242], RP:[82,336], SL:[27,437,56,397],
  SN:[340,278], ST:[258,206], SH:[173,77], TH:[234,282]
};
const statewide = {
  BW:'bwegt', BY:'MoBY for Bavaria', NW:'mobil.nrw',
  MV:'MV FÄHRT GUT', NI:'FahrPlaner'
};
const names = {BW:'Baden-Württemberg',BY:'Bayern',BE:'Berlin',BB:'Brandenburg',HB:'Bremen',HH:'Hamburg',HE:'Hessen',MV:'Mecklenburg-Vorpommern',NI:'Niedersachsen',NW:'Nordrhein-Westfalen',RP:'Rheinland-Pfalz',SL:'Saarland',SN:'Sachsen',ST:'Sachsen-Anhalt',SH:'Schleswig-Holstein',TH:'Thüringen'};
const escape = s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
export const transportStates = Object.entries(names).map(([code,name])=>{
  const [title,aliases,rows] = regions.find(([state])=>state.split(' / ')[0]===name);
  const links=new Map();
  for(const [cities,app,url] of rows){
    if(!links.has(url))links.set(url,{app,url,places:[]});
    links.get(url).places.push(cities);
  }
  const apps=[...links.values()].map(({app,url,places})=>({
    app,url,area:statewide[code]===app?'Across '+name+' · '+places.join(', '):places.join(', ')
  }));
  if(code==='RP')apps.unshift({app:'Move RLP journey planner',area:'Across Rheinland-Pfalz',url:'https://www.move-rlp.de/fahrplanauskunft'});
  apps.sort((a,b)=>Number(b.area.startsWith('Across '))-Number(a.area.startsWith('Across ')));
  return {code,name,title,aliases,apps};
});
export function transportMatches(code,query){
  const words=normaliseCity(query).split(' ').filter(Boolean);
  return transportStates.flatMap(state=>{
    if(!words.length && code!==state.code)return [];
    const apps=state.apps.filter(({app,area})=>{
      const terms=normaliseCity([state.title,state.aliases,app,area].join(' '));
      return words.every(w=>terms.includes(w));
    });
    return apps.length?[{...state,apps}]:[];
  });
}
export const transportKeywords=transportStates.flatMap(s=>[s.title,...s.apps.flatMap(a=>[a.area,a.app])]).join(' ');
const db='<a href="https://www.bahn.de/service/mobile/db-navigator" target="_blank" rel="noopener noreferrer">DB Navigator ↗</a>';
const links=apps=>apps.map(({app,url,area})=>`<a class="transit-link" href="${escape(url)}" target="_blank" rel="noopener noreferrer"><span><strong>${escape(app)}</strong><small>${escape(area)}</small></span><b aria-hidden="true">↗</b></a>`).join('');
export const transportGuide=`<section class="card transit" aria-labelledby="transitTitle">
  <h2 id="transitTitle">Find your local transport app</h2>
  <p>Select a state on the map or search across Germany. Open a network’s official page for its app or journey planner.</p>
  <div class="transit-grid" hidden>
    <div class="transit-map" hidden></div>
    <div class="transit-panel">
      <label class="field">Federal state<select id="transitState"><option value="">All states</option>${transportStates.map(s=>`<option value="${s.code}">${s.title}</option>`).join('')}</select></label>
      <label class="field">Search by city or network<input id="transitCity" type="search" placeholder="Nuremberg, Mannheim, VGN…" autocomplete="off"></label>
      <div id="transitResults" aria-live="polite"></div>
    </div>
  </div>
  <details class="transit-directory"><summary>Browse all 16 states</summary>${transportStates.map(s=>`<details><summary>${s.title}</summary>${links(s.apps)}</details>`).join('')}</details>
  <p>Travelling between regions? Try ${db}. Check the fare zone and ticket validity with the operator before buying.</p>
  <small>Transport links reviewed 20 December 2026 · Map shows states, not fare zones.</small>
</section>`;

function outline(geometry){
  const polygons=geometry.type==='Polygon'?[geometry.coordinates]:geometry.coordinates;
  return polygons.flatMap(poly=>poly.map(ring=>'M'+ring.map(([lon,lat])=>
    Math.round(210+(lon-10.5)*43)+','+Math.round(24+(55.1-lat)*65)).join(' ')+'Z')).join('');
}
export function mapSvg(features){
  const shapes=transportStates.map(({name,code})=>{
    const f=features.find(x=>x.properties.id==='DE-'+code);
    return `<path data-region="${code}" fill-rule="evenodd" d="${outline(f.geometry)}"><title>${name}</title></path>`;
  });
  const tags=transportStates.map(({code,name})=>{
    const [x,y,a,b]=labels[code];
    return `<g data-region="${code}" transform="translate(${x} ${y})"><title>${name}</title>
    ${a?`<line x2="${a-x}" y2="${b-y}"/><circle cx="${a-x}" cy="${b-y}" r="4"/>`:''}
    <rect x="-25" y="-20" width="50" height="40" rx="14"/><text y="7" text-anchor="middle">${code}</text></g>`;
  });
  return `<svg viewBox="0 0 420 550" aria-hidden="true">${shapes.join('')}${tags.join('')}</svg>`;
}
export async function mountTransport(root,initial){
  const box=root.querySelector('.transit');
  if(!box)return;
  const select=box.querySelector('#transitState'), search=box.querySelector('#transitCity');
  const map=box.querySelector('.transit-map'), results=box.querySelector('#transitResults');
  box.querySelector('.transit-grid').hidden=false;
  select.value=transportStates.some(s=>s.code===initial)?initial:'';
  function draw(){
    const matches=transportMatches(select.value,search.value);
    map.querySelectorAll('[data-region]').forEach(el=>el.classList.toggle('chosen',matches.some(s=>s.code===el.dataset.region)));
    results.innerHTML=matches.length?matches.map(s=>`<h3>${s.name}</h3>${links(s.apps)}`).join(''):
      search.value.trim()?`<p>No local match. Choose a state or try ${db}.</p>`:
      '<p>Try <button type="button" data-example="BW">Baden-Württemberg</button> or <button type="button" data-example="BY">Bavaria</button>.</p>';
  }
  function choose(code,jump){
    select.value=code;
    search.value='';
    draw();
    if(jump && results.getBoundingClientRect().top>window.innerHeight*0.68)box.querySelector('.transit-panel').scrollIntoView({block:'start'});
  }
  select.onchange=()=>choose(select.value,false);
  search.oninput=()=>{select.value='';draw()};
  results.onclick=e=>{if(e.target.dataset.example)choose(e.target.dataset.example,false)};
  draw();
  try{
    const response=await fetch('./data/germany-states.geojson');
    if(!response.ok)return;
    map.innerHTML=mapSvg((await response.json()).features);
    map.onclick=e=>{const code=e.target.closest('[data-region]')?.dataset.region;if(code)choose(code,true)};
    map.hidden=false;
    draw();
  }catch{ /* The state selector, city search and directory work without map data. */ }
}
