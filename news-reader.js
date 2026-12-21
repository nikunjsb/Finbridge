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

export function editorialNote() {
  return '<footer class="news-editorial"><strong>Editorial status</strong><p>AtlasEveryday uses AI to help research and draft updates. The scheduled workflow produces drafts only. Sensitive stories require specific human approval before publication. This page is not a live legal alert service. Check the effective date and original official source before acting. “Announced” does not mean a rule is already in effect.</p>' +
    '<p>AtlasEveryday writes independent English explanations. Where we translate German material, the original German legal text is authoritative. For a decision about your own situation, check the linked publication and its conditions.</p>' +
    '<p><a class="biglink" href="impressum.html">Responsible editor</a> · <a class="biglink" href="#feedback">Report a correction</a></p></footer>';
}

const dateFormatter = new Intl.DateTimeFormat('en-GB', {dateStyle:'long', timeZone:'UTC'});
function date(value) {
  if (!value) return '';
  return '<time datetime="' + escape(value) + '">' + dateFormatter.format(new Date(value + 'T00:00:00Z')) + '</time>';
}
// Record the actual end of the editorial check, including a check that could not finish verification.
const newsReview = {
  "checkedAt": "2026-12-20T21:37:44.516Z",
  "outcome": "incomplete",
  "lastCompletedDate": "2026-12-19",
  "previousAttempt": {
    "checkedAt": "2026-12-19T21:42:19.229Z",
    "outcome": "published"
  }
};

const reviewClock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Berlin', day: 'numeric', month: 'long', year: 'numeric',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
});
const reviewOutcomes = {
  published: 'New verified developments were published.',
  noChange: 'The source check found no material new developments.',
  incomplete: 'Some claims still need verification. Check the notices on affected articles.'
};

function timestamp(value) {
  if (value.length === 10) return date(value);
  return '<time datetime="' + escape(value) + '">' + reviewClock.format(new Date(value)) + ' (Berlin time)</time>';
}

export function renderNewsReview(review = newsReview, stories = []) {
  if (!Object.hasOwn(reviewOutcomes, review.outcome)) throw new Error('Unknown news review outcome: ' + review.outcome);
  const latest = stories.map(item => item.publishedAt || item.published).filter(Boolean).sort().at(-1);
  return '<div class="news-review"><p><strong>Last reviewed</strong> ' + timestamp(review.checkedAt) +
    ' · ' + reviewOutcomes[review.outcome] + '</p>' +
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
export const isCurrentNews = item => !item.supersededBy && !item.archived;
const statusGroups = new Map();
for (const [group, statuses] of Object.entries({
  'Approved or scheduled': ['Approved','Bundestag and Bundesrat approved','Scheduled','Official schedule','Upgrade deadline','Law published','Law in force — implementation scheduled','Regional agreements reached','Commitments accepted — compliance monitored'],
  'Pending or proposed': ['Under discussion','In mediation','Bundestag approved — not yet in effect','Bundestag approved — further steps pending','Recommendations under review','Provisional agreement','Direction issued · implementation pending','Political agreement — formal adoption pending','Cabinet-approved draft','Cabinet decision','Proposed reform','Proposed pilot','Transition announced; reform pending'],
  'Planned or announced': ['Announced','Launch planned','Operator plan announced','RBI announcement'],
  'In force or available': ['Available now','In force','In effect','In force in stages','In force — government clarification'],
  'Guidance and reminders': ['Official guidance','Current travel reminder'],
  'Statistics and results': ['Official statistics','State parliament elected']
})) for (const status of statuses) statusGroups.set(status,group);
export const groupOf = item => item.supersededBy ? 'Superseded' : item.archived ? 'Archived notice' : statusGroups.get(item.status) || item.status;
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
const corrections = new Map([
  ['eu-digital-social-security-pass-2026','The two negotiating decisions are attributed to the same body below. Check the ministry notice for the separate decisions.'],
  ['electricity-network-subsidy-2027-2029','The reference to a proposed electricity tax cut is outdated. The network subsidy and the electricity tax are separate measures.']
]);
const followUps = new Map([
  ['drivingreform2026','Check the amendments required for the implementing regulation before relying on its terms.'],
  ['tk-2027-contribution-decision','We could not reconfirm the January rate directly with TK. Check your contribution notice before using this figure.'],
  ['fuel-price-ceilings','The dates below are planned dates. Check the final implementing rules before relying on them.'],
  ['india-messaging-app-sim-binding-december-2026','The reported December deadline could not be verified against a current government notice.'],
  ['eu-asylum-solidarity-pool-2027','The status below reflects the December agreement. Formal adoption still needs a follow-up check.'],
  ['bafoeg-reform-2027-proposal','The linked government overview has been revised. Check the latest legislative status before budgeting.'],
  ['metalelectropay2026','The union has updated its regional list. The date of the earlier update still needs checking.'],
  ['pensionceiling2027','The linked government page has been revised since the source date shown here.'],
  ['childcare2026vote','Check for a later mediation outcome before relying on the status shown below.'],
  ['wallet2027','The launch timetable has been updated. Check the current government guidance before making plans.']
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

function article(item, items) {
  const lang = item.sourceLanguage;
  const languageLabel = lang === 'de' ? ' (German)' : lang === 'en' ? ' (English)' : '';
  const translation = lang === 'de' ? 'AtlasEveryday translated and summarised the German material in English. Check the original wording for conditions and exceptions.' :
    lang === 'en' ? 'AtlasEveryday summarised the official English-language guidance. You can read it directly below.' :
    'AtlasEveryday prepared this English summary from the linked material. Check the original wording for details.';
  let sources = sourceLink(item.url, (item.sourceName || 'Official source') + languageLabel, lang);
  for (const link of item.moreSources || []) sources += sourceLink(link.url, link.label, link.lang);
  if (item.report) sources += sourceLink(item.report, item.reportLabel || 'Additional reporting', item.reportLanguage);
  const related = items.find(other => other.id === item.relatedStory && isCurrentNews(other));
  const newer = items.find(other => other.id === item.supersededBy);
  const history = items.filter(other => other.supersededBy === item.id);
  const changeNote = item.archived ? '<aside class="news-edition"><strong>Archived notice</strong><p>This notice concerns a past event. Check current local information before travelling.</p></aside>' : newer ? '<aside class="news-edition"><strong>Superseded edition</strong><p>Updated on ' + date(item.supersededOn) +
    '. <a class="biglink" href="' + articleLink(newer) + '">Read the current article →</a></p></aside>' : '';
  const editions = history.length ? '<section><h2>Update history</h2><ul>' + history.map(old => '<li>' + date(old.supersededOn) +
    ' · Replaced the earlier report. <a class="biglink" href="' + articleLink(old) + '">' + escape(old.title) + '</a></li>').join('') + '</ul></section>' : '';
  return (newer || item.archived ? '<a class="biglink news-back" href="#news/archive">← News archive</a>' : '<a class="biglink news-back" href="#news">← All updates</a>') + '<article class="news-story">' + changeNote + reviewNotice(item) +
    '<header class="news-masthead"><div>' + meta(item) + '<h1 class="h1">' + escape(item.title) + '</h1></div>' + illustratedPanel(newsArtKind(item)) + '</header>' + articleDates(item, history) +
    '<div class="news-prose"><p class="news-intro">' + escape(item.summary) + '</p>' +
    comparison(item) + (item.detail ? '<p>' + escape(item.detail) + '</p>' : '') + '<section><h2>Who this affects</h2><p>' + escape(item.who) +
    '</p></section><section><h2>What to do</h2><p>' + escape(item.action) + '</p>' + relatedGuide(item) + (related ? '<p><a class="biglink" href="' + articleLink(related) + '">' + escape(related.title) + ' →</a></p>' : '') + '<a class="biglink" href="' + escape(item.route) +
    '">Open the related guide →</a></section><section class="news-sources"><h2>Sources and translation</h2><p>' + translation +
    '</p><ul>' + sources + '</ul></section>' + editions + '</div></article>' + editorialNote();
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
    (archive ? '' : renderNewsReview(undefined, list)) + '<p class="lead">' +
    (archive ? 'Browse by publication date, including earlier editions of updated stories.' : 'Rule changes and announcements for people living in Germany, explained in English.') +
    '</p><a class="biglink" href="'+(archive?'#news':'#news/archive')+'">'+(archive?'← Latest updates':'Browse the archive →')+'</a></div>' + newsArt() + '</header>' + missing +
    '<form id="newsFilters" role="search" aria-label="Search news" data-view="'+(archive?'archive':'latest')+'"><label class="field">Search articles<input type="search" name="query" placeholder="Try pension or driving licence" maxlength="160"></label>' +
    select('topic','Topic','All topics',list.map(topicOf)) +
    select('year','Year','All years',list.flatMap(newsYears)) + select('status','Status','All statuses',list.map(groupOf)) +
    (archive ? select('month','Published in','All months',list.filter(i=>i.published).map(i=>i.published.slice(0,7))) : '') +
    '<button type="reset" class="button secondary">Clear filters</button></form><p class="muted">Year includes when an article was published and the years mentioned in its headline, timing or summary.</p><p id="newsCount" role="status"></p><div id="newsResults" class="grid news-grid">' +
    list.map(card).join('') + '</div>' +
    '<section class="news-suggest"><h2>What we monitor</h2><p>Residence and citizenship, work and tax, housing, transport, family life and changes that affect people with ties to Germany and India.</p><a class="biglink" href="#feedback">Suggest a news topic →</a></section>' + editorialNote();
}

// Keep each list's filters when a reader opens an article and returns.
const viewFilters = new Map();
export function mountNewsFilters(items) {
  const form = document.getElementById('newsFilters');
  if (!form) return;
  const buildTime = document.querySelector('#footerUpdated time');
  const masthead = document.querySelector('.news-masthead > div');
  if (buildTime && masthead && !masthead.querySelector('.news-site-updated')) {
    const line = document.createElement('p');
    line.className = 'news-site-updated muted';
    line.append('Website last updated: ', buildTime.cloneNode(true));
    masthead.querySelector('.lead').before(line);
  }
  const view = form.dataset.view;
  const choices = viewFilters.get(view) || {};
  for (const [name,value] of Object.entries(choices)) if (form.elements[name]) form.elements[name].value=value;
  const container = document.getElementById('newsResults');
  const rows = [...container.children];
  const byRoute = new Map(items.map(item => [articleLink(item),item]));
  const entries = rows.map(row => byRoute.get(row.querySelector('h2 a').getAttribute('href')));
  const count = document.getElementById('newsCount');
  const update = () => {
    const fields = Object.fromEntries(new FormData(form));
    viewFilters.set(view, fields);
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
