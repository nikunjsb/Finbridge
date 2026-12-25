import { countrySections, countries, countryPage, countryHref, india, tabsForCountry } from './country-data.js?v=d99b1afd0346';
import { detailTopics } from './country-context.js?v=51d044dd58b0';
import { portalTopics } from './portal.js?v=d813e855dd6f';
import { topics as publicPages } from './topic-pages.js?v=2bf18f3ca86a';

const escapeHTML = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const home = topic => 'topic/' + topic.id;
const topicById = id => portalTopics.find(t => t.id === id);
const pagesByPath = new Map(publicPages.map(([path, route]) => [path + '/', route]));
pagesByPath.set('tools/german-net-salary-calculator/', 'salary');

// The same page can be a tab in more than one section. Keep its entry point
// in the internal route. Browser links expose the page’s canonical path.
// Existing unscoped bookmarks and public guide paths still resolve normally.
export function readTopicRoute(raw) {
  const match = /^topic\/([^/]+)\/(.+)$/.exec(raw);
  if (match && topicById(match[1])) return { section: match[1], route: match[2] };
  return { route: raw };
}

export function topicHref(topic, route) {
  return '#' + (topic && !route.startsWith('topic/') ? home(topic) + '/' : '') + route;
}

const byGroup = {'WORK & MONEY':'money','LIVING IN GERMANY':'living','CROSS-BORDER':'crossborder','START HERE':'moving'};
const byCategory = {'Cross-border':'crossborder','Family':'family','German tax':'money','Investing':'money','Work':'money','Property':'money','Starting out':'moving','Immigration':'moving'};

function defaultTopic(route, sections, articles) {
  const [page, id] = route.split('/');
  const group = sections.find(([key]) => key === page)?.[3];
  if (group === 'RESOURCES & SETTINGS') return;
  // A real tab outranks a suggestion or tool card on another overview.
  const tabs = portalTopics.filter(t => t.tabs.some(([key]) => key === route || key === page));
  if (tabs.length) return tabs.find(t => t.id === byGroup[group]) || tabs[0];
  const listed = portalTopics.find(t => page === 'guide' ? t.guides.includes(id)
    : [t.start, ...t.steps, ...t.tools].some(([key]) => key === route));
  if (listed) return listed;
  const category = page === 'guide' && articles.find(a => a.id === id)?.cat;
  return topicById(byCategory[category] || (category ? 'living' : page === 'journey' ? 'moving' : page === 'term' ? 'living' : byGroup[group]));
}

export function navigationFor(route, { section, sections = [], articles = [], parentTab, selectedCountry } = {}) {
  const [page, id] = route.split('/');
  if (['overview','news','discover'].includes(page)) return;
  const international = countryPage(route);
  const topic = international ? topicById('crossborder') : page === 'topic' ? topicById(id) : topicById(section) || defaultTopic(route, sections, articles);
  if (!topic) return;
  const country = topic.id === 'crossborder' ? selectedCountry || international?.country || india : undefined;
  const tabs = country ? tabsForCountry(country) : [[home(topic), 'Overview'], ...topic.tabs];
  // Details keep their parent highlight. They never add, remove or reorder tabs.
  const exact = tabs.find(([key]) => key === route);
  const family = tabs.find(([key]) => key === (page === 'term' ? 'language' : page)) ||
    (page === 'taxplan' && tabs.find(([key]) => key.startsWith('taxplan/')));
  const index = country && (route==='taxplan/parents' ? 3 : Object.hasOwn(detailTopics,route) ? detailTopics[route] : tabsForCountry(india).findIndex(([r])=>r===route));
  const related = country && index>=0 ? tabs[index] : undefined;
  const active = exact || related || family || tabs.find(([key]) => key === parentTab) || tabs[0];
  return { topic, tabs, active: active[0], exact: Boolean(exact || (selectedCountry && country && countrySections.some(([, ,r])=>r===route))), country };
}

function countryPicker(country, index, navigate, compact = false) {
  const select = document.createElement('select');
  select.className = 'abroad-picker';
  select.setAttribute('aria-label', 'Country paired with Germany');
  for (const option of countries) {
    select.add(new Option(compact ? option.short || option.name : option.name,
      countryHref(option, index), false, option.slug === country.slug));
  }
  select.onchange = () => navigate(select.value.slice(1));
  return select;
}

// Scope only Atlas page links. Leave global exits, in-page anchors, external
// sources, downloads and standalone tools untouched.
export function contentRoute(href, sections, topic) {
  const route = href.startsWith('#') ? href.slice(1) : pagesByPath.get(href.replace(/^\.\//, ''));
  if (!route) return;
  const page = route.split('/')[0];
  if (['guide','journey','term','year2027','anmeldung'].includes(page)) return route;
  if (['overview','news','discover'].includes(page)) return;
  if (topic && [...topic.steps, ...topic.tools].some(([key]) => key === route)) return route;
  if (sections.some(([key,,,group]) => key === page && group !== 'RESOURCES & SETTINGS')) return route;
}

function scopeLink(link, topic, sections) {
  const route = contentRoute(link.getAttribute('href'), sections, topic);
  if (route) link.setAttribute('href', topicHref(topic, route));
}

const internalLink = 'a[href]:not([download]):not([target])';

// Also cover links created after the initial render by searches or form results.
export function watchTopicLinks(root, sections) {
  function prepare(event) {
    const link = event.target.closest(internalLink);
    if (!link || link.dataset.route || link.closest('#atlasTopicNav,.atlas-page-end')) return;
    const topic = topicById(root.querySelector('#atlasTopicNav')?.dataset.section);
    if (topic) scopeLink(link, topic, sections);
  }
  for (const type of ['click', 'auxclick', 'contextmenu']) root.addEventListener(type, prepare);
}

function alignIntro(root, topic) {
  const title = root.querySelector('h1');
  if (!title || root.querySelector('.atlas-topic-intro')) return;
  let label = title.previousElementSibling;
  if (!label?.matches('.page-kicker,.kicker')) {
    label = document.createElement('div');
    label.textContent = topic.label;
    title.before(label);
  }
  label.classList.add('atlas-page-label');
}

// Previewing a group never changes the URL or the active page.
function expandGroup(menu, id) {
  for(const branch of menu.querySelectorAll('.fb-page-branch')){
    const open=branch.dataset.section===id;
    branch.querySelector('button').setAttribute('aria-expanded',String(open));
    branch.querySelector('ul').hidden=!open;
  }
  if(id)menu.querySelector('details').open=false;
}

export function setupSidebar(menu){
  menu.addEventListener('click',event=>{
    const button=event.target.closest('.fb-branch-toggle');
    if(!button){
      const section=event.target.closest('.fb-page-row a')?.closest('.fb-page-branch');
      if(section)expandGroup(menu,section.dataset.section);
      return;
    }
    const branch=button.closest('.fb-page-branch');
    const before=button.getBoundingClientRect().top;
    const open=button.getAttribute('aria-expanded')==='false';
    expandGroup(menu,open?branch.dataset.section:null);
    menu.scrollTop+=button.getBoundingClientRect().top-before;
    if(open){
      const list=branch.querySelector('ul');
      const room=menu.getBoundingClientRect();
      const bounds=list.getBoundingClientRect();
      menu.scrollTop+=Math.max(0,Math.min(bounds.bottom-room.bottom,button.getBoundingClientRect().top-room.top));
    }
  });
  menu.querySelector('details').addEventListener('toggle',event=>{
    if(event.target.open)expandGroup(menu,null);
  });
}

function updateSidebar(nav, route, page, previous){
  const menu=document.getElementById('navigation');
  const current=page==='news'?'news':nav?.topic.id;
  const scroll=menu.scrollTop;
  for(const group of menu.querySelectorAll('.fb-page-branch')){
    const id=group.dataset.section;
    const topic=topicById(id);
    const country=id==='crossborder' ? nav?.country || india : null;
    const tabs=country ? tabsForCountry(country) : topic ?
      [[home(topic),'Overview'],...topic.tabs,...(topic.shortcuts||[])] :
      [['news','Latest updates'],['news/archive','News archive']];
    const list=group.querySelector('ul');
    // Keep existing nodes and keyboard focus when only the active page changes.
    if(!list.children.length || list.dataset.country!== (country?.slug||'')){
      list.dataset.country=country?.slug||'';
      list.innerHTML=tabs.map(([key,label])=>'<li><a href="'+escapeHTML(topicHref(topic,key))+'">'+escapeHTML(label)+'</a></li>').join('');
    }
    const exact=tabs.some(([key])=>key===route);
    const active=exact?route:nav?.active||'news';
    Array.from(list.children).forEach((li,i)=>{
      const link=li.firstElementChild;
      if(id===current && tabs[i][0]===active)link.setAttribute('aria-current',exact?'page':'location');
      else link.removeAttribute('aria-current');
    });
  }
  if(previous?.route!==document.body.dataset.page){
    expandGroup(menu,current);
    const resources=menu.querySelector('details');
    resources.open=!!resources.querySelector('a.active');
    menu.scrollTop=scroll;
    const target=menu.querySelector('ul [aria-current]')||menu.querySelector('a.active');
    if(target && menu.clientHeight){
      const area=menu.getBoundingClientRect(),box=target.getBoundingClientRect();
      if(box.top<area.top || box.bottom>area.bottom)menu.scrollTop+=box.top-area.top-area.height/2;
    }
  }
}

export function renderTopicNavigation(route, { section, sections, articles, startPages, previous, selectedCountry, navigate }) {
  const [page, id] = route.split('/');
  const root = document.getElementById('content');
  const currentTitle = (selectedCountry && root.querySelector('h1')?.textContent) || startPages.get(route) || root.querySelector('h1')?.textContent || startPages.get(page) || 'Overview';
  const saved = history.state;
  const parentTab = saved?.atlasTopic === section ? saved?.atlasTab : previous?.section === section ? previous?.tab : undefined;
  const nav = navigationFor(route, { section, sections, articles, parentTab, selectedCountry });
  const topic = nav?.topic;
  const sidebarRoute = topic ? home(topic) : page;
  const controls = [];
  const link = (href, label, current = '') => '<a href="' + escapeHTML(href) + '"' +
    (current ? ' aria-current="' + current + '"' : '') + '>' + escapeHTML(label) + '</a>';

  if (saved?.atlasTopic !== topic?.id || saved?.atlasTab !== nav?.active) {
    history.replaceState({ ...saved, atlasTopic: topic?.id, atlasTab: nav?.active }, '');
  }
  // Each parent link opens its overview independently of its disclosure button.
  for (const anchor of document.querySelectorAll('#navigation a.navitem')) {
    const destination = anchor.dataset.route || anchor.hash.slice(1);
    if (destination === 'topic/crossborder') anchor.dataset.section = 'crossborder';
    const countryLink = anchor.dataset.section === 'crossborder';
    if (countryLink) {
      const href=countryHref(nav?.country || india);
      anchor.dataset.route=href.slice(1);
      anchor.setAttribute('href',href);
    }
    const selected = countryLink ? topic?.id === 'crossborder' : destination === sidebarRoute;
    anchor.classList.toggle('active', selected);
    if (selected) anchor.setAttribute('aria-current', (nav?.tabs[0][0] || sidebarRoute) === route ? 'page' : 'location');
    else anchor.removeAttribute('aria-current');
  }
  const header = document.createElement('div');
  header.id = 'atlasTopicNav';
  header.dataset.route=document.body.dataset.page;
  header.hidden=true;
  updateSidebar(nav,route,page,previous);
  const breadcrumb = document.getElementById('breadcrumb');
  breadcrumb.textContent = topic?.label || currentTitle;
  breadcrumb.classList.toggle('abroad-crumb', Boolean(nav?.country));
  if (topic) {
    const { tabs, active, exact, country } = nav;
    const href = key => topicHref(topic, key);
    const index = tabs.findIndex(([key]) => key === active);
    const sectionName = country ? 'Germany ↔ ' + country.name : topic.label;
    for (const anchor of root.querySelectorAll(internalLink)) scopeLink(anchor, topic, sections);
    alignIntro(root, topic);
    header.dataset.section = topic.id;
    header.dataset.tab = active;
    if (country) {
      header.hidden=false;
      header.classList.add('abroad-nav');
      header.append(countryPicker(country, index, navigate, true));
      const mobile = document.createElement('span');
      mobile.textContent = 'Germany ↔ ' + (country.short || country.name);
      breadcrumb.replaceChildren(mobile, countryPicker(country, index, navigate));
    } else if (page !== 'topic') {
      const current = document.createElement('span');
      if (exact) current.className = 'atlas-breadcrumb-tab';
      current.textContent = ' / ' + (exact ? tabs[index][1] : currentTitle);
      breadcrumb.append(current);
    }
    if (index > 1) controls.push(link(href(tabs[index-1][0]), 'Previous · ' + tabs[index-1][1]));
    if (index + 1 < tabs.length) controls.push(link(href(tabs[index+1][0]), 'Next · ' + tabs[index+1][1]));
    if (route !== tabs[0][0]) controls.push(link(href(tabs[0][0]), 'Back to ' + sectionName + ' overview'));
    if (page === 'journey') controls.push(link(href('journeys'), 'All journeys'));
    if (page === 'guide') controls.push(link('#discover', 'All topics'));
  }
  root.prepend(header);
  if (page === 'news' && id) controls.push(link('#news', 'Back to news overview'));
  if (page !== 'overview') controls.push(link('#overview', 'Home'));
  root.insertAdjacentHTML('beforeend', '<div class="atlas-page-end"><nav aria-label="Page navigation">' + controls.join('') +
    '</nav><div class="fb-start-tools" id="fbStartPageTools" aria-label="Start page preference"></div></div>');
}
