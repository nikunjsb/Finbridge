import { guideSubject } from './guide-subjects.js?v=51c102827e19';
import { india, tabsForCountry } from './country-data.js?v=d99b1afd0346';
import { countryIntro, countryLinks } from './country-guides.js?v=1bfab4e1a7df';
import { newsArt } from './illustrations.js?v=bda5255e7126';
import { isCurrentNews, latestRevisionDay, newsArtKind } from './news-reader.js?v=3eb92a5b17ab';
// Editorial navigation over the existing guides and tools. No additional tracking or services.
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

export const portalTopics = [
  {
    id: 'moving', label: 'Moving to Germany', short: 'Moving', icon: 'suitcase', tone: 'sage',
    groups: [
      ["Arrival & paperwork", [["guide/newcomer", "First 90 days"], ["guide/moving", "Moving expenses"], ["guide/arrival-tax", "Arrival year tax"], ["journeys", "Life checklists"], ["guide/scams", "Avoid scams"]]],
      ["Permits & recognition", [["immigration/stages", "Permit stages"], ["immigration/documents", "Documents"], ["immigration/pr", "Permanent residence"], ["immigration/citizenship", "Citizenship"], ["immigration/professions", "Regulated professions"], ["immigration/alternatives", "Other pathways"], ["healthcare/physician", "Doctors"], ["healthcare/nurse", "Nurses"]]],
    ],
    tabs: [["guide/housing", "Finding a home"], ["anmeldung", "Registration"], ["healthaccess", "Finding a doctor"], ["journey/newcomer", "Arrival checklist"], ["immigration", "Residence permits"]],
    shortcuts: [["guide/opportunity-card", "Opportunity Card"], ["healthcare", "Medical careers"]],
    description: 'From planning the move to finding your feet in the first few months.',
    intro: 'Plan your move, from finding a home to registering your address.',
    start: ['immigration', 'Check your residence pathway', 'Explore permits, professional recognition, permanent residence and citizenship in the existing guide.'],
    steps: [
      ['immigration', 'Before you arrive', 'Review your residence pathway and the documents relevant to your situation.'],
      ['guide/housing', 'Plan your home and budget', 'Understand rental terms, deposits and utilities before making commitments.'],
      ['journey/newcomer', 'Settle in step by step', 'Use the arrival checklist for registration, banking, insurance and everyday services.']
    ],
    guides: ['newcomer', 'opportunity-card', 'housing', 'moving', 'arrival-tax', 'scams'],
    tools: [['journey/newcomer', 'Arrival checklist', 'Keep track of the steps that apply to you.', 'checklist'], ['budget', 'Budget planner', 'Plan income, rent and everyday spending.', 'wallet'], ['healthcare', 'Healthcare professional pathway', 'Explore recognition guidance by profession and state.', 'heart']],
    sources: [['Make it in Germany: arrival and registration', 'https://www.make-it-in-germany.com/en/arriving-living/getting-started/housing-registration']],
    keywords: 'arrival newcomer moving relocation registration anmeldung visa housing first 90 days'
  },
  {
    id: 'living', label: 'Living in Germany', short: 'Living', icon: 'home', tone: 'sand',
    groups: [
      ["Housing & bills", [["guide/housing", "Renting a home"], ["guide/household", "Household services"], ["guide/credit", "SCHUFA & credit"], ["guide/products", "Savings accounts"], ["guide/scams", "Avoid scams"]]],
      ["Language & services", [["language/letters", "German letters"], ["language/concepts", "Key concepts"], ["year2027", "Changes in 2027"]]],
    ],
    tabs: [["everyday", "Daily life"], ["healthaccess", "Doctors"], ["healthcompare", "Health insurance"], ["language/courses", "German courses"], ["language/exams", "Exams"], ["language", "Glossary"], ["guide/everyday-apps", "Useful apps"]],
    shortcuts: [["guide/driving-licence", "Driving licence"], ["guide/everyday-insurance", "Home contents insurance"]],
    description: 'Housing, healthcare, local services and the language of everyday life.',
    intro: 'Find local services and manage everyday paperwork.',
    start: ['everyday', 'Get the everyday essentials in order', 'Bring housing, contracts, registration, transport and local guidance into one practical starting point.'],
    steps: [
      ['everyday', 'Organize your household', 'Start with address changes, contracts, transport and recurring costs.'],
      ['healthaccess', 'Find your way around healthcare', 'Learn about doctors, specialist appointments and urgent care.'],
      ['language', 'Understand the paperwork', 'Look up German terms and explanations of common administrative phrases.']
    ],
    guides: ['everyday-apps', 'housing', 'driving-licence', 'everyday-insurance', 'household', 'credit', 'scams', 'products'],
    tools: [['healthcompare', 'Health insurance comparison', 'Compare the available insurer information and contribution scenarios.', 'heart'], ['language', 'German glossary', 'Explain terms and common phrases in German letters.', 'language'], ['location', 'Local guidance', 'Choose your country and German federal state.', 'globe']],
    sources: [['Federal Ministry of Health', 'https://www.bundesgesundheitsministerium.de/'], ['Verbraucherzentrale: consumer information', 'https://www.verbraucherzentrale.de/']],
    keywords: 'living germany everyday housing rent doctor healthcare insurance transport language letters contracts'
  },
  {
    id: 'money', label: 'Finance & work', short: 'Finance & work', icon: 'wallet', tone: 'blue',
    groups: [
      ["Tax return", [["taxguide", "What can I claim?"], ["tax", "Expense tracker"], ["taxplan/work", "Work expenses"], ["taxplan/household", "Household costs"], ["taxplan/parents", "Support for parents"], ["taxplan/checks", "Insurance & donations"], ["taxplan/cases", "Personal situations"], ["taxplan/cross", "Cross-border tax"], ["taxplan/effect", "Tax impact"], ["taxplan/export", "Adviser export"]]],
      ["Work & expenses", [["guide/commute", "Commuting"], ["guide/homeoffice", "Home office"], ["guide/equipment", "Work equipment"], ["guide/training", "Training costs"], ["guide/insurance-tax", "Insurance premiums"], ["guide/selfemployment", "Side jobs"], ["guide/rsu", "Employee shares"], ["guide/rsu-plans", "Stock options & RSUs"], ["moneycheck", "Money self-check"]]],
      ["Saving & investing", [["invest", "Investment planner"], ["invest/compare", "Compare investments"], ["guide/etf", "ETFs"], ["guide/capitaltax", "Investment tax"], ["guide/retirement", "Pensions"], ["guide/fees", "Fees & risk"], ["guide/products", "Savings accounts"], ["guide/fraud", "Investment fraud"], ["journey/invest", "Start investing"]]],
    ],
    tabs: [["salary", "Net salary"], ["taxclasses", "Tax classes"], ["guide/salary", "Payslip"], ["taxplan/prepare", "ELSTER help"], ["budget", "Budget"]],
    shortcuts: [["taxplan/finder", "Tax-saving planner"], ["doublehousehold", "Double household"], ["propertyplan", "Property purchase"]],
    description: 'Make sense of your payslip, tax preparation, spending and savings.',
    intro: 'Check your pay, plan your spending and prepare for tax season.',
    start: ['moneycheck', 'Find your next three money actions', 'Use the existing sixteen-point self-check to decide what deserves attention next.'],
    steps: [
      ['guide/salary', 'Understand your payslip', 'Read the main deductions and distinguish gross pay from the bank payout.'],
      ['taxplan/finder', 'Prepare for your tax return', 'Find topics to review and collect the supporting records.'],
      ['budget', 'Plan your monthly spending', 'Bring regular costs, transactions and savings goals together.']
    ],
    guides: ['salary', 'commute', 'homeoffice', 'equipment', 'training', 'insurance-tax', 'etf', 'capitaltax'],
    tools: [['propertyplan', 'Property purchase planner', 'Cash needs, mortgage repayments, rental-tax scenarios and downside cases.', 'home'], ['salary', 'Take-home salary', 'Estimate a regular monthly German employee payslip.', 'wallet'], ['taxclasses', 'Tax classes & salary', 'Compare the supported withholding scenarios.', 'family'], ['taxplan/finder', 'Tax preparation planner', 'Review opportunities, evidence and adviser exports.', 'receipt'], ['invest', 'Investment & savings planner', 'Explore goals, contributions, fees, inflation and saved comparisons.', 'chart']],
    sources: [['ELSTER', 'https://www.elster.de/'], ['Federal Ministry of Finance', 'https://www.bundesfinanzministerium.de/'], ['BaFin', 'https://www.bafin.de/']],
    keywords: 'salary work money pay payroll tax deductions commuting budget saving investing brutto netto steuerklasse'
  },
  {
    id: 'family', label: 'Study & family', short: 'Study & family', icon: 'family', tone: 'rose',
    groups: [
      ["Study & support", [["taxplan/student", "Students"], ["taxplan/singleparent", "Single parents"], ["taxplan/childcare", "Childcare costs"], ["taxplan/partyear", "Part-year returns"], ["journey/support", "Family support"], ["language/courses", "German courses"], ["language/exams", "Exams"]]],
    ],
    tabs: [["journey/newcomer", "Arrival checklist"], ["guide/familytax", "Family tax"], ["guide/benefits", "Benefits"], ["taxplan/cases", "Study & family tax"]],
    shortcuts: [["guide/training", "Training & degrees"]],
    description: 'Student starting points, household decisions and family tax preparation.',
    intro: 'Explore study options, childcare and family benefits.',
    start: ['journey/newcomer', 'Choose your arrival situation', 'The arrival checklist includes student and family paths as well as employee steps.'],
    steps: [
      ['journey/newcomer', 'Choose the right arrival path', 'Select student or family steps in the existing newcomer checklist.'],
      ['taxplan/cases', 'Review study and family tax topics', 'Explore education, childcare, assessment and part-year preparation.'],
      ['healthcompare', 'Review your insurance questions', 'Compare the supported information and confirm individual cover with the insurer.']
    ],
    guides: ['training', 'familytax', 'benefits', 'insurance-tax', 'arrival-tax'],
    tools: [['taxplan/cases', 'Study & family tax paths', 'Prepare education, childcare and household records.', 'family'], ['taxclasses', 'Household salary comparison', 'Explore the supported tax-class and income scenarios.', 'wallet'], ['taxplan/checks', 'Insurance & donation checks', 'Review certificates, evidence and possible duplicates.', 'shield']],
    sources: [['DAAD: studying in Germany', 'https://www.daad.de/en/'], ['Familienportal: official family information', 'https://familienportal.de/']],
    keywords: 'student study university education master degree spouse married family children childcare benefits'
  },
  {
    id: 'crossborder', label: 'Germany ↔ World', short: 'Germany ↔ World', icon: 'globe', tone: 'sage',
    groups: [
      ["Travel & assets", [["guide/driving-licence", "Driving licence"], ["gold", "Gold & customs"], ["guide/incoming", "Money to Germany"], ["guide/property", "Property abroad"], ["guide/gift", "Gifts & inheritance"]]],
      ["Tax & investments", [["guide/indianinterest", "Bank interest"], ["guide/indianfunds", "Funds & investments"], ["guide/trc", "Proof of residence"], ["guide/pension", "Pension records"], ["taxplan/parents", "Parent support tax"], ["taxplan/cross", "Cross-border tax"]]],
    ],
    tabs: tabsForCountry(india).slice(1),
    description: 'Compare transfers and explore banking, tax and moving back for India, Türkiye, the UK, Pakistan, Nepal and Brazil.',
    intro: india.intro,
    start: ['cross', 'How much will arrive?', 'Compare two quotes for the same euro amount, including fees at both ends.'],
    steps: [
      ['guide/accounts', 'Review your bank accounts', 'Understand the differences between NRE, NRO and FCNR(B), and the questions to ask your bank.'],
      ['taxplan/cross', 'Prepare residence and transfer questions', 'Use the supported residency screening and two-quote transfer comparison.'],
      ['journey/return', 'Plan your return', 'Work through contracts, banking, tax records, insurance and pension questions.']
    ],
    guides: ['accounts', 'remittance', 'incoming', 'support', 'gift', 'residency', 'pension', 'property'],
    tools: [['taxplan/cross', 'Residence & transfer planning', 'Screen residence questions and compare transfer quotes.', 'globe'], ['parentsguide', 'Parent-support preparation', 'Organize the eligibility questions and supporting evidence.', 'family'], ['journey/return', 'Return-to-India checklist', 'Track the departure and arrival steps that apply to you.', 'plane']],
    sources: [['Reserve Bank of India', 'https://www.rbi.org.in/'], ['Indian Income Tax Department', 'https://www.incometax.gov.in/'], ['German Pension Insurance', 'https://www.deutsche-rentenversicherung.de/']],
    keywords: 'international world germany india turkey turkiye uk pakistan nepal brazil brasil cross border nre nro fcnr fema nr rnor ror residency transfer remittance parents pension return'
  },
  {
    id: 'tools', label: 'Calculators & checklists', short: 'Tools', icon: 'chart', tone: 'blue',
    groups: [
      ["More tools", [["taxclasses", "Tax classes"], ["healthcompare", "Health insurance"], ["invest/compare", "Compare investments"], ["taxplan/finder", "Tax-saving planner"], ["taxplan/effect", "Tax impact"], ["taxplan/export", "Adviser export"]]],
      ["Checklists", [["journeys", "Life checklists"], ["journey/newcomer", "Moving to Germany"], ["journey/invest", "Start investing"], ["journey/support", "Family support"], ["journey/return", "Moving back"]]],
    ],
    tabs: [["salary", "Net salary"], ["budget", "Budget"], ["propertyplan", "Property"], ["invest", "Investments"], ["tax", "Expense tracker"]],
    shortcuts: [["moneycheck", "Money self-check"], ["doublehousehold", "Double household"]],
    description: 'Practical tools that turn a guide into your next useful step.',
    intro: 'Estimate costs and organise your paperwork.',
    start: ['moneycheck', 'Start with a quick self-check', 'Find your next three money and paperwork actions before opening a more detailed tool.'],
    steps: [
      ['salary', 'Understand your income', 'Estimate a regular payslip or compare supported tax-class scenarios.'],
      ['taxplan/finder', 'Prepare your records', 'Find tax topics, review evidence and build an adviser preparation pack.'],
      ['settings', 'Manage your saved entries', 'Review privacy controls and export a local backup when needed.']
    ],
    guides: ['salary', 'commute', 'moving', 'residency'],
    tools: [['propertyplan', 'Property purchase planner', 'Cash needs, mortgage repayments, rental-tax scenarios and downside cases.', 'home'], ['salary', 'Monthly take-home pay', 'Compare take-home pay for 2026 and provisional 2027 payroll.', 'wallet'], ['taxclasses', 'Tax classes & salary', 'Supported household withholding comparisons.', 'family'], ['tax', 'Tax expense workspace', 'Commuting, home office and work-expense candidates.', 'receipt'], ['doublehousehold', 'Double-household costs', 'A bounded worksheet for eligible cost components.', 'home'], ['invest', 'Investment & savings planner', 'Goals, growth assumptions, fees, inflation and saved comparisons.', 'chart'], ['budget', 'Budget & goals', 'Monthly planning and local transaction records.', 'wallet'], ['taxplan/export', 'Adviser preparation pack', 'Year-filtered text, CSV and print exports.', 'folder']],
    sources: [['German Income Tax Act', 'https://www.gesetze-im-internet.de/estg/'], ['Federal Ministry of Finance', 'https://www.bundesfinanzministerium.de/']],
    keywords: 'calculators checklists tools salary tax planner budget commute double household adviser export'
  }
];

const topicHref = topic => '#topic/' + topic.id;
const arrow = '<svg class="atlas-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 19 19 5M5 5h14v14"/></svg>';
const heading = (title, link = '', label = 'Explore all →') => '<div class="atlas-section-heading"><h2>' + esc(title) + '</h2>' + (link ? '<a href="' + esc(link) + '" class="biglink">' + esc(label) + '</a>' : '') + '</div>';
const linkCard = ([route, title, description, icon = 'book'], icons) => '<a href="' + (route === 'salary' ? './tools/german-net-salary-calculator/' : '#' + esc(route)) + '" class="atlas-link-card"><span class="atlas-small-icon">' + icons(icon) + '</span><div><h3>' + esc(title) + '</h3><p>' + esc(description) + '</p></div>' + arrow + '</a>';

export function portalTopicCards(icons) {
  return '<div class="atlas-topic-grid">' + portalTopics.map(topic => '<a class="atlas-topic-card atlas-tone-' + topic.tone + '" href="' + topicHref(topic) + '"><span class="atlas-topic-icon">' + icons(topic.icon) + '</span><h3>' + esc(topic.label) + '</h3><p>' + esc(topic.description) + '</p><span class="atlas-text-link">Explore topic ' + arrow + '</span></a>').join('') + '</div>';
}

function guideCards(ids, articles, icons) {
  return '<div class="atlas-guide-grid">' + ids.map(id => articles.find(article => article.id === id)).filter(Boolean).map(article => {
    const subject = guideSubject(article.id) || { label: article.cat, icon: 'book', tone: 'sage' };
    return '<a class="atlas-guide-card" href="#guide/' + esc(article.id) + '"><div class="atlas-guide-art atlas-tone-' + subject.tone + '">' + icons(subject.icon) + '<span>' + esc(subject.label) + '</span></div><div class="atlas-guide-copy"><h3>' + esc(article.name) + '</h3><p>' + esc(article.summary) + '</p><span class="atlas-text-link">Read the guide ' + arrow + '</span></div></a>';
  }).join('') + '</div>';
}

const neighbourhood = '<svg class="atlas-neighbourhood" viewBox="0 0 360 190" fill="none" aria-hidden="true" focusable="false"><circle class="atlas-morning-sun" cx="276" cy="48" r="29" fill="#d6bfa2"/><path d="M22 166h318" stroke="#426457" stroke-width="2"/><path d="M48 166V81l46-35 46 35v85" fill="#f8f4eb" stroke="#426457" stroke-width="2"/><path d="M39 85l55-42 55 42M70 104h17v22H70zm32 0h17v22h-17zM86 166v-27h21v27" stroke="#426457" stroke-width="2"/><path d="M152 166V65h76v101" fill="#acc1ae" stroke="#426457" stroke-width="2"/><path d="M168 82h14v18h-14zm29 0h14v18h-14zm-29 34h14v18h-14zm29 0h14v18h-14zM181 166v-20h18v20" stroke="#426457" stroke-width="2"/><path d="M255 166V97l36-26 35 26v69" fill="#e3d7be" stroke="#426457" stroke-width="2"/><path d="m248 101 43-32 43 32M269 118h15v20h-15zm27 0h15v20h-15zM283 166v-15h17v15" stroke="#426457" stroke-width="2"/><path d="M30 166v-34m-12-4c0-18 25-18 25 0 0 17-25 17-25 0Z" fill="#8fa58d" stroke="#426457" stroke-width="2"/><path d="M74 27h29M192 31h20" stroke="#f8f4eb" stroke-width="5" stroke-linecap="round"/></svg>';

function dateLabel(day) {
  return new Intl.DateTimeFormat('en-GB', {dateStyle:'long', timeZone:'UTC'}).format(new Date(day + 'T00:00:00Z'));
}

export function latestNewsPublication(news) {
  const latest = news.filter(item => isCurrentNews(item) && /^\d{4}-\d{2}-\d{2}$/.test(item.published || '')).map(item => item.published).sort().at(-1);
  return latest ? dateLabel(latest) : '';
}

export function portalHome({ articles, news, icons }) {
  const latestPublished = latestNewsPublication(news);
  const revisionDay = latestRevisionDay(news);
  const latestLabel = revisionDay ? 'Last updated ' + dateLabel(revisionDay) : latestPublished ? 'Latest article published ' + latestPublished : '';
  const updates = news.filter(item => isCurrentNews(item)).slice(0, 3);
  const stages = [
    ['topic/moving', '01', 'Planning the move', 'Permits, documents and your first practical decisions.'],
    ['journey/newcomer', '02', 'Just arrived', 'A checklist for your first weeks and months.'],
    ['topic/living', '03', 'Living here', 'Your home, healthcare and everyday paperwork.'],
    ['journey/return', '04', 'Leaving or returning', 'Close one chapter and prepare the next.']
  ];
  return '<div class="atlas-portal"><nav class="atlas-topic-nav" aria-label="Browse topics">' + portalTopics.map(topic => '<a href="' + topicHref(topic) + '">' + esc(topic.short) + '</a>').join('') + '</nav>' +
    '<div class="atlas-home-intro"><div class="eyebrow">ATLASEVERYDAY / GERMANY · DEUTSCHLAND</div><h1>Your everyday guide to Germany.</h1><p>Practical help with moving, living and managing money in Germany and across borders.</p><form id="fbOverviewQuestionForm" class="fb-question-search atlas-home-search" role="search"><label class="sr" for="fbOverviewQuestion">Ask AtlasEveryday</label><input id="fbOverviewQuestion" name="question" maxlength="200" required placeholder="What would you like help with? Try salary, PR or moving…" autocomplete="off"><button class="button" type="submit" aria-label="Find matching guidance">' + icons('search') + '</button></form><div id="fbOverviewQuestionResult" class="atlas-search-result" role="status"></div><small>Search guides and tools on your device. Contextual AI is available inside selected guides.</small></div>' +
    '<div class="atlas-front-grid"><a class="atlas-feature" href="#journey/newcomer"><div class="atlas-feature-art">' + neighbourhood + '</div><div class="atlas-feature-copy"><span class="eyebrow">THE STARTER GUIDE</span><h2>A new country.<br>A clearer next step.</h2><p>Housing, registration, banking and the everyday essentials. Put your first months in Germany into a practical plan.</p><span class="atlas-text-link">Start your arrival checklist ' + arrow + '</span></div></a><section class="atlas-news-panel" aria-labelledby="atlasLatestHeading"><div class="atlas-news-heading"><div class="atlas-news-title">' + newsArt(updates.length ? newsArtKind(updates[0]) : 'paper') + '<h2 id="atlasLatestHeading">Latest updates</h2></div><a href="news/" class="biglink">All news →</a></div><p class="atlas-news-review">' + (latestLabel ? esc(latestLabel) + ' · ' : '') + 'Read in English</p>' + updates.map(item => '<article class="atlas-news-item"><div class="atlas-news-meta">' + esc(item.category) + ' <span>· ' + esc(item.status) + '</span></div><h3><a href="news/' + esc(item.id) + '/">' + esc(item.title) + '</a></h3><p>' + esc(item.effective) + '</p></article>').join('') + '<small class="atlas-editorial-note">Each article links to its original sources.</small></section></div>' +
    '<section aria-label="Recommended guides">' + heading('Featured guides', '#discover', 'All guides →') + '<p class="atlas-section-caption">Start with finding a home, looking for work or reading your first payslip.</p>' + guideCards(['housing', 'opportunity-card', 'salary'], articles, icons) + '</section>' +
    '<section aria-labelledby="atlasJourneyHeading"><div class="atlas-section-heading"><div><span class="eyebrow">START WHERE YOU ARE</span><h2 id="atlasJourneyHeading">Your life in Germany, step by step.</h2></div><a href="#journeys" class="biglink">All checklists →</a></div><div class="atlas-stage-grid">' + stages.map(([route, number, name, description]) => '<a class="atlas-stage-card" href="#' + route + '"><span class="atlas-stage-number">' + number + '</span><h3>' + esc(name) + '</h3><p>' + esc(description) + '</p>' + arrow + '</a>').join('') + '</div></section>' +
    '<section aria-label="Explore by topic">' + heading('Find your topic', '#discover', 'Search all guides →') + portalTopicCards(icons) + '</section>' +
    '<section class="atlas-tool-section" aria-label="Practical tools">' + heading('Turn a question into a useful next step.', '#topic/tools', 'All tools →') + '<div class="atlas-tool-grid">' + [
      ['salary', 'What could my take-home pay be?', 'Estimate a regular monthly German payslip.', 'wallet'],
      ['taxplan/finder', 'What should I prepare for tax?', 'Find topics to review and keep the right evidence.', 'receipt'],
      ['budget', 'Where is my money going?', 'Plan spending and track entries on this device.', 'chart'],
      ['topic/crossborder/cross', 'How do I compare a transfer?', 'Choose a country and compare two quotes after fees.', 'globe']
    ].map(item => linkCard(item, icons)).join('') + '</div></section>' +
    '<aside class="atlas-cross-callout"><span class="atlas-small-icon">' + icons('globe') + '</span><div><span class="eyebrow">Germany ↔ World</span><h2>Which country connects you to Germany?</h2><p>Compare transfer quotes, check your accounts or prepare to move back.</p>' + countryLinks() + '</div></aside>' +
    '<div class="atlas-home-foot"><p>Educational guidance. Read each tool’s assumptions and verify current official rules.</p><a href="#feedback" class="biglink">Help us make the next guide better →</a></div></div>';
}

export function portalTopicPage(id, articles, icons) {
  const topic = portalTopics.find(item => item.id === id);
  if (!topic) return '<div class="atlas-portal"><a href="#discover" class="biglink">← Explore all topics</a><h1 class="h1">Choose a topic</h1><p class="lead">That topic could not be found. Choose one of the guides below.</p>' + portalTopicCards(icons) + '</div>';
  const intro = id === 'crossborder' ? countryIntro(india) :
    '<div class="atlas-topic-intro"><h1>' + esc(topic.label) + '</h1><p>' + esc(topic.intro) + '</p></div>';
  const quick = id === 'crossborder' ? '' :
    '<a class="atlas-quick atlas-tone-' + topic.tone + '" href="#' + esc(topic.start[0]) + '">' + esc(topic.start[1]) + ' →</a>';
  return '<div class="atlas-portal atlas-topic-page">' + intro +
    '<section aria-label="Suggested steps">' + '<ol class="atlas-next-steps">' + topic.steps.map(([route, name, description], i) => '<li><span class="atlas-step-count">' + (i + 1) + '</span><div><h3><a href="#' + esc(route) + '">' + esc(name) + ' ' + arrow + '</a></h3><p>' + esc(description) + '</p></div></li>').join('') + '</ol></section>' + quick +
    '<section aria-label="Topic guides">' + heading('Understand the essentials', '#discover', 'Search the full library →') + guideCards(topic.guides, articles, icons) + '</section>' +
    '<section class="atlas-tool-section" aria-label="Related tools">' + heading('Put it into practice') + '<div class="atlas-tool-grid">' + topic.tools.map(item => linkCard(item, icons)).join('') + '</div></section>' +
    '<section class="atlas-official-sources" aria-labelledby="atlasSourcesHeading"><div><span class="eyebrow">CHECK AT THE SOURCE</span><h2 id="atlasSourcesHeading">Official starting points</h2><p>Check the current information for your situation and the relevant year. These links open the organizations’ own websites.</p></div><ul>' + topic.sources.map(([name, url]) => '<li><a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(name) + ' ↗</a></li>').join('') + '</ul></section>' +
    '<div class="atlas-home-foot"><a href="#sources" class="biglink">Sources, review dates and limitations →</a><a href="#feedback" class="biglink">Suggest something missing →</a></div></div>';
}
