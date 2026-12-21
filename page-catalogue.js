import { topics } from './topic-pages.js?v=46ccfe48d957';
import { countryPages, countrySections, countries, tabsForCountry } from './country-data.js?v=d99b1afd0346';
import { detailTopics, selectedContext, detailHTML } from './country-context.js?v=ab9847c98c4e';
import { readTopicRoute } from './topic-navigation.js?v=c9487a80e8b7';
import { glossary } from './language-data.js?v=b97967f223d6';

// Permanent, human-readable addresses, independent of display copy and the menu
// used to reach a page. An existing public path wins over a new synonym.
const entries = [
  ['', 'overview', 'Living in Germany | Expat Guides and Calculators', 'Find English guides for moving to Germany, calculating take-home pay, filing taxes, finding healthcare and managing money across borders.'],
  ['sitemap','directory','All AtlasEveryday pages','Browse the complete directory of calculators, checklists, guides, German terms and news for people living in Germany.'],
  ['tools/german-net-salary-calculator','salary','German Net Salary Calculator 2026 & 2027 | Brutto Netto','Calculate monthly take-home pay from gross salary in Germany. Compare tax classes, federal states and insurance deductions for 2026 and provisional 2027 payroll.'],
  ['guides/buying-gold-in-germany','gold','Buying Gold in Germany and Taking It to India','Compare gold bars, coins and jewellery. Check German tax treatment, EU declarations, Indian customs and the documents to keep for your return.'],
  ['guides/moving-to-germany','topic/moving','Moving to Germany | Housing, Registration and Visas'],
  ['guides/living-in-germany','topic/living','Everyday Life in Germany | Health, Language and Services'],
  ['guides/working-in-germany','topic/money','Working in Germany | Salary, Taxes and Budgeting'],
  ['guides/studying-and-raising-a-family-in-germany','topic/family','Studying and Raising a Family in Germany'],
  ['tools','topic/tools','Germany Calculators and Checklists'],
  ['guides','discover','Germany Expat Guides and Tools','Search German tax, visa, employment, housing and insurance guides, calculators and checklists in English.'],
  ['guides/german-residence-permits-and-citizenship','immigration','German Residence Permits, EU Blue Card and Citizenship'],
  ['guides/healthcare-professional-recognition-germany','healthcare','Recognition of Healthcare Qualifications in Germany'],
  ['guides/germany-life-checklists','journeys','Germany Checklists for Moving, Investing and Family Support','Choose a checklist for arriving in Germany, sending support abroad, leaving Germany or getting started with investments.'],
  ['guides/moving-to-germany-checklist','journey/newcomer','Moving to Germany Checklist for New Arrivals'],
  ['guides/moving-back-to-india-from-germany','journey/return','Moving Back to India from Germany | Departure Checklist'],
  ['guides/supporting-family-abroad-checklist','journey/support','Supporting Family Abroad from Germany | Checklist','Track the purpose of each transfer, recipient records and payment evidence for family support from Germany.'],
  ['guides/start-investing-in-germany','journey/invest','Getting Started with Investing in Germany','Work through a checklist for emergency savings, risk, account setup and the records you need when you start investing.'],
  ['news-archive','news/archive','Germany News Archive for Expats','Find earlier AtlasEveryday reports, including archived articles and updates that have since been replaced.'],
  ['tools/germany-financial-checklist','moneycheck','Money and Paperwork Checklist for Germany'],
  ['tools/monthly-budget-calculator-germany','budget','Monthly Budget Calculator for Germany','Plan housing, groceries, transport and transfers against your monthly take-home pay. Track expenses and see what remains for savings.'],
  ['tools/german-tax-return-expense-tracker','tax','German Tax Return Expense Tracker'],
  ['tools/double-household-relocation-costs-germany','doublehousehold','Double Household and Relocation Cost Calculator Germany'],
  ['tools/investment-savings-calculator-germany','invest','Investment and Savings Calculator Germany'],
  ['tools/germany-property-purchase-calculator','propertyplan','Buying Property in Germany | Mortgage and Cost Calculator'],
  ['guides/everyday-services-in-germany','everyday','Everyday Services in Germany','Find practical help with German housing, shops, transport, public services and daily routines after moving.'],
  ['guides/german-english-financial-glossary','language','German–English Financial Glossary and Letter Help','Look up German financial terms, tax forms and phrases from official letters with plain English explanations.'],
  ['tools/send-money-germany-to-india','cross','Sending Money from Germany to India | Transfer Comparison','Compare two quotes for sending euros to India. Check fees, exchange rates and the rupees the recipient will receive.'],
  ['guides/supporting-parents-in-india-german-tax','parentsguide','Supporting Parents in India on a German Tax Return','Prepare Anlage Unterhalt, payment records and evidence of your parents’ income and assets for your German tax return.'],
  ['tools/germany-india-tax-residency-check','residency','Germany and India Tax Residency and Pension Checker'],
  ['tools/german-tax-deduction-finder','taxplan/finder','German Tax Deduction Finder'],
  ['tools/work-expense-deductions-germany','taxplan/work','Work Expense Calculator for German Tax Returns','Review commuting, home office, work equipment, training and employer reimbursements in a German work expense worksheet.'],
  ['tools/parent-support-tax-deduction-germany','taxplan/parents','Parent Support Tax Deduction Calculator Germany','Estimate maintenance expenses for parents abroad using payments, recipient income, household members and the relevant country group.'],
  ['tools/household-services-tax-credit-germany','taxplan/household','Household Services Tax Credit Calculator Germany','Organise invoices, labour costs and eligible payments for household services and tradespeople on a German tax return.'],
  ['tools/insurance-donations-childcare-tax-germany','taxplan/checks','Insurance, Donations and Childcare Tax Checks in Germany','Check insurance premiums, pension payments, donations and childcare costs before preparing your German tax return.'],
  ['guides/german-tax-return-students-families-newcomers','taxplan/cases','German Tax Returns for Students, Families and New Arrivals','Review tax questions for students, single parents and people who spent part of the tax year in Germany.'],
  ['guides/germany-india-cross-border-tax-checklist','taxplan/cross','Germany–India Cross-Border Tax Checklist','Gather bank records, foreign income details and transfer evidence for your German and Indian tax review.'],
  ['tools/german-tax-adviser-checklist','taxplan/export','German Tax Adviser Checklist and Document Export','Review saved tax preparation notes and export a summary of your expenses, evidence and questions for a tax adviser.'],
  ['tools/german-income-tax-deduction-calculator','taxplan/effect','German Income Tax Calculator for Deductions','Compare an illustrative German income tax estimate before and after a deduction, with options for individual and joint assessment.'],
  ['guides/germany-money-tips','insights','Money and Tax Tips for Life in Germany','Explore practical questions about tax deductions, investing, employment and money transfers between Germany and India.'],
  ['sources-and-updates','sources','Sources and Editorial Policy','Read how AtlasEveryday reviews news, uses AI and handles corrections. Find official sources for German and cross-border guides.'],
  ['privacy','privacy','AtlasEveryday Privacy and Data Use','Read how AtlasEveryday handles browser storage, location choices, feedback, analytics and the information you enter into its calculators.'],
  ['location-settings','location','Location and Country Settings'],
  ['ask-atlas','ask','Ask Atlas About Life in Germany','Search AtlasEveryday guides, ask a question or keep notes for later research on this device.'],
  ['feedback','feedback','Send Feedback to AtlasEveryday','Suggest a feature or report an issue with an AtlasEveryday calculator or guide.'],
  ['settings-and-backups','settings','AtlasEveryday Settings and Backups','Choose a start page and manage backups of information saved in this browser.']
];
const utilities = new Set(['location','ask','feedback','settings']);
const guideSlugs = {
  gift:'gifts-and-inheritance-from-india', accounts:'indian-bank-accounts-after-moving-to-germany',
  etf:'etf-savings-plans-germany', commute:'commuting-and-home-office-tax-deductions-germany',
  residency:'germany-india-tax-residency', pension:'german-pension-when-returning-to-india',
  salary:'german-payslip-explained', property:'owning-and-selling-property-in-india',
  newcomer:'first-90-days-in-germany', rsu:'employee-shares-and-cross-border-tax',
  scams:'financial-scams-in-germany', 'driving-licence':'indian-driving-licence-in-germany',
  'everyday-insurance':'insurance-for-renters-and-families-germany', homeoffice:'home-office-tax-deduction-germany',
  equipment:'work-equipment-tax-deductions-germany', training:'training-and-study-expenses-german-tax',
  moving:'relocation-and-double-household-tax-deductions-germany', household:'nebenkosten-household-services-tax-germany',
  'insurance-tax':'insurance-premiums-german-tax-return', familytax:'marriage-children-tax-classes-germany',
  capitaltax:'etf-dividend-capital-gains-tax-germany', indianinterest:'indian-interest-income-german-tax-return',
  remittance:'how-to-send-money-from-germany-to-india', incoming:'bringing-money-from-india-to-germany',
  nre:'nre-nro-fcnr-accounts', indianfunds:'indian-mutual-funds-demat-accounts-germany',
  epf:'indian-epf-ppf-nps-abroad', trc:'german-tax-residency-certificate-india',
  returnindia:'returning-to-india-financial-checklist', retirement:'german-pension-and-retirement-planning',
  products:'tagesgeld-and-festgeld-germany', fees:'etf-fees-and-investment-risk',
  credit:'schufa-credit-and-debt-germany', housing:'renting-an-apartment-in-germany',
  selfemployment:'side-jobs-and-self-employment-germany', benefits:'child-benefit-and-parental-benefits-germany',
  inherit:'international-wills-and-inheritance', 'rsu-plans':'rsu-espp-stock-options-germany',
  fraud:'investment-fraud-and-financial-advice', 'arrival-tax':'german-tax-return-arrival-departure-year'
};
const detailSlugs = {
  'guide/driving-licence':'driving-licence-in-germany', gold:'gold-and-customs',
  'guide/gift':'gifts-and-inheritance', 'guide/property':'property-abroad',
  'guide/incoming':'bringing-money-to-germany', 'guide/indianfunds':'investment-funds',
  'guide/indianinterest':'bank-interest', 'guide/trc':'tax-residence-certificate',
  'guide/pension':'pension-records'
};
const aliases = new Map([['guide/support','parentsguide'], ['taxplan','taxplan/finder'], ['language/glossary','language']]);
const variants = {
  feedback:['correction'],
  immigration:['stages','documents','pr','citizenship','professions','alternatives'],
  healthcare:['physician','nurse'], language:['concepts','letters'],
  'taxplan/checks':['donations','childcare','insurance'], 'taxplan/cases':['student','singleparent','partyear']
};
const slug = word => word.toLowerCase().replaceAll('ä','ae').replaceAll('ö','oe').replaceAll('ü','ue').replaceAll('ß','ss').replace(/[^a-z0-9]+/g,'-');
export function makeCatalogue(articles, tools, stories) {
  const pages = [], paths = new Map(), routes = new Map();
  function add(path, route, title, description, body) {
    const key = readTopicRoute(route).route;
    description ||= tools.find(t=>t.id===key)?.summary;
    const href = path ? '/'+path+'/' : '/';
    if (!title || !description || paths.has(href) || routes.has(key) || (path && !/^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(path))) throw Error('Invalid or duplicate page '+route+' '+path);
    const page = {href, route, title, description, body, indexable:!utilities.has(key)};
    pages.push(page);
    paths.set(href,page);
    routes.set(key,page);
  }
  entries.forEach(row=>add(...row));
  topics.forEach(row=>add(...row));
  for (const a of articles) {
    if (routes.has('guide/'+a.id) || aliases.has('guide/'+a.id)) continue;
    if (!guideSlugs[a.id]) throw Error('Choose a URL for '+a.id);
    add('guides/'+guideSlugs[a.id],'guide/'+a.id,a.name,a.summary);
  }
  for (const t of glossary) add('glossary/'+slug(t.de),'term/'+t.de,t.de+' in English | '+t.en,t.meaning);
  for (const {route, key, country:c, index} of countryPages) {
    if (!index) continue;
    const name=c.slug==='uk'?'the UK':c.name;
    const [path,title,description]={
      transfers:['sending-money','Sending Money from Germany to '+name,c.transfer],
      accounts:['bank-accounts','Bank Accounts in '+name+' While Living in Germany',c.accounts[0][1]],
      support:['supporting-parents','Supporting Parents in '+name+' from Germany',c.support],
      tax:['tax-residence','Germany and '+name+' | Tax Residence',c.tax[0][1]],
      return:['moving-back','Moving Back to '+name+' from Germany',c.returning[0][1]]
    }[key];
    add('guides/germany-'+c.slug+'/'+path,route,title,description);
  }
  for(const c of countries.slice(1)) for(const [key,path] of Object.entries(detailSlugs)) {
    const html=detailHTML(key,c);
    const title=html.match(/<h1[^>]*>(.*?)<\/h1>/)[1];
    const intro=html.match(/<p class="lead">(.*?)<\/p>/)[1];
    add('guides/germany-'+c.slug+'/'+path,key+'?country='+c.slug,title,'Germany and '+c.name+' · '+intro,html);
  }
  for(const s of stories) add('news/'+s.id,'news/'+s.id,s.title,s.summary);
  function resolveRoute(raw) {
    const {base,country}=selectedContext(raw);
    const {route,section}=readTopicRoute(base);
    let key=aliases.get(route) || route, suffix='';
    if(country && country.slug!=='india'){
      const specific=({'guide/epf':'guide/pension','guide/inherit':'guide/gift'})[route] || route;
      const detail=specific+'?country='+country.slug;
      const i=detailTopics[route] ?? countrySections.findIndex(x=>x[2]===route);
      if(routes.has(detail))key=detail;
      else if(['taxplan/parents','taxplan/cross'].includes(route))suffix='?country='+country.slug;
      else if(i>=0)key=tabsForCountry(country)[i][0];
    }
    if(!routes.has(key)){
      const [type,part]=key.split('/');
      const pair=Object.entries(variants).find(([parent,items])=>parent.split('/')[0]===type && items.includes(part));
      if(!pair)return;
      key=pair[0]; suffix='?view='+part;
    }
    const page=routes.get(key);
    return {page,href:page.href+suffix,section,route};
  }
  function fromURL(url){
    const page=paths.get(url.pathname.replace(/index\.html$/,''));
    if(!page)return;
    const key=readTopicRoute(page.route).route;
    const view=url.searchParams.get('view'),country=url.searchParams.get('country');
    if(variants[key]?.includes(view))return key.split('/')[0]+'/'+view;
    if(country && ['taxplan/parents','taxplan/cross'].includes(key) && countries.some(c=>c.slug===country))return key+'?country='+country;
    return page.route;
  }
  return {pages,paths,resolveRoute,fromURL};
}
