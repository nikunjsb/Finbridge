import { newsArt, illustratedPanel } from './illustrations.js?v=bda5255e7126';
// Keep article URLs stable so a link in a guide opens the same story as the overview.
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[c]);
const articleLink = item => 'news/' + encodeURIComponent(item.id) + '/';


function meta(item) {
  return '<div class="expat-news-meta"><span class="tag">' + escape(item.category) + '</span><span class="expat-news-status">' +
    escape(item.status) + '</span><span class="muted">' + escape(item.effective) + '</span></div>';
}

// A partial review must never advance the completed editorial check.
export function editorialPolicy(review = newsReview) {
  const checked = review.outcome === 'incomplete' ? review.lastCompletedDate
    : new Intl.DateTimeFormat('sv-SE', { timeZone:'Europe/Berlin' }).format(new Date(review.checkedAt));
  return '<section class="card guidebody editorial-policy"><h2>Editorial policy</h2>' +
    '<p>AtlasEveryday uses AI to help research and draft updates. Every update is reviewed by <a class="biglink" href="/impressum.html">an editor</a> before publication. Stories on sensitive topics (politics, health, legal matters and crime) need specific human approval. The workflow does not publish those stories without it.</p>' +
    '<p>This page is not a live legal alert service. “Announced” does not mean a rule is already in effect. Always check the effective date and the original official source before acting.</p>' +
    '<p>Where we translate German material, the original German legal text is authoritative. For decisions about your own situation, check the linked publication and its conditions, or ask a qualified adviser.</p>' +
    '<p>Found a mistake? <a class="biglink" href="/feedback/?view=correction">Report a correction</a>.</p>' +
    '<p><strong>Last editorial check</strong> · ' + (checked ? date(checked) : 'No completed check recorded') + '</p></section>';
}

const dateFormatter = new Intl.DateTimeFormat('en-GB', {dateStyle:'long', timeZone:'UTC'});
function date(value) {
  if (!value) return '';
  return '<time datetime="' + escape(value) + '">' + dateFormatter.format(new Date(value + 'T00:00:00Z')) + '</time>';
}
// Record the actual end of the editorial check, including a check that could not finish verification.
const newsReview = {
  "checkedAt": "2027-01-01T21:41:09.867Z",
  "outcome": "published",
  "lastCompletedDate": "2027-01-01",
  "previousAttempt": {
    "checkedAt": "2026-12-31T10:47:58.364Z",
    "outcome": "published"
  }
};

const reviewClock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Berlin', day: 'numeric', month: 'long', year: 'numeric',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
});
const reviewOutcomes = {
  published: 'Verified news updates were published.',
  noChange: 'The source check found no material new developments.',
  incomplete: 'Some claims still need verification. Check the notices on affected articles.'
};

function timestamp(value) {
  if (value.length === 10) return date(value);
  return '<time datetime="' + escape(value) + '">' + reviewClock.format(new Date(value)) + ' (Berlin time)</time>';
}

// Show revisions separately, without changing the original publication dates.
export function latestRevisionDay(stories) {
  const active = stories.filter(isCurrentNews);
  const published = active.map(item => item.published).filter(Boolean).sort().at(-1);
  const revised = active.map(item => item.updatedAt).filter(Boolean).sort().at(-1);
  if (!revised || !published) return '';
  const day = revised.length === 10 ? revised : berlinDay.format(new Date(revised));
  return day > published ? day : '';
}

export function renderNewsReview(review = newsReview, stories = []) {
  if (!Object.hasOwn(reviewOutcomes, review.outcome)) throw new Error('Unknown news review outcome: ' + review.outcome);
  const revisionDay = latestRevisionDay(stories);
  const latest = stories.map(item => item.publishedAt || item.published).filter(Boolean).sort().at(-1);
  return '<div class="news-review"><p><strong>Last reviewed</strong> ' + timestamp(review.checkedAt) +
    ' · ' + reviewOutcomes[review.outcome] + '</p>' +
    (revisionDay ? '<p>Last article update ' + date(revisionDay) + '</p>' : '') +
    (latest ? '<p>Latest article published ' + timestamp(latest) + '</p>' : '') + '</div>';
}

// Keep announcements discoverable both when published and when they apply.
export function newsYears(item) {
  const years = new Set();
  if (item.published) years.add(item.published.slice(0,4));
  for (const text of [item.title,item.effective,item.summary]) {
    for (const year of (text || '').match(/\b20\d{2}\b/g) || []) years.add(year);
  }
  return [...years];
}

const topicOf = item => item.topic || (item.category === 'Insurance' ? 'Healthcare & insurance' : item.category);
// Keep static builds reproducible. Interactive lists use Berlin's current date.
const berlinDay = new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Berlin'});
export function noticeExpired(item, day = typeof window==='undefined' ? newsReview.lastCompletedDate : berlinDay.format(new Date())){
  return Boolean(item.expiresAfter && day>item.expiresAfter);
}
const archivedNotice = item => item.archived || (item.expiresAfter && noticeExpired(item));
export const isCurrentNews = item => !item.supersededBy && !archivedNotice(item);
const statusGroups = new Map();
for (const [group, statuses] of Object.entries({
  'Approved or scheduled': ['Local restrictions','National training reform','Approved','Approved with amendments','Bundestag and Bundesrat approved','Scheduled','Official schedule','Upgrade deadline','Law published','Law in force — implementation scheduled','Regional agreements reached','Commitments accepted — compliance monitored'],
  'Pending or proposed': ['Under discussion','Reported','Political agreement announced','In mediation','Bundestag approved — not yet in effect','Bundestag approved — further steps pending','Recommendations under review','Provisional agreement','Direction issued · implementation pending','Political agreement — formal adoption pending','Cabinet-approved draft','Cabinet decision','Proposed reform','Proposed pilot','Transition announced; reform pending'],
  'Planned or announced': ['Launch scheduled','Regulator statement','Announced','Direction issued','Launch planned','Operator plan announced','RBI announcement'],
  'In force or available': ['Discount ended · caps follow','Available now','In force','In effect','In force in stages','In force — government clarification'],
  'Guidance and reminders': ['Official guidance','Current travel reminder','Travel forecast'],
  'Statistics and results': ['Market analysis','Survey','Labour market assessment','Official statistics','State parliament elected']
})) for (const status of statuses) statusGroups.set(status,group);
export const groupOf = item => item.supersededBy ? 'Superseded' : archivedNotice(item) ? 'Archived notice' : statusGroups.get(item.status) || item.status;
const categoryArt = {Employment:'jobs', Insurance:'recognition', Pensions:'salary', Tax:'expenses', Banking:'transfer'};
export const newsArtKind = item => item.art || (item.id === 'healthrecognition2026nov' ? 'recognition' : categoryArt[item.category]) ||
  (groupOf(item) === 'Approved or scheduled' ? 'calendar' : 'paper');

function comparison(item) {
  if (item.metrics) return '<figure class="news-comparison"><figcaption>' + escape(item.metricsCaption || 'Changes in registered unemployment') + '</figcaption><dl>' +
    item.metrics.map(([label,value])=>'<div><dt>'+escape(label)+'</dt><dd>'+escape(value)+'</dd></div>').join('')+'</dl></figure>';
  if (!item.comparison) return '';
  const {caption,values,unit} = item.comparison;
  const formatter = new Intl.NumberFormat('en-IE',{style:'currency',currency:unit,maximumFractionDigits:0});
  const maximum = Math.max(...values.map(([,value]) => value));
  return '<figure class="news-comparison"><figcaption>' + escape(caption) + '</figcaption><dl>' +
    values.map(([label,value])=>'<div><dt>'+escape(label)+'</dt><dd>'+escape(formatter.format(value))+
      '<span class="news-bar" aria-hidden="true" style="width:'+ (100*value/maximum) +'%"></span></dd></div>').join('')+'</dl></figure>';
}

// Review flags do not change the underlying edition or its verification date.
const corrections = new Map();
const followUps = new Map([
  ['eu-asylum-solidarity-pool-2027','The Council agenda lists formal adoption. We could not confirm the outcome in the published documents we reviewed.']
]);
export function reviewNotice(item, short=false) {
  const message = corrections.get(item.id) || followUps.get(item.id);
  if (!message) return '';
  const label = corrections.has(item.id) ? 'Correction pending' : 'Source check pending';
  const warning = '<strong>'+label+'</strong>';
  if (short) return ' <span class="news-flag">'+warning+'</span>';
  return '<aside class="news-edition news-flag">'+warning+'<p>'+escape(message)+'</p></aside>';
}

function card(item) {
  return '<article class="card expat-news-card">' + (item.supersededBy ? '<strong>Superseded edition</strong>' : '') + '<div class="news-card-top">' + meta(item) + newsArt(newsArtKind(item)) + '</div>' +
    '<h2><a href="' + articleLink(item) + '">' + escape(item.title) + '</a></h2>' + reviewNotice(item,true) + '<p>' + escape(item.summary) + '</p>' +
    '<small>' + (item.published ? 'Published ' + date(item.published) + ' · ' : '') + escape(item.sourceName || 'Official source') + '</small></article>';
}

function sourceLink(url, label, language) {
  return '<li><a class="biglink" href="' + escape(url) + '"' + (language ? ' hreflang="' + escape(language) + '"' : '') + '>' +
    escape(label) + '</a></li>';
}

export function articleDates(item, history) {
  const revisions = history.map(edition => edition.supersededOn).filter(Boolean).sort();
  const updated = item.updatedAt || revisions.at(-1);
  const stamps = [
    ['First published on AtlasEveryday', item.publishedAt || item.published],
    ['Article updated', updated],
    ['Source published', item.sourcePublished],
    ['Last verified', item.verified]
  ];
  return '<dl class="news-dates">' + stamps.filter(([,value]) => value).map(([label,value]) =>
    '<div><dt>' + label + '</dt><dd>' + timestamp(value) + '</dd></div>').join('') + '</dl>';
}

function relatedGuide(item) {
  if (['commute2026','bluecard2026'].includes(item.id))
    return '<p><a class="biglink" href="guides/germany-2027/">Compare the 2026 and 2027 rules →</a></p>';
  if (['tk-2027-contribution-decision','barmer-dak-aok-bw-2027','aok-bayern-contribution-2027','aok-rps-contribution-2027','healthlimits2027'].includes(item.id))
    return '<p><a class="biglink" href="guides/health-insurance-rates/">Compare January 2027 health insurance rates →</a></p>';
  return '';
}

// Recommendations follow the same topic names as the news filters.
const budget=['budget','Plan monthly spending'];
const pay=['salary','Calculate net salary'];
const apps=['guide/everyday-apps','Find local transport and everyday apps'];
const arrival=['journey/newcomer','First 90 days checklist'];
const insurance=['healthcompare','Compare statutory health insurance rates'];
const housing=['guide/housing','Renting a home'];
const family=['guide/benefits','Family benefits'];
const tax=['taxplan/finder','Check possible deductions'];
const topics=new Map([
  [['Healthcare','Healthcare & insurance'],[insurance,['healthaccess','Find medical care']]],
  [['Transport','Travel','Rail travel','Everyday life','Local news','India connectivity'],[apps,budget]],
  [['Housing','Housing & utilities'],[housing,budget]],
  [['Pensions'],[['guide/retirement','Plan for retirement'],budget]],
  [['Employment'],[pay,['guide/salary','Read your payslip']]],
  [['Family','Families'],[family,budget]],
  [['Immigration','Education'],[arrival,['language/courses','Find German courses']]],
  [['Tax'],[tax,['taxplan/prepare','Prepare for ELSTER']]],
  [['Politics'],[['immigration','Residence and citizenship'],['topic/living','Living in Germany']]],
  [['India travel','Trade and customs'],[['topic/crossborder','Cross-border guides'],['gold','Travelling with gold to India']]],
  [['Cost of living','Banking','Consumer finance','Consumer protection','Consumer rights'],[budget,['guide/newcomer','Accounts and everyday paperwork']]]
].flatMap(([names,items])=>names.map(name=>[name,items])));
export function nextLinks(item){
  const links=new Map();
  if(item.route)links.set(item.route,'Open the related guide');
  for(const [route,title] of topics.get(topicOf(item))||[arrival,budget]){
    if(route==='healthcompare'&&relatedGuide(item).includes('health-insurance-rates'))continue;
    links.set('#'+route,title);
  }
  return '<nav class="news-next" aria-label="Related guides and tools">'+
    [...links].map(([url,label])=>'<a class="biglink" href="'+escape(url)+'">'+label+' →</a>').join('')+'</nav>';
}

function article(item, items) {
  const lang = item.sourceLanguage;
  const languageLabel = lang === 'de' ? ' (German)' : lang === 'en' ? ' (English)' : '';
  const heading = lang === 'de' ? 'Sources · Translated from German' : 'Sources';
  let sources = sourceLink(item.url, (item.sourceName || 'Official source') + languageLabel, lang);
  for (const link of item.moreSources || []) sources += sourceLink(link.url, link.label, link.lang);
  if (item.report) sources += sourceLink(item.report, item.reportLabel || 'Additional reporting', item.reportLanguage);
  const related = items.find(other => other.id === item.relatedStory && isCurrentNews(other));
  const newer = items.find(other => other.id === item.supersededBy);
  const history = items.filter(other => other.supersededBy === item.id);
  const changeNote = archivedNotice(item) ? '<aside class="news-edition"><strong>Archived notice</strong><p>This item is retained for historical reference. Check current guidance before acting.</p></aside>' : newer ? '<aside class="news-edition"><strong>Superseded edition</strong><p>Updated on ' + date(item.supersededOn) +
    '. <a class="biglink" href="' + articleLink(newer) + '">Read the current article →</a></p></aside>' : '';
  const editions = history.length ? '<section><h2>Update history</h2><ul>' + history.map(old => '<li>' + date(old.supersededOn) +
    ' · Replaced the earlier report. <a class="biglink" href="' + articleLink(old) + '">' + escape(old.title) + '</a></li>').join('') + '</ul></section>' : '';
  return (newer || archivedNotice(item) ? '<a class="biglink news-back" href="#news/archive">← News archive</a>' : '<a class="biglink news-back" href="#news">← All updates</a>') + '<article class="news-story">' + changeNote + reviewNotice(item) +
    '<header class="news-masthead"><div>' + meta(item) + '<h1 class="h1">' + escape(item.title) + '</h1></div>' + illustratedPanel(newsArtKind(item)) + '</header>' +
    '<div class="news-prose"><p class="news-intro">' + escape(item.summary) + '</p>' +
    comparison(item) + (item.detail ? '<p>' + escape(item.detail) + '</p>' : '') + '<section><h2>Who this affects</h2><p>' + escape(item.who) +
    '</p></section><section><h2>What to do</h2><p>' + escape(item.action) + '</p>' + relatedGuide(item) + (related ? '<p><a class="biglink" href="' + articleLink(related) + '">' + escape(related.title) + ' →</a></p>' : '') + nextLinks(item) + '</section><section class="news-sources"><h2>' + heading +
    '</h2><ul>' + sources + '</ul></section>' + editions + '</div>' + articleDates(item, history) + '</article>';
}

export function renderNews(items, _edition, id) {
  const item = items.find(entry => entry.id === id);
  if (item) return article(item, items);
  const archive = id === 'archive';
  const missing = id && !archive ? '<p role="status">This article could not be found. Choose a headline below.</p>' : '';
  const list = archive ? items.slice().sort((a,b)=>(b.published || '').localeCompare(a.published || '')) : items.filter(isCurrentNews);
  const select = (name,label,all,values) => '<label class="field">'+label+'<select name="'+name+'"><option value="">'+all+'</option>' +
    [...new Set(values)].sort().map(value=>'<option>'+escape(value)+'</option>').join('')+'</select></label>';
  return '<header class="news-masthead"><div><h1 class="h1">' + (archive ? 'News archive' : 'Germany Expat Updates') + '</h1>' +
    '<p class="lead">' +
    (archive ? 'Browse by publication date, including earlier editions of updated stories.' : 'Rule changes and announcements for people living in Germany, explained in English.') +
    '</p><a class="biglink" href="'+(archive?'#news':'#news/archive')+'">'+(archive?'← Latest updates':'Browse the archive →')+'</a></div>' + newsArt() + '</header>' + missing +
    '<form id="newsFilters" role="search" aria-label="Search news" data-view="'+(archive?'archive':'latest')+'"><label class="field">Search articles<input type="search" name="query" placeholder="Try pension or driving licence" maxlength="160"></label>' +
    '<button type="button" class="button secondary news-toggle" aria-expanded="false" aria-controls="newsOptions">Filters</button><div id="newsOptions">' +
    select('topic','Topic','All topics',list.map(topicOf)) +
    select('year','Year','All years',list.flatMap(newsYears)) + select('status','Status','All statuses',list.map(groupOf)) +
    (archive ? select('month','Published in','All months',list.filter(i=>i.published).map(i=>i.published.slice(0,7))) : '') +
    '<button type="reset" class="button secondary">Clear filters</button><small>Year includes publication dates and years mentioned in the story.</small></div></form><p id="newsCount" role="status"></p><div id="newsResults" class="grid news-grid">' +
    list.map(card).join('') + '</div>' + (archive ? '' : renderNewsReview(undefined, list)) +
    '<p><a class="biglink" href="/feedback/">Suggest a news topic →</a></p>';
}

// Keep each list's filters when a reader opens an article and returns.
const viewFilters = new Map();
export function mountNewsFilters(items) {
  const form = document.getElementById('newsFilters');
  if (!form) return;
  const view = form.dataset.view;
  const choices = history.state?.atlasFilters || viewFilters.get(view) || {};
  const toggle=form.querySelector('.news-toggle');
  if(history.state?.atlasFiltersOpen)toggle.setAttribute('aria-expanded','true');
  toggle.onclick=()=>{
    const open=toggle.getAttribute('aria-expanded')!=='true';
    toggle.setAttribute('aria-expanded',String(open));
    history.replaceState({...history.state,atlasFiltersOpen:open},'');
  };
  for (const [name,value] of Object.entries(choices)) if (form.elements[name]) form.elements[name].value=value;
  const container = document.getElementById('newsResults');
  const rows = [...container.children];
  const byRoute = new Map(items.map(item => [articleLink(item),item]));
  const entries = rows.map(row => byRoute.get(row.querySelector('h2 a').getAttribute('href')));
  const count = document.getElementById('newsCount');
  const update = () => {
    const fields = Object.fromEntries(new FormData(form));
    viewFilters.set(view, fields);
    history.replaceState({...history.state,atlasFilters:fields},'');
    const active=Object.entries(fields).filter(([name,value])=>name!=='query' && value).length;
    toggle.textContent=active?'Filters ('+active+')':'Filters';
    const words = fields.query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let visible = 0;
    entries.forEach((item,index) => {
      const context = [item.title,item.summary,item.detail,item.category,topicOf(item),item.action,item.who,item.sourceName,groupOf(item),item.status,item.effective].join(' ').toLowerCase();
      const match = (!fields.topic || topicOf(item)===fields.topic) && (!fields.status || groupOf(item)===fields.status) &&
        (!fields.year || newsYears(item).includes(fields.year)) &&
        (!fields.month || item.published?.startsWith(fields.month)) && words.every(w=>context.includes(w));
      rows[index].hidden = !match;
      if(match) visible++;
    });
    count.textContent = visible ? visible + (visible===1?' article':' articles') : 'No matching articles. Change a filter or try another word.';
  };
  form.oninput = update;
  form.onchange = update;
  form.onsubmit = event => {event.preventDefault();update();};
  form.onreset = () => setTimeout(update, 0);
  update();
}

export function relatedNews(items, route) {
  const matches = items.filter(item => isCurrentNews(item) && item.route === route).slice(0, 2);
  if (!matches.length) return '';
  return '<aside class="news-related" aria-label="Related news"><div>' + newsArt(newsArtKind(matches[0])) +
    '</div><div><h2>Related updates</h2><ul>' + matches.map(item => '<li><a href="' + articleLink(item) + '">' +
      escape(item.title) + '</a></li>').join('') + '</ul></div></aside>';
}
