import { countrySections, countries, countryPage, countryHref, india, tabsForCountry } from './country-data.js?v=d99b1afd0346';
import { detailTopics } from './country-context.js?v=51d044dd58b0';
import { portalTopics } from './portal.js?v=5dec5e9342ee';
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
  // The drawer's page list is a separate navigation level, not a sidebar item.
  for (const anchor of document.querySelectorAll('#navigation a.navitem')) {
    const destination = anchor.dataset.route || anchor.hash.slice(1);
    if (destination === 'topic/crossborder') anchor.dataset.section = 'crossborder';
    const countryLink = anchor.dataset.section === 'crossborder';
    if (countryLink && nav?.country) anchor.setAttribute('href', countryHref(nav.country));
    const selected = countryLink ? topic?.id === 'crossborder' : destination === sidebarRoute;
    anchor.classList.toggle('active', selected);
    if (selected) anchor.setAttribute('aria-current', (nav?.tabs[0][0] || sidebarRoute) === route ? 'page' : 'location');
    else anchor.removeAttribute('aria-current');
  }
  const header = document.createElement('div');
  header.id = 'atlasTopicNav';
  const drawer = document.getElementById('atlasDrawerPages');
  header.hidden = drawer.hidden = !topic;
  drawer.replaceChildren();
  const breadcrumb = document.getElementById('breadcrumb');
  breadcrumb.textContent = topic?.label || currentTitle;
  breadcrumb.classList.toggle('abroad-crumb', Boolean(nav?.country));
  if (topic) {
    const { tabs, active, exact, country } = nav;
    const href = key => topicHref(topic, key);
    const index = tabs.findIndex(([key]) => key === active);
    const sectionName = country ? 'Germany ↔ ' + country.name : topic.label;
    const label = escapeHTML(sectionName);
    const links = tabs.map(([key, text]) => link(href(key), text, key === active ? (exact ? 'page' : 'location') : '')).join('');
    const options = tabs.map(([key, text]) => '<option value="' + escapeHTML(key) + '"' +
      (exact && key === active ? ' selected' : '') + '>' + escapeHTML(text) + '</option>').join('');
    for (const anchor of root.querySelectorAll(internalLink)) scopeLink(anchor, topic, sections);
    alignIntro(root, topic);
    header.dataset.section = topic.id;
    header.dataset.tab = active;
    drawer.innerHTML = '<div class="navgroup">' + label + '</div>' + links;
    header.innerHTML = '<nav class="atlas-topic-nav atlas-guide-tabs" aria-label="Pages in ' + label + '">' + links + '</nav>' +
      '<label class="atlas-mobile-pages"><span>' + label + '</span><span class="atlas-short-label">' +
      escapeHTML(topic.short) + '</span><select aria-label="Pages in ' + label + '">' +
      '<option hidden disabled value=""' + (exact ? '' : ' selected') + '>Choose a page</option>' + options + '</select></label>';
    const select = header.querySelector('select');
    select.onchange = () => navigate(href(select.value).slice(1));
    if (country) {
      header.classList.add('abroad-nav');
      header.querySelector('.atlas-mobile-pages').before(countryPicker(country, index, navigate, true));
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
  // The header survives route changes. Only go back to a known internal entry.
  let back=document.getElementById('atlasMobileBack');
  if(!back){
    back=document.createElement('button');
    back.id='atlasMobileBack';
    back.type='button';
    breadcrumb.before(back);
  }
  const stack=window.navigation;
  const prior=stack?.entries?.()[stack.currentEntry?.index-1]?.url;
  const internal=prior ? new URL(prior).origin===location.origin :
    saved?.atlasBack || (history.length>1 && document.referrer.startsWith(location.origin+'/') && page==='news' && id);
  const parent=nav?.tabs[0][0];
  const fallback=page==='news' && id ? 'news' : parent && route!==parent ? parent : 'overview';
  back.hidden=page==='overview';
  back.textContent=internal?'← Back':fallback==='overview'?'← Home':fallback==='news'?'← News':'← Overview';
  back.onclick=()=>internal?history.back():navigate(fallback);
  root.prepend(header);
  if (page === 'news' && id) controls.push(link('#news', 'Back to news overview'));
  if (page !== 'overview') controls.push(link('#overview', 'Home'));
  root.insertAdjacentHTML('beforeend', '<div class="atlas-page-end"><nav aria-label="Page navigation">' + controls.join('') +
    '</nav><div class="fb-start-tools" id="fbStartPageTools" aria-label="Start page preference"></div></div>');
}
