import { retirementDepot, retirementLink } from './retirement-depot.js?v=7d20c7b0c963';
import { localServices, mountServices, departure } from './journey-tools.js?v=1cec2e88adae';
import { renderGuideFaqs } from './guide-faqs.js?v=8f282ed48331';
import { guideSubject } from './guide-subjects.js?v=51c102827e19';
import { mountTransport } from './transport-map.js?v=02c82aca3792';
import { examGuide, mountExamGuide, professionalExams } from './german-exams.js?v=8181f63140bd';
import { detailTopics, detailHTML, selectedContext, mountContext, guideAddress } from './country-context.js?v=5701063b482f';
import { countries, countrySections, tabsForCountry } from './country-data.js?v=d99b1afd0346';
import { countryPage, countryPages, countryHref, india } from './country-data.js?v=d99b1afd0346';
import { countrySearchMatches, mountCountryTools, quoteForm, renderCountryPage } from './country-guides.js?v=1bfab4e1a7df';
import { comparisonHTML, mountComparison } from './investment-comparison.js?v=1bde7c75ac41';
import { setupSidebar, contentRoute, readTopicRoute, renderTopicNavigation, topicHref, watchTopicLinks } from './topic-navigation.js?v=eebc3be25b62';
import { mountPageFeedback, clearPageFeedback, PAGE_FEEDBACK_KEY } from './page-feedback.js?v=205edaf732fb';
import { mountCampusFinder } from './student-city-apps.js?v=cfecb1f624d2';
import { opportunityGuide, opportunityGuideHTML } from './opportunity-card.js?v=7d740ca4c2ac';
import { appsGuide, appsGuideHTML } from './everyday-apps.js?v=ef0e91816472';
import { yearLink, filingReminder, mountYearGuide, yearGuide, blueCardThresholds } from './year-change.js?v=790abee71100';
import { registrationChecklist } from './topic-pages.js?v=36c8200a2cfd';
import { guideFlow, mountIllustrations } from './illustrations.js?v=bda5255e7126';
import { renderNews, mountNewsFilters, relatedNews, editorialPolicy } from './news-reader.js?v=3eb92a5b17ab';
import { courseCities, courseFinder, mountCourseFinder } from './german-courses.js?v=bdaf19d5d21e';
import { taxAdviserHelp, translatorHelp, rentingSteps } from './practical-guides.js?v=43cc30afd9cf';
import { START_PAGE_KEY, readStartPage, writeStartPage, startPageHash } from './start-page.js?v=1fd85d52cdca';
import { propertyPage, mountPropertyPlanner } from './property-planner.js?v=e5a28fbeaa09';
import { questionHistoryHTML, parseGeneralBackup, MAX_BACKUP_BYTES } from './backup-safety.js?v=99c5fe98af0d';
import { relocationPage, mountRelocation } from './relocation-workbench.js?v=379b131c9a67';
import { healthInsuranceGuide } from './health-insurance-guide.js?v=a8d56622f23a';
import { prepareExpenseWorkspace,workspaceOverview,expenseEditorExtras,workspaceComparison,workspaceRecords,workspacePlanning,workspaceExports,commitExpense,mountExpenseWorkspace } from './expense-workspace.js?v=f950178a60da';
import { spendingLabel } from './expense-workspace-core.js?v=60c32369964c';
import { clearEvidence } from './tax-evidence.js?v=7d5a4951cf0a';
import { applyPageAccents } from './page-accents.js?v=9c3c67f9012e';
import { investmentPage, mountInvestmentPlanner } from './investment-planner.js?v=c3c4f03a1211';
import { portalHome, portalTopics, portalTopicCards, portalTopicPage } from './portal.js?v=f1b3a37ffd8a';
import { taxPlanningPage, mountTaxPlanning, residenceScreenHTML } from './tax-planning.js?v=b13392136a8e';
import { calculateExpenseCore } from './expense-rules.js?v=5c52adf4659d';
import { tariff2026 as taxClassESt2026 } from './tax-rules.js?v=c72c1257fa80';
import { payrollYears, taxClassSocial2026, employeeHealthAnnual } from './financial-core.js?v=344147587f91';
import { extraArticles } from './content.js?v=8fce76c54e9b';
import { moneyCheckItems, moneyCheckPage, moneyCheckProgress, moneyNextSteps, householdEvidence, departureEvidence, moneyEvidencePanel, payslipGuide, healthHouseholdReview } from './money-guidance.js?v=0d484353a0cd';
import { glossary, conceptBridge } from './language-data.js?v=b97967f223d6';
import { feedbackEndpoint, turnstileSiteKey } from './feedback-config.js?v=e95f1804c02e';
import { locationTrialEndpoint } from './location-config.js?v=a4d8404b441d';
import { mountAtlas } from './ask-atlas.js?v=9469c0fa4e30';
import { finbridgeInsightsEndpoint } from './insights-config.js?v=24f7c5d71d75';

import { installNavigation } from './page-navigation.js?v=b5de76be76cc';
import { makeCatalogue } from './page-catalogue.js?v=67d60dd881cc';
const browser=typeof document!=='undefined';
const $=(s)=>document.querySelector(s);
const money=(v)=>new Intl.NumberFormat('de-DE',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(Number(v)||0);
const escapeHTML=(s)=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const storageKey='finbridge-pilot-v1';
let state;
try{state={budget:{income:3500,housing:950,food:350,transport:180,other:400,india:250},expenses:[],questions:[],consent:false,...(browser ? JSON.parse(localStorage.getItem(storageKey)||'{}') : {})}}catch{state={budget:{income:3500,housing:950,food:350,transport:180,other:400,india:250},expenses:[],questions:[],consent:false}}
const save=()=>localStorage.setItem(storageKey,JSON.stringify(state));
const sections=[
['overview','Overview','◧','START HERE'],
['discover','Explore topics','⌕','START HERE'],
['immigration','Residency, PR & citizenship','▣','START HERE'],
['healthcare','Healthcare professionals','✚','START HERE'],
['journeys','Life journeys','◇','START HERE'],
['news','Expat updates','▤','START HERE'],
['salary','Monthly take-home pay','€','WORK & MONEY'],
['moneycheck','Money & paperwork check','☷','WORK & MONEY'],
['taxclasses','Tax classes & salary','€','WORK & MONEY'],
['budget','Budget & goals','◴','WORK & MONEY'],
['tax','Tax return workspace','▤','WORK & MONEY'],
['taxplan','Tax preparation planner','☑','WORK & MONEY'],
['taxguide','What can I claim?','☷','WORK & MONEY'],
['doublehousehold','Double household costs','⌂','WORK & MONEY'],
['invest','Investment planner','↗','WORK & MONEY'],
['propertyplan','Property purchase planner','⌂','WORK & MONEY'],
['everyday','Everyday life in Germany','⌂','LIVING IN GERMANY'],
['healthaccess','Healthcare in Germany','✚','LIVING IN GERMANY'],
['healthcompare','Health insurance comparison','♡','LIVING IN GERMANY'],
['language','Language Bridge','文','LIVING IN GERMANY'],
['cross','Germany ↔ India','⇄','CROSS-BORDER'],
['parentsguide','Parents: tax filing guide','▣','CROSS-BORDER'],
['gold','Gold: Germany ↔ India','◈','CROSS-BORDER'],
['residency','Residency & pension','◎','CROSS-BORDER'],
['location','My location & guidance','◎','RESOURCES & SETTINGS'],
['insights','Did you know?','✦','RESOURCES & SETTINGS'],
['sources','Sources & editorial policy','☑','RESOURCES & SETTINGS'],
['ask','Ask & feedback','?','RESOURCES & SETTINGS'],
['feedback','Suggest a feature','✎','RESOURCES & SETTINGS'],
['privacy','Privacy & data','♙','RESOURCES & SETTINGS'],
['settings','Privacy & backup','⚙','RESOURCES & SETTINGS']
];
const articles=[
appsGuide,
opportunityGuide,
{id:'support',name:'Supporting parents in India',cat:'Cross-border',summary:'Distinguish maintenance support from gifts and collect the right evidence.',overview:'Support paid to financially dependent relatives may qualify for a German tax deduction, subject to eligibility, individual need, country-group adjustments and strict evidence requirements.',checks:['Confirm the recipient is an eligible relative and financially in need.','Check the applicable German tax year and country-group classification.','Keep traceable transfer evidence and statements of the recipient’s income/assets.','Check the payment recipient and method against the year-specific rules.'],caution:'Ordinary gifts are not the same as qualifying maintenance. There is no guaranteed deduction.'},
{id:'gift',name:'Gifts and inheritance from India',cat:'Cross-border',summary:'Understand why tax-free gifts in India may still require German review.',overview:'Receiving funds from family, inherited property or the proceeds of an Indian property sale can involve separate gift/inheritance tax rules, foreign exchange rules, and bank source-of-funds checks.',checks:['Record donor, recipient, relationship and tax residency at the date of transfer.','Keep gift deed, inheritance documents or property-sale records.','Review German gift or inheritance tax obligations independently from income tax.','Check Indian bank and remittance documentation requirements.'],caution:'A payment being exempt in India does not establish the German tax outcome.'},
{id:'accounts',name:'Indian accounts after moving to Germany',cat:'Cross-border',summary:'Understand NRE, NRO, FCNR(B), residency changes and bank documents.',overview:'FEMA banking status and Indian income-tax residence are different tests. When moving abroad for employment or an uncertain period, an existing Indian resident rupee account is generally redesignated as NRO. NRE and FCNR(B) accounts have different permitted credits, currency and repatriation conditions. When returning to India for a long-term stay and changing FEMA status, NRE funds generally require redesignation or eligible RFC treatment; NRO may be redesignated as resident, while FCNR(B) deposits have their own maturity rules. Short visits alone do not automatically change status.',checks:['Determine when your FEMA status changed and inform the bank; update KYC and address.','Ask the bank to redesignate an existing resident savings account to NRO where applicable.','Compare NRE for eligible foreign earnings, NRO for Indian income and permitted transactions, and FCNR(B) for eligible foreign-currency deposits.','Before returning to India, ask the bank how to redesignate NRE/NRO accounts and handle FCNR(B) deposits or an eligible RFC account.','Review Indian and German taxation of bank interest, documentation for repatriation, and relevant reporting.'],caution:'These are RBI-based general rules. Account handling depends on FEMA status, account type and banking conditions; confirm with your bank before making changes.'},
{id:'etf',name:'ETFs and investment savings plans',cat:'Investing',summary:'Learn diversification, risk, fees and German investment taxation.',overview:'An ETF can provide diversified exposure, but returns are not guaranteed. Investment costs, time horizon, diversification, liquidity and applicable taxation all matter.',checks:['Build a cash buffer before investing long-term funds.','Compare index exposure, ongoing fees and broker charges.','Consider German capital income taxation, exemptions and fund-specific tax rules.','For investments held in India, consider foreign reporting and exchange-rate risk.'],caution:'Illustrative returns are not investment forecasts or personalized recommendations.'},
{id:'commute',name:'Commuting and home-office deductions',cat:'German tax',summary:'Distinguish office travel, business trips and home-working days.',overview:'German employment deductions depend on the relevant tax year, one-way commuting distance, qualifying days and employer reimbursements.',checks:['Record office days, one-way distance and transport costs.','Record home-office days and check overlap rules.','Identify employer reimbursements and business trips.','Compare total allowable work-related expenses against the employee allowance.'],caution:'A deductible expense does not reduce tax by its full amount.'},
{id:'residency',name:'Germany and India tax residency',cat:'Cross-border',summary:'Understand residence, stay days, RNOR and treaty questions.',overview:'German tax residence cannot be decided solely by a days counter. India also applies multiple statutory tests and special provisions for certain visitors and returnees.',checks:['Record travel dates and Indian days across multiple years.','Check available homes and habitual abode in Germany.','Review India’s applicable tests, exceptions and RNOR criteria.','If both countries claim residence, seek a treaty-based assessment.'],caution:'The tracker is only a planning aid, not a legally determinative residency test.'},
{"id":"pension","name":"German pension when returning to India","cat":"Cross-border","summary":"Check statutory pension rights, possible refunds, waiting periods and individual DRV advice.","overview":"The Germany–India agreement does not automatically prevent a contribution refund. DRV provides a possible route for some Indian nationals living in India with fewer than 60 months of German contributions, where compulsory insurance has ended, there is no right to voluntary German insurance and at least 24 calendar months have passed since compulsory insurance ended. Indian nationals living in India with at least 60 German contribution months generally have voluntary-insurance rights, which exclude this ordinary pre-retirement refund route. Other residence situations and refund grounds differ.","checks":["Request your Versicherungsverlauf and check German contribution months, gaps, nationality and intended residence.","Ask DRV to assess compulsory and voluntary insurance rights and the waiting period in your individual case.","Compare preserved retirement rights with the consequences of a refund; obtain a written answer before making plans.","Keep statutory, company and professional pension arrangements separate. Their portability and repayment rules differ."],"caution":"Fewer than 60 months alone does not establish eligibility. A refund can affect future pension rights; the worksheet is not a DRV decision.","sources":[["DRV: contribution refunds under the India agreement","https://rvrecht.deutsche-rentenversicherung.de/SharedDocs/rvRecht/02_GRA_EU_SVA/04_Laender/Indien/gra_indien_15_byes.html"]],"reviewed":"12 November 2026","applicability":"Statutory pension and the Germany–India agreement; individual residence and insurance rights matter."},
{id:'salary',name:'German payslip and tax classes',cat:'Work',summary:'Understand net pay, social insurance and tax withholding.',overview:'A German payslip shows gross salary, wage tax, solidarity surcharge where applicable and employee social contributions. Tax classes affect withholding, not necessarily the final annual tax.',checks:['Identify base pay, bonus and employer benefits.','Review insurance and pension deductions.','Check tax class, tax identification status and payroll allowances.','Compare payslips with the annual wage-tax certificate.'],caution:'Net salary examples cannot substitute for payroll calculations.'},
{id:'property',name:'Owning or selling property in India',cat:'Property',summary:'Rental income, sale proceeds, withholding and German reporting.',overview:'Indian property transactions can trigger Indian taxes and documentation, while German tax treatment depends on residence and the treaty. Inherited property also raises succession questions.',checks:['Document ownership, acquisition and inheritance records.','Track rental income, costs and any tax withheld.','For a sale, preserve sale deed, valuations and tax certificates.','Review German declaration and remittance implications.'],caution:'Tax treatment varies by transaction, ownership and the relevant year.'},
{id:'newcomer',name:'First 90 days in Germany',cat:'Starting out',summary:'Bank accounts, tax ID, SCHUFA, health cover and first payslip.',overview:'New arrivals often need to organize registration, health insurance, payroll identifiers, bank access, residence documentation and common mandatory payments.',checks:['Complete address registration and obtain required landlord confirmation.','Check health insurance and tax identification details.','Open a bank account and understand SEPA and direct debit.','Understand your first payslip, SCHUFA and broadcasting-fee obligations.'],caution:'Administrative requirements and deadlines depend on your situation and location.'},
{id:'rsu',name:'RSUs and employee stock plans',cat:'Work',summary:'Track vesting, sales, withholding and work-country allocation.',overview:'Employee share plans can involve employment income when shares vest or are exercised, and separate capital gains on sale. Cross-border workdays may complicate taxation.',checks:['Obtain employer plan statements and award documents.','Record grant, vest, exercise and sale dates with currency conversions.','Identify countries where employment duties were performed.','Review foreign withholding and tax filing in each relevant jurisdiction.'],caution:'Cross-border equity compensation warrants specialist review.'},
{id:'scams',name:'Scams and financial sales pitches',cat:'Protection',summary:'Recognize fake tax refunds, investment scams and commission incentives.',overview:'Newcomers may face fake tax messages, fraudulent housing offers, high-fee insurance contracts and misleading investment pitches.',checks:['Verify senders through official websites, never links in unexpected messages.','Ask whether an adviser is paid by commission or an explicit fee.','Compare cancellation terms, product costs and downside risks.','Use BaFin, Verbraucherzentrale and official complaint channels.'],caution:'Do not send identity or banking details based on unsolicited messages.'}
];
articles.push(...extraArticles);
const sourceLinks=[['German Income Tax Act','https://www.gesetze-im-internet.de/estg/'],['ELSTER','https://www.elster.de/'],['Federal Ministry of Finance','https://www.bundesfinanzministerium.de/'],['German Pension Insurance','https://www.deutsche-rentenversicherung.de/'],['Indian Income Tax Department','https://www.incometax.gov.in/'],['Reserve Bank of India','https://www.rbi.org.in/'],['SEBI','https://www.sebi.gov.in/'],['BaFin','https://www.bafin.de/'],["German Bundestag · legislation and votes", "https://www.bundestag.de/"],["Federal Law Gazette · published laws", "https://www.recht.bund.de/"],["Make it in Germany · visa and residence", "https://www.make-it-in-germany.com/en/"],["Federal Employment Agency · jobs and labour market", "https://www.arbeitsagentur.de/"],["Recognition in Germany · foreign qualifications", "https://www.anerkennung-in-deutschland.de/html/en/index.php"],["Federal Ministry of Health", "https://www.bundesgesundheitsministerium.de/"],["Federal Network Agency · energy consumer information", "https://www.bundesnetzagentur.de/DE/Vportal/Energie/start.html"],["Federal Motor Transport Authority", "https://www.kba.de/"]];
const title=(k,h,d)=>'<div class="eyebrow page-kicker">'+escapeHTML(k)+'</div><h1 class="h1">'+escapeHTML(h)+'</h1><p class="lead">'+escapeHTML(d)+'</p>';

const fbIconShapes={
apps:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
car:'<path d="M3 16v-5l3-7h12l3 7v5H3zm0-6h18M5 16v3h2v-3m10 0v3h2v-3M6 13h2m8 0h2"/>',
transfer:'<path d="M3 7h18l-4-4M21 17H3l4 4"/>',
home:'<path d="m3 10 9-7 9 7v10H3zM9 20v-7h6v7"/>',
news:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
search:'<circle cx="10" cy="10" r="7"/><path d="m16 16 5 5"/>',
language:'<path d="M3 5h12M9 3v2M5 9c2 5 5 7 9 9M13 9c-1 4-4 7-8 9M14 21l4-11 4 11m-6-4h4"/>',
receipt:'<path d="M5 3h14v18l-3-2-4 2-4-2-3 2zM8 8h8M8 12h8M8 16h5"/>',
wallet:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M15 15h3"/>',
chart:'<path d="M3 20h18M5 17l5-6 4 3 6-9M16 5h4v4"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
coins:'<circle cx="9" cy="10" r="6"/><path d="M15 7a6 6 0 1 1-9 9M9 7v6"/>',
family:'<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20v-2a6 6 0 0 1 12 0v2M14 16a5 5 0 0 1 8 4"/>',
calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/>',
suitcase:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M9 7V4h6v3M3 13h18"/>',
plane:'<path d="m21 3-6 18-4-8-8-4zM11 13 21 3"/>',
bulb:'<path d="M9 18h6M10 21h4M8 15a7 7 0 1 1 8 0l-1 3H9z"/>',
message:'<path d="M4 4h16v13H9l-5 4zM8 9h8M8 13h5"/>',
shield:'<path d="m12 2 9 4v6c0 5-4 9-9 10-5-1-9-5-9-10V6zM8 12l3 3 5-6"/>',
settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
train:'<rect x="5" y="2" width="14" height="17" rx="4"/><path d="M5 10h14M9 19l-3 3M15 19l3 3M8 15h1M15 15h1"/>',
laptop:'<rect x="5" y="3" width="14" height="13" rx="1"/><path d="M2 20h20l-2-4H4z"/>',
monitor:'<rect x="3" y="3" width="18" height="14" rx="2"/><path d="M12 17v4M8 21h8"/>',
book:'<path d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1zM12 5v15"/>',
folder:'<path d="M3 6h7l2 3h9v11H3z"/>',
checklist:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8 9 2 2 4-4M8 16h8"/>',
bank:'<path d="m2 9 10-6 10 6zM4 21h16M6 10v8M12 10v8M18 10v8"/>',
wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 13a10 10 0 0 1 14 0M9 17a5 5 0 0 1 6 0"/><circle cx="12" cy="21" r="1"/>',
heart:'<path d="M20 5a5 5 0 0 0-8 1 5 5 0 0 0-8-1c-3 4 0 8 8 15 8-7 11-11 8-15z"/>',
file:'<path d="M6 2h8l5 5v15H6zM14 2v6h5M9 13h7M9 17h7"/>',
building:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M10 21v-5h4v5"/>',
key:'<circle cx="8" cy="9" r="5"/><path d="m12 13 9 9m-4-4 2-2"/>',
arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>'
};
function fbIcon(name,cls=''){return '<svg class="fb-icon '+cls+'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(fbIconShapes[name]||fbIconShapes.file)+'</svg>'}
const fbNavIcons={overview:'home',location:'globe',news:'news',discover:'search',language:'language',tax:'receipt',taxguide:'checklist',taxclasses:'family',salary:'wallet',moneycheck:'checklist',healthcompare:'heart',healthaccess:'heart',everyday:'home',doublehousehold:'home',budget:'wallet',invest:'chart',propertyplan:'home',cross:'globe',gold:'coins',parentsguide:'family',residency:'calendar',immigration:'shield',healthcare:'heart',journeys:'suitcase',insights:'bulb',ask:'message',feedback:'message',sources:'book',privacy:'shield',settings:'settings'};
const fbTaxIcons={'Commuting':['train','Travel to work','Office days and distance'],'Home office':['laptop','Home office','Eligible work-from-home days'],'Work equipment':['monitor','Work equipment','Laptop, monitor and tools'],'Professional education':['book','Training & learning','Courses, exams and books'],'Business travel':['suitcase','Business travel','Work trips and transport'],'Insurance':['shield','Insurance','Qualifying contributions'],'Support to family':['family','Family support','Payments and required proof'],'Other':['folder','Other expenses','Additional costs to review']};
const fbNewcomerIcons={housing:'home',confirmation:'file',anmeldung:'building',bank:'bank',sim:'wifi',internet:'wifi',transport:'train',insurance:'shield',residence:'file',broadcast:'news',electric:'bulb',taxid:'receipt',budget:'wallet',workcontract:'file',payslip:'receipt',bluecard:'shield',jobticket:'train',movejob:'suitcase',worktax:'receipt',enroll:'book',studenthealth:'heart',blocked:'bank',semesterticket:'train',studentpermit:'file',uniaccess:'book',studentwork:'wallet',studenthousing:'home',familypermit:'family',familyinsurance:'shield',childcare:'family',familybenefits:'wallet',familytax:'receipt'};
const fbReturnIcons={decision:'globe',employment:'file',housing:'home',utilities:'bulb',internet:'wifi',transport:'train',insurance:'shield',broadcast:'news',bank:'bank',documents:'folder',shipping:'suitcase',mail:'message',abmeldung:'building',handover:'key',lastsalary:'receipt',residencetitle:'file',flight:'plane',indiabank:'bank',indiatax:'receipt',germantax:'receipt',investments:'chart',pension:'wallet',healthindia:'heart',foreignassets:'globe',security:'shield',employergoodbye:'file',drvstatus:'calendar',prstatus:'shield',university:'book',studentinsurance:'heart',studentloans:'bank'};
function fbSteps(items,prefix,icons){return '<div class="fb-steps">'+items.map(([id,name,description])=>'<label class="fb-step"><input type="checkbox" data-'+prefix+'-task="'+id+'" '+(state[prefix+':'+id]?'checked':'')+'/><span class="fb-step-icon">'+fbIcon(icons[id]||'checklist')+'</span><span class="fb-step-copy"><b>'+escapeHTML(name)+'</b><small>'+escapeHTML(description)+'</small></span></label>').join('')+'</div>'}

function nav(){
 const item=(route,label,icon)=>'<a class="navitem" href="#'+escapeHTML(route)+'"><span class="sym">'+fbIcon(icon)+'</span><span class="fb-nav-text">'+escapeHTML(label)+'</span></a>';
 const branch=(id,route,label,icon)=>'<div class="fb-page-branch" data-section="'+id+'"><div class="fb-page-row">'+
   item(route,label,icon)+'<button type="button" class="fb-branch-toggle" aria-label="Toggle '+escapeHTML(label)+' pages" aria-controls="pages-'+id+'" aria-expanded="false"><span aria-hidden="true">›</span></button></div>'+
   '<ul id="pages-'+id+'" aria-label="'+escapeHTML(label)+' pages" hidden></ul></div>';
 const topics=portalTopics.map(t=>branch(t.id,'topic/'+t.id,t.label,t.icon)).join('');
 const utilities=sections.filter(row=>row[3]==='RESOURCES & SETTINGS').map(([route,label])=>item(route,label,fbNavIcons[route])).join('');
 $('#navigation').innerHTML=item('overview','Home','home')+topics+branch('news','news','Expat updates','news')+item('discover','Explore all pages','search')+'<details><summary class="navitem">Resources &amp; settings</summary>'+utilities+item('directory','Full site directory','file')+'</details>';
 setupSidebar($('#navigation'));
}
function cards(list){return '<div class="grid">'+list.map(a=>'<a href="#guide/'+a.id+'" class="card link"><span class="icon">'+fbIcon(guideSubject(a.id)?.icon||'book')+'</span><div class="tag">'+escapeHTML(guideSubject(a.id)?.label||a.cat)+'</div><h3>'+escapeHTML(a.name)+'</h3><p>'+escapeHTML(a.summary)+'</p><span class="arrow">Read guide →</span></a>').join('')+'</div>'}

const normalizeTerm = v => String(v||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ß/g,'ss').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const looseTerm = v => normalizeTerm(v).replace(/\s/g,'');
function stringDistance(a,b){if(a===b)return 0;if(!a||!b)return Math.max(a.length,b.length);let prev=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const next=[i];for(let j=1;j<=b.length;j++)next[j]=Math.min(next[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));prev=next;}return prev[b.length]}
function glossaryResults(query,limit=20){
const q=looseTerm(query);if(!q)return glossary.slice(0,limit);
return glossary.map(x=>{const keys=[x.de,x.en,x.aliases].map(looseTerm);const direct=keys.some(t=>t.includes(q));const distance=keys.reduce((n,t)=>Math.min(n,stringDistance(q,t)),99);return {x,score:direct?100-distance:distance<=Math.max(2,Math.floor(q.length*.25))?35-distance:0}}).filter(v=>v.score>0).sort((a,b)=>b.score-a.score).slice(0,limit).map(v=>v.x);
}
function glossaryCard(t){
return '<a href="#term/'+encodeURIComponent(t.de)+'" class="card link" style="padding:18px"><div class="tag">'+escapeHTML(t.de)+'</div><h3 style="margin:9px 0">'+escapeHTML(t.en)+'</h3><p>'+escapeHTML(t.meaning)+'</p><span class="arrow">Explain this term →</span></a>';
}
function glossaryMatches(q){
const found=glossaryResults(q,10);if(!found.length)return '<p class="muted">No close glossary match yet. You can suggest a missing term.</p><a class="button secondary" href="#feedback">Suggest this term →</a>';
return '<div class="grid two">'+found.map(glossaryCard).join('')+'</div>';
}
function languagePage(part){
if(part==='exams')return title('LIVING IN GERMANY / LANGUAGE','German exams and test centres','Find a language certificate, citizenship test or healthcare exam.')+examGuide;
if(part==='courses')return title('LIVING IN GERMANY / LANGUAGE','German courses','Choose a city for classroom courses or compare online options.')+
'<p><a class="biglink" href="/guides/german-english-financial-glossary/">Look up a German term or understand a letter →</a></p>'+courseFinder();
return title('DEUTSCH ↔ ENGLISH','Understand German financial language','Search in German or English. Each entry explains the term and what to do next.')+
'<div class="card" id="languageGlossary"><h2>German–English glossary</h2><p>These entries explain common terms. The meaning of an individual notice depends on its wording, the tax year and your circumstances.</p><form id="languageSearchForm" class="language-search"><label class="field" style="flex:1">Search terms in German or English<input id="languageQuery" name="query" placeholder="Try: Unterhaltserklärung, Werbungskosten, tax assessment" maxlength="160" autocomplete="off"></label><button class="button" type="submit">Find explanation →</button></form><div id="languageResults" style="margin-top:19px">'+glossaryMatches('')+'</div></div>'+
'<p><a class="biglink" href="/guides/german-courses/">Find a German course</a> · <a class="biglink" href="#language/exams">German exams and test centres</a></p>'+
'<div class="sectionhead"><h2 id="languageConcepts">Financial terms by country</h2></div><div class="grid two">'+conceptBridge.map(([india,germany,note])=>'<div class="card" style="padding:20px"><div class="tag">INDIA</div><h3 style="margin:8px 0">'+escapeHTML(india)+'</h3><div class="tag" style="margin:10px 0">GERMANY</div><b>'+escapeHTML(germany)+'</b><p style="margin:10px 0 0">'+escapeHTML(note)+'</p></div>').join('')+'</div>'+
'<div class="sectionhead"><h2 id="languageLetters">Explain a German letter</h2></div><div class="card"><p>Paste a short sentence from an official letter. AtlasEveryday recognizes a few common administrative phrases and explains them in plain English. <b>This is not a general AI translator.</b></p><div class="note">Protect your privacy: remove your name, tax ID, address, reference numbers and any financial or health details before pasting. This tool processes the text in your browser only.</div><form id="letterExplainForm"><label class="field">German sentence<textarea name="letter" rows="4" maxlength="1600" required placeholder="Bitte reichen Sie die entsprechenden Nachweise innerhalb eines Monats ein."></textarea></label><button type="submit" class="button" style="margin-top:14px">Explain sentence</button></form><div class="result" id="letterExplanation" aria-live="polite">Enter a short German sentence to see whether a reviewed phrase matches.</div></div>'+
'<div class="sectionhead"><h2>What comes next?</h2></div><div class="card"><p>Scan a longer letter, check possible deadlines and prepare a German reply. You can also send redacted text for an AI explanation.</p><button id="openAtlasLetters" type="button" class="button secondary">Open Ask Atlas letters →</button> <a href="#feedback" class="biglink">Request another German term →</a></div>';
}
function termPage(token){
const t=glossary.find(x=>x.de===token)||glossaryResults(token,1)[0];
if(!t)return title('LANGUAGE BRIDGE','Term not found','Try searching for another term.')+'<a class="button" href="#language">Search glossary →</a>';
const target=t.link.startsWith('guide/')?'#'+t.link:'#'+t.link;
return title('GERMAN TERM',t.de,t.en)+'<a href="#language" class="biglink">← German–English glossary</a>'+
'<div class="card guidebody"><h2>What does it mean?</h2><p>'+escapeHTML(t.meaning)+'</p><h2>Auf Deutsch — einfach erklärt</h2><p lang="de">'+escapeHTML(t.deMeaning)+'</p><h2>What should you do?</h2><p>'+escapeHTML(t.action)+'</p><a class="button" href="'+escapeHTML(target)+'">Open related AtlasEveryday guide →</a></div>';
}
const letterPhrases=[
{pattern:/nachweis|beleg(e|en)?/i,translation:'Supporting evidence or documents are being requested.',meaning:'Check exactly which documents are requested and how to submit them. Keep a copy of your submission.',route:'#taxguide'},
{pattern:/innerhalb\s+eines\s+monats|innerhalb\s+von\s+einem\s+monat/i,translation:'Within one month.',meaning:'A deadline may apply. Check the date the notice was received and the instructions; do not assume all one-month periods are calculated identically.',route:'#taxguide'},
{pattern:/steuerbescheid/i,translation:'Income-tax assessment notice.',meaning:'Review calculated tax, deductions, refund or payment and any appeal instructions.',route:'#term/Steuerbescheid'},
{pattern:/einspruch/i,translation:'Formal objection.',meaning:'The notice may discuss your right to object. Check the exact deadline and acceptable submission method.',route:'#term/Einspruch'},
{pattern:/zahlung(saufforderung)?|überweisen/i,translation:'A payment or transfer is mentioned.',meaning:'Verify the sender and payment instruction independently before paying. Beware of fake tax notices.',route:'#guide/scams'},
{pattern:/fristverlängerung|frist/i,translation:'A deadline or time limit is mentioned.',meaning:'Identify the precise date and possible consequences of missing it.',route:'#taxguide'},
{pattern:/unterhaltserklärung|unterhalt/i,translation:'A declaration or proof of maintenance support may be mentioned.',meaning:'Review eligibility, parent declarations and bank evidence.',route:'#parentsguide'},
{pattern:/rentenversicherung|versicherungsverlauf|kontenklärung/i,translation:'German pension insurance or record clarification is mentioned.',meaning:'Check which contribution periods or confirmations are requested.',route:'#guide/pension'},
{pattern:/lohnsteuerbescheinigung/i,translation:'Annual wage-tax certificate.',meaning:'Your employer issues this document. Check it against your tax return data.',route:'#term/Lohnsteuerbescheinigung'}
];
function explainLetter(text){
const hits=letterPhrases.filter(x=>x.pattern.test(text));
if(!hits.length)return '<b>Not yet recognized.</b><p>AtlasEveryday cannot safely translate this sentence with its current local phrase library. Use an official translation or qualified adviser if the letter involves a deadline or legal action.</p><a class="button secondary" href="#feedback">Request a phrase explanation →</a>';
const urgent=/innerhalb|frist|spätestens|bis\s+zum|aufforderung|zahlung/i.test(text);
return '<div class="tag">MATCHED PHRASES — NOT A COMPLETE TRANSLATION</div>'+hits.slice(0,4).map(x=>'<div style="margin-top:13px"><b>'+escapeHTML(x.translation)+'</b><p class="muted">'+escapeHTML(x.meaning)+'</p><a href="'+x.route+'" class="biglink">Related guide →</a></div>').join('')+(urgent?'<div class="note">This sentence may concern a deadline or payment. Review the entire official notice; a keyword match cannot determine a legally binding deadline.</div>':'');
}
const insightCards=[
{kind:'TAX SAVING',title:'Your Nebenkostenabrechnung may contain tax-reducing services.',desc:'Caretaker, cleaning and certain labour costs can qualify under specific conditions. Keep the annual service-charge statement.',route:'#guide/household'},
{kind:'CROSS-BORDER',title:'Still using a regular Indian savings account after moving abroad?',desc:'NRI/FEMA status can change which accounts and KYC arrangements are appropriate.',route:'#guide/accounts'},
{kind:'FORMS',title:'Supporting parents in India? Prepare an Unterhaltserklärung.',desc:'An Anlage Unterhalt entry generally needs traceable transfers and evidence about the supported person’s finances.',route:'#parentsguide'},
{kind:'RETIREMENT',title:'Do your German pension records have missing periods?',desc:'Request and review your Versicherungsverlauf. Record clarification may be useful.',route:'#guide/pension'},
{kind:'TAX SAVING',title:'Work equipment and professional training can matter at tax time.',desc:'Check work-use percentages, invoices and employer reimbursements before claiming.',route:'#guide/equipment'},
{kind:'INVESTMENTS',title:'Foreign bank interest may matter even when exempt in India.',desc:'German residents may have to review Indian NRE/NRO interest and other foreign earnings.',route:'#guide/indianinterest'},
{kind:'CROSS-BORDER',title:'Receiving an inheritance or gift from India?',desc:'German gift or inheritance tax and bank documentation may apply even if the funds were transferred from abroad.',route:'#guide/gift'},
{kind:'TRAVEL',title:'Buying gold in Germany and taking it to India?',desc:'VAT, customs declarations and Indian jewellery versus bullion rules are different tests.',route:'#gold'},
{kind:'WORK',title:'A second home near work might have tax implications.',desc:'Review the strict requirements for double-household deductions.',route:'#guide/moving'},
{kind:'PROTECTION',title:'Unexpected tax-refund email? Check the sender independently.',desc:'Fake Finanzamt and ELSTER messages can request personal and bank data.',route:'#guide/fraud'},
{kind:'FINANCE',title:'Are investment fees silently reducing your long-term results?',desc:'Compare ongoing fund fees, provider charges and costs before selecting a savings plan.',route:'#guide/fees'},
{kind:'LEAVING GERMANY',title:'Moving back to India? Do not forget your German pension.',desc:'Review pension entitlement, account changes and tax residency before departure.',route:'#guide/returnindia'}
];
function insightsPage(){
const selected=state.dismissedInsights||[];
const cards=insightCards.map((x,i)=>({...x,i})).filter(x=>!selected.includes(x.i));
const saved=state.savedInsights||[];
return title('DISCOVER OPPORTUNITIES','Did you know?','Practical tax, investment and Germany–India questions worth checking. Save helpful insights, or hide topics that are not relevant to you.')+
'<div class="row" style="justify-content:flex-start;margin-bottom:16px"><button id="resetInsights" class="button secondary" type="button">Show all topics</button><span class="pill">'+cards.length+' visible topics</span></div>'+
'<div class="grid">'+(cards.length?cards.map(x=>'<div class="card insight-card"><div class="tag">'+escapeHTML(x.kind)+'</div><h3 style="margin-top:12px">'+escapeHTML(x.title)+'</h3><p>'+escapeHTML(x.desc)+'</p><a class="button secondary" href="'+x.route+'">Read guide →</a><div class="insight-actions"><button type="button" data-saveinsight="'+x.i+'">'+(saved.includes(x.i)?'★ Saved':'☆ Save')+'</button><button type="button" data-dismissinsight="'+x.i+'">Dismiss</button></div></div>').join(''):'<div class="card"><h3>All topics hidden</h3><p>You can restore them using the button above.</p></div>')+'</div>'+
'<div class="sectionhead"><h2>Saved for later</h2></div><div class="card">'+(saved.length?saved.map(i=>{const x=insightCards[i];return x?'<div class="listrow"><a href="'+x.route+'">'+escapeHTML(x.title)+' →</a><button class="quiet" data-unsaveinsight="'+i+'">Remove</button></div>':''}).join(''):'<p class="muted">No saved insights yet.</p>')+'</div><div class="note">These are curated educational prompts, not automatically verified real-time alerts. For current laws or deadlines, check the applicable official source.</div>';
}


const expatNews=[
  {
    "id": "january-2027-health-fund-rate-changes",
    "category": "Insurance",
    "status": "In effect",
    "effective": "1 January 2027",
    "title": "Check your January payslip against the 2027 health insurance rates",
    "summary": "The 1 January GKV directory lists 89 funds with an additional contribution rate. BKK firmus now charges 2.48%, up from 2.18%. KNAPPSCHAFT falls from 4.30% to 3.50%.",
    "detail": "For an employee on €4,000 a month fully subject to statutory contributions, the BKK firmus change adds €6 to the monthly employee share. The KNAPPSCHAFT change reduces it by €16. Both examples assume an equal employer split, before tax effects. Care insurance is separate.",
    "who": "Employees and households comparing statutory health insurers before their January payslip.",
    "action": "Find your Krankenkasse in the comparison tool. Compare the Zusatzbeitrag with your January payslip or insurer notice. If your insurer merged, search for its old name to compare both years.",
    "url": "https://www.gkv-spitzenverband.de/krankenkassenliste.pdf",
    "sourceName": "GKV-Spitzenverband · Statutory health insurance directory",
    "sourcePublished": "2027-01-01",
    "route": "#healthcompare",
    "moreSources": [
      {
        "url": "https://www.bahn-bkk.de/die-bahn-bkk/presse/pressemitteilung-10-12-2026.html",
        "label": "BAHN-BKK",
        "lang": "de"
      },
      {
        "url": "https://www.big-direkt.de/de/verwaltungsrat-beschliesst-big-direkt-gesund-senkt-zusatzbeitrag-auf-339-prozent",
        "label": "BIG direkt gesund",
        "lang": "de"
      },
      {
        "url": "https://www.pronovabkk.de/fuer-firmen/wissen-zur-sozialversicherung/beitrags-und-rechengroessen/",
        "label": "Pronova BKK",
        "lang": "de"
      },
      {
        "url": "https://www.kkh.de/presse/pressemeldungen/beitrag2027",
        "label": "KKH",
        "lang": "de"
      },
      {
        "url": "https://www.ikk-suedwest.de/2026/12/ikk-suedwest-baut-zusatzleistungen-2027-aus/",
        "label": "IKK Südwest",
        "lang": "de"
      }
    ],
    "sourceLanguage": "de",
    "published": "2026-12-30",
    "publishedAt": "2026-12-30T18:32:53.809Z",
    "verified": "2027-01-01",
    "updatedAt": "2027-01-01T21:41:09.867Z"
  },
  {
    "id": "fuel-price-ceilings",
    "category": "Transport",
    "status": "Discount ended · caps follow",
    "effective": "1 January 2027 · first price caps on 6 January",
    "title": "Petrol and diesel prices jump as Germany’s fuel discount ends",
    "summary": "ADAC recorded a rise of nearly 17 cents per litre on New Year’s morning compared with the previous evening. At 08:15 the national averages were €2.053 for Super E10 and €2.256 for diesel.",
    "detail": "Those figures are a snapshot. Prices moved again during the day. The temporary fuel tax discount and the restriction on price increases outside noon ended at the turn of the year. The first national price ceilings apply on 6 January.",
    "who": "Drivers comparing petrol and diesel prices in Germany.",
    "action": "Compare nearby stations before filling up. A difference of 17 cents per litre amounts to €8.50 on 50 litres.",
    "url": "https://www.bundesregierung.de/breg-de/bundesregierung/bundeskanzleramt/stromsteuer-spritpreisdeckel-2461514",
    "sourceName": "Federal Government",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-18",
    "route": "#everyday",
    "published": "2026-12-04",
    "publishedAt": "2026-12-04T18:02:43Z",
    "verified": "2027-01-01",
    "updatedAt": "2027-01-01T21:41:09.867Z",
    "moreSources": [
      {
        "url": "https://www.bundesregierung.de/breg-de/aktuelles/bundeskabinett-ergebnisse-2466770",
        "label": "Federal Government · 16 December cabinet meeting",
        "lang": "de"
      },
      {
        "url": "https://www.bundestag.de/dokumente/textarchiv/2026/kw50-de-kassenaufzeichnungen-1243526",
        "label": "German Bundestag",
        "lang": "de"
      },
      {
        "url": "https://www.adac.de/verkehr/tanken-kraftstoff-antrieb/benzin-und-diesel/spritpreisdeckel/",
        "label": "ADAC · proposed start dates and fuels covered",
        "lang": "de"
      },
      {
        "url": "https://www.tagesschau.de/wirtschaft/benzin-preise-tankrabatt-ende-100.html",
        "label": "Tagesschau · ADAC figures on 1 January",
        "lang": "de"
      }
    ]
  },
  {
    "id": "bluecard2026",
    "category": "Immigration",
    "status": "In effect",
    "effective": "From 1 January 2027",
    "title": "EU Blue Card salary thresholds rise for 2027",
    "summary": "The standard gross salary threshold is €53,100 a year (€4,425 a month). Eligible applicants can qualify at €48,108.60 a year (€4,009.05 a month).",
    "who": "Prospective Blue Card applicants and skilled workers",
    "action": "Compare your gross offer with the right threshold. Check your qualifications, job duties and the minimum six-month employment period with the immigration authority.",
    "url": "https://www.make-it-in-germany.com/en/visa-recognition/visa-types/eu-blue-card",
    "route": "#journey/newcomer",
    "sourceName": "Make it in Germany · EU Blue Card",
    "sourceLanguage": "en",
    "detail": "The lower threshold can apply to shortage occupations, recent graduates and certain experienced IT specialists, subject to the applicable requirements and Federal Employment Agency approval. The previous 2026 thresholds were €50,700 and €45,934.20.",
    "published": "2026-11-06",
    "verified": "2027-01-01",
    "updatedAt": "2027-01-01T21:41:09.867Z",
    "moreSources": [
      {
        "url": "https://service.berlin.de/dienstleistung/324659/en/",
        "label": "Berlin immigration authority · Salary and eligibility rules",
        "lang": "en"
      }
    ]
  },
  {
    "id": "jobcenter-electronic-sick-notes-2027",
    "category": "Everyday life",
    "status": "In effect",
    "effective": "1 January 2027 · online reporting from 4 January",
    "title": "Jobcenter sick notes go digital, but you still need to report illness",
    "summary": "If you receive Grundsicherungsgeld and have statutory health insurance, the Jobcenter can normally retrieve your electronic sick note (eAU) directly from your insurer.",
    "detail": "Tell the Jobcenter immediately and have a doctor confirm your inability to work. From 4 January, the Federal Employment Agency also offers online reporting via its portal or the Jobcenter app. Do not wait until then to report an illness.",
    "who": "People receiving Grundsicherungsgeld through a Jobcenter.",
    "action": "Check whether you need paper proof. Exceptions include private insurance, a sick child, certificates issued abroad and certain rehabilitation or self-paid treatments.",
    "url": "https://www.arbeitsagentur.de/vor-ort/mannheim/presse/2026-46-elektronische-krankschreibung-ab-januar-2027-auch-fur-beziehende-von-grundsicherungsgeld",
    "sourceName": "Federal Employment Agency · Reporting illness",
    "sourcePublished": "2026-12-21",
    "route": "#healthaccess",
    "published": "2027-01-01",
    "publishedAt": "2027-01-01T21:41:09.867Z",
    "verified": "2027-01-01",
    "sourceLanguage": "de"
  },
  {
    "id": "wallet2027",
    "category": "Everyday life",
    "status": "Launch scheduled",
    "effective": "Launch scheduled for 2 January 2027",
    "title": "Germany’s d-you wallet is scheduled for 2 January",
    "summary": "Germany’s digital ministry says the free, voluntary d-you wallet is scheduled to become available to citizens and residents on 2 January 2027.",
    "who": "Residents who want to use digital identification in Germany.",
    "action": "Check the digital ministry’s official information before downloading. Confirm that your intended service accepts the wallet and keep your physical documents available.",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/digitale-brieftasche-2431500",
    "route": "#everyday",
    "sourceName": "Federal government · d-you wallet",
    "sourceLanguage": "de",
    "detail": "The digital ID uses the online ID function (eID) of a German identity card or electronic residence permit. The services that accept it will vary.",
    "published": "2026-11-24",
    "verified": "2027-01-01",
    "sourcePublished": "2026-11-20",
    "moreSources": [
      {
        "url": "https://bmds.bund.de/aktuelles/aktuelle-meldungen/detail/meldung-eudi-wallet",
        "label": "Federal Ministry for Digital Transformation · EU digital identity wallet",
        "lang": "de"
      },
      {
        "url": "https://bmds.bund.de/en/themen/digitaler-staat/digitale-identitaeten/eudi-wallet",
        "label": "Digital ministry · d-you and electronic residence permits",
        "lang": "en"
      }
    ],
    "updatedAt": "2027-01-01T21:41:09.867Z"
  },
  {
    "id": "care-insurance-2027",
    "category": "Insurance",
    "route": "#salary",
    "status": "In effect",
    "effective": "From 1 January 2027",
    "title": "Care insurance reform takes effect for employees and families",
    "summary": "The surcharge for members subject to the childless rate rises from 0.6 to 0.9 percentage points. At €4,000 in monthly contributory pay, that is €12 more per month before tax effects.",
    "detail": "For care grades 2 to 5, the relief allowance (Entlastungsbetrag) is now €393 per quarter. People newly assessed at grade 1 from 2027 no longer receive this allowance. Transitional rules apply to existing grade 1 cases.",
    "who": "Employees checking care deductions and families arranging care at home.",
    "action": "Check the Pflegeversicherung line and parent status on your payslip. If you arrange care, ask your Pflegekasse which costs qualify before booking support.",
    "url": "https://www.bundesgesundheitsministerium.de/service/gesetze-und-verordnungen/guv-21-lp/pnog",
    "sourceName": "Federal Ministry of Health",
    "sourceLanguage": "de",
    "published": "2026-12-18",
    "publishedAt": "2026-12-18T21:33:55.216Z",
    "verified": "2027-01-01",
    "moreSources": [
      {
        "url": "https://www.tagesschau.de/inland/innenpolitik/bundesrat-pflege-organspende-zuckersteuer-100.html",
        "label": "Tagesschau · Bundesrat decisions",
        "lang": "de"
      },
      {
        "url": "https://www.dihk.de/de/serviceportal/fuer-gewerbetreibende-unternehmer/recht-regeln-und-sicherheit/pflegeneuordnungsgesetz-fuer-wen-die-pflegebeitraege-2027-steigen-sollen-194632",
        "label": "DIHK",
        "lang": "de"
      },
      {
        "url": "https://www.bundesregierung.de/breg-de/service/fragen-und-antworten/pflegeneuordnungsgesetz-2454862",
        "label": "Federal government · Care reform from January",
        "lang": "de"
      }
    ],
    "updatedAt": "2027-01-01T21:41:09.867Z"
  },
  {
    "id": "health-insurance-mergers-january-2027",
    "category": "Insurance",
    "status": "In effect",
    "effective": "1 January 2027",
    "title": "BKK Pfalz and BKK Rieker members have new insurer names",
    "summary": "BKK Pfalz has joined mkk – meine krankenkasse. BKK Rieker.RICOSTA.Weisser has joined BKK firmus.",
    "detail": "The January additional contribution is 3.50% at mkk and 2.48% at BKK firmus. These percentages are the Zusatzbeitrag, not the full health insurance rate.",
    "who": "Members of the two former funds and anyone updating payroll details.",
    "action": "Check your insurer letter and January payroll entry. In the Atlas comparison, select the old fund name to compare December with its successor’s January rate.",
    "route": "#healthcompare",
    "url": "https://www.gkv-spitzenverband.de/krankenkassenliste.pdf",
    "sourceName": "GKV-Spitzenverband · January rates",
    "sourcePublished": "2027-01-01",
    "moreSources": [
      {
        "url": "https://www.bkkpfalz.de/unternehmen/presse/bkk-pfalz-und-mkk-meine-krankenkasse-fusionieren",
        "label": "BKK Pfalz · Merger with mkk",
        "lang": "de"
      },
      {
        "url": "https://www.bundesamtsozialesicherung.de/fileadmin/redaktion/Krankenversicherung/20261204Vereinigungen_Liste.pdf",
        "label": "Federal Office for Social Security · Approved mergers",
        "lang": "de"
      }
    ],
    "published": "2027-01-01",
    "publishedAt": "2027-01-01T21:41:09.867Z",
    "verified": "2027-01-01",
    "sourceLanguage": "de"
  },
  {
    "id": "ticket2027",
    "category": "Transport",
    "status": "In effect",
    "effective": "1 January 2027",
    "title": "Deutschlandticket now costs €66.80 a month",
    "summary": "The standard Deutschlandticket fare rose from €63 to €66.80 a month on 1 January 2027.",
    "who": "Commuters, students and local-transport subscribers",
    "action": "Check that your January ticket is active before travelling. If your subscription ended, check your provider’s current purchase options before ordering a replacement.",
    "url": "https://www.bundesregierung.de/breg-de/service/fragen-und-anworten/deutschlandticket-2134074",
    "route": "#journey/newcomer",
    "sourceName": "Federal government · Deutschlandticket questions and answers",
    "sourceLanguage": "de",
    "detail": "Twelve months at the standard rate come to €801.60 in 2027, compared with €756 in 2026. A university or employer subsidy can reduce your own cost.",
    "published": "2026-11-06",
    "verified": "2027-01-01",
    "updatedAt": "2027-01-01T21:41:09.867Z"
  },
  {
    "id": "new-year-return-traffic-january-2027",
    "category": "Transport",
    "status": "Travel forecast",
    "effective": "2–3 January 2027",
    "expiresAfter": "2027-01-03",
    "title": "ADAC expects heavier return traffic on 2 and 3 January",
    "summary": "Motorways are expected to be quieter on New Year’s Eve and New Year’s Day. ADAC forecasts more congestion as holidaymakers head home over the weekend.",
    "detail": "Allow extra time from late morning through early evening, especially when returning from winter destinations in the Alps. Conditions can change during the day.",
    "who": "Drivers planning weekend motorway journeys, airport connections or cross-border trips.",
    "action": "Check live traffic and weather before departure. Leave extra time if you have a fixed connection.",
    "url": "https://presse.adac.de/meldungen/adac-ev/verkehr/adac-stauprognose-zum-jahreswechsel.html",
    "sourceName": "ADAC · holiday traffic forecast",
    "sourcePublished": "2026-12-28",
    "route": "#guide/everyday-apps",
    "sourceLanguage": "de",
    "published": "2026-12-30",
    "publishedAt": "2026-12-30T18:32:53.809Z",
    "verified": "2026-12-30"
  },
  {
    "id": "voluntary-2022-tax-return-deadline",
    "category": "Tax",
    "title": "31 December 2026 deadline for voluntary 2022 tax returns",
    "summary": "If you qualify for voluntary filing, the Finanzamt must receive your German income tax return for 2022 by 31 December 2026.",
    "detail": "The four-year period runs from the end of the tax year. A saved draft or a letter still in the post does not establish timely receipt. Mandatory returns follow different deadlines.",
    "who": "Employees considering a voluntary return for 2022, including people who worked only part of that year.",
    "action": "Check your filing obligation first. For a voluntary return, select 2022 directly in Mein ELSTER, submit before the deadline and keep the transmission receipt. The AtlasEveryday walkthrough starts with 2023.",
    "status": "In effect",
    "effective": "31 December 2026",
    "url": "https://service.berlin.de/dienstleistung/325685/",
    "sourceName": "Berlin tax administration · voluntary filing",
    "sourceLanguage": "de",
    "route": "#taxplan/prepare",
    "published": "2026-12-15",
    "publishedAt": "2026-12-15T08:07:29.906Z",
    "verified": "2026-12-30",
    "expiresAfter": "2026-12-31",
    "moreSources": [
      {
        "url": "https://finanzamt.hessen.de/steuern/fristen-und-termine/einkommensteuererklaerung",
        "label": "Hessen tax administration · voluntary filing deadlines",
        "lang": "de"
      }
    ],
    "updatedAt": "2026-12-30T18:32:53.809Z",
    "archived": true
  },
  {
    "id": "berlin-new-year-night-transport-2026",
    "category": "Transport",
    "status": "Official schedule",
    "effective": "Night of 31 December 2026 to 1 January 2027",
    "expiresAfter": "2027-01-01",
    "title": "Berlin adds New Year’s Eve services on more than 30 BVG routes",
    "summary": "U-Bahn and Metro lines will run through the night. BVG plans more frequent trains on central sections of the U1, U2, U5 and U8 until 3 am on New Year’s Day.",
    "detail": "Extra trams are scheduled on busy stretches of the M2 and M4 until 3:30 am and the M6 until 4 am. Several bus routes will use larger vehicles or run more often.",
    "who": "People travelling around Berlin on New Year’s Eve or returning home early on 1 January.",
    "action": "Check the exact stop, direction and departure time in the BVG journey planner before leaving. Set the date to 1 January for journeys after midnight.",
    "url": "https://www.bvg.de/de/unternehmen/medienportal/pressemitteilungen/20261228-pm-silvester",
    "sourceName": "BVG · New Year service announcement",
    "sourcePublished": "2026-12-28",
    "route": "#guide/everyday-apps",
    "relatedStory": "berlin-new-year-fireworks-zones-2026",
    "sourceLanguage": "de",
    "published": "2026-12-30",
    "publishedAt": "2026-12-30T18:32:53.809Z",
    "verified": "2026-12-30",
    "archived": true
  },
  {
    "id": "urgent-specialist-pilot",
    "category": "Healthcare",
    "status": "Under discussion",
    "effective": "Fee under discussion · separate pilot proposed for late 2027",
    "title": "Health insurers oppose proposed fees for specialist visits without a GP referral",
    "summary": "On 30 December, representatives of statutory health insurers opposed charging patients for going directly to a specialist without a GP referral. The proposal does not introduce a new nationwide fee.",
    "detail": "On 29 December, doctors’ representative Andreas Gassen warned that appointments could become scarcer in some practices in 2027. He did not predict a uniform decline. Separately, the Health Ministry proposes a seven-working-day target for particularly urgent GP referrals in two or three pilot states in the fourth quarter of 2027. Insurers have questioned how many patients the pilot would help.",
    "who": "Statutorily insured patients seeking a specialist appointment.",
    "action": "Ask the practice what referral is required. If using the 116117 appointment service, check whether you need a Vermittlungscode for your specialty. The proposed seven-day target is not a nationwide entitlement.",
    "url": "https://www.bundesgesundheitsministerium.de/ministerium/meldungen/dringliche-arzttermine",
    "sourceName": "Federal Ministry of Health",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-03",
    "route": "#healthaccess",
    "published": "2026-12-04",
    "publishedAt": "2026-12-04T18:02:43Z",
    "verified": "2026-12-30",
    "updatedAt": "2026-12-30T18:32:53.809Z",
    "moreSources": [
      {
        "url": "https://www.tagesschau.de/inland/innenpolitik/facharzt-termin-debatte-100.html",
        "label": "Tagesschau · health insurance association response, 27 December 2026",
        "lang": "de"
      },
      {
        "url": "https://www.tagesschau.de/inland/innenpolitik/strafgebuehren-facharzttermine-krankenkassen-100.html",
        "label": "Tagesschau · 30 December fee debate",
        "lang": "de"
      },
      {
        "url": "https://www.finanznachrichten.de/nachrichten-2026-12/70480201-kassenaerzte-erwarten-verknappung-bei-einigen-terminen-016.htm",
        "label": "dpa · 29 December interview",
        "lang": "de"
      },
      {
        "url": "https://www.116117.de/de/haeufige-fragen.php",
        "label": "116117 · booking help",
        "lang": "de"
      }
    ]
  },
  {
    "id": "wohngeld2027budget",
    "category": "Housing",
    "topic": "Housing & utilities",
    "status": "Bundestag and Bundesrat approved",
    "effective": "2027 adjustment",
    "title": "Wohngeld in 2027: simpler evidence rules and a pause in the regular increase",
    "summary": "Germany is simplifying how applicants document severe disability or a need for care for housing allowance. The usual biennial adjustment will be skipped once in 2027.",
    "detail": "The changes also simplify checks for children living alternately with separated parents. Your own award can still change with household size, eligible rent or income.",
    "who": "Households receiving or applying for Germany’s housing allowance (Wohngeld).",
    "action": "Check the end date on your Wohngeldbescheid. Ask your local Wohngeldstelle which documents it needs for your circumstances before renewing. Keep existing evidence until the office confirms what it accepts.",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/neuordnung-wohngeld-2445796",
    "sourceName": "Federal Government",
    "sourcePublished": "2026-12-18",
    "moreSources": [
      {
        "url": "https://www.bundesregierung.de/breg-de/suche/neuordnung-wohngeld-2445796",
        "label": "Federal government · Wohngeld vote",
        "lang": "de"
      },
      {
        "url": "https://dip.bundestag.de/vorgang/gesetz-zur-vereinfachung-und-fortentwicklung-des-wohngeldgesetzes/338373",
        "label": "Bundestag · legislative status",
        "lang": "de"
      },
      {
        "url": "https://www.bundestag.de/dokumente/textarchiv/2026/kw50-de-wohngeldgesetz-1238714",
        "label": "Bundestag · 11 December vote",
        "lang": "de"
      }
    ],
    "route": "#guide/housing",
    "sourceLanguage": "de",
    "published": "2026-11-28",
    "verified": "2026-12-30",
    "updatedAt": "2026-12-30T18:32:53.809Z"
  },
  {
    "id": "default-electricity-gas-prices-january-2027",
    "category": "Housing & utilities",
    "status": "Market analysis",
    "effective": "January 2027 tariff comparison",
    "title": "German default tariffs diverge in January as gas costs rise and electricity gets cheaper",
    "summary": "A household using 20,000 kWh of gas a year would pay €230 more at the new average default tariff, according to Verivox. Its electricity example shows a saving of €34 at 4,000 kWh a year.",
    "detail": "These annual estimates use the same consumption before and after the January price changes. They cover Grundversorgung, the local default supply tariff. Your postcode, contract and actual consumption determine your bill. Central heating billed through a landlord can follow a different contract.",
    "metricsCaption": "Estimated annual bills at national average default tariffs",
    "metrics": [
      [
        "Gas · 20,000 kWh",
        "€2,699 → €2,929"
      ],
      [
        "Electricity · 4,000 kWh",
        "€1,597 → €1,563"
      ]
    ],
    "who": "Households on a default electricity or gas tariff and tenants checking which costs they pay directly.",
    "action": "Find your annual usage on your last bill. Multiply it by the new price per kWh in euros and add the annual standing charge. If heating is included in your service charges, ask the landlord which price applies before changing your budget.",
    "url": "https://www.verivox.de/strom-gas/nachrichten/energiepreise-zum-jahreswechsel-strom-wird-guenstiger-gas-deutlich-teurer-1121758/",
    "sourceName": "Verivox · national default tariff comparison",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-28",
    "moreSources": [
      {
        "url": "https://www.handelsblatt.com/politik/deutschland/grundversorgungs-tarife-strom-wird-guenstiger-gas-teurer/100280505.html",
        "label": "Handelsblatt · dpa coverage of the Verivox analysis",
        "lang": "de"
      }
    ],
    "relatedStory": "heating-cost-outlook-december-2026",
    "route": "#budget",
    "published": "2026-12-28",
    "publishedAt": "2026-12-28T19:36:42.933Z",
    "verified": "2026-12-28"
  },
  {
    "id": "saxony-paid-training-leave-2027",
    "category": "Employment",
    "status": "Scheduled",
    "effective": "1 January 2027 · Saxony",
    "title": "Saxony introduces paid training leave with a 12-week application deadline",
    "summary": "From January, eligible employees working in Saxony can take three paid days per calendar year for recognised training on a five-day workweek. The allowance falls proportionately for people who regularly work fewer days.",
    "detail": "The state law requires more than six months with the same employer. Recognised courses can include professional development, civic education and preparation for voluntary work. Other paid training leave may count towards the allowance. Employers can refuse particular dates for urgent operational reasons.",
    "who": "Employees working in Saxony who want to take an approved course without using annual holiday.",
    "action": "Ask the organiser for recognition documents and the course programme. Send the dates and supporting documents to your employer at least 12 weeks before the course. Confirm who pays the fees before booking and submit proof of attendance promptly afterwards.",
    "url": "https://www.revosax.sachsen.de/vorschrift/21486-Saechsisches-Qualifizierungszeitgesetz",
    "sourceName": "Saxony · Qualifizierungszeitgesetz, sections 2 and 3",
    "sourceLanguage": "de",
    "moreSources": [
      {
        "url": "https://medienservice.sachsen.de/medien/news/1101986",
        "label": "Saxony ministry · implementation guidance, 27 December 2026",
        "lang": "de"
      }
    ],
    "route": "#language/courses",
    "published": "2026-12-28",
    "publishedAt": "2026-12-28T19:36:42.933Z",
    "verified": "2026-12-28"
  },
  {
    "id": "germany-iw-employment-outlook-2027",
    "category": "Employment",
    "status": "Survey",
    "effective": "2027 outlook",
    "title": "German employers see a mixed 2027 outlook for jobseekers",
    "summary": "Of 50 industry associations surveyed by the German Economic Institute, 28 expect employment in their sector to fall in 2027. Five expect growth and 17 expect little change.",
    "detail": "Production expectations were stronger. Of the same 50 associations, 24 forecast higher output, 17 expected stability and nine predicted a decline. The survey counts associations, so each sector has one response regardless of how many people it employs.",
    "who": "People applying for work in Germany, including Opportunity Card holders and graduates comparing sectors.",
    "action": "Check current vacancies by occupation and region. Compare employers and their advertised start dates before planning a move. A sector forecast cannot tell you whether an individual employer is recruiting.",
    "url": "https://www.iwkoeln.de/fileadmin/user_upload/Studien/Report/PDF/2026/IW-Report_2026-Verbandsumfrage.pdf#page=14",
    "sourceName": "German Economic Institute · 2027 association survey, figure 4-1",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-28",
    "moreSources": [
      {
        "url": "https://www.arbeitsagentur.de/jobsuche/",
        "label": "Federal Employment Agency · current vacancies",
        "lang": "de"
      }
    ],
    "route": "#guide/opportunity-card",
    "published": "2026-12-28",
    "publishedAt": "2026-12-28T19:36:42.933Z",
    "verified": "2026-12-28"
  },
  {
    "id": "health-copayments-january-2027",
    "category": "Healthcare",
    "status": "Scheduled",
    "effective": "1 January 2027",
    "title": "German hospital co-payments rise to €15 a day in January",
    "summary": "Adults in statutory health insurance will generally pay €15 per chargeable inpatient day, up from €10. The minimum and maximum charges for covered prescription medicines also rise.",
    "detail": "Four chargeable hospital days in 2027 will cost €60 instead of €40. The inpatient limit remains 28 days per calendar year. For medicines subject to the standard co-payment, the rate stays at 10%, with a new minimum of €7.50 and maximum of €15. The charge cannot exceed the price of the medicine. Exemptions still apply.",
    "who": "People covered by statutory insurance who use prescription medicines or expect an inpatient stay.",
    "action": "Keep pharmacy and hospital receipts. Ask your Krankenkasse whether your household qualifies for a co-payment exemption and which receipts count towards the annual limit.",
    "url": "https://www.vdek.com/politik/was-aendert-sich/gesundheitswesen-2027.html",
    "sourceName": "Association of Substitute Health Insurance Funds (vdek) · 2027 changes",
    "sourceLanguage": "de",
    "route": "#healthaccess",
    "published": "2026-12-27",
    "publishedAt": "2026-12-27T22:10:20.169Z",
    "verified": "2026-12-27",
    "sourcePublished": "2026-12-22",
    "moreSources": [
      {
        "url": "https://www.gesetze-im-internet.de/sgb_5/__39.html",
        "label": "Social Code V § 39 · inpatient co-payment limit",
        "lang": "de"
      }
    ]
  },
  {
    "id": "berlin-single-fares-january-2027",
    "category": "Transport",
    "status": "Scheduled",
    "effective": "1 January 2027",
    "title": "Berlin ABC single ticket rises to €5.20 while AB stays at €4",
    "summary": "The standard Berlin ABC fare rises by 20 cents in January. The reduced ABC fare increases from €3.50 to €3.60, while the reduced AB fare stays at €2.50.",
    "detail": "BVG says eligible unused tickets that still require validation and have changed in price can be used or exchanged through 30 June 2027. These include qualifying single tickets and unused sections of four-trip tickets. Unvalidated tickets with unchanged prices remain valid.",
    "who": "Occasional passengers in Berlin and Brandenburg, especially anyone with tickets bought before the fare change.",
    "action": "Check the zones on your journey before buying. For a paper ticket exchange, look for the issuing operator’s logo and contact that operator. BVG handles its own paper tickets at customer centres.",
    "url": "https://www.vbb.de/tickets/einzelfahrausweise/einzelfahrausweis/",
    "sourceName": "VBB · Berlin fares before and after 1 January",
    "sourceLanguage": "de",
    "route": "#guide/everyday-apps",
    "published": "2026-12-27",
    "publishedAt": "2026-12-27T22:10:20.169Z",
    "verified": "2026-12-27",
    "moreSources": [
      {
        "url": "https://www.bvg.de/de/abos-und-tickets/tarifaenderungen",
        "label": "BVG · validity and exchange of older tickets",
        "lang": "de"
      }
    ]
  },
  {
    "id": "dual-apprenticeship-minimum-pay-2027",
    "category": "Employment",
    "status": "Scheduled",
    "effective": "Dual apprenticeships starting in 2027",
    "title": "Starting an Ausbildung in 2027? First-year minimum pay rises to €764",
    "summary": "The standard first-year minimum for covered dual apprenticeships starting in 2027 is €764 gross per month, about 5.6% above the 2026 starting figure.",
    "detail": "For the same intake, the monthly minimums are €902 in year two, €1,031 in year three and €1,070 in year four where applicable. These are gross amounts for dual training under the Vocational Training Act or Crafts Code. Binding collective agreements can set different rates.",
    "who": "Applicants comparing apprenticeship offers for 2027 and families planning a training budget.",
    "action": "Check the start year and each year’s allowance in your contract. In the salary calculator, choose Ausbildung and enter the actual monthly gross figure. The 2027 net estimate is provisional.",
    "url": "https://www.bibb.de/de/pressemitteilung_229684.php",
    "sourceName": "Federal Institute for Vocational Education and Training · 2027 pay table",
    "sourceLanguage": "de",
    "route": "#salary",
    "published": "2026-12-27",
    "publishedAt": "2026-12-27T22:10:20.169Z",
    "verified": "2026-12-27",
    "sourcePublished": "2026-10-07"
  },
  {
    "id": "heating-cost-outlook-december-2026",
    "category": "Housing & utilities",
    "status": "Reported",
    "effective": "Consumer outlook for 2027",
    "title": "German consumer group warns renters about heating costs in 2027",
    "summary": "Germany’s consumer federation has raised concerns about gas and heating oil prices. It wants landlords to pass supplier price notices on to tenants promptly.",
    "detail": "Federation head Ramona Pop outlined the concern in comments reported on 26 December. The request to forward notices is a proposal. It does not set a new deadline for landlords or predict the amount on any individual heating bill.",
    "who": "Renters paying monthly heating advances, especially where the landlord holds the energy contract.",
    "action": "Ask which energy price applies to your building and from what date. Compare the unit price, consumption and credited advances on your Heizkostenabrechnung before changing your budget.",
    "url": "https://www.deutschlandfunk.de/verbraucherzentralen-warnen-auch-2027-wird-ein-teures-jahr-100.html",
    "sourceName": "Deutschlandfunk · dpa interview with the consumer federation",
    "sourceLanguage": "de",
    "route": "#guide/housing",
    "published": "2026-12-27",
    "publishedAt": "2026-12-27T22:10:20.169Z",
    "verified": "2026-12-27",
    "sourcePublished": "2026-12-26",
    "moreSources": [
      {
        "url": "https://www.verbraucherzentrale.de/wissen/energie/heizen-und-warmwasser/heizkostenabrechnungen-pruefen-so-erkennen-sie-teure-fehler-29217",
        "label": "Consumer advice centre · checking a heating bill",
        "lang": "de"
      }
    ]
  },
  {
    "id": "rail-construction-notices-december-2026",
    "category": "Transport",
    "status": "Regulator statement",
    "effective": "27 December 2026",
    "title": "German rail regulator warns of late notice for engineering works",
    "summary": "Germany’s rail regulator says late information about construction work is making it harder for operators to arrange replacement services and warn passengers.",
    "detail": "In remarks reported by Deutschlandfunk on 27 December, Bundesnetzagentur president Klaus Müller said the regulator had set a deadline for the railway to improve how it shares construction information. The compensation he described concerns affected rail companies. It does not create an automatic payment for passengers.",
    "who": "Anyone connecting between long-distance and regional trains over the holidays.",
    "action": "Check your saved journey in DB Navigator before leaving. If the route includes a replacement bus, look for the departure stop and check whether you can still make your connection.",
    "url": "https://www.deutschlandfunk.de/bundesnetzagentur-kritisiert-baustellen-management-der-deutschen-bahn-102.html",
    "sourceName": "Deutschlandfunk · remarks by the head of the Federal Network Agency",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-27",
    "route": "#guide/everyday-apps",
    "published": "2026-12-27",
    "publishedAt": "2026-12-27T08:26:58.481Z",
    "verified": "2026-12-27",
    "moreSources": [
      {
        "url": "https://www.bahn.de/",
        "label": "Deutsche Bahn · current journey planner",
        "lang": "de"
      }
    ]
  },
  {
    "id": "berlin-new-year-fireworks-zones-2026",
    "category": "Everyday life",
    "status": "Local restrictions",
    "effective": "31 December 2026 at 18:00 to 1 January 2027 at 06:00",
    "title": "Berlin names three fireworks ban zones for New Year’s Eve",
    "summary": "Berlin’s police order covers Alexanderplatz, part of Sonnenallee and nearby side streets in Neukölln, and parts of the Märkisches Viertel in Reinickendorf.",
    "detail": "The restrictions run for 12 hours from 18:00 on 31 December. The Märkisches Viertel zone is new this year. The order also covers weapons and knives. The zone boundaries do not follow entire district boundaries.",
    "who": "People planning to celebrate, visit friends or travel through these parts of Berlin.",
    "action": "Check current police notices and signs for the exact streets before heading out. Other local restrictions can apply outside these three areas.",
    "url": "https://www.berlin.de/aktuelles/10839620-958090-drei-boellerverbotszonen-zu-silvester.html",
    "sourceName": "Berlin.de · city notice reporting the police order",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-25",
    "route": "#everyday",
    "published": "2026-12-27",
    "publishedAt": "2026-12-27T08:26:58.481Z",
    "verified": "2026-12-27",
    "archived": true
  },
  {
    "id": "nursing-assistant-training-germany-2027",
    "category": "Employment",
    "status": "National training reform",
    "effective": "From 1 January 2027",
    "title": "Germany introduces paid nursing assistant training nationwide",
    "summary": "From January, Germany’s new Pflegefachassistenz programme will usually take 18 months full time. Part-time training is also possible.",
    "detail": "The national training framework replaces 27 state-level training routes. Trainees receive pay during the programme. This is a nursing assistant qualification. Recognition of an overseas qualification as a registered nurse remains a separate process.",
    "who": "People looking for an entry route into care work and applicants comparing training programmes across federal states.",
    "action": "Search for Pflegefachassistenz Ausbildung 2027 in your area. Ask the school and employer about intake dates, language requirements, pay and part-time places.",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/gesetzliche-neuregelungen-2027-2467604",
    "sourceName": "Federal government · January changes to care training",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-22",
    "route": "#healthcare",
    "published": "2026-12-27",
    "publishedAt": "2026-12-27T08:26:58.481Z",
    "verified": "2026-12-27"
  },
  {
    "id": "fruehstartrente-children-2027",
    "category": "Family",
    "status": "Approved",
    "effective": "From 1 January 2027",
    "title": "Germany’s €10 monthly pension contribution starts with children born in 2020 and 2021",
    "summary": "The first two birth years covered by Germany’s Frühstartrente in January are 2020 and 2021. The state contribution goes towards retirement savings for eligible children.",
    "detail": "The €10 per month is invested for retirement and is separate from Kindergeld. Parents can arrange an eligible individual retirement account. If they do not open one, the government provides for the funds to be invested collectively.",
    "who": "Parents and guardians of children born in 2020 or 2021.",
    "action": "Check the official information for your child’s year of birth. You do not need to open a private account simply to preserve the collective option. If considering an individual account, compare fees and terms first.",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/gesetzliche-neuregelungen-2027-2467604",
    "sourceName": "Federal government · January 2027 changes for families",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-22",
    "route": "#guide/benefits",
    "published": "2026-12-27",
    "publishedAt": "2026-12-27T08:26:58.481Z",
    "verified": "2026-12-27",
    "moreSources": [
      {
        "url": "https://www.bundesregierung.de/breg-de/schwerpunkte/deutsche-einheit/fruehstartrente-2449404",
        "label": "Federal government · individual accounts and collective investment",
        "lang": "de"
      }
    ]
  },
  {
    "id": "international-workers-thuringia-saxony-anhalt-2026",
    "category": "Employment",
    "status": "Labour market assessment",
    "effective": "25 December 2026",
    "title": "Thuringia and Saxony-Anhalt rely on international workers in care and logistics",
    "summary": "The regional head of Germany’s Federal Employment Agency says workers from abroad have helped offset a decline in German employees in both states. He singled out care and logistics as growth areas.",
    "detail": "As older workers retire, fewer young people are entering the workforce. In Saxony-Anhalt, the agency counted 75,300 foreign nationals in jobs covered by social insurance in 2025, up from 20,260 a decade earlier. These figures count people already employed across all sectors. They do not measure current vacancies.",
    "who": "People considering work in central Germany, especially in nursing, care services, warehousing or transport.",
    "action": "Search the Federal Employment Agency’s Jobsuche portal for Pflege or Logistik. Try Erfurt and Jena in Thuringia and Halle (Saale) and Magdeburg in Saxony-Anhalt. Check each listing for language, qualification and shift requirements. The agency’s assessment does not change visa or professional recognition rules.",
    "url": "https://www.deutschlandfunk.de/arbeitsagentur-haelt-zuwanderung-in-sachsen-anhalt-und-thueringen-fuer-unverzichtbar-100.html",
    "sourceName": "Deutschlandfunk · regional employment agency interview reported by dpa",
    "sourcePublished": "2026-12-25",
    "sourceLanguage": "de",
    "moreSources": [
      {
        "url": "https://www.arbeitsagentur.de/vor-ort/rd-sat/presse/2026-22-auslandische-beschaftigte-gewinnen-fur-sachsen-anhalts-arbeitsmarkt-zunehmend-an-bedeutung",
        "label": "Federal Employment Agency · employment in Saxony-Anhalt",
        "lang": "de"
      },
      {
        "url": "https://www.arbeitsagentur.de/vor-ort/rd-sat/presse/2026-19-beschaftigungsquoten-in-thuringen",
        "label": "Federal Employment Agency · employment rates in Thuringia",
        "lang": "de"
      },
      {
        "url": "https://www.arbeitsagentur.de/jobsuche/",
        "label": "Search current vacancies on Jobsuche",
        "lang": "de"
      }
    ],
    "route": "#guide/opportunity-card",
    "published": "2026-12-25",
    "publishedAt": "2026-12-25T21:21:23.321Z",
    "verified": "2026-12-25"
  },
  {
    "id": "germany-mobile-border-checks-january-2027",
    "category": "Travel",
    "status": "Announced",
    "effective": "From 1 January 2027",
    "title": "Germany plans fewer fixed border checks and more mobile patrols from January",
    "summary": "From 1 January, Germany plans to shift some police checks away from fixed land crossings. Travellers may still be stopped after crossing the border.",
    "detail": "The Interior Ministry announced the change on 22 December. Federal police plan more mobile checks within 30 kilometres of the border. Germany’s current notice to the European Commission covers land border controls through 15 March 2027. Neighbouring countries set their own schedules. Poland’s notice for its German border runs through 30 March.",
    "who": "Cross-border commuters and people returning to Germany by car, coach or train after the holidays.",
    "action": "Keep the travel documents required for your journey within reach. Check both countries’ border notices before leaving and allow time for checks on the return trip, even if the outbound crossing was clear.",
    "url": "https://www.tagesschau.de/inland/aenderungen-grenzkontrollen-100.html",
    "sourceName": "Tagesschau · Interior Ministry announcement",
    "sourcePublished": "2026-12-23",
    "sourceLanguage": "de",
    "moreSources": [
      {
        "url": "https://home-affairs.ec.europa.eu/policies/schengen/schengen-area/temporary-reintroduction-border-control_en",
        "label": "European Commission · current border control dates by country",
        "lang": "en"
      },
      {
        "url": "https://www.swr.de/swraktuell/rheinland-pfalz/grenzkontrollen-ab-januar-2027-mehr-mobil-in-den-grenzregionen-100.html",
        "label": "SWR · implications for commuters",
        "lang": "de"
      }
    ],
    "route": "#immigration",
    "published": "2026-12-25",
    "publishedAt": "2026-12-25T21:21:23.321Z",
    "verified": "2026-12-25"
  },
  {
    "id": "india-fast-track-immigration-14-airports",
    "category": "India travel",
    "status": "Available now",
    "effective": "14 airports confirmed on 23 December 2026",
    "title": "India offers fast-track immigration at 14 airports for enrolled travellers",
    "summary": "Indian citizens and Overseas Citizen of India (OCI) cardholders who complete enrolment in the Fast Track Immigration – Trusted Traveller Programme can use dedicated immigration e-gates at 14 Indian airports.",
    "detail": "The Ministry of Home Affairs lists New Delhi, Mumbai, Navi Mumbai, Chennai, Bengaluru, Ahmedabad, Kolkata, Hyderabad, Kochi, Lucknow, Kozhikode, Thiruvananthapuram, Amritsar and Tiruchirappalli. Chandigarh was still being set up when the ministry issued its update.",
    "who": "Indian passport holders and OCI cardholders travelling between Germany and India.",
    "action": "Start on the official FTI-TTP portal before travelling. Eligible applicants must enrol their fingerprints and facial image at a designated airport during international travel or at a participating Foreigners Regional Registration Office. Check your application status before relying on the e-gates.",
    "url": "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2354056&lang=1&reg=3",
    "sourceName": "India’s Ministry of Home Affairs · parliamentary reply",
    "sourcePublished": "2026-12-23",
    "sourceLanguage": "en",
    "moreSources": [
      {
        "url": "https://ftittp.mha.gov.in/",
        "label": "Official FTI-TTP application and enrolment locations",
        "lang": "en"
      }
    ],
    "route": "#residency",
    "published": "2026-12-24",
    "publishedAt": "2026-12-24T13:39:53.090Z",
    "verified": "2026-12-24"
  },
  {
    "id": "german-driving-licence-exchange-january-2027",
    "category": "Transport",
    "status": "Current travel reminder",
    "effective": "Exchange deadline · 19 January 2027",
    "title": "German driving licence issued in 2002–2004? Check field 4a before January",
    "summary": "Most drivers with German card licences issued in 2002, 2003 or 2004 must exchange them by 19 January 2027. Drivers born before 1953 have until 19 January 2033, regardless of the issue year.",
    "detail": "The date that matters for this group is the issue date on the front of the current card in field 4a. The dates next to individual vehicle categories on the back can be much earlier. This exchange concerns the document itself.",
    "who": "Holders of older German card licences. Foreign licence conversion follows separate rules.",
    "action": "Check field 4a and your year of birth. If the January deadline applies, contact your local Führerscheinstelle now for appointment options and the required documents.",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/gesetzliche-neuregelungen-2027-2467604",
    "sourceName": "Federal government · January changes",
    "sourcePublished": "2026-12-22",
    "sourceLanguage": "de",
    "moreSources": [
      {
        "url": "https://www.bundesregierung.de/breg-de/schwerpunkte/wirksam-regieren/faq-fuehrerschein-umtausch-1842574",
        "label": "Federal government · exchange deadlines and exceptions",
        "lang": "de"
      }
    ],
    "route": "#guide/driving-licence",
    "published": "2026-12-24",
    "publishedAt": "2026-12-24T13:39:53.090Z",
    "verified": "2026-12-24"
  },
  {
    "id": "dental-prosthesis-subsidies-january-2027",
    "category": "Insurance",
    "status": "Scheduled",
    "effective": "From 1 January 2027",
    "title": "German statutory insurers will pay a smaller basic subsidy for dental prostheses",
    "summary": "From 1 January, the basic fixed subsidy for Zahnersatz, including crowns and dentures, falls from 60% to 50% of the cost of standard care for the diagnosis.",
    "detail": "With five years of documented check-ups, the subsidy will cover 60% of standard care, down from 70%. With ten years it will cover 65%, down from 75%. Hardship provisions stay unchanged. These percentages apply to the standard treatment benchmark. A more expensive option can leave you with a larger share of the actual bill.",
    "who": "People with German statutory health insurance who are considering crowns, bridges or dentures.",
    "action": "Show your dentist your Bonusheft and request a written treatment and cost plan. Ask your insurer to confirm the subsidy in euros and which rules apply if treatment spans the year-end.",
    "url": "https://www.g-ba.de/presse/pressemitteilungen-meldungen/1369/",
    "sourceName": "Federal Joint Committee · dental fixed subsidies",
    "sourcePublished": "2026-12-18",
    "sourceLanguage": "de",
    "route": "#healthcompare",
    "published": "2026-12-24",
    "publishedAt": "2026-12-24T13:39:53.090Z",
    "verified": "2026-12-24"
  },
  {
    "id": "child-raising-pension-credits-2027",
    "category": "Pensions",
    "status": "Scheduled",
    "effective": "Entitlement from 2027 · retroactive payment in 2028",
    "title": "Parents who raised children born before 1992 can receive more pension credit",
    "summary": "Germany’s Mütterrente III reform extends the recognised child-raising period to up to three years per eligible child born before 1992.",
    "detail": "The measure takes effect in 2027. The federal government says the increase for 2027 will be paid retroactively in 2028. The three years describe the total period that can be credited per child. They are not three extra years on top of existing credits.",
    "who": "Parents whose German pension records include child-raising periods for children born before 1992.",
    "action": "Check the Kindererziehungszeiten entries in your pension insurance record. If a period is missing, ask Deutsche Rentenversicherung how to document it. Allow for the payment timing when planning your 2027 budget.",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/gesetzliche-neuregelungen-2027-2467604",
    "sourceName": "Federal government · Mütterrente III",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-22",
    "route": "#budget",
    "published": "2026-12-24",
    "publishedAt": "2026-12-24T13:39:53.090Z",
    "verified": "2026-12-24"
  },
  {
    "id": "german-import-prices-november-2026",
    "category": "Cost of living",
    "status": "Official statistics",
    "effective": "November 2026 · released 23 December",
    "title": "German import prices rose 11.3% over the year but fell slightly in November",
    "summary": "Goods imported into Germany cost 11.3% more in November 2026 than a year earlier, according to Destatis. Compared with October, import prices fell by 0.3%.",
    "detail": "The annual rate eased from 12.2% in October. Both comparisons can be true because the starting months differ. The import price index tracks prices for goods entering Germany. Shop prices also reflect other costs and can move differently.",
    "who": "Households tracking living costs and businesses buying goods abroad.",
    "action": "Use the consumer price index for a broader picture of household inflation. Avoid applying the 11.3% increase directly to your grocery budget.",
    "url": "https://www.destatis.de/EN/Press/2026/12/PE26_455_614.html",
    "sourceName": "Destatis · import and export price indices, release 455",
    "sourceLanguage": "en",
    "sourcePublished": "2026-12-23",
    "route": "#budget",
    "published": "2026-12-24",
    "publishedAt": "2026-12-24T13:39:53.090Z",
    "verified": "2026-12-24",
    "archived": true
  },
  {
    "id": "rooftop-solar-feed-in-small-systems-2027",
    "category": "Housing & utilities",
    "status": "Bundestag and Bundesrat approved",
    "effective": "Most provisions start on 1 January 2027",
    "title": "Small rooftop solar systems can still qualify for 20 years of fixed payments",
    "summary": "Germany’s new energy package keeps a fixed payment option for eligible rooftop solar systems below 20 kW that start operating by the end of 2030.",
    "detail": "For eligible systems below 20 kW, the government lists a planned feed-in rate of 7 cents per kWh for 2027 and 2028, 6.5 cents for 2029 and 6 cents for 2030. At 7 cents, exporting 1,000 kWh would earn €70. Electricity used at home affects the household bill separately. The wider grid package prioritises available network capacity for large renewable installations.",
    "who": "Households considering rooftop solar in Germany.",
    "action": "Ask your installer to confirm capacity, expected commissioning date, grid connection and which rate applies. A system rated exactly 20 kW falls outside the under-20 kW category.",
    "url": "https://www.bundesregierung.de/breg-de/suche/eeg-novelle-netzpaket-strom-2448636",
    "sourceName": "Federal government · Renewable Energy Act and grid package",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-23",
    "verified": "2026-12-27",
    "route": "#guide/housing",
    "published": "2026-12-23",
    "publishedAt": "2026-12-23T22:04:15.797Z",
    "updatedAt": "2026-12-27T08:26:58.481Z"
  },
  {
    "id": "online-address-registration-january-2027",
    "category": "Everyday life",
    "status": "Announced",
    "effective": "Nationwide rollout planned for January 2027",
    "title": "Moving within Germany? Check whether you can register your address online",
    "summary": "Germany plans to make online address registration available nationwide in January. Some municipalities already offer the service.",
    "detail": "The federal government’s 22 December roundup includes online registration for a new home. The service covers a main or sole residence. Availability in a municipality and eligibility for a particular move are separate questions. Anyone arriving from abroad should check the first-registration instructions for their new city.",
    "who": "People moving to a new main or sole residence in Germany.",
    "action": "Search your municipality’s website for Elektronische Wohnsitzanmeldung. Check the identification requirements and keep any existing appointment until you know you can complete your registration online.",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/gesetzliche-neuregelungen-2027-2467604",
    "sourceName": "Federal government · January changes",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-22",
    "moreSources": [
      {
        "url": "https://www.bundesregierung.de/breg-de/aktuelles/digitale-wohnsitz-anmeldung-2459770",
        "label": "Federal government · electronic address registration",
        "lang": "de"
      }
    ],
    "verified": "2026-12-23",
    "route": "#journey/newcomer",
    "published": "2026-12-23",
    "publishedAt": "2026-12-23T22:04:15.797Z"
  },
  {
    "id": "respiratory-infections-germany-europe-week-50-2026",
    "category": "Healthcare",
    "status": "Official statistics",
    "effective": "Surveillance through 20 December 2026",
    "title": "RKI confirms Germany’s flu wave began in early December",
    "summary": "Germany’s flu wave began in the week of 7–13 December, according to the Robert Koch Institute. Its next report, covering 14–20 December, found widespread influenza circulation in wastewater monitoring.",
    "detail": "The RKI reported more notifications of influenza, COVID-19 and RSV in Germany during 14–20 December than in the previous week. Of 174 samples submitted by participating outpatient practices, 27% tested positive for influenza and 10% for SARS-CoV-2. These percentages describe the samples tested, not the share of all residents infected.",
    "who": "Readers comparing German and European respiratory infection reports.",
    "action": "Check the reporting period before comparing figures. The RKI report published on 23 December covers the week ending 20 December, before the Christmas holidays.",
    "url": "https://edoc.rki.de/items/57138b4c-58b6-4538-ab99-1e5d79713ad8",
    "sourceName": "Robert Koch Institute · respiratory surveillance, week 51",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-23",
    "moreSources": [
      {
        "url": "https://edoc.rki.de/items/647aab7f-df11-4bb4-9315-53c31957d2f8",
        "label": "Robert Koch Institute · Germany, week 50, 17 December",
        "lang": "de"
      },
      {
        "url": "https://www.ecdc.europa.eu/en/public-health-events/2023-irv-00007/2026-12-21",
        "label": "ECDC · EU/EEA respiratory surveillance, week 50",
        "lang": "en"
      }
    ],
    "verified": "2026-12-27",
    "route": "#healthaccess",
    "published": "2026-12-23",
    "publishedAt": "2026-12-23T22:04:15.797Z",
    "updatedAt": "2026-12-27T08:26:58.481Z",
    "archived": true
  },
  {
    "id": "ifo-employment-barometer-december-2026",
    "category": "Employment",
    "status": "Official statistics",
    "effective": "December 2026 survey · released 21 December; no rule change",
    "title": "German hiring outlook weakens as ifo employment barometer falls to 93.4",
    "summary": "The ifo Institute’s employment barometer fell from 94.7 to 93.4 points in December, the second monthly fall in a row. Employers reported more cautious staffing plans.",
    "detail": "The survey signals increased pressure on manufacturing, particularly the automotive industry. Electrical equipment makers, engineering offices and legal and tax advisory firms report recruitment intentions. Construction firms’ plans for hiring and reductions are nearly balanced. These results describe intentions, not measured job losses or individual companies’ decisions.",
    "who": "Jobseekers and employees in Germany, including international professionals.",
    "action": "Compare current vacancies across sectors. The survey does not introduce changes to employment or residence-permit requirements.",
    "url": "https://www.ifo.de/en/press-release/2026-12-21/companies-germany-plan-more-job-cuts-december-2026",
    "sourceName": "ifo Institute · December employment barometer",
    "sourceLanguage": "en",
    "sourcePublished": "2026-12-21",
    "route": "#everyday",
    "moreSources": [
      {
        "url": "https://www.tagesschau.de/wirtschaft/konjunktur/ifo-stellenabbau-unternehmen-autobranche-elektroindustrie-100.html",
        "label": "Tagesschau · employment outlook",
        "lang": "de"
      }
    ],
    "published": "2026-12-23",
    "verified": "2026-12-23",
    "publishedAt": "2026-12-23T21:44:41.549Z",
    "archived": true
  },
  {
    "id": "railway-ticket-gates-proposal-december-2026",
    "category": "Transport",
    "status": "Proposed pilot",
    "effective": "Proposal reported 20 December 2026 · no start date or locations confirmed",
    "title": "Transport minister proposes testing ticket gates at selected German railway stations",
    "summary": "Federal transport minister Steffen Bilger said he wants to test access restrictions at selected stations to assess whether they improve safety. No trial locations or starting date have been announced.",
    "detail": "In a direct interview updated on 20 December, Bilger described discussions with Deutsche Bahn and noted that station layouts differ, so a universal rollout would be impractical. The proposal does not introduce a national ticket-gate rule. No ministry trial announcement was identified in the sources reviewed.",
    "who": "Train passengers and commuters in Germany.",
    "action": "Continue following the existing ticket requirements for your journey. Check transport operator guidance before travelling; do not assume gates are being introduced at your station.",
    "url": "https://www.t-online.de/nachrichten/deutschland/innenpolitik/id_101583990/deutsche-bahn-verkehrsminister-steffen-bilger-cdu-gibt-probleme-zu.html",
    "sourceName": "t-online · direct interview with the transport minister",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-20",
    "route": "#everyday",
    "moreSources": [
      {
        "url": "https://www.deutschlandfunk.de/bundesverkehrsminister-bilger-will-ticketschranken-an-deutsche-bahnhoefen-testen-kritik-von-gruenen-100.html",
        "label": "Deutschlandfunk · proposed station tests",
        "lang": "de"
      },
      {
        "url": "https://www.tagesschau.de/inland/gesellschaft/bahn-bilger-ticketschranke-100.html",
        "label": "Tagesschau · no locations or timeline announced",
        "lang": "de"
      }
    ],
    "published": "2026-12-23",
    "verified": "2026-12-23",
    "publishedAt": "2026-12-23T21:44:41.549Z"
  },
  {
    "id": "barmer-dak-aok-bw-2027",
    "category": "Insurance",
    "status": "Approved",
    "effective": "1 January 2027",
    "title": "BARMER, DAK and AOK Baden-Württemberg keep their 2027 additional rates unchanged",
    "summary": "BARMER will keep its additional health insurance contribution at 3.29%, DAK-Gesundheit at 3.20% and AOK Baden-Württemberg at 2.99%. The insurers confirmed their decisions on 17 and 18 December.",
    "detail": "For an employee who splits contributions equally with their employer, the monthly employee share of the additional contribution on €3,000 of contributory pay comes to €49.35 at BARMER, €48.00 at DAK and €44.85 at AOK Baden-Württemberg. These amounts exclude the standard health insurance contribution and long-term care insurance.",
    "who": "Employees checking a January payslip or comparing statutory health insurers. Each regional AOK sets its own rate.",
    "action": "Select your exact fund and 2027 in the salary calculator. Compare the additional rate with the Zusatzbeitrag on your notice. A change in contributory pay can still change your deduction.",
    "url": "https://www.barmer.de/ueberuns/verwaltungsrat/sitzungen/berichte-und-termine-2026-1491120",
    "sourceName": "BARMER administrative board",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-18",
    "route": "#salary",
    "moreSources": [
      {
        "url": "https://www.barmer.de/unsere-leistungen/beitraege-tarife",
        "label": "BARMER contribution breakdown",
        "lang": "de"
      },
      {
        "url": "https://www.dak.de/presse/bundesthemen/politik-unternehmensnachrichten/dak-gesundheit-haelt-beitragssatz-2027-stabil_241038",
        "label": "DAK-Gesundheit board decision",
        "lang": "de"
      },
      {
        "url": "https://www.aok.de/pp/bw/pm/beitragssatz-2027/",
        "label": "AOK Baden-Württemberg board decision",
        "lang": "de"
      }
    ],
    "published": "2026-12-19",
    "publishedAt": "2026-12-19T21:42:19.229Z",
    "verified": "2026-12-19"
  },
  {
    "id": "deutsche-post-postage-2027",
    "category": "Everyday life",
    "status": "Scheduled",
    "effective": "1 January 2027 · provisional regulatory approval",
    "title": "Deutsche Post standard letters will cost €1.15 from January",
    "summary": "Germany’s postal regulator provisionally approved new domestic postage rates on 18 December. A standard letter or postcard will cost €1.15 instead of €0.95.",
    "detail": "Compact letters rise from €1.10 to €1.25. A large letter will cost €2.35 under a revised format allowing up to 1 kg; a maxi letter €5.00 with a new 2 kg maximum. At a branch a domestic parcel up to 2 kg will cost €6.79 and a 2–5 kg parcel €8.29. Online parcel rates can differ. The regulator expects final approval in spring 2027 after the ongoing procedure.",
    "who": "Anyone sending letters, documents or domestic parcels in Germany, including newcomers corresponding with authorities.",
    "action": "Check the current rate and size category before sending after New Year. Compare online and branch parcel prices. International postage has its own formats and price list.",
    "url": "https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2026/20261218_Porto.html",
    "sourceName": "Federal Network Agency",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-18",
    "route": "#everyday",
    "moreSources": [
      {
        "url": "https://www.deutschepost.de/de/a/aenderungen2027.html",
        "label": "Deutsche Post · 2027 formats and prices",
        "lang": "de"
      }
    ],
    "published": "2026-12-19",
    "publishedAt": "2026-12-19T19:05:09.000Z",
    "verified": "2026-12-19"
  },
  {
    "id": "ecb-interest-rates-december-2026",
    "category": "Banking",
    "status": "Approved",
    "effective": "23 December 2026",
    "title": "ECB raises its key rates by 0.25 percentage points",
    "summary": "The ECB decided on 17 December to raise all three policy rates by 25 basis points, effective 23 December.",
    "detail": "The deposit facility rate becomes 2.75%, main refinancing 2.90% and marginal lending 3.15%. ECB staff project average inflation of 3.1% in 2027; projections and future policy decisions are uncertain. Banks set their own retail loan and deposit rates, so the change is not a guaranteed increase in any particular offer.",
    "who": "Savers, borrowers, home buyers and businesses in Germany and the euro area.",
    "action": "Compare current bank offers and check whether your borrowing rate is fixed or variable. A fixed contractual rate does not automatically change when the ECB raises its key rates.",
    "url": "https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.en.html",
    "sourceName": "European Central Bank",
    "sourceLanguage": "en",
    "sourcePublished": "2026-12-17",
    "route": "#budget",
    "published": "2026-12-19",
    "publishedAt": "2026-12-19T19:05:09.000Z",
    "verified": "2026-12-19"
  },
  {
    "id": "eu-india-fta-december-2026",
    "category": "Trade and customs",
    "status": "Political agreement — formal adoption pending",
    "effective": "Signed 16 December 2026; application date not yet confirmed",
    "title": "EU and India sign free trade agreement",
    "summary": "The EU and India signed their free trade agreement in Brussels on 16 December. It is designed to reduce tariffs and improve access to goods and services markets.",
    "detail": "The EU Council estimates the existing trading relationship at around €180 billion per year. Tariff reductions differ by product and may be phased in. The EU treaty register records the signature but does not yet list an entry-into-force date. Provisional application requires both parties to complete and notify the necessary internal procedures. The agreement itself does not grant individuals an automatic visa or residence entitlement.",
    "who": "People operating businesses or trading between Germany, the EU and India; workers in international supply chains.",
    "action": "Continue using the currently applicable customs rules and check the eventual product-specific tariff schedule, origin requirements and application date before claiming a preference.",
    "url": "https://www.consilium.europa.eu/en/documents/treaties-agreements/agreement/?docLanguage=en&id=2026023",
    "sourceName": "Council of the EU · treaty register",
    "sourceLanguage": "en",
    "sourcePublished": "2026-12-16",
    "route": "#residency",
    "moreSources": [
      {
        "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2350894&lang=1&reg=1",
        "label": "Indian government · agreement FAQ, 17 December",
        "lang": "en"
      },
      {
        "url": "https://www.consilium.europa.eu/en/press/press-releases/2026/12/09/eu-india-council-greenlights-signature-of-historic-free-trade-agreement/",
        "label": "EU Council · agreement details, 9 December",
        "lang": "en"
      }
    ],
    "published": "2026-12-19",
    "publishedAt": "2026-12-19T19:05:09.000Z",
    "verified": "2026-12-19"
  },
  {
    "id": "partial-sick-leave-2028",
    "category": "Healthcare",
    "status": "Announced",
    "effective": "G-BA decision; expected July 2028, not yet in force",
    "title": "Germany sets rules for voluntary partial sick leave from 2028",
    "summary": "The Federal Joint Committee set out how eligible workers with longer-term illnesses may be certified as able to work part-time rather than being fully off sick.",
    "detail": "The option is intended for illnesses expected to cause more than four weeks of incapacity. A doctor would assess whether 25%, 50% or 75% of normal working hours is medically appropriate. Participation requires the worker’s consent and employer agreement. Existing gradual reintegration arrangements remain available. The decision requires legal review and the new provision is expected to start in July 2028.",
    "who": "Statutorily insured employees experiencing longer-term illness and their employers.",
    "action": "Follow current sick-leave procedures until the change enters force. Do not return to work early because of this announcement; discuss any reintegration with your treating doctor and employer.",
    "url": "https://www.g-ba.de/presse/pressemitteilungen-meldungen/1366/",
    "sourceName": "Federal Joint Committee (G-BA)",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-17",
    "route": "#everyday",
    "published": "2026-12-19",
    "publishedAt": "2026-12-19T19:05:09.000Z",
    "verified": "2026-12-19"
  },
  {
    "id": "eu-digital-social-security-pass-2026",
    "category": "Employment",
    "status": "Under discussion",
    "effective": "Council positions agreed on 7 and 16 December 2026",
    "title": "EU advances digital social security documents for cross-border workers",
    "summary": "EU ministers agreed their position on the European Social Security Pass on 7 December. On 16 December, the Committee of Permanent Representatives agreed the Council’s negotiating mandate for reforms to the European Labour Authority.",
    "detail": "The proposed pass would let people carry and verify documents such as the A1 certificate and European Health Insurance Card in the European Digital Identity Wallet. The Council’s position is a step towards negotiations with the European Parliament. It does not make the digital pass available to workers.",
    "who": "Employees temporarily working in another EU country and companies posting staff across borders.",
    "action": "Continue obtaining an A1 certificate where applicable and carrying valid health coverage documentation. Follow official announcements for future digital access.",
    "url": "https://www.bmas.de/DE/Service/Presse/Meldungen/2026/europaeischer-arbeitsmarkt-digitalisierung-und-modernisierung.html",
    "sourceName": "Federal Ministry of Labour and Social Affairs",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-16",
    "route": "#everyday",
    "published": "2026-12-19",
    "publishedAt": "2026-12-19T19:05:09.000Z",
    "verified": "2026-12-23",
    "updatedAt": "2026-12-23T22:04:15.797Z"
  },
  {
    "id": "digital-euro-cash-safeguards-2026",
    "category": "Banking",
    "status": "Political agreement — formal adoption pending",
    "effective": "Pilot expected in 2027; issuance date not confirmed",
    "title": "EU negotiators agree on digital euro and stronger cash protection",
    "summary": "On 10 December the Council and Parliament reached political agreement on a legal framework for the digital euro and safeguards for euro cash.",
    "detail": "The proposed digital euro would support online and offline payments, with basic use free for consumers. Separate rules would protect access to and acceptance of cash, subject to exceptions. The legal texts need final endorsement, and the ECB will decide whether and when to issue the digital euro.",
    "who": "People who pay, save or shop in Germany and the euro area.",
    "action": "Continue using existing cash, card and bank services. Do not sign up for an unofficial digital-euro service; no immediate consumer migration is required.",
    "url": "https://www.consilium.europa.eu/en/press/press-releases/2026/12/10/single-currency-package-council-and-parliament-secure-agreement-on-digital-euro-and-cash-safeguards/",
    "sourceName": "Council of the European Union",
    "sourceLanguage": "en",
    "sourcePublished": "2026-12-10",
    "route": "#budget",
    "published": "2026-12-19",
    "publishedAt": "2026-12-19T19:05:09.000Z",
    "verified": "2026-12-19"
  },
  {
    "id": "occupational-pension-reform-2027",
    "category": "Pensions",
    "status": "Law in force — implementation scheduled",
    "effective": "1 January 2027",
    "title": "Germany expands occupational pension options from January",
    "summary": "The government’s 17 December explanation confirms that the remaining provisions of the second occupational pension strengthening law take effect on 1 January 2027.",
    "detail": "The reforms broaden access to collectively organised occupational pensions, including some employers not bound by collective agreements. They make it easier to retain or transfer pension entitlements when changing jobs and strengthen tax support for lower-paid workers. Individual pension arrangements, contributions and eligibility remain contract-specific.",
    "who": "Employees in Germany, particularly those at smaller employers or considering a job change.",
    "action": "Ask HR whether your employer offers a Betriebsrente, what employer contributions and fees apply, and what happens if you leave the company or Germany.",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/betriebsrente-2381928",
    "sourceName": "Federal Government",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-17",
    "route": "#budget",
    "published": "2026-12-19",
    "publishedAt": "2026-12-19T19:05:09.000Z",
    "verified": "2026-12-19"
  },
  {
    "id": "pension-division-divorce-2026",
    "category": "Pensions",
    "status": "Bundestag approved — further steps pending",
    "effective": "Vote on 17 December 2026",
    "title": "Bundestag backs changes to pension entitlement division after divorce",
    "summary": "Parliament approved changes to the division of pension rights acquired during marriage, aiming to make overlooked or concealed entitlements easier to address.",
    "detail": "The government explains that the bill would allow a later payment claim for certain pension rights not accounted for in the original court decision. It would also extend the scope to certain business-related retirement entitlements. Further legislative steps and applicability to individual cases must be checked.",
    "who": "Married or divorced people with German pension entitlements, particularly where pension rights may have been omitted.",
    "action": "Keep pension statements and relevant court documents. Do not assume existing decisions are automatically reopened; consult qualified family-law advice if affected.",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/versorgungsausgleichsgesetz-2422574",
    "sourceName": "Federal Government",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-18",
    "route": "#budget",
    "moreSources": [
      {
        "url": "https://www.bundestag.de/dokumente/textarchiv/2026/kw51-de-versorgungsausgleich-1245324",
        "label": "Bundestag · 17 December vote",
        "lang": "de"
      }
    ],
    "published": "2026-12-19",
    "publishedAt": "2026-12-19T19:05:09.000Z",
    "verified": "2026-12-19"
  },
  {
    "id": "social-benefit-standard-rates-2028-proposal",
    "category": "Everyday life",
    "status": "Cabinet-approved draft",
    "effective": "Proposed unchanged rates through 30 June 2028",
    "title": "Germany proposes keeping standard social benefit rates unchanged until mid-2028",
    "summary": "The cabinet approved a draft recalculating standard social assistance and asylum-seeker benefit amounts using newer household expenditure data.",
    "detail": "The government says existing standard amounts would remain stable until 30 June 2028, including €563 per month for a single eligible adult receiving the relevant basic assistance. The draft also proposes increasing the participation allowance for eligible children and young people from €15 to €20. These are proposed changes, not a new entitlement or a guarantee for every recipient.",
    "who": "Eligible recipients of basic social assistance and asylum-seeker benefits, and families receiving education and participation support.",
    "action": "Continue checking your individual benefit notice and eligibility. Wait for legislative adoption before relying on the proposed dates or amounts.",
    "url": "https://www.bundesregierung.de/breg-de/service/newsletter-und-abos/newsletter-verbraucherschutz/regelbedarfsermittlungsgesetz-2466226",
    "sourceName": "Federal Government",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-18",
    "route": "#everyday",
    "published": "2026-12-19",
    "publishedAt": "2026-12-19T19:05:09.000Z",
    "verified": "2026-12-19"
  },
  {
    "id": "mother-child-fund-2027",
    "category": "Family",
    "status": "Bundestag and Bundesrat approved",
    "effective": "Funding increase from 1 January 2027",
    "title": "Germany raises funding for pregnancy support in financial hardship",
    "summary": "The Bundesrat approved more funding for the Bundesstiftung Mutter und Kind on 18 December. If you need help during pregnancy, you can already apply before the birth.",
    "detail": "Annual federal funding will rise to €101 million in 2027 and €105 million in 2032. These figures are for the whole fund. Individual support depends on your circumstances and can cover maternity clothing, a first set of baby essentials or help with household costs.",
    "who": "Pregnant people facing financial hardship in Germany.",
    "action": "Contact a local pregnancy counselling centre (Schwangerschaftsberatungsstelle) during pregnancy. Ask for an appointment to apply for foundation support before the baby arrives and check which documents to bring.",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/stiftung-mutter-und-kind-2447910",
    "sourceName": "Federal Government · Bundesstiftung Mutter und Kind",
    "sourcePublished": "2026-12-18",
    "sourceLanguage": "de",
    "route": "#everyday",
    "verified": "2026-12-19",
    "published": "2026-12-19",
    "publishedAt": "2026-12-19T12:14:21.988Z"
  },
  {
    "id": "digitallicence2026",
    "category": "Transport",
    "status": "Available now",
    "effective": "Launched on 16 December 2026",
    "art": "licence",
    "title": "Germany’s digital driving licence is now available in the i-Kfz app",
    "summary": "Eligible drivers can now show their German driving licence in the i-Kfz app at police checks in Germany. The digital licence initially has no photo, so carry your passport or identity card with it.",
    "detail": "The transport ministry lists a valid driving entitlement and an identity card with the online ID function activated for setup. Keep your physical licence for trips abroad. The app does not extend the validity of a foreign licence or change exchange deadlines.",
    "who": "Drivers with a German licence who want a digital option, and people who drive across borders.",
    "action": "Check that the app displays your licence before leaving home. If you cannot complete setup or your phone is unavailable, take your physical licence.",
    "url": "https://www.bmv.de/SharedDocs/DE/Pressemitteilungen/2026/119-i-kfz-app-bundesregierung-startet-digitalen-fuehrerschein.html",
    "sourceName": "Federal Ministry of Transport · digital licence launch",
    "sourceLanguage": "de",
    "moreSources": [
      {
        "url": "https://www.bmv.de/SharedDocs/DE/Anlage/Gesetze/Gesetze-21/gesetz-zur-aenderung-des-fahrlehrergesetzes-und-andere-strassenverkehrsrechtlicher-gesetze-bgbl.pdf?__blob=publicationFile",
        "label": "Federal Law Gazette · transitional identification rule (PDF)",
        "lang": "de"
      }
    ],
    "route": "#guide/driving-licence",
    "published": "2026-11-27",
    "verified": "2026-12-19",
    "sourcePublished": "2026-12-16",
    "updatedAt": "2026-12-19T12:14:21.988Z"
  },
  {
    "id": "employment-agency-digital-contact",
    "category": "Employment",
    "title": "Bundesrat approves wider digital access to employment services",
    "summary": "The Bundesrat approved changes to how jobseekers apply for benefits and stay in touch with the Federal Employment Agency. Online forms will become the main application route.",
    "detail": "The changes allow video appointments where an in-person meeting is unnecessary. The agency already offers online registration. Check the invitation for your appointment before assuming you can attend by video.",
    "who": "People registered as unemployed with an Agentur für Arbeit.",
    "action": "Keep checking the contact channels your agency currently requires. Follow the deadlines on your notices until the agency confirms how the new arrangements apply to you.",
    "status": "Bundestag and Bundesrat approved",
    "effective": "Approved on 18 December 2026",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/kabinett-arbeitsvermittlung-digital-2446664",
    "sourceName": "Federal Government · Bundesrat approves wider digital access to employment services",
    "sourceLanguage": "de",
    "route": "#everyday",
    "published": "2026-12-14",
    "publishedAt": "2026-12-14T11:23:46.270Z",
    "verified": "2026-12-19",
    "sourcePublished": "2026-12-18",
    "moreSources": [],
    "updatedAt": "2026-12-19T12:14:21.988Z"
  },
  {
    "id": "drivingreform2026",
    "category": "Transport",
    "status": "Approved with amendments",
    "effective": "Scheduled for 1 July 2027",
    "title": "Germany’s new driving-school rules are due to start on 1 July 2027",
    "summary": "On 18 December the Bundesrat approved the driving-school regulation with amendments. The new training rules are scheduled to take effect together on 1 July 2027.",
    "who": "Learner drivers and newcomers comparing driving schools in Germany.",
    "action": "Before practising outside lessons, ask your driving school whether your state participates and what permission, supervision and insurance you need.",
    "url": "https://www.bundesrat.de/DE/plenum/bundesrat-kompakt/26/1071/1071-pk.html#top-42",
    "route": "#guide/driving-licence",
    "sourceName": "Bundesrat · December session, item 42",
    "sourceLanguage": "de",
    "detail": "Learners will be able to study theory digitally. A five-year trial would also allow supervised practice with eligible people close to the learner. States can opt out. Learners must first pass the theory test, complete at least six practical training units and meet further conditions.",
    "moreSources": [
      {
        "url": "https://www.bundesrat.de/SharedDocs/drucksachen/2026/0301-0400/365-26%28B%29.pdf?__blob=publicationFile&v=1",
        "label": "Bundesrat · resolution of 18 December (PDF)",
        "lang": "de"
      },
      {
        "url": "https://www.bmv.de/SharedDocs/DE/Anlage/Gesetze/Gesetze-21/gesetz-zur-aenderung-des-fahrlehrergesetzes-und-andere-strassenverkehrsrechtlicher-gesetze-bgbl.pdf?__blob=publicationFile",
        "label": "Federal Law Gazette · driving-instructor reform (PDF)",
        "lang": "de"
      }
    ],
    "published": "2026-11-24",
    "verified": "2026-12-23",
    "sourcePublished": "2026-12-22",
    "updatedAt": "2026-12-23T22:04:15.797Z"
  },
  {
    "id": "digitalproduct2026",
    "category": "Consumer rights",
    "status": "In force",
    "effective": "9 December 2026",
    "art": "software",
    "title": "Germany’s product liability rules now cover software and AI",
    "summary": "From 9 December 2026, expanded product liability rules cover software and AI. They can make manufacturers, and in certain circumstances other businesses, responsible for damage caused by defective products.",
    "detail": "The new EU directive applies to products placed on the market or put into service after 9 December 2026; older products are subject to transitional rules. For a connected appliance that damages other property because of defective software, the product version, timing and type of damage can matter. A normal return or warranty claim follows a different process.",
    "who": "People using software or connected products in Germany who experience damage from a defect.",
    "action": "Keep purchase records, software version details and evidence of the damage. Seek consumer advice if you are unsure which liability rules apply.",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/produkthaftung-digitalisierung-ki-2399966",
    "sourceName": "Federal Government · Germany’s product liability rules now cover software and AI",
    "sourceLanguage": "de",
    "route": "#everyday",
    "published": "2026-11-27",
    "verified": "2026-12-19",
    "sourcePublished": "2026-12-09",
    "moreSources": [
      {
        "url": "https://www.bundesregierung.de/breg-de/aktuelles/neuregelungen-dezember-2026-2462734",
        "label": "Federal government · December rule changes",
        "lang": "de"
      },
      {
        "url": "https://eur-lex.europa.eu/eli/dir/2024/2853/oj/eng",
        "label": "EU product liability directive · scope and transitional rules",
        "lang": "en"
      }
    ],
    "updatedAt": "2026-12-19T12:14:21.988Z"
  },
  {
    "id": "income-tax-2027-payroll-transition",
    "category": "Tax",
    "status": "Proposed reform",
    "effective": "No confirmed start date",
    "title": "Germany’s 2027 income tax reform still needs parliamentary approval",
    "summary": "The federal government confirmed on 18 December that the income tax reform still needs both Bundestag and Bundesrat approval. The separate January payroll instruction is already available.",
    "detail": "The draft raises the annual basic tax-free allowance (Grundfreibetrag) from €12,348 to €12,564 in 2027 and €12,900 in 2028. Monthly child benefit (Kindergeld) would rise from €259 to €267 and then €272 per child. Combined child tax allowances would rise to €10,056 and €10,236 respectively, and the employee expense allowance (Arbeitnehmer-Pauschbetrag) from €1,230 to €1,430. The draft also reduces the tradespeople’s tax credit from 20% to 15% (maximum €1,200 to €900) and raises the uniform flat tax on mini-jobs from 2% to 5%. None of these proposed changes is a guaranteed January take-home-pay increase.",
    "who": "Employees, families, mini-job workers and households claiming tradespeople's expenses in Germany.",
    "action": "Keep proposed allowances out of your budget until confirmed. For the temporary wage-tax calculation, see the January payroll guidance.",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/einkommensteuerreform-2027-2451192",
    "sourceName": "Federal Government · Germany’s 2027 income tax reform still needs parliamentary approval",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-18",
    "route": "#salary",
    "moreSources": [
      {
        "url": "https://www.bundesfinanzministerium.de/Content/DE/Downloads/Steuern/Steuerarten/Lohnsteuer/Programmablaufplan/2026-12-04-berechnung-ermittlung-LSt-ab-Januar-2027.pdf?__blob=publicationFile&v=3",
        "label": "Federal Ministry of Finance · 4 December payroll instruction",
        "lang": "de"
      },
      {
        "url": "https://www.bundestag.de/presse/hib/kurzmeldungen-1221672",
        "label": "Bundestag · income-tax reform draft",
        "lang": "de"
      }
    ],
    "published": "2026-12-07",
    "publishedAt": "2026-12-07T13:48:38.000Z",
    "verified": "2026-12-19",
    "updatedAt": "2026-12-19T12:14:21.988Z",
    "relatedStory": "january-2027-payroll-transition"
  },
  {
    "id": "tk-2027-contribution-decision",
    "category": "Insurance",
    "title": "TK confirms its additional contribution will stay at 2.69% in 2027",
    "summary": "Techniker Krankenkasse’s board voted on 18 December to keep its additional health insurance contribution at 2.69% for 2027. The total general rate stays at 17.29%.",
    "detail": "For employees on the general rate, the employer and employee each pay half. The 2.69% additional contribution is already included in the 17.29% total. The amount on your payslip also depends on the earnings subject to contributions.",
    "who": "TK members comparing January take-home pay or choosing a statutory health insurer.",
    "action": "When checking your January payslip, compare the health insurance deduction with your share of the total rate. In a calculator that asks only for the additional contribution, enter 2.69%.",
    "status": "Approved",
    "effective": "2027 contribution year",
    "url": "https://www.tk.de/presse/themen/gesundheitssystem/selbstverwaltung/zusatzbeitrag-2027-stabil-2231500",
    "sourceName": "Techniker Krankenkasse · board decision",
    "sourceLanguage": "de",
    "route": "#salary",
    "published": "2026-12-14",
    "publishedAt": "2026-12-14T11:23:46.270Z",
    "verified": "2026-12-23",
    "updatedAt": "2026-12-23T22:04:15.797Z",
    "sourcePublished": "2026-12-18"
  },
  {
    "id": "organ-donation-2030",
    "category": "Healthcare",
    "route": "#healthcare",
    "status": "Bundestag and Bundesrat approved",
    "effective": "1 January 2030",
    "title": "Germany approves an opt-out system for organ donation from 2030",
    "summary": "The current consent rules continue through 2029. The Bundesrat has approved a change for organ and tissue donation after death from 1 January 2030.",
    "detail": "Under the new system, eligible adults can be considered for donation unless they have objected. Relatives will still be asked whether they know the person’s wishes. Separate rules apply to children under 18.",
    "who": "Adults living in Germany and families discussing medical decisions.",
    "action": "No immediate action is required. You can already record your wishes in the official register or on a donor card and tell someone close to you where to find them.",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/faq-organspende-2194126",
    "sourceName": "Federal Government",
    "sourceLanguage": "de",
    "published": "2026-12-18",
    "publishedAt": "2026-12-18T21:33:55.216Z",
    "verified": "2026-12-18",
    "moreSources": []
  },
  {
    "id": "digital-receipts-2028",
    "category": "Everyday life",
    "route": "#everyday",
    "status": "Bundestag and Bundesrat approved",
    "effective": "From 2028",
    "title": "Digital receipts to replace automatic paper slips from 2028",
    "summary": "The Bundesrat approved the switch to digital receipt access. Shops will be able to provide receipts through a QR code, a download link or a customer account.",
    "detail": "The change concerns how a shop provides your receipt. If you need proof of purchase later, a screenshot of a QR code may be less useful than the receipt itself.",
    "who": "Shoppers keeping records for returns, work expenses or reimbursements.",
    "action": "Download the receipt while the link is available. Check the date, merchant and amount before saving it.",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/abschaffung-bonpflicht-2453568",
    "sourceName": "Federal Government",
    "sourceLanguage": "de",
    "published": "2026-12-18",
    "publishedAt": "2026-12-18T21:33:55.216Z",
    "verified": "2026-12-18",
    "moreSources": []
  },
  {
    "id": "sugarydrinktax2028vote",
    "category": "Tax",
    "status": "Bundestag and Bundesrat approved",
    "effective": "1 January 2028",
    "title": "Germany approves a tax on sugary drinks from 2028",
    "summary": "The Bundesrat approved a levy on qualifying sugar-sweetened drinks starting in January 2028.",
    "detail": "The Bundestag text sets three rates of 25, 30 and 35 cents per litre, with exceptions for some drinks. The amount depends on sugar content. The final shelf price is still set by sellers, so a tax amount does not predict the exact increase for a particular bottle.",
    "who": "People buying packaged drinks in Germany and businesses that sell them.",
    "action": "Compare sugar per 100 ml and the price per litre. The levy does not start in January 2027.",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/zuckergetraenkesteuer-2457018",
    "sourceName": "Federal Government",
    "sourcePublished": "2026-12-18",
    "route": "#budget",
    "sourceLanguage": "de",
    "published": "2026-11-28",
    "verified": "2026-12-18",
    "updatedAt": "2026-12-18T21:33:55.216Z",
    "moreSources": [
      {
        "url": "https://www.bundestag.de/dokumente/textarchiv/2026/kw48-de-haushaltsgesetz-2027-zweite-lesung-1232354",
        "label": "Bundestag · 2027 budget and accompanying bill",
        "lang": "de"
      }
    ]
  },
  {
    "id": "customs2026vote",
    "category": "Banking",
    "status": "Bundestag and Bundesrat approved",
    "effective": "Approved on 18 December 2026",
    "title": "Bundesrat clears stronger customs powers against financial crime",
    "summary": "Germany’s customs authority will gain additional powers to investigate financial crime and money laundering.",
    "who": "People and businesses with cross-border financial activity; ordinary remitters should not assume their transfer limits changed",
    "action": "Keep bank statements and supporting documents for large transfers and respond to verification requests through your bank’s official channels.",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/zollfinanzgerechtigkeitsgesetz-2449398",
    "route": "#tax",
    "sourceName": "Federal Government",
    "sourceLanguage": "de",
    "detail": "The approval concerns enforcement powers. It does not announce a new general limit for ordinary transfers from Germany to India or other countries.",
    "published": "2026-11-13",
    "verified": "2026-12-18",
    "updatedAt": "2026-12-18T21:33:55.216Z",
    "moreSources": [
      {
        "url": "https://www.bundestag.de/dokumente/textarchiv/2026/kw46-de-finanzkriminalitaet-1231490",
        "label": "German Bundestag · customs enforcement vote",
        "lang": "de"
      }
    ],
    "sourcePublished": "2026-12-18"
  },
  {
    "id": "annualtax2026committee",
    "category": "Tax",
    "status": "Bundestag and Bundesrat approved",
    "effective": "Bundesrat approval on 18 December 2026",
    "title": "Annual Tax Act clears the Bundesrat",
    "summary": "The Bundesrat approved the 2026 Annual Tax Act after the Bundestag vote in November. The package includes changes to tax relief for energy renovations.",
    "who": "Employees on longer assignments, cross-border EU/EEA families and taxpayers with tax interest as well as homeowners planning energy upgrades.",
    "action": "Keep assignment letters or child residence records where relevant. Keep contracts, invoices and payment records. Check the published rules for your project and tax year before counting on a deduction.",
    "url": "https://www.bundestag.de/dokumente/textarchiv/2026/kw46-de-jahressteuergesetz-1232588",
    "route": "#tax",
    "sourceName": "German Bundestag · Annual Tax Act vote",
    "sourceLanguage": "de",
    "detail": "The Bundestag text retained the 48-month first-workplace assignment period and addressed child allowances for children living elsewhere in the EU or EEA and interest on tax arrears and refunds. The parliamentary vote is separate from the start date of each provision. For renovation work, the relevant dates and eligibility conditions matter when estimating relief.",
    "published": "2026-11-11",
    "verified": "2026-12-18",
    "updatedAt": "2026-12-18T21:33:55.216Z",
    "moreSources": [
      {
        "url": "https://www.welt.de/article6b2526fa8046f03a1d38c29d",
        "label": "WELT · Bundesrat vote",
        "lang": "de"
      }
    ]
  },
  {
    "id": "childsupplements2027vote",
    "category": "Family",
    "status": "Bundestag and Bundesrat approved",
    "effective": "From January 2027",
    "title": "Budget package keeps the supplement alongside Kinderzuschlag",
    "summary": "The approved budget package retains the immediate supplement paid with Kinderzuschlag. A separate supplement under the Asylum Seekers’ Benefits Act is ending.",
    "detail": "The two payments share the name Sofortzuschlag. For existing asylum-benefit awards, transitional arrangements can affect the final payment month. The Bundestag text allows transitional payments for qualifying existing awards through May 2027 at the latest.",
    "who": "Families receiving Kinderzuschlag or the Sofortzuschlag under the Asylum Seekers’ Benefits Act.",
    "action": "Check which benefit is named on your notice. Ask the issuing office to confirm your last payment month if you receive the asylum-benefit supplement.",
    "url": "https://www.bundestag.de/dokumente/textarchiv/2026/kw48-de-haushaltsgesetz-2027-dritte-lesung-1232350",
    "sourceName": "Bundestag · 2027 budget and accompanying bill vote",
    "sourcePublished": "2026-11-27",
    "route": "#everyday",
    "sourceLanguage": "de",
    "published": "2026-11-28",
    "verified": "2026-12-18",
    "updatedAt": "2026-12-18T21:33:55.216Z",
    "moreSources": [
      {
        "url": "https://www.bundesregierung.de/breg-de/bundesregierung/bundeskanzleramt/stromsteuer-spritpreisdeckel-2461514",
        "label": "Federal Government",
        "lang": "de"
      }
    ]
  },
  {
    "id": "rental-reform-bundestag-2026",
    "category": "Housing",
    "title": "Bundestag backs tighter rules for furnished flats and index rents",
    "summary": "MPs approved changes on 17 December covering furniture charges, temporary rentals and rent increases tied to inflation. The vote alone does not change your rent.",
    "detail": "The bill would link furniture surcharges to the current value of the furnishings. It would also limit how much of a sharp rise in inflation could be passed on through an Indexmiete in areas with tight housing markets. These are separate checks. A furnished flat can also have an index clause.",
    "who": "Tenants comparing furnished flats or reviewing an index-linked rent increase.",
    "action": "Ask for the base rent, furniture charge and running costs separately. Keep the listing, inventory and lease. If you have received a rent increase, seek advice promptly before changing your payment.",
    "route": "#guide/housing",
    "status": "Bundestag approved — further steps pending",
    "effective": "Vote on 17 December 2026",
    "url": "https://www.bundestag.de/dokumente/textarchiv/2026/kw51-de-mietrecht-1245302",
    "sourceName": "German Bundestag",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-17",
    "published": "2026-12-17",
    "publishedAt": "2026-12-17T12:55:06.563Z",
    "verified": "2026-12-17"
  },
  {
    "id": "fibre-expansion-vote-2026",
    "category": "Everyday life",
    "title": "Bundestag backs faster fibre rollout inside apartment buildings",
    "summary": "A bill approved on 17 December aims to speed up fibre and mobile network expansion, including the final connection from a building entrance to individual flats.",
    "detail": "The bill addresses when providers can extend fibre throughout a building and sets out common technical standards for new internal networks. A fibre connection in the basement does not tell you when service can start in your flat.",
    "who": "Renters moving home or considering a switch from DSL or cable.",
    "action": "Ask the provider whether the fibre socket is already in your flat, who arranges access and when activation is confirmed. Check the end date of your existing contract before agreeing to a switch.",
    "route": "#everyday",
    "status": "Bundestag approved — further steps pending",
    "effective": "Vote on 17 December 2026",
    "url": "https://www.bundestag.de/dokumente/textarchiv/2026/kw51-de-telekommunikationsgesetz-1244626",
    "sourceName": "German Bundestag",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-17",
    "published": "2026-12-17",
    "publishedAt": "2026-12-17T12:55:06.563Z",
    "verified": "2026-12-17"
  },
  {
    "id": "home-care-statistics-2025",
    "category": "Healthcare",
    "title": "Nearly nine in ten people needing long-term care receive it at home",
    "summary": "New figures from Destatis show that 5.6 million people in Germany received care at home in December 2025, representing 87% of those recognised as needing long-term care.",
    "detail": "Of the people cared for at home, 3.7 million with care grades 2 to 5 received only the cash care allowance (Pflegegeld) and were mainly supported by relatives. Another 1.1 million received some or all of their care from outpatient services. These figures describe care arrangements in 2025.",
    "who": "Families organising care for a relative living in Germany.",
    "action": "Write down the everyday tasks your relative needs help with. Ask their Pflegekasse for a care consultation and compare support from relatives with visits from a local care service.",
    "route": "#healthcare",
    "status": "Official statistics",
    "effective": "December 2025 data",
    "url": "https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/12/PD26_444_224.html",
    "sourceName": "Federal Statistical Office (Destatis)",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-17",
    "published": "2026-12-17",
    "publishedAt": "2026-12-17T12:55:06.563Z",
    "verified": "2026-12-17",
    "archived": true
  },
  {
    "id": "gender-pay-gap-2026",
    "category": "Employment",
    "title": "Germany’s hourly gender pay gap falls to 15% in 2026",
    "summary": "Women earned an average of €23.80 gross per hour and men €27.92 under the EU comparison method. The unadjusted gap fell from 16% in 2025.",
    "detail": "The €4.12 difference compares averages across jobs and seniority levels. It cannot tell you what two people doing the same work at one employer earn. Destatis reported a gap of 6% in eastern Germany and 16% in western Germany.",
    "who": "Employees comparing pay and applicants weighing offers with different working hours.",
    "action": "Compare guaranteed annual gross pay for the same weekly hours. List discretionary bonuses separately and ask which pay grade and experience step the offer uses.",
    "route": "#salary",
    "status": "Official statistics",
    "effective": "2026 earnings",
    "url": "https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/12/PD26_438_621.html",
    "sourceName": "Federal Statistical Office (Destatis)",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-16",
    "published": "2026-12-17",
    "publishedAt": "2026-12-17T12:55:06.563Z",
    "verified": "2026-12-17"
  },
  {
    "id": "kindergeld-january-2027",
    "category": "Family",
    "title": "January 2027 Kindergeld payments run from 8 to 26 January",
    "summary": "The last digit of your Kindergeld number determines your transfer date. If you also receive Kinderzuschlag, the Familienkasse pays both benefits together.",
    "detail": "For a number ending in 9, the December transfer is scheduled for 16 December and the next one for 26 January. That leaves 41 days between payments, which matters if rent is due early in January.",
    "metricsCaption": "January 2027 transfers by final digit (Endziffer)",
    "metrics": [
      [
        "Digit 0",
        "8 January"
      ],
      [
        "Digit 1",
        "11 January"
      ],
      [
        "Digit 2",
        "12 January"
      ],
      [
        "Digit 3",
        "14 January"
      ],
      [
        "Digit 4",
        "15 January"
      ],
      [
        "Digit 5",
        "18 January"
      ],
      [
        "Digit 6",
        "19 January"
      ],
      [
        "Digit 7",
        "22 January"
      ],
      [
        "Digit 8",
        "25 January"
      ],
      [
        "Digit 9",
        "26 January"
      ]
    ],
    "who": "Families receiving German child benefit or the child supplement.",
    "action": "Find the Kindergeldnummer on your Familienkasse letter. Match its last digit to the schedule above and plan any early January bills around that date. Weekends and holidays can affect when the money arrives.",
    "status": "Official schedule",
    "effective": "January 2027",
    "url": "https://www.arbeitsagentur.de/familie-und-kinder/auszahlungstermine",
    "sourceName": "Federal Employment Agency · payment calendar",
    "route": "#budget",
    "sourceLanguage": "de",
    "published": "2026-12-16",
    "publishedAt": "2026-12-16T18:06:50.722Z",
    "verified": "2026-12-16"
  },
  {
    "id": "health-commission-december-2026",
    "category": "Healthcare",
    "title": "Germany reviews 76 proposals for statutory health insurance",
    "summary": "On 15 December, Germany’s Health Ministry received a second report from the independent FinanzKommission Gesundheit on how to fund healthcare over the longer term.",
    "detail": "The commission looked at how statutory insurers could use contributions more efficiently while maintaining access to care. The ministry will review the proposals. The report itself changes neither your coverage nor your payroll deductions.",
    "who": "Members of statutory health insurance funds checking what will change in January.",
    "action": "For a January salary estimate, use the additional contribution rate confirmed by your own health insurer. You do not need to change your membership because of this report.",
    "status": "Recommendations under review",
    "effective": "No effective date",
    "url": "https://www.bundesgesundheitsministerium.de/presse/pressemitteilungen/zweiter-bericht-finanzkommission-gesundheit",
    "sourceName": "Federal Ministry of Health · second commission report",
    "sourcePublished": "2026-12-15",
    "route": "#healthcompare",
    "sourceLanguage": "de",
    "published": "2026-12-16",
    "publishedAt": "2026-12-16T18:06:50.722Z",
    "verified": "2026-12-16"
  },
  {
    "id": "minijob-limit-january-2027",
    "category": "Employment",
    "title": "Minijob earnings limit rises to €633 a month in January",
    "summary": "From 1 January 2027, the statutory minimum wage rises from €13.90 to €14.60 an hour. The Minijob earnings limit rises with it.",
    "detail": "The €633 limit applies to average monthly earnings. For a full year that comes to €7,596. At €15 an hour, 42 hours a month would pay €630 before any extra payments. A regular 43 hours would pay €645, above the limit.",
    "who": "People planning their January shifts in a German Minijob with an earnings limit.",
    "action": "Multiply your hourly rate by your planned monthly hours. If your shifts vary or you expect a bonus, ask payroll to check your projected earnings before you agree to extra shifts.",
    "effective": "From 1 January 2027",
    "url": "https://magazin.minijob-zentrale.de/minijob-grenze-2027/",
    "sourceName": "Minijob-Zentrale · 2027 earnings limit",
    "sourcePublished": "2026-10-07",
    "status": "Approved",
    "sourceLanguage": "de",
    "route": "#salary",
    "published": "2026-12-15",
    "publishedAt": "2026-12-15T17:59:17.580Z",
    "verified": "2026-12-15"
  },
  {
    "id": "aok-bayern-contribution-2027",
    "category": "Insurance",
    "title": "AOK Bayern keeps its 2027 additional contribution at 2.69%",
    "summary": "On 15 December, the AOK Bayern board confirmed that members will pay the same additional contribution rate for a third year.",
    "detail": "The 2.69% figure is the additional rate (Zusatzbeitrag) for AOK Bayern. Other regional AOK funds set their own rates, so living or working in Bavaria alone does not determine which figure to use.",
    "who": "Employees insured with AOK Bayern who are estimating their January take-home pay.",
    "action": "Check the fund name on your health insurance card. If it says AOK Bayern, select 2027 in the salary calculator and enter 2.69 in the additional contribution field.",
    "effective": "2027 contributions",
    "url": "https://www.aok.de/pp/bayern/pm/verwaltungsrat-der-aok-bayern-beschliesst-stabilen-zusatzbeitrag-fuer-2027/",
    "sourceName": "AOK Bayern · board decision",
    "sourcePublished": "2026-12-15",
    "status": "Approved",
    "sourceLanguage": "de",
    "route": "#salary",
    "published": "2026-12-15",
    "publishedAt": "2026-12-15T17:59:17.580Z",
    "verified": "2026-12-15"
  },
  {
    "id": "aok-rps-contribution-2027",
    "category": "Insurance",
    "title": "AOK Rheinland-Pfalz/Saarland sets its 2027 additional rate at 2.68%",
    "summary": "The regional insurer’s board confirmed the rate on 14 December. It applies to members of AOK Rheinland-Pfalz/Saarland.",
    "detail": "The additional rate sits on top of the standard 14.6% health insurance rate. Together they come to 17.28% before the employer and employee split. Other regional AOK funds set their own rates.",
    "who": "Employees insured with AOK Rheinland-Pfalz/Saarland who are checking their January payslip.",
    "action": "Check the full insurer name on your membership record. If it matches, enter 2.68 in the salary calculator’s 2027 additional rate field. Entering the combined rate would count the standard contribution twice.",
    "status": "Approved",
    "effective": "2027 contributions",
    "url": "https://www.aok.de/pp/rps/pm/zusatzbeitrag-2027/",
    "sourceName": "AOK Rheinland-Pfalz/Saarland · board decision",
    "sourceLanguage": "de",
    "route": "#salary",
    "published": "2026-12-15",
    "publishedAt": "2026-12-15T08:07:29.906Z",
    "verified": "2026-12-15",
    "sourcePublished": "2026-12-14"
  },
  {
    "id": "january-2027-payroll-transition",
    "category": "Tax",
    "title": "Why your January 2027 wage tax may change on a later payslip",
    "summary": "The Finance Ministry has instructed employers to use the 2026 wage-tax calculation temporarily from January 2027.",
    "detail": "The ministry will announce when payroll teams should switch to the 2027 calculation. Employers will generally need to correct withholding once the transition ends. This concerns wage tax. Social insurance contributions have separate rules.",
    "who": "Employees comparing January take-home pay with a salary estimate or a December payslip.",
    "action": "Keep your January payslip and check later statements for a correction. Compare the Lohnsteuer line separately from pension and health contributions. The calculator labels 2027 estimates as provisional.",
    "status": "Official guidance",
    "effective": "From January 2027 · transitional procedure",
    "url": "https://www.bundesfinanzministerium.de/Content/DE/Downloads/Steuern/Steuerarten/Lohnsteuer/Programmablaufplan/2026-12-04-berechnung-ermittlung-LSt-ab-Januar-2027.pdf?__blob=publicationFile&v=3",
    "sourceName": "Federal Ministry of Finance · payroll instructions",
    "sourceLanguage": "de",
    "route": "#salary",
    "published": "2026-12-15",
    "publishedAt": "2026-12-15T08:07:29.906Z",
    "verified": "2026-12-15",
    "sourcePublished": "2026-12-04",
    "relatedStory": "income-tax-2027-payroll-transition"
  },
  {
    "id": "db-ticket-reactivation-december-2026",
    "category": "Transport",
    "title": "Missed DB’s Deutschlandticket deadline? You can still reactivate by 31 December",
    "summary": "If Deutsche Bahn marked your subscription for cancellation because you missed the 30 November consent deadline, you can still keep it for January.",
    "detail": "Check whether your subscription says “Kündigung eingeleitet” (cancellation initiated). DB offers reactivation through the cancellation date of 31 December 2026. Orders placed from 15 October 2026 already included the new terms and require no separate consent.",
    "who": "Customers who ordered their Deutschlandticket through DB. Other transport providers may have different procedures.",
    "action": "Open the subscription in DB Navigator or the Aboportal and choose “Abo reaktivieren”. If someone else ordered the ticket for you, ask that person to check it. Confirm the subscription is active before travelling in January.",
    "status": "In effect",
    "effective": "Reactivation available through 31 December 2026",
    "url": "https://www.bahn.de/faq/gk/angebot/zeitkarten/deutschland-ticket",
    "sourceName": "Deutsche Bahn · subscription FAQ",
    "sourceLanguage": "de",
    "route": "#everyday",
    "published": "2026-12-14",
    "publishedAt": "2026-12-14T11:23:46.270Z",
    "verified": "2026-12-14",
    "archived": true
  },
  {
    "id": "berlin-wustermark-re4-december-2026",
    "category": "Transport",
    "status": "In effect",
    "effective": "13 December 2026",
    "title": "Berlin’s RE4 returns to Wustermark as rail works continue",
    "summary": "From 13 December, the RE4 from Berlin runs to Wustermark again. Travellers continuing towards Rathenow still need to plan for replacement buses.",
    "detail": "The timetable change also restores RB35 trains between Wolfsburg and Mieste at least every two hours. Stendal gains nine additional pairs of Intercity stops each day during work on the Hannover–Berlin corridor.",
    "who": "Commuters in Berlin, Brandenburg, Saxony-Anhalt and Lower Saxony.",
    "action": "Check the full journey in DB Navigator for your travel date. Look up the replacement bus stop and allow time to change at Wustermark.",
    "url": "https://www.deutschebahn.com/de/presse/pressestart_zentrales_uebersicht/Hannover-Berlin-Verbesserungen-beim-Verkehrskonzept-ab-Mitte-Dezember--14097488",
    "sourceName": "Deutsche Bahn",
    "sourceLanguage": "de",
    "sourcePublished": "2026-11-20",
    "route": "#everyday",
    "published": "2026-12-13",
    "publishedAt": "2026-12-13T22:49:53.695Z",
    "verified": "2026-12-13"
  },
  {
    "id": "private-retirement-reform-2027",
    "category": "Pensions",
    "status": "Law in force — implementation scheduled",
    "effective": "New products scheduled for 1 January 2027",
    "title": "Germany’s new subsidised private pension products are scheduled for January 2027",
    "summary": "Germany is replacing the old Riester model for new contracts with more flexible subsidised retirement products, including a retirement investment account without a capital guarantee.",
    "detail": "The Bundestag adopted the reform on 27 March 2026 and the Bundesrat consented on 8 May. The law entered into force in late May, with implementation planned for January 2027. The government’s 16 November explanation describes a basic annual subsidy of up to €540 for eligible savers under the new contribution formula and a 1% cost limit for the standard account. Existing Riester contracts can continue; switching is voluntary. Investments without a guarantee can lose value, and eligibility and taxation depend on individual circumstances.",
    "who": "Employees and potentially eligible self-employed people in Germany, including expats planning long-term retirement savings.",
    "action": "If you already have Riester, do not assume that your contract ends automatically. Check the eligibility rules, costs, withdrawal conditions and consequences of leaving Germany before choosing a product. Check provider availability from January.",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/reform-private-altersvorsorge-2400072",
    "sourceName": "Federal government · private retirement provision reform",
    "sourceLanguage": "de",
    "sourcePublished": "2026-11-16",
    "route": "#budget",
    "published": "2026-12-10",
    "publishedAt": "2026-12-10T08:52:10.000Z",
    "verified": "2026-12-10"
  },
  {
    "id": "temu-eu-consumer-commitments-2026",
    "category": "Consumer protection",
    "status": "Commitments accepted — compliance monitored",
    "effective": "26 November 2026 (announcement)",
    "title": "Temu commits to clearer prices and easier returns for EU shoppers",
    "summary": "European consumer authorities accepted commitments from Temu to improve returns, refunds, customer support and price transparency across the EU and EEA.",
    "detail": "The coordinated action included German, Belgian and Irish authorities. Temu committed to processing refunds within 14 days, making withdrawal forms available in EU and EEA languages, showing applicable taxes and fees before checkout, and addressing misleading discounts, reviews and pressure-selling practices. Authorities say many changes have already been implemented and will monitor further compliance. This is enforcement of existing consumer protection rules, not a new blanket refund entitlement for every purchase.",
    "who": "People in Germany and elsewhere in the EU or EEA who shop on Temu.",
    "action": "Keep your order confirmation, the final checkout price, return request and tracking evidence. Check the return conditions that apply to the particular goods and report unresolved consumer-rights issues to the appropriate consumer authority.",
    "url": "https://commission.europa.eu/topics/consumers/consumer-rights-and-complaints/enforcement-consumer-protection/coordinated-actions/market-places-and-digital-services_en",
    "sourceName": "European Commission · consumer protection coordinated actions",
    "sourceLanguage": "en",
    "sourcePublished": "2026-11-26",
    "route": "#budget",
    "moreSources": [
      {
        "url": "https://www.ccpc.ie/news-and-media/news/article/2026/11/26/ccpc-and-eu-consumer-authorities-secure-consumer-protection-commitments-from-temu",
        "label": "Ireland’s Competition and Consumer Protection Commission · 26 November 2026",
        "lang": "en"
      }
    ],
    "published": "2026-12-10",
    "publishedAt": "2026-12-10T08:52:10.000Z",
    "verified": "2026-12-10"
  },
  {
    "id": "eu-digital-travel-agreement-2026",
    "category": "Travel",
    "status": "Provisional agreement",
    "effective": "Formal approval and rollout pending",
    "title": "EU agrees on a voluntary digital travel credential",
    "summary": "EU negotiators agreed on a way for travellers to share passport data with border authorities before a journey.",
    "detail": "The planned EU app would copy information from the chip in an eligible travel document. EU and non-EU travellers could choose to send those details in advance. Formal adoption and a rollout are still ahead.",
    "who": "People crossing the EU’s external borders, including travellers between India and Germany.",
    "action": "Carry your physical passport and the entry documents required for your journey. There is no new app to enrol in under this agreement today.",
    "url": "https://www.consilium.europa.eu/en/press/press-releases/2026/12/01/eu-agrees-on-digital-travel-system-to-make-travel-easier-and-enhance-security-at-borders/",
    "sourceName": "Council of the European Union",
    "sourcePublished": "2026-12-01",
    "route": "#residency",
    "sourceLanguage": "en",
    "published": "2026-12-10",
    "publishedAt": "2026-12-10T08:52:10.000Z",
    "verified": "2026-12-10"
  },
  {
    "id": "rbi-bank-foreign-exchange-disclosures-2026",
    "category": "Banking",
    "status": "RBI announcement",
    "effective": "3 December 2026",
    "title": "Indian banks publish service details for foreign-exchange transactions",
    "summary": "The Reserve Bank of India says customers can find foreign-exchange service information through participating banks’ homepages.",
    "detail": "The disclosures cover required documents, charges, expected processing times, who approves a request and whom to contact for escalation. The details depend on the bank and transaction.",
    "who": "Customers arranging a foreign-exchange transaction through an Indian authorised dealer category-I bank.",
    "action": "Find the foreign-exchange section on your bank’s homepage. Check the documents and charges for your transaction and save the escalation contact before submitting.",
    "url": "https://www.rbi.org.in/scripts/BS_PressReleaseDisplay.aspx?prid=64111",
    "sourceName": "Reserve Bank of India",
    "sourcePublished": "2026-12-03",
    "route": "#budget",
    "sourceLanguage": "en",
    "published": "2026-12-10",
    "publishedAt": "2026-12-10T08:52:10.000Z",
    "verified": "2026-12-10"
  },
  {
    "id": "ice4-family-seats-2027",
    "category": "Rail travel",
    "status": "Operator plan announced",
    "effective": "Expansion planned from 2027",
    "title": "Deutsche Bahn plans more family seats on ICE 4 trains",
    "summary": "Deutsche Bahn plans to add around 800 seats to designated family areas across its ICE 4 fleet.",
    "detail": "The operator describes this as an increase of around 40% in family-area seats on those trains. The expansion begins from 2027. Availability on a particular service will depend on the train and rollout.",
    "who": "Families booking long-distance train travel in Germany.",
    "action": "When booking, open the seat map for your chosen train and check the family area before reserving seats.",
    "url": "https://www1.deutschebahn.com/de/presse/pressestart_zentrales_uebersicht/-Next-Level-ICE-Deutsche-Bahn-startet-Serviceoffensive-im-Fernverkehr-14110226",
    "sourceName": "Deutsche Bahn",
    "sourcePublished": "2026-12-09",
    "route": "#everyday",
    "sourceLanguage": "de",
    "published": "2026-12-10",
    "publishedAt": "2026-12-10T08:52:10.000Z",
    "verified": "2026-12-10"
  },
  {
    "id": "india-arrival-card-foreign-passport-oci",
    "category": "India travel",
    "status": "Current travel reminder",
    "effective": "e-Arrival Card introduced 1 October 2025",
    "title": "Travelling to India? Check which arrival forms apply to your passport",
    "summary": "Foreign-passport travellers, including OCI cardholders, must submit India’s e-Arrival Card within the 72 hours before arrival.",
    "detail": "The e-Arrival Card records immigration details. Travellers still need their passport and applicable visa or OCI documentation. The Indian visa portal separately directs all passengers to complete the Air Suvidha self-declaration before reaching immigration.",
    "who": "Travellers flying from Germany to India, particularly families travelling on different passports.",
    "action": "Check each traveller’s passport. Use India Visa Online for foreign-passport and OCI arrivals. Indian passport holders can go directly to the separate all-passenger guidance. Recheck the official portal before departure.",
    "url": "https://iato.in/circular-get?id=eyJpdiI6InhrUk1zSjd3WnBqY0p5MGR2aVc5SXc9PSIsInZhbHVlIjoiTVNkUlhGT2hMOTRLSDR3dm11K21odz09IiwibWFjIjoiY2IwNzMxNzcyYmY5NjdmMjA4ZDczNzdiMzI0OWRiODQ1YWI4MDJhZTI2YWQ3MGQxN2YyNWU5OTFkM2UxZTU1NSIsInRhZyI6IiJ9",
    "sourceName": "Indian Association of Tour Operators · arrival circular",
    "sourcePublished": "2025-10-07",
    "route": "#residency",
    "sourceLanguage": "en",
    "moreSources": [
      {
        "label": "India Visa Online · Bureau of Immigration",
        "url": "https://indianvisaonline.gov.in/",
        "lang": "en"
      }
    ],
    "published": "2026-12-10",
    "publishedAt": "2026-12-10T08:52:10.000Z",
    "verified": "2026-12-10"
  },
  {
    "id": "india-messaging-app-sim-binding-december-2026",
    "category": "India connectivity",
    "status": "Direction issued",
    "effective": "From 1 January 2027",
    "title": "What India’s SIM-linking direction means for messaging apps using Indian numbers",
    "summary": "India’s Department of Telecommunications has instructed covered messaging providers to link new accounts to the registered SIM from 1 January 2027. For existing accounts, providers should first try an automatic check.",
    "detail": "If you use an Indian number in Germany, a dual-SIM phone or a missing registered SIM may trigger an in-app prompt. Providers should offer help before gradually restricting access or logging an account out. A linked desktop or laptop can still use the web version without its own SIM.",
    "who": "Residents of Germany who use WhatsApp or another covered service with an Indian number.",
    "action": "Keep the SIM for your registered number available and follow instructions inside the app. Existing users do not all have to register again on 1 January.",
    "url": "https://www.dot.gov.in/static/uploads/2026/12/e65fb79e433a534949325d3e903fa38a.pdf",
    "sourceName": "India’s Ministry of Communications · implementation notice (PDF)",
    "sourcePublished": "2026-12-12",
    "route": "#everyday",
    "sourceLanguage": "en",
    "published": "2026-12-10",
    "publishedAt": "2026-12-10T08:52:10.000Z",
    "verified": "2026-12-23",
    "updatedAt": "2026-12-23T22:04:15.797Z"
  },
  {
    "id": "saxony-anhalt-siegmund-elected-2026",
    "category": "Politics",
    "status": "State parliament elected",
    "effective": "8 December 2026",
    "title": "AfD’s Ulrich Siegmund elected premier of Saxony-Anhalt",
    "summary": "Saxony-Anhalt’s state parliament elected AfD candidate Ulrich Siegmund as state premier on 8 December 2026. He received 44 votes in the 83-seat chamber in the second round.",
    "detail": "The vote selects the head of government for Saxony-Anhalt. The new state government can set priorities in areas such as schools, policing and deportation enforcement. The vote itself leaves federal residence and citizenship law unchanged.",
    "who": "Residents of Saxony-Anhalt, including international residents following state policy.",
    "action": "Keep following the existing requirements and deadlines for your application. For an ongoing case, use the instructions from your local immigration or citizenship authority.",
    "url": "https://www.landtag.sachsen-anhalt.de/4-sitzungsperiode-1",
    "sourceName": "Saxony-Anhalt state parliament · election session agenda",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-08",
    "moreSources": [
      {
        "url": "https://www.reuters.com/world/europe/far-right-candidate-becomes-premier-germanys-saxony-anhalt-2026-12-08/",
        "label": "Reuters · second-round result",
        "lang": "en"
      },
      {
        "url": "https://apnews.com/article/85c284538c12f85fe6049dab4bfa8ac2",
        "label": "Associated Press · vote count and state policy context",
        "lang": "en"
      },
      {
        "url": "https://www.gesetze-im-internet.de/aufenthg_2004/",
        "label": "Federal Residence Act",
        "lang": "de"
      },
      {
        "url": "https://www.gesetze-im-internet.de/stag/",
        "label": "Federal Nationality Act",
        "lang": "de"
      }
    ],
    "published": "2026-12-08",
    "publishedAt": "2026-12-08T12:04:29.575Z",
    "verified": "2026-12-08",
    "updatedAt": "2026-12-08T12:04:29.575Z"
  },
  {
    "id": "electricity-network-subsidy-2027-2029",
    "category": "Housing & utilities",
    "status": "In force",
    "effective": "Rules in force since 3 December 2026 · funding for 2027–2029",
    "title": "Germany sets aside €5.525 billion a year for electricity network charges",
    "summary": "Germany will pay transmission grid operators €5.525 billion each year from 2027 through 2029 to limit network charges.",
    "detail": "The annual subsidy falls from €6.5 billion in 2026. Network charges are one part of your electricity bill. A separate household electricity tax cut for 2027 cleared the Bundesrat on 18 December.",
    "who": "Households and businesses with electricity contracts in Germany.",
    "action": "Compare your provider’s full tariff for 2027, including the price per kWh and standing charge. The subsidy does not guarantee a particular saving for every household.",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/niedrigere-netzentgelte-2382396",
    "sourceName": "German federal government · network charges",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-07",
    "route": "#guide/housing",
    "published": "2026-12-07",
    "publishedAt": "2026-12-07T14:26:00.000Z",
    "verified": "2026-12-23",
    "updatedAt": "2026-12-23T22:04:15.797Z",
    "moreSources": [
      {
        "url": "https://www.bundesregierung.de/breg-de/bundesregierung/bundeskanzleramt/stromsteuer-spritpreisdeckel-2461514",
        "label": "German federal government · household electricity tax",
        "lang": "de"
      }
    ]
  },
  {
    "id": "electric-vehicle-tax-exemption-clarification",
    "category": "Tax",
    "status": "In force — government clarification",
    "effective": "First registration by 31 December 2030; exemption capped at 31 December 2035",
    "title": "Electric car tax exemption: which vehicles qualify until 2035?",
    "summary": "Germany’s existing vehicle-tax exemption for qualifying fully electric cars remains in force. The Finance Ministry confirmed this on 4 December.",
    "detail": "Eligible vehicles first registered by 31 December 2030 can be exempt from vehicle tax for up to ten years, but never beyond 31 December 2035. A car first registered in 2030 would therefore receive less than ten full years. If the car is sold, any remaining exemption normally passes to the next registered keeper.",
    "who": "Owners and prospective buyers of fully electric vehicles in Germany.",
    "action": "Check the first registration date and remaining tax-free period before buying a new or used electric car.",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/regierungspressekonferenz-vom-4-dezember-2026-2463906",
    "sourceName": "Federal government · Finance Ministry clarification",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-04",
    "route": "#everyday",
    "moreSources": [
      {
        "url": "https://www.gesetze-im-internet.de/kraftstg/__3d.html",
        "label": "Motor Vehicle Tax Act · section 3d",
        "lang": "de"
      }
    ],
    "published": "2026-12-07",
    "publishedAt": "2026-12-07T14:26:00.000Z",
    "verified": "2026-12-07",
    "updatedAt": "2026-12-07T14:38:36.079Z"
  },
  {
    "id": "eu-asylum-solidarity-pool-2027",
    "category": "Immigration",
    "status": "Political agreement announced",
    "effective": "Agreement reached 3 December 2026 for 2027",
    "title": "EU ministers agree on a 2027 asylum solidarity pool",
    "summary": "EU ministers agreed on a framework for countries to share responsibility for asylum applications in 2027. The Council listed formal adoption on its agenda for 15 December.",
    "detail": "The EU-wide reference level is 30,000 relocations or €600 million in financial contributions. Countries can offer relocations, funding or practical support. Germany is among the countries eligible for priority assistance because of potential migration pressure.",
    "who": "People affected by asylum procedures and readers following EU migration policy.",
    "action": "Follow the rules for your own residence category. This agreement does not set work visa, EU Blue Card or citizenship requirements.",
    "url": "https://www.consilium.europa.eu/en/press/press-releases/2026/12/03/pact-on-migration-and-asylum-council-agrees-on-solidarity-contributions-for-2027/",
    "sourceName": "Council of the European Union",
    "sourceLanguage": "en",
    "sourcePublished": "2026-12-03",
    "route": "#immigration",
    "published": "2026-12-07",
    "publishedAt": "2026-12-07T14:26:00.000Z",
    "verified": "2026-12-23",
    "updatedAt": "2026-12-23T22:04:15.797Z",
    "moreSources": [
      {
        "url": "https://data.consilium.europa.eu/doc/document/ST-16923-2026-INIT/en/pdf",
        "label": "Council of the EU · 15 December agenda, item 9 (PDF)",
        "lang": "en"
      }
    ]
  },
  {
    "id": "healthcare-bureaucracy-reform-december-2026",
    "category": "Healthcare",
    "status": "Cabinet-approved draft",
    "effective": "Legislative process pending",
    "title": "Germany proposes less health insurance paperwork and simpler medical-aid procedures",
    "summary": "On 2 December, the cabinet approved a draft intended to modernise the supply of medical aids and reduce administrative work in healthcare.",
    "detail": "The Health Ministry separately announced plans to let tax authorities send income-assessment information directly to statutory health insurers. This could spare around 3.1 million voluntarily insured members from submitting the documents themselves. The ministry intends to introduce further measures into ongoing legislative proceedings; they are not yet in force.",
    "who": "People using medical aids and members of statutory health insurance, especially those insured voluntarily.",
    "action": "Keep sending any documents your Krankenkasse currently requires. Wait for official instructions before relying on automatic data transfers.",
    "url": "https://www.bundesgesundheitsministerium.de/ministerium/meldungen/hib-kabinett",
    "sourceName": "Federal Ministry of Health",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-02",
    "route": "#healthaccess",
    "moreSources": [
      {
        "url": "https://www.bundesgesundheitsministerium.de/service/gesetze-und-verordnungen/detail/hilfsmittelmodernisierungs-und-buerokratierueckbaugesetz",
        "label": "Health Ministry · legislative progress",
        "lang": "de"
      }
    ],
    "published": "2026-12-07",
    "publishedAt": "2026-12-07T14:26:00.000Z",
    "verified": "2026-12-07",
    "updatedAt": "2026-12-07T14:38:36.079Z"
  },
  {
    "id": "pension-reform-december-discussions",
    "category": "Pensions",
    "status": "Under discussion",
    "effective": "Cabinet consideration planned before Christmas 2026",
    "title": "Germany discusses pension reform: early retirement rules remain unchanged by the talks",
    "summary": "The government said on 2 December that it aims to bring the pension-policy part of its reform to cabinet before Christmas 2026.",
    "detail": "One issue under discussion is retirement without deductions after 45 qualifying insurance years. No new retirement age or entitlement was established by the announcement. Any changes depend on the final legislation.",
    "who": "Workers contributing to Germany's statutory pension system and people planning retirement.",
    "action": "Use your current pension statement from Deutsche Rentenversicherung and the rules that apply to your birth year and insurance record. Do not change retirement plans solely because of these discussions.",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/pressekonferenzen/regierungspressekonferenz-vom-2-dezember-2026-2463572",
    "sourceName": "Federal government · 2 December press conference",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-02",
    "route": "#residency",
    "published": "2026-12-07",
    "publishedAt": "2026-12-07T14:26:00.000Z",
    "verified": "2026-12-07",
    "updatedAt": "2026-12-07T14:38:36.079Z",
    "archived": true
  },
  {
    "id": "gebaeudetyp-e-cabinet-2026",
    "category": "Housing",
    "status": "Cabinet decision",
    "effective": "Draft law; not yet in force",
    "title": "Simpler building standards could reduce construction costs in Germany",
    "summary": "The cabinet approved a draft on 2 December to make a simpler voluntary building standard, known as Gebäudetyp E, easier to use.",
    "detail": "Builders and clients could agree to reduce non-mandatory comfort specifications while still meeting compulsory health and safety standards. The government estimates possible construction savings of 10–15%, not a guaranteed reduction in rent or home prices.",
    "who": "Prospective homebuyers, builders and households following Germany's housing market.",
    "action": "For a new-build purchase, compare the specifications in your contract. The draft does not yet create a new binding standard.",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/gebaeudetyp-e-2463364",
    "sourceName": "German federal government",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-02",
    "route": "#guide/housing",
    "published": "2026-12-07",
    "publishedAt": "2026-12-07T13:48:38.000Z",
    "verified": "2026-12-07",
    "updatedAt": "2026-12-07T14:38:36.079Z"
  },
  {
    "id": "bafoeg-reform-2027-proposal",
    "category": "Education",
    "status": "Proposed reform",
    "effective": "Summer semester 2027 and winter semester 2027/28 proposed",
    "title": "BAföG proposal would raise student housing support to €440 in 2027",
    "summary": "Under the government proposal, the monthly housing allowance for eligible students living away from their parents would rise from €380 to €440 in the summer semester of 2027.",
    "detail": "The basic monthly allowance would rise from €475 to €503 in the winter semester of 2027/28. BAföG is Germany’s student financial aid programme. Eligibility depends on personal circumstances, including residence status for international students.",
    "who": "Students and prospective applicants who may qualify for BAföG.",
    "action": "Ask your local BAföG office whether you qualify. Use the current confirmed rates when planning your budget.",
    "url": "https://www.bundesregierung.de/breg-de/service/fragen-und-antworten/entlastungen-fuer-deutschland-2386028",
    "sourceName": "German federal government · relief measures",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-18",
    "route": "#journey/newcomer",
    "moreSources": [
      {
        "url": "https://www.bundesregierung.de/breg-de/aktuelles/faq-bafoeg-reform-2436150",
        "label": "German federal government · proposed BAföG changes",
        "lang": "de"
      }
    ],
    "published": "2026-12-07",
    "publishedAt": "2026-12-07T13:48:38.000Z",
    "verified": "2026-12-23",
    "updatedAt": "2026-12-23T22:04:15.797Z"
  },
  {
    "id": "flixtrain-db-booking",
    "category": "Transport",
    "status": "In effect",
    "effective": "Booking launched 7 December 2026; journeys from 13 December",
    "title": "FlixTrain tickets now bookable through DB Navigator and bahn.de",
    "summary": "From 7 December 2026, Deutsche Bahn’s website and DB Navigator app offer FlixTrain tickets for journeys starting on 13 December.",
    "detail": "Tickets for both operators can be purchased in one booking process, including combined journeys. Each operator continues to set its own fares and timetables. The launch was reported on 7 December; AtlasEveryday has not independently completed a test purchase.",
    "who": "Travellers comparing German long-distance rail services.",
    "action": "Compare prices and check the operator, ticket conditions and missed-connection protections before buying a combined journey.",
    "url": "https://www.deutschebahn.com/de/presse/pressestart_zentrales_uebersicht/deutsche-bahn-und-flixtrain-schliessen-vertriebsvereinbarung-14098862",
    "sourceName": "Deutsche Bahn",
    "sourceLanguage": "de",
    "sourcePublished": "2026-11-25",
    "route": "#guide/everyday-apps",
    "published": "2026-12-04",
    "publishedAt": "2026-12-04T18:02:43Z",
    "verified": "2026-12-07",
    "report": "https://www.tagesschau.de/wirtschaft/verbraucher/flixtrain-deutsche-bahn-tickets-100.html",
    "reportLabel": "Tagesschau · 7 December launch report",
    "reportLanguage": "de",
    "updatedAt": "2026-12-07T14:38:36.079Z"
  },
  {
    "id": "inflation-november-2026",
    "category": "Cost of living",
    "status": "Official statistics",
    "effective": "November 2026 · final figures",
    "title": "Germany’s November inflation confirmed at 2.6%",
    "summary": "Consumer prices in Germany were 2.6% higher than in November 2025. Compared with October 2026, prices fell by 0.5%.",
    "detail": "Destatis confirmed its preliminary figures on 10 December. The monthly decline and annual increase use different comparison periods. A lower monthly index can still leave households paying more than a year ago.",
    "who": "People comparing grocery, energy and other household costs in Germany.",
    "action": "Compare your spending by category. A household that spends a large share of its income on heating can experience a different increase from the national average.",
    "url": "https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/12/PD26_429_611.html",
    "sourceName": "Destatis · final November consumer prices",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-10",
    "route": "#budget",
    "published": "2026-11-30",
    "publishedAt": "2026-11-30T15:14:17Z",
    "verified": "2026-12-14",
    "updatedAt": "2026-12-14T11:23:46.270Z",
    "archived": true
  },
  {
    "id": "euro7-new-vehicle-types",
    "category": "Transport",
    "status": "In force in stages",
    "effective": "First stage from 29 November 2026",
    "title": "Euro 7 starts for newly approved car and light van models",
    "summary": "The EU’s first Euro 7 stage began on 29 November. It applies when a manufacturer seeks approval for a new type of passenger car or light van, including models intended for sale in Germany.",
    "detail": "A dealer can still have new cars of a previously approved type. The next general stage for new cars and light vans comes on 29 November 2027. The November 2026 change allows owners to continue using an already registered vehicle.",
    "who": "People buying or leasing a car or light van in Germany.",
    "action": "If the emissions standard matters to your purchase, ask the dealer which standard applies to that particular vehicle and check its approval documents. The delivery date alone cannot tell you.",
    "url": "https://eur-lex.europa.eu/eli/reg/2024/1257/oj/eng",
    "sourceName": "EU Regulation 2024/1257 · Article 21",
    "sourceLanguage": "en",
    "sourcePublished": "2024-05-08",
    "moreSources": [
      {
        "url": "https://www.bundesregierung.de/breg-de/aktuelles/gesetzliche-neuregelungen-november-2026-2459132",
        "label": "German federal government · November changes",
        "lang": "de"
      }
    ],
    "route": "#guide/driving-licence",
    "published": "2026-11-30",
    "publishedAt": "2026-11-30T15:14:17Z",
    "verified": "2026-12-02"
  },
  {
    "id": "trier-christmas-market-notice",
    "category": "Local news",
    "status": "Reopening cleared",
    "effective": "Trier · 30 November 2026",
    "title": "Trier police cleared the Christmas market to reopen on 30 November",
    "summary": "The Christmas market closed temporarily on 30 November. Later that day, Trier police said it could reopen from about 18:00 once their operation ended.",
    "detail": "Police issued the closure notice at 12:46 and the reopening update at 17:29 Berlin time. Both notices refer to the same day.",
    "who": "Residents, students and visitors planning a trip to Trier city centre.",
    "action": "For a visit on another date, check the city’s current notices and the organiser’s opening hours.",
    "url": "https://www.presseportal.de/blaulicht/pm/117701/6400950",
    "sourceName": "Trier police headquarters · reopening update",
    "sourceLanguage": "de",
    "sourcePublished": "2026-11-30",
    "moreSources": [
      {
        "url": "https://www.presseportal.de/blaulicht/pm/117701/6400592",
        "label": "Trier police · initial closure notice",
        "lang": "de"
      },
      {
        "url": "https://www.trier.de/notfall",
        "label": "City of Trier · current public notices",
        "lang": "de"
      }
    ],
    "route": "#guide/everyday-apps",
    "published": "2026-11-30",
    "publishedAt": "2026-11-30T15:14:17Z",
    "verified": "2026-12-02",
    "updatedAt": "2026-12-02T08:03:15Z",
    "archived": true
  },
  {
    "id": "metalelectropay2026",
    "category": "Employment",
    "status": "Regional agreements reached",
    "effective": "Pay rises on 1 May 2027 and 1 April 2028",
    "title": "All bargaining regions adopt the metal and electrical industry pay deal",
    "summary": "In its 7 December update, IG Metall confirmed that all bargaining regions had adopted the pilot agreement for Germany’s metal and electrical industry.",
    "detail": "Covered pay rises by 2.0% from 1 May 2027 and by a further 2.3% from 1 April 2028. Your entitlement depends on the collective agreement that applies to your job.",
    "who": "Employees covered by a relevant metal and electrical industry collective agreement in Germany.",
    "action": "Ask your works council, union or payroll team which regional agreement applies before estimating changes to your gross or take-home pay.",
    "url": "https://www.igmetall.de/tarif/tarifrunden/metall-und-elektro/tarifrunde-metall-und-elektro-2026",
    "sourceName": "IG Metall · bargaining results updated on 7 December",
    "sourcePublished": "2026-11-26",
    "route": "#salary",
    "sourceLanguage": "de",
    "published": "2026-11-28",
    "verified": "2026-12-23",
    "updatedAt": "2026-12-23T22:04:15.797Z"
  },
  {
    "id": "labourmarket2026nov",
    "category": "Employment",
    "status": "Official statistics",
    "effective": "November 2026 reporting period",
    "title": "Germany’s November unemployment figures, explained",
    "summary": "Germany recorded 2.936 million registered unemployed people in November, or 6.2%. That was 19,000 fewer than in October and 51,000 more than a year earlier.",
    "detail": "Autumn usually brings extra hiring. Once the Federal Employment Agency accounted for the usual seasonal pattern, unemployment rose by 9,000 from October. The two monthly figures answer different questions. The first shows the change in the actual headcount. The second helps you compare months with different seasonal hiring patterns.",
    "who": "Jobseekers, recent graduates and people comparing employment prospects in Germany.",
    "action": "For a job search, compare vacancies for your occupation and region. The national rate describes Germany as a whole and cannot predict how long an individual search will take.",
    "url": "https://www.arbeitsagentur.de/presse/2026-47-arbeitsmarkt-im-november-2026",
    "sourceName": "Federal Employment Agency · November labour-market report",
    "sourceLanguage": "de",
    "sourcePublished": "2026-11-27",
    "route": "#topic/money",
    "metrics": [
      [
        "Monthly change",
        "−19,000"
      ],
      [
        "After seasonal adjustment",
        "+9,000"
      ],
      [
        "Change from a year earlier",
        "+51,000"
      ]
    ],
    "published": "2026-11-27",
    "verified": "2026-12-02",
    "archived": true
  },
  {
    "id": "pensionceiling2027",
    "category": "Pensions",
    "status": "Approved",
    "effective": "1 January 2027",
    "title": "Germany raises the earnings ceiling for pension contributions in 2027",
    "summary": "The Bundesrat approved the new limits on 20 November. From 1 January 2027 the general statutory pension contribution ceiling rises from €8,450 to €8,850 a month, or from €101,400 to €106,200 a year.",
    "detail": "The ceiling limits the earnings used to calculate contributions. For example, with regular monthly pensionable earnings of €8,700, up to €8,450 counts in 2026 and the full €8,700 falls within the 2027 ceiling. A separate figure, €53,452, is the provisional average earnings level used to calculate pension points for 2027.",
    "who": "Employees paying into Germany’s general statutory pension scheme, especially those earning above the 2026 ceiling.",
    "action": "On your January payslip, look for RV-Brutto, the earnings used for pension insurance. The example assumes regular monthly earnings in one job. Ask payroll about one-off payments or months with partial employment.",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/beitragsbemessungsgrenzen-2027-2454638",
    "sourceName": "Federal government · 2027 social insurance figures",
    "sourceLanguage": "de",
    "sourcePublished": "2026-12-17",
    "route": "#salary",
    "comparison": {
      "caption": "Annual earnings counted for general pension contributions",
      "unit": "EUR",
      "values": [
        [
          "2026",
          101400
        ],
        [
          "2027",
          106200
        ]
      ]
    },
    "published": "2026-11-27",
    "verified": "2026-12-23",
    "updatedAt": "2026-12-23T22:04:15.797Z"
  },
  {
    "id": "heatingmeters2026",
    "category": "Housing",
    "status": "Upgrade deadline",
    "effective": "31 December 2026",
    "art": "meter",
    "title": "Heating meters in rented homes face a year-end deadline",
    "summary": "Many older heating and hot-water meters must be upgraded or replaced so they can be read remotely. The rules allow exceptions, including technical impossibility or unreasonable hardship.",
    "detail": "If an owner fails to meet the requirement, section 12 of the Heating Costs Ordinance gives tenants a right to reduce their allocated share of the affected heating or hot-water costs by 3%. For an affected share of €800, that would be €24. The calculation uses the relevant bill, rather than the monthly rent.",
    "who": "Tenants whose heating or hot water is billed through their building and whose meter may still need upgrading.",
    "action": "Ask the property manager whether your meter is remotely readable, or whether an exception applies. Keep the answer with your annual heating statement before querying a charge.",
    "url": "https://www.gesetze-im-internet.de/heizkostenv/__5.html",
    "sourceName": "Heating Costs Ordinance · section 5, meter requirements",
    "sourceLanguage": "de",
    "moreSources": [
      {
        "label": "Heating Costs Ordinance · section 12, reduction rights (German)",
        "url": "https://www.gesetze-im-internet.de/heizkostenv/__12.html",
        "lang": "de"
      }
    ],
    "report": "https://www.newsworm.de/news/heating-meter-deadline-2026-when-tenants-in-germany-pay-3-less",
    "reportLabel": "Newsworm · tenant coverage (English)",
    "reportLanguage": "en",
    "route": "#guide/housing",
    "published": "2026-11-27",
    "verified": "2026-12-02"
  },
  {
    "id": "broadcast2026",
    "category": "Housing",
    "status": "Announced",
    "effective": "From mid-December 2026",
    "title": "Broadcasting fee letters after address checks",
    "summary": "The Beitragsservice will contact adults it cannot match to a registered household. Letters will go out in batches.",
    "who": "People who recently moved or share a flat",
    "action": "If someone already pays for your flat, ask for their contribution number and reply using the instructions in the letter.",
    "url": "https://www.rundfunkbeitrag.de/presse-und-aktuelles/presse/beitragsservice-startet-bundesweiten-meldedatenabgleich-2026",
    "route": "#guide/housing",
    "sourceName": "ARD ZDF Deutschlandradio Beitragsservice",
    "sourceLanguage": "de",
    "detail": "A shared flat can receive a letter even when one resident already pays. For example, a new flatmate may appear in the population register before the Beitragsservice can match them to the existing account. The contribution number of the person paying helps it match the address.",
    "published": "2026-11-24",
    "verified": "2026-12-02"
  },
  {
    "id": "raildec2026",
    "category": "Transport",
    "status": "In effect",
    "effective": "13 December 2026",
    "title": "New rail timetable for December journeys",
    "summary": "Deutsche Bahn schedules half-hourly Berlin–Hamburg services again and more Berlin–Stuttgart ICE Sprinters.",
    "who": "Commuters and holiday travellers",
    "action": "Look up your travel date and connections in the new timetable.",
    "url": "https://www.deutschebahn.com/de/presse/presse-regional/pr-berlin-de/aktuell/presseinformationen/Fahrplan-2027-stabile-Preise-neue-Sprinter-mehr-europaeische-Verbindungen--14065460",
    "route": "#everyday",
    "sourceName": "Deutsche Bahn · regional timetable announcement",
    "sourceLanguage": "de",
    "detail": "The winter timetable starts before the calendar year changes. For a return trip that straddles 13 December, check each direction on its actual travel date. A departure or connection you use on the outward journey may change on the way back.",
    "published": "2026-11-24",
    "verified": "2026-12-13",
    "sourcePublished": "2026-10-13",
    "updatedAt": "2026-12-13T22:49:53.695Z"
  },
  {
    "id": "childcare2026vote",
    "category": "Families",
    "status": "In mediation",
    "effective": "20 November 2026 referral",
    "title": "Germany’s childcare reform remains in mediation",
    "summary": "The Bundesrat referred the childcare bill for mediation on 20 November. The Mediation Committee still listed the case as pending on 23 December.",
    "who": "Families with children in daycare in Germany.",
    "action": "Follow your local Kita’s current guidance while federal and state representatives negotiate.",
    "url": "https://www.vermittlungsausschuss.de/VA/DE/vermittlungsverfahren/laufend/laufende-node.html",
    "route": "#journey/newcomer",
    "sourceName": "Mediation Committee · pending cases",
    "sourceLanguage": "de",
    "detail": "The proposed changes include checks on children’s language and development and support where needed. Federal and state representatives can negotiate revisions during mediation. The referral itself does not change your local daycare arrangements.",
    "published": "2026-11-13",
    "verified": "2026-12-23",
    "moreSources": [
      {
        "url": "https://www.vermittlungsausschuss.de/VA/DE/termine/termine-node.html",
        "label": "Mediation Committee · meeting calendar",
        "lang": "de"
      },
      {
        "url": "https://www.bundestag.de/dokumente/textarchiv/2026/kw47-vermittlungsausschuss-1237464",
        "label": "German Bundestag · mediation referral",
        "lang": "de"
      }
    ],
    "updatedAt": "2026-12-23T22:04:15.797Z"
  },
  {
    "id": "healthlimits2027",
    "category": "Insurance",
    "status": "Approved",
    "effective": "1 January 2027",
    "title": "2027 health insurance: private insurance threshold and contribution ceiling rise",
    "summary": "From 1 January 2027, the general salary threshold for choosing private health insurance rises to €84,150 per year, while statutory contribution calculations are capped at €76,500 in annual earnings.",
    "who": "Employees comparing statutory and private cover",
    "action": "Ask your employer and insurer how the two thresholds affect your membership and January contributions.",
    "url": "https://www.bundesregierung.de/breg-de/suche/beitragsbemessungsgrenzen-2027-2454638",
    "route": "#healthcompare",
    "sourceName": "Federal government · 2027 social insurance figures",
    "sourceLanguage": "de",
    "detail": "These thresholds serve different purposes. The €84,150 eligibility threshold (Jahresarbeitsentgeltgrenze) rises from €77,400 in 2026. The €76,500 contribution ceiling (Beitragsbemessungsgrenze) limits the earnings on which statutory health contributions are calculated; each insurer sets its own additional contribution rate. Someone earning €80,000 regularly lies between the two 2027 thresholds. Their actual insurance status also depends on individual circumstances.",
    "published": "2026-11-20",
    "verified": "2026-12-20",
    "sourcePublished": "2026-12-17",
    "updatedAt": "2026-12-07T14:38:36.079Z"
  },
  {
    "id": "credit2026nov",
    "category": "Consumer finance",
    "status": "In force",
    "effective": "20 November 2026",
    "title": "Small loans gain consumer-credit protections",
    "summary": "The expanded rules reach loans up to €200 and qualifying buy-now-pay-later arrangements. Digital confirmation can meet the text-form requirement.",
    "who": "Residents financing small purchases or paying in instalments",
    "action": "Check the total repayment amount and payment dates before accepting a checkout offer.",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/gesetzliche-neuregelungen-november-2026-2459132",
    "route": "#budget",
    "sourceName": "Federal government · November rule changes",
    "sourceLanguage": "de",
    "detail": "A small purchase split into instalments can still be a credit agreement. For a checkout offer, write down the cash price, the sum of all instalments and the due dates. Save the actual terms you accepted so you can check what happens if a payment is late.",
    "published": "2026-11-20",
    "verified": "2026-12-02",
    "sourcePublished": "2026-10-29"
  },
  {
    "id": "healthrecognition2026nov",
    "category": "Employment",
    "status": "In force in stages",
    "effective": "November 2026 update",
    "title": "Recognition procedures change for four healthcare professions",
    "summary": "Germany is simplifying recognition of foreign qualifications for doctors, dentists, pharmacists and midwives. The process still depends on the profession, qualification and responsible state authority.",
    "who": "Applicants with overseas healthcare qualifications",
    "action": "Ask the state authority which procedure and transitional rules apply to your application.",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/gesetzliche-neuregelungen-november-2026-2459132",
    "route": "#healthcare",
    "sourceName": "Federal government · November rule changes",
    "sourceLanguage": "de",
    "detail": "If you already have an application open, include the file reference when you contact the authority. Ask whether the changes affect how it assesses your qualification and whether it still needs any outstanding documents. Keep its response with your application.",
    "published": "2026-11-20",
    "verified": "2026-12-02",
    "sourcePublished": "2026-10-29",
    "topic": "Healthcare & insurance"
  },
  {
    "id": "taxclasses2026discussion",
    "category": "Tax",
    "status": "Under discussion",
    "effective": "Reported 11 November 2026",
    "title": "Replacing tax classes III/V with a factor system is under discussion",
    "summary": "ARD reports talks about moving couples to an automated factor method for wage-tax withholding. Current law still provides for classes III and V. No switch date has been established in this review.",
    "who": "Married employees comparing monthly take-home pay",
    "action": "Use the tax class on your payslip for current calculations. A withholding proposal alone does not change joint annual taxation.",
    "url": "https://www.gesetze-im-internet.de/estg/__38b.html",
    "report": "https://www.tagesschau.de/inland/steuerklassen-klingbeil-100.html",
    "route": "#taxclasses",
    "sourceName": "Income Tax Act · section 38b",
    "sourceLanguage": "de",
    "detail": "Tax classes affect how much wage tax an employer withholds during the year. A couple looking at two payslips can compare their combined monthly withholding separately from their eventual annual assessment. The reporting describes a policy discussion.",
    "reportLabel": "Tagesschau · reporting on the proposal (German)",
    "reportLanguage": "de",
    "published": "2026-11-20",
    "verified": "2026-12-02"
  },
  {
    "id": "commute2026",
    "category": "Tax",
    "status": "In effect",
    "effective": "1 January 2026",
    "title": "2026 commuting allowance: €0.38 from the first kilometre",
    "summary": "For qualifying journeys to your first workplace in 2026, you can generally claim €0.38 for each full kilometre of the one-way distance. Other eligibility rules and limits apply.",
    "who": "Employees travelling to their first workplace",
    "action": "Use the AtlasEveryday commuting calculator and keep your office-day records.",
    "url": "https://www.bundesregierung.de/breg-de/service/fragen-und-anworten/entlastungen-fuer-deutschland-2386028",
    "route": "#tax",
    "sourceName": "German federal government · relief overview",
    "sourceLanguage": "de",
    "detail": "For 100 qualifying office days and a 20 km one-way commute, the potential deduction is €760 (100 × 20 × €0.38). This reduces taxable income where applicable; it is not a €760 refund. The actual tax saving depends on your income and other deductible expenses.",
    "published": "2026-11-06",
    "verified": "2026-12-20",
    "sourcePublished": "2026-12-18",
    "moreSources": [
      {
        "url": "https://www.gesetze-im-internet.de/estg/__9.html",
        "label": "Income Tax Act · section 9 (commuting allowance)",
        "lang": "de"
      }
    ],
    "updatedAt": "2026-12-07T14:38:36.079Z"
  },
  {
    "id": "annualtax2026committee-vote",
    "category": "Tax",
    "status": "Committee approved — not law",
    "effective": "11 November 2026 (committee vote)",
    "title": "2026 Annual Tax Act advances in Bundestag committee",
    "summary": "The Bundestag Finance Committee approved an amended 2026 Annual Tax Act draft. It drops a proposed reduction of the first-workplace assignment period from 48 to 24 months; proposes full child tax allowances for children living in another EU/EEA country; and proposes raising tax arrears/refund interest from 1.8% to 3.6% annually from 2027. These are not yet enacted rules.",
    "who": "Employees on longer assignments, cross-border EU/EEA families and taxpayers with tax interest",
    "action": "No immediate change to tax filings. Follow the final Bundestag and Bundesrat decisions before applying the proposed rules.",
    "url": "https://www.bundestag.de/presse/hib/kurzmeldungen-1232894",
    "route": "#tax",
    "supersededBy": "annualtax2026committee",
    "supersededOn": "2026-11-16",
    "published": "2026-11-11",
    "sourceLanguage": "de"
  },
  {
    "id": "childcare2026-bundestag",
    "category": "Families",
    "status": "Bundestag approved — not yet in effect",
    "effective": "12 November 2026 (Bundestag vote)",
    "title": "Bundestag approves childcare quality and start-opportunity reform",
    "summary": "The Bundestag approved the Startchancen- und Qualitätsentwicklungsgesetz, intended to improve childcare quality and early development support. The legislation is not yet confirmed in force; state-level implementation and remaining legislative steps matter.",
    "who": "Families with young children using German childcare services, including international families",
    "action": "No immediate new entitlement to claim. Follow Bundesrat proceedings and announcements from your state and local Kita.",
    "url": "https://www.bundestag.de/dokumente/textarchiv/2026/kw46-de-startchancen-1231486",
    "route": "#journey/newcomer",
    "supersededBy": "childcare2026vote",
    "supersededOn": "2026-11-24",
    "published": "2026-11-13",
    "sourceLanguage": "de"
  },
  {
    "id": "drivingreform2026-vote",
    "category": "Transport",
    "status": "First stage approved",
    "effective": "20 November 2026 vote",
    "title": "Driving-school reform clears first legislative stage",
    "summary": "The Bundesrat approved the first part of the reform. A separate regulation covers changes to training.",
    "who": "Learner drivers and newcomers comparing driving schools",
    "action": "Ask the school which requirements apply to your course and request an itemised quote before budgeting for savings.",
    "url": "https://www.bundesregierung.de/breg-de/aktuelles/kabinett-startet-reform-fahrschulausbildung-2431088",
    "route": "#guide/driving-licence",
    "supersededBy": "drivingreform2026",
    "supersededOn": "2026-11-27",
    "published": "2026-11-24",
    "sourceLanguage": "de"
  },
  {
    "id": "electricitytax2027vote",
    "category": "Tax",
    "topic": "Housing & utilities",
    "status": "Bundestag and Bundesrat approved",
    "effective": "1 January to 31 December 2027",
    "title": "Why read your electricity meter on 31 December?",
    "summary": "Germany’s household electricity tax falls on 1 January 2027. A dated meter reading helps your supplier split your usage between the two tax rates instead of estimating it.",
    "detail": "If you manage your own electricity contract, photograph the meter number (Zählernummer) and the reading (Zählerstand) in kWh on 31 December 2026. Keep the photo. If you miss that date, check your operator’s instructions. For example, enercity Netz accepts readings a few days either side of New Year and calculates the year-end figure. Use the actual date you read the meter.",
    "who": "Households with an electricity contract in Germany.",
    "action": "Submit the reading through your supplier’s or network operator’s official portal and save the confirmation. On your next bill, check the split at 1 January. The 2027 tax falls from 2.05 to 0.1 cents per kWh, a difference of €48.75 before VAT at 2,500 kWh. Compare the full price per kWh (Arbeitspreis) and fixed charge (Grundpreis) too. Your total bill can still rise.",
    "url": "https://www.bundesregierung.de/breg-de/bundesregierung/bundeskanzleramt/stromsteuer-spritpreisdeckel-2461514",
    "sourceName": "Federal Government",
    "sourcePublished": "2026-12-18",
    "route": "#guide/housing",
    "report": "https://www.newsworm.de/news/electricity-tax-cut-german-households-still-face-higher-bills",
    "reportLabel": "Newsworm · Earlier background on total household bills",
    "reportLanguage": "en",
    "sourceLanguage": "de",
    "published": "2026-11-28",
    "verified": "2026-12-31",
    "updatedAt": "2026-12-31T10:47:58.364Z",
    "moreSources": [
      {
        "url": "https://www.bundestag.de/dokumente/textarchiv/2026/kw48-de-haushaltsgesetz-2027-zweite-lesung-1232354",
        "label": "Bundestag · 2027 budget and accompanying bill",
        "lang": "de"
      },
      {
        "url": "https://www.waermepumpe.de/presse/pressemitteilungen/details/stromsteuersenkung-2027-zaehlerstand-zum-jahreswechsel-uebermitteln/",
        "lang": "de",
        "label": "German Heat Pump Association · Year-end reading advice"
      },
      {
        "url": "https://helpcenter.enercity-netz.de/hc/de/articles/41334107804061-Stromsteuersenkung-2027-Z%C3%A4hlerstand-einfach-online-melden",
        "lang": "de",
        "label": "enercity Netz · How and when to submit a reading"
      },
      {
        "url": "https://www.verbraucherzentrale.de/wissen/energie/probleme-mit-vertraegen-und-rechnungen/stimmen-rechnung-und-abschlaege-fuer-strom-oder-gas-23268",
        "lang": "de",
        "label": "Verbraucherzentrale · Checking meter readings and bills"
      }
    ]
  }
];

// Browser-side, permission-gated geolocation. Never save/share raw coordinates.
const fbGeoKey='finbridge-coarse-location-v1';
const fbGeoChoiceKey='atlas-location-permission-choice';
const fbGeoDayKey='atlas-location-check-day';
const fbGeoSessionKey='finbridge-geolocation-prompted';
let fbGeoState={country:'',state:'',source:''};
if(browser)try{const stored=JSON.parse(localStorage.getItem(fbGeoKey)||'{}');if(['Germany','Other',...countries.map(c=>c.name)].includes(stored.country)){fbGeoState={country:stored.country,state:String(stored.state||''),source:String(stored.source||'manual')}}}catch{}
const fbStates=[
['Baden-Württemberg','Baden-Württemberg'],['Bavaria (Bayern)','Bayern'],['Berlin','Berlin'],['Brandenburg','Brandenburg'],['Bremen','Bremen'],['Hamburg','Hamburg'],['Hesse (Hessen)','Hessen'],['Lower Saxony (Niedersachsen)','Niedersachsen'],['Mecklenburg-Vorpommern','Mecklenburg-Vorpommern'],['North Rhine-Westphalia','Nordrhein-Westfalen'],['Rhineland-Palatinate','Rheinland-Pfalz'],['Saarland','Saarland'],['Saxony (Sachsen)','Sachsen'],['Saxony-Anhalt','Sachsen-Anhalt'],['Schleswig-Holstein','Schleswig-Holstein'],['Thuringia (Thüringen)','Thüringen']];
const fbStateCode={'DE-BW':'Baden-Württemberg','DE-BY':'Bavaria (Bayern)','DE-BE':'Berlin','DE-BB':'Brandenburg','DE-HB':'Bremen','DE-HH':'Hamburg','DE-HE':'Hesse (Hessen)','DE-NI':'Lower Saxony (Niedersachsen)','DE-MV':'Mecklenburg-Vorpommern','DE-NW':'North Rhine-Westphalia','DE-RP':'Rhineland-Palatinate','DE-SL':'Saarland','DE-SN':'Saxony (Sachsen)','DE-ST':'Saxony-Anhalt','DE-SH':'Schleswig-Holstein','DE-TH':'Thuringia (Thüringen)'};
let fbGeoRequestActive=false;
let fbGeoCheckStatus=fbGeoState.country?'resolved':'unavailable';
function fbLocationLabel(){return fbGeoState.country==='Germany'?(fbGeoState.state||'Germany'):fbGeoState.country||'Choose location'}
function fbLocalDay(){
 const now=new Date();
 return [now.getFullYear(),now.getMonth()+1,now.getDate()].join('-');
}
function fbMarkLocationDay(){
 const day=fbLocalDay();
 try{localStorage.setItem(fbGeoDayKey,day)}catch{}
 try{sessionStorage.setItem(fbGeoSessionKey,day)}catch{}
}
function fbSaveLocation(country,state,source){
fbMarkLocationDay();
fbGeoState={country,state:country==='Germany'?state:'',source};
try{localStorage.setItem(fbGeoKey,JSON.stringify(fbGeoState))}catch{}
}
function fbPointInRing(lon,lat,ring){
let inside=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){
const x1=ring[i][0],y1=ring[i][1],x2=ring[j][0],y2=ring[j][1];
if((y1>lat)!==(y2>lat)&&lon<(x2-x1)*(lat-y1)/(y2-y1)+x1)inside=!inside;
}return inside;
}
function fbPointInPolygon(lon,lat,polygon){if(!polygon.length||!fbPointInRing(lon,lat,polygon[0]))return false;return !polygon.slice(1).some(r=>fbPointInRing(lon,lat,r))}
function fbPointInGeometry(lon,lat,geometry){
if(geometry.type==='Polygon')return fbPointInPolygon(lon,lat,geometry.coordinates);
if(geometry.type==='MultiPolygon')return geometry.coordinates.some(p=>fbPointInPolygon(lon,lat,p));
return false;
}
async function fbDetectGermanState(lat,lon){
const response=await fetch('./data/germany-states.geojson');
if(!response.ok)throw Error('German state boundary map is unavailable');
const geo=await response.json();
const match=geo.features.find(f=>fbPointInGeometry(lon,lat,f.geometry));
return match?fbStateCode[match.properties.id]||'':null;
}
function fbTaxLocationSuggestion(){
 if(!['denied','outside','unavailable'].includes(fbGeoCheckStatus))return '';
 // If a location has been explicitly selected, the relevant calculator already has its state input.
 if(fbGeoState.country==='Germany'&&fbGeoState.state&&fbGeoState.source==='manual')return '';
 const explanation=fbGeoCheckStatus==='denied'?'Location access was declined or blocked.':fbGeoCheckStatus==='outside'?'Your current position was not identified inside Germany.':'Your current location could not be determined.';
 return '<div class="note fb-tax-location-suggestion" role="status"><b>Select a German federal state.</b> '+explanation+' Choose the state relevant to this calculation (not necessarily where you are currently located). <label class="field" style="margin-top:10px">Federal state<select id="fbTaxFallbackState"><option value="">Select federal state…</option>'+fbStates.map(([label,state])=>'<option value="'+escapeHTML(state)+'">'+escapeHTML(label)+'</option>').join('')+'</select></label></div>';
}
function fbLocationStatus(message){
const target=document.getElementById('fbLocationStatus');
if(target)target.textContent=message;
}
function fbLocationCategory(country){return ['Germany','India','Other',''].includes(country)?country:'Other'}
function fbGoToLocationGuide(){
const selected=countries.find(c=>c.name===fbGeoState.country);
if(fbGeoState.country==='Germany'&&fbGeoState.state){
navigate(inSection('taxclasses'));
}else if(selected){navigate(countryHref(selected).slice(1))}
else navigate('location');
}
function fbUpdateLocationHeader(){
const target=document.getElementById('fbLocationButton');
if(target){
 const label=fbLocationLabel();
 document.getElementById('fbHeaderPlace').textContent=': '+label;
 target.title='Location: '+label;
 target.setAttribute('aria-label','Location guidance and settings: '+label);
}
}
async function fbRecordManualLocation(country,state){
if(!locationTrialEndpoint)return false;
try{
 const response=await fetch(locationTrialEndpoint,{method:'POST',headers:{'content-type':'application/json'},credentials:'omit',body:JSON.stringify({action:'manual',country:fbLocationCategory(country),state:country==='Germany'?state:''})});
 if(!response.ok){console.warn('AtlasEveryday manual location was not recorded (HTTP '+response.status+')');return false}
 const result=await response.json();
 return result.ok===true&&result.recorded===true;
}catch(err){console.warn('AtlasEveryday manual location tracking unavailable',err);return false}
}
let fbApproxRequestActive=false;
async function fbRecordApproximateLocation(){
if(!locationTrialEndpoint||fbApproxRequestActive)return;
fbApproxRequestActive=true;
try{
  const day=fbLocalDay();
  if(sessionStorage.getItem('finbridge-approx-reported')===day)return;
  const response=await fetch(locationTrialEndpoint,{method:'POST',headers:{'content-type':'application/json'},credentials:'omit',body:JSON.stringify({action:'approx'})});
  if(response.ok&&(await response.json()).recorded===true)sessionStorage.setItem('finbridge-approx-reported',day);
}catch{/* Approximate analytics must never block browsing. */}
finally{fbApproxRequestActive=false}
}
function fbUseDeviceLocation({navigate=false}={}){
if(fbGeoRequestActive)return;
if(!navigator.geolocation){fbGeoCheckStatus='unavailable';fbLocationStatus('Your browser does not support device location. Select a country and state manually.');render();return}
fbMarkLocationDay();
const previousSelection=fbGeoState;
fbGeoRequestActive=true;fbGeoCheckStatus='pending';fbLocationStatus('Waiting for your browser location permission…');
navigator.geolocation.getCurrentPosition(async position=>{
try{
try{localStorage.setItem(fbGeoChoiceKey,'allowed')}catch{}
const lat=position.coords.latitude,lon=position.coords.longitude;
const state=await fbDetectGermanState(lat,lon);
if(fbGeoState!==previousSelection)return;
if(state){
fbGeoCheckStatus='resolved';
fbSaveLocation('Germany',state,'device');fbLocationStatus('Detected '+state+'. You can correct this location manually.');
fbUpdateLocationHeader();if(navigate)fbGoToLocationGuide();else render();
}else{
fbGeoCheckStatus='outside';
fbLocationStatus('We could not identify a German federal state. Choose your country and relevant German state manually. Precise coordinates were not stored.');
render();
}
}catch(err){fbGeoCheckStatus='unavailable';fbLocationStatus('Location was permitted, but state detection failed. Choose manually.');render()}
finally{fbGeoRequestActive=false}
},err=>{
fbGeoRequestActive=false;
fbGeoCheckStatus=err.code===1?'denied':'unavailable';
if(err.code===1){
 try{localStorage.setItem(fbGeoChoiceKey,'denied')}catch{}
 fbRecordApproximateLocation();
}
fbLocationStatus(err.code===1?'Device location is blocked. An approximate network area may be counted for traffic statistics. You can choose a state manually.':err.code===3?'Location timed out. Try again or choose manually.':'Device location is unavailable. Choose manually.');
render();
},{enableHighAccuracy:false,timeout:12000,maximumAge:600000});
}

const fbLocationVisitorKey='finbridge-location-trial-visitor-v1';
function fbTrialVisitorId(){
let id='';try{id=localStorage.getItem(fbLocationVisitorKey)||''}catch{}
if(!/^[0-9a-f-]{36}$/i.test(id)){id=crypto.randomUUID();try{localStorage.setItem(fbLocationVisitorKey,id)}catch{}}
return id;
}
function fbTrialMessage(message){
const existing=document.getElementById('fbTrialStatus');
if(existing){existing.textContent=message;return}
const page=document.getElementById('content');
if(!page)return;
let notice=document.getElementById('fbLocationShareNotice');
if(!notice){notice=document.createElement('div');notice.id='fbLocationShareNotice';notice.className='note';notice.setAttribute('role','status');page.prepend(notice)}
notice.textContent=message;
}
async function fbRecordTrialCoordinates(){
if(!locationTrialEndpoint){fbTrialMessage('Location sharing is temporarily unavailable. No coordinates were sent.');return}
if(!navigator.geolocation){fbTrialMessage('Device geolocation is not supported.');return}
fbMarkLocationDay();
fbTrialMessage('Waiting for browser location permission…');
navigator.geolocation.getCurrentPosition(async position=>{
const payload={action:'record',explicitConsent:true,visitorId:fbTrialVisitorId(),
lat:position.coords.latitude,lon:position.coords.longitude,
accuracy:position.coords.accuracy,country:fbLocationCategory(fbGeoState.country||''),state:fbGeoState.state||''};
try{
const response=await fetch(locationTrialEndpoint,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload),credentials:'omit'});
if(!response.ok)throw Error('Upload failed (HTTP '+response.status+').');
const result=await response.json();
fbTrialMessage(result.already_recorded_today?'Your location was already recorded in the past 24 hours. It will be automatically deleted after 14 days.':'Location saved. For your privacy, the data will be automatically deleted after 14 days.');
}catch(err){fbTrialMessage('Location was not saved: '+err.message)}
},err=>{if(err.code===1)fbRecordApproximateLocation();fbTrialMessage(err.code===1?'GPS location was declined. No precise coordinates were saved.':'Could not obtain location. No precise coordinates were sent.')},{enableHighAccuracy:false,timeout:12000,maximumAge:0});
}
async function fbWithdrawTrialData(){
let id='';try{id=localStorage.getItem(fbLocationVisitorKey)||''}catch{}
if(id&&locationTrialEndpoint)try{
const response=await fetch(locationTrialEndpoint,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({action:'delete',visitorId:id}),credentials:'omit'});
if(!response.ok)throw Error('Deletion request not completed');
}catch(err){fbTrialMessage('Server removal could not be confirmed. Please try again. '+err.message);return false}
try{localStorage.removeItem(fbLocationVisitorKey)}catch{}
fbTrialMessage('Your saved location records have been deleted.');
return true;
}

function fbLocationPage(){
return title('LOCATION & TAX GUIDANCE','Guidance based on your location','Detect your current German federal state with browser permission, or choose your location manually. Your current location is not necessarily your tax residence.')+
'<div class="card"><h2>Use device location</h2><p>AtlasEveryday checks location on your first visit each local calendar day. Your browser may apply a saved permission automatically. If permitted, it uses the position only in your browser to identify your German federal state; it does not upload precise coordinates for this check. You can retry here or choose manually. The separate Share my location action below is a distinct 14-day location trial.</p><button class="button" type="button" id="fbLocateNow">Allow device location</button><div class="note" role="status" id="fbLocationStatus">Current setting: '+escapeHTML(fbLocationLabel())+'.</div></div>'+
'<div class="card"><h2>Share your location with AtlasEveryday</h2><p>Clicking <b>Share my location</b> asks for browser location permission. If allowed, coordinates, accuracy, selected country/state, approximate network region and a random browser ID are stored privately for up to <b>14 days</b>, then automatically deleted. No additional confirmation popup is shown. Only one precise record per browser is accepted within 24 hours. If GPS is denied, approximate city/region/country may still be counted for temporary audience statistics without storing GPS, IP address or a browser identifier. This is explained further under <a href="#privacy">Privacy</a>.</p><button type="button" class="button secondary" id="fbTrialShare" '+(!locationTrialEndpoint?'disabled title="Location sharing unavailable"':'')+'>Share my location</button><p id="fbTrialStatus" class="muted" role="status">Precise GPS is only uploaded with your agreement. Temporary approximate regional visit counts may be recorded without GPS permission.</p></div>'+'<div class="card"><h2>Choose or correct manually</h2><form id="fbLocationForm"><div class="formgrid"><label class="field">Country<select name="country"><option value="Germany" '+(fbGeoState.country==='Germany'?'selected':'')+'>Germany</option>'+countries.map(c=>'<option value="'+c.name+'" '+(fbGeoState.country===c.name?'selected':'')+'>'+c.name+'</option>').join('')+'<option value="Other" '+(fbGeoState.country==='Other'?'selected':'')+'>Other / visiting another country</option></select></label>'+
'<label class="field">German federal state<select name="state" aria-describedby="fbManualStateError"><option value="">Choose federal state…</option>'+fbStates.map(([name])=>'<option value="'+escapeHTML(name)+'" '+(name===fbGeoState.state?'selected':'')+'>'+escapeHTML(name)+'</option>').join('')+'</select></label></div><p id="fbManualStateError" role="alert"></p>'+
'<p class="muted">When you save a manual location, we count the selected country/state and your approximate network area for temporary statistics, deleted after 14 days. For countries other than Germany and India, your manual choice stays on this device and is reported as Other.</p><button type="submit" class="button secondary">Save and open relevant guides →</button></form></div>'+
'<div class="note"><b>Important:</b> Your tax liabilities depend on residence, income, employment and treaty rules—not simply your phone location. We save only your selected country and federal state in this browser. Nothing precise is added to Web Analytics.</div>'+
'<div class="grid two"><div class="card"><h2>Germany</h2><p>Preselect a state for salary calculations and explain state-specific church tax and, where relevant, care-insurance contributions.</p><a href="#taxclasses" class="biglink">Tax classes & salary →</a></div><div class="card"><h2>Cross-border guides</h2><p>Choose your country above to review banking, transfers, family support, tax residence or your return.</p><a href="#cross" class="biglink">Cross-border guides →</a></div></div>';
}
// Request native browser permission when the page opens; never transmit GPS in this check.
function fbCheckDailyLocation(){
 const today=fbLocalDay();
 let lastDay,sessionDay,choice;
 try{lastDay=localStorage.getItem(fbGeoDayKey);choice=localStorage.getItem(fbGeoChoiceKey)}catch{}
 try{sessionDay=sessionStorage.getItem(fbGeoSessionKey)}catch{}
 if(lastDay===undefined&&sessionDay===undefined)return;
 // Older visits have no date. Honor the existing choice for the transition day.
 if(!lastDay&&((!sessionDay&&(choice||fbGeoState.country))||sessionDay==='1')){
  fbMarkLocationDay();
  lastDay=today;
 }
 if(lastDay===today||sessionDay===today){
  if(choice==='denied'&&!fbGeoState.country){fbGeoCheckStatus='denied';fbRecordApproximateLocation();render()}
  return;
 }
 fbUseDeviceLocation();
}
function fbRequestLocationOnLoad(){
 if(!navigator.geolocation||document.hidden)return;
 if(navigator.locks){navigator.locks.request(fbGeoDayKey,fbCheckDailyLocation);return}
 fbCheckDailyLocation();
}
if(browser)document.addEventListener('visibilitychange',fbRequestLocationOnLoad);

const searchShortcuts=[
 {pattern:/opportunity card|chancenkarte/,route:'guide/'+opportunityGuide.id,label:opportunityGuide.name},
 {pattern:/money check|money basics|financial check|paperwork check|self check/,route:'moneycheck',label:'Money and paperwork self-check'},
 {pattern:/invest|compound interest|savings? goal|savings? plan|\bsip\b|\betf\b|portfolio|lump sum|retirement savings|retirement planning/,route:'invest',label:'Investment and savings planner'},
 {pattern:/understand.*payslip|explain.*payslip|payslip.*explain|payroll deductions/,route:'guide/salary',label:'German payslip explainer'},
 {pattern:/citizenship|naturalisation|naturalization|einburger|nationality/,route:'immigration/citizenship',label:'German citizenship requirements'},
 {pattern:/doctor|surgeon|nurs|pharmacist|dentist|medical profession|healthcare worker|physiotherap|midwife|radiograph|laboratory technologist|approbation|facharzt/,route:'healthcare',label:'Healthcare profession and state recognition'},
 {pattern:/salary requirement|minimum salary|shortage occupation|profession|occupation|degree recognition|recognition|engineer|it specialist/,route:'immigration/professions',label:'Profession and salary requirements'},
 {pattern:/missing document|alternative document|instead of|lost certificate|lost passport|passport missing|replacement certificate|substitute proof/,route:'immigration/alternatives',label:'Alternative document evidence'},
 {pattern:/blue card|bluecard|blaue karte/,route:'immigration/bluecard',label:'EU Blue Card settlement permit'},
 {pattern:/\bpr\b|permanent residence|settlement|niederlassung|unlimited residence/,route:'immigration/pr',label:'Permanent residence pathways'},
 {pattern:/language|german level|b1|a1|test|integration/,route:'immigration/language',label:'Language and citizenship tests'},
 {pattern:/document|paperwork|application|apply|checklist/,route:'immigration/documents',label:'Application document checklist'},
 {pattern:/fee|cost|processing|waiting time/,route:'immigration/fees',label:'Fees and processing'},
 {pattern:/travel|absence|abroad|family|spouse|children/,route:'immigration/travel',label:'Travel and family implications'},
 {pattern:/residence permit|visa|immigration|work permit/,route:'immigration/stages',label:'Residence permits overview'},
 {pattern:/tax class|steuerklasse|married tax/,route:'taxclasses',label:'Tax classes and couple salaries'},
 {pattern:/salary|net pay|take home|payslip|brutto|netto|gross pay|monthly pay/,route:'salary',label:'Monthly salary calculator'},
 {pattern:/expenses|spending|budget|financial management|money manager|savings/,route:'budget',label:'Personal finance manager'},
 {pattern:/health insurance|krankenkasse/,route:'healthcompare',label:'Health insurance comparison'},
 {pattern:/rent|moving|newcomer|arriv|anmeldung/,route:'journey/newcomer',label:'Moving to Germany checklist'},
 {pattern:/india|nre|nro/,route:'cross',label:'Germany–India guidance'},
 {pattern:/pension|retirement/,route:'residency',label:'Residency and pension checker'},
 {pattern:/commut|home office|deduct|tax return/,route:'tax',label:'Tax workspace'}
];
function fbJumpToImmigrationSection(id){
const section=document.getElementById('fbImmigration-'+id);
if(section){section.scrollIntoView({behavior:'smooth',block:'start'});section.setAttribute('tabindex','-1');section.focus({preventScroll:true})}
}
function overview(){
return portalHome({articles,news:expatNews,icons:fbIcon});
}
const searchableTools=[
{id:'year2027',title:'Germany 2027 changes',summary:'Compare salary ceilings, insurance, minimum wage and transport.',keywords:'2027 Blue Card Minijob Deutschlandticket'},
{id:"anmeldung",title:"Anmeldung document checklist",summary:"Register your address after moving to Germany.",keywords:"address registration anmeldung documents Bürgeramt landlord confirmation"},
{id:'propertyplan',title:'Property purchase and rental investment planner',summary:'Follow eight buying steps from viewing to land registration. Compare cash needs, mortgage payments, rental income and tax scenarios.',keywords:'property steps home buying guide Kaufvertrag Notar Grundbuch Hausgeld Grunderwerbsteuer checklist house apartment buy purchase mortgage bank interest refinancing rent rental investment tax cash flow equity return immobilien finanzierung tilgung afa'},
{id:'taxplan/prepare',title:'ELSTER Help — prepare your return in English',summary:'Overlapping household and work situations, year changes, student and commuting journeys, German section names, documents and downloadable preparation plan. No return submission or refund calculation.',keywords:'elster english filing student single parent married divorce separated working student prepare income tax return help'},
{id:'invest',title:'Investment and savings goal planner',summary:'Compare lump sums, monthly contributions, annual increases, fees, inflation, EUR/INR illustrations and saved plans. Explore investment types and export yearly figures.',keywords:'investment investing savings goal compound interest ETF SIP portfolio inflation fee retirement plan projection growth lump sum funds'},
{id:'taxplan/finder',title:'Tax preparation and opportunity finder',summary:'Guided opportunities, insurance and donation checks, family/student cases, cross-border scenarios, adviser exports and supported 2026 tax-effect illustrations.',keywords:'tax saving opportunity deduction donations insurance pension childcare student first degree part year arrival departure receipts adviser export refund taxable income'},
{id:'moneycheck',title:'Money and paperwork self-check',summary:'Sixteen locally saved checks with your next three actions for pay, taxes, accounts abroad, insurance and future plans.',keywords:'money check financial health checklist self check paperwork documents next actions'},
{id:'guide/salary',title:'German payslip explainer',summary:'Understand tax and insurance deductions, employee and employer shares, gross figures and bank payout.',keywords:'payslip payroll lohnabrechnung entgeltabrechnung lohnsteuer rv kv pv av steuerbrutto auszahlungsbetrag'},
{id:'salary',title:'German gross-to-net salary calculator',summary:'Estimate regular monthly net pay after German wage tax and social insurance.',keywords:'salary brutto netto gross net take home payslip payroll wage lohnsteuer monthly pay'},
{id:'healthcare',title:'Healthcare professional recognition in Germany',summary:'Choose a healthcare occupation, German federal state and qualification background for licensing, documents, exams and visa guidance.',keywords:'dr nursing exams KP FSP Eignungsprüfung Anpassungslehrgang Pflegefachperson Arzt doctor surgeon nurse dentist pharmacist midwife physiotherapist radiographer laboratory psychologist foreign trained recognition approbation kenntnisprüfung fachsprachprüfung healthcare medical profession'},
{id:'immigration',title:'German residence permits, Blue Card, permanent residence and citizenship',summary:'Compare residence titles, settlement-permit routes, naturalisation requirements and documents with official sources.',keywords:'blue card germany residency permanent residence settlement niederlassungserlaubnis citizenship naturalisation einburgerung immigration visa b1 a1'},
{id:'location',title:'Location and country guides',summary:'Choose your country and German federal state or allow the browser to detect your state.',keywords:'location geolocation bundesland federal state place nearby current location germany india state steuer kirchensteuer tax geography'},
{id:'healthcompare',title:'Health insurance comparison (GKV)',summary:'Compare statutory health insurers by contribution, salary, verified benefits, travel vaccines and 2027 scenarios.',keywords:'krankenkasse krankenversicherung gesundheitsversicherung wechsel zusatzbeitrag beitragssatz 2027 2026 insurance health benefits tk barmer dak hkk hek audi bkk osteopathie zahnreinigung reiseimpfung versicherung wechseln'},
{id:'taxclasses',title:'Tax classes & salary comparison',summary:'Steuerklasse I II III IV V VI, married salary calculator, gross to net, children, income tax, payroll and IV/IV with factor.',keywords:'tax class steuerklasse steuerklassen taxclasses salary net salary payslip lohnsteuer brutto netto married single single parent divorced separated widow faktorverfahren iii v iv factor kirchensteuer pflegeversicherung krankenversicherung zusatzbeitrag elstam single parent splitting'},
{id:'tax',title:'Tax return workspace',summary:'Record work expenses, home office, commuting, education and potential deductions by tax year.',keywords:'tax deduction werbungskosten income tax employment expense work from home'},
{id:'doublehousehold',title:'Double-household expenses',summary:'Doppelte Haushaltsführung: second accommodation and trips home for work.',keywords:'doppelte haushaltsführung zweitwohnung hotel second home travel'},
{id:'journey/newcomer',title:'Newcomer checklist',summary:'Registration, housing, bank, mobile and insurance after moving to Germany.',keywords:'anmeldung arrival germany visa residence'},
{id:'journey/return',title:'Moving back abroad',summary:'Departure, banking, taxation, pension, insurance and contracts.',keywords:'return india abmeldung ausland pension bank'},
{id:'residency',title:'German and Indian residency screening',summary:'Indian day-count tests, German tax residence and pension guidance.',keywords:'residency rnornr ror tax residence fema'},
{id:'language/courses',title:'German language classes near you and online',summary:'Find classroom providers by city or browse online German courses.',keywords:'learn learning school lessons VHS Volkshochschule Berlin Munich München Heidelberg Mannheim Kalyan Languages Cube A1 A2 B1 '+courseCities.join(' ')},
{id:'language/exams',title:'German language exams and test centres',summary:'Find Goethe, telc, DTZ, university and citizenship tests by state.',keywords:'certificate certification tests examination A1 A2 B1 B2 C1 C2 DSH TestDaF Einbürgerung Einbuergerungstest Einbürgerungstest einburguring Leben in Deutschland LiD citizenship naturalisation naturalization BAMF Pflege Medizin FSP'},
{id:'language/glossary',title:'German–English language glossary',summary:'Look up German financial terms and their English meanings.',keywords:'Language Bridge vocabulary dictionary translation taxes insurance steuerklasse lohnabrechnung'},
{id:'language/letters',title:'Understand the language in a German letter',summary:'Look up common phrases from official letters in plain English.',keywords:'language bridge translation translate official paperwork correspondence'},
{id:'language/concepts',title:'Financial terms across countries',summary:'Compare financial terms abroad with their German equivalents.',keywords:'language bridge concept comparison banking translation'},
{id:'guide/driving-licence',title:'Driving licence exchange in Germany',summary:'Use or exchange a foreign car licence and find the local office.',keywords:'drivers license driving licence Führerschein Fuehrerschein Umschreibung Indian car theory practical test'},
{id:'guide/'+opportunityGuide.id,title:opportunityGuide.name,summary:opportunityGuide.summary,keywords:opportunityGuide.overview},
{id:'guide/'+appsGuide.id,title:appsGuide.name,summary:appsGuide.summary,keywords:appsGuide.overview+' apps shopping supermarket groceries offers toogoodtogo ideali kaufda local flyers train tickets furniture electronics'},
{id:'guide/everyday-insurance',title:'Home contents insurance and personal liability',summary:'Check cover for your belongings, your rented home and your pets.',keywords:'home insurance renters household contents Hausratversicherung Privathaftpflicht pet owners cats dogs Tierhalterhaftpflicht'},
{id:'guide/housing',title:'Rent your first flat or WG room',summary:'Find housing, arrange a viewing and budget for moving in.',keywords:'rent flat apartment Wohnung WG Kaution Warmmiete landlord viewing'}
];
searchableTools.push(...portalTopics.map(topic=>({id:'topic/'+topic.id,title:topic.label,summary:topic.description,keywords:topic.keywords})));
function normalizeSearchQuery(term){return normalizeTerm(term).replace(/\bchancekarte\b/g, 'chancenkarte').replace(/\bopertunity\s+card\b/g, 'opportunity card')}
function searchToolMatches(term){
term = normalizeSearchQuery(term);
const stop=new Set(['how','do','does','my','me','i','we','you','what','which','is','the','a','an','of','in','to','for','with','if','or','and','on','get','can','should','would','about','please','tell','much','help','want']);
const words=normalizeTerm(term).split(' ').filter(w=>w.length>=2&&!stop.has(w)&&! /^\d+$/.test(w));
if(!words.length)return [];
const matchesByCountry = countrySearchMatches(term);
const ranked = searchableTools.map(x=>{
const title=normalizeTerm(x.title),hay=normalizeTerm(x.title+' '+x.summary+' '+x.keywords);
let score=0;
for(const w of words){
 const matches = text => w.length <= 2 ? text.split(' ').includes(w) : text.includes(w);
 if(matches(title))score+=4;else if(matches(hay))score+=2;
}
return {x,score};
}).filter(o=>o.score>0).sort((a,b)=>b.score-a.score).map(o=>o.x);
const routes = new Set(ranked.map(x=>x.id));
for(const {pattern,route,label} of searchShortcuts){
 if(!routes.has(route) && pattern.test(normalizeTerm(term))){
  ranked.push({id:route,title:label,summary:''});
  routes.add(route);
 }
}
if (!matchesByCountry.length) return ranked;
const other = ranked.filter(x => {
 if (matchesByCountry.some(m => m.id === x.id || m.id === 'topic/crossborder/' + x.id)) return false;
 if (matchesByCountry[0].country === 'india') return true;
 return !['cross','topic/crossborder','residency','journey/return'].includes(x.id) && !/\bindia(n)?\b/i.test(x.title);
});
return [...matchesByCountry, ...other];
}
let fbDiscoverQuery='';
function discover(filter=''){
const q=normalizeSearchQuery(filter);
const a=articles.filter(x=>normalizeTerm(x.name+' '+x.cat+' '+(guideSubject(x.id)?.label||'')+' '+x.summary+' '+x.overview).includes(q));
const g=filter?glossaryResults(filter,8):[];
const matched=filter?searchToolMatches(filter):searchableTools.slice(0,4);
return title('KNOWLEDGE LIBRARY','Explore topics and tools','Search AtlasEveryday guides, calculators and German terminology. Try “PR”, “doctor”, “Steuerklasse”, “salary” or “NRE”.')+
'<form id="fbDiscoverSearchForm" class="fb-discover-search" role="search"><label class="sr" for="fbDiscoverSearch">Search all AtlasEveryday topics</label><input id="fbDiscoverSearch" name="query" maxlength="200" placeholder="Search guides, tools and terms…" value="'+escapeHTML(filter)+'" autocomplete="off" required><button type="submit" class="button">Search →</button>'+(filter?'<button type="button" class="button secondary" id="fbDiscoverClear">Clear</button>':'')+'</form>'+
'<div class="note">Searches are handled in your browser. Guides are educational and should be verified against current official rules.</div>'+
(!filter?'<section class="atlas-portal" aria-label="Browse topic guides"><div class="atlas-section-heading"><h2>Browse by topic</h2></div>'+portalTopicCards(fbIcon)+'</section>':'')+
(matched.length?'<div class="sectionhead"><h2>Tools and guided sections</h2></div><div class="grid two">'+matched.map(x=>'<a href="#'+x.id+'" class="card link"><span class="fb-card-symbol">'+fbIcon(x.id==='taxclasses'?'family':x.id==='doublehousehold'?'home':'book')+'</span><h3>'+escapeHTML(x.title)+'</h3><p>'+escapeHTML(x.summary)+'</p><span class="arrow">'+(x.id.startsWith('topic/')?'Explore topic →':'Open section →')+'</span></a>').join('')+'</div>':'')+
(g.length?'<div class="sectionhead"><h2>German terminology matches</h2><a class="biglink" href="#language">Open Language Bridge →</a></div><div class="grid two">'+g.map(glossaryCard).join('')+'</div>':'')+
'<div class="sectionhead"><h2>Guides and explainers</h2></div>'+
(a.length?cards(a):'<div class="empty">No article matches this wording. Try a shorter term or open one of the tools above.</div>');
}

function guide(id){
if(id===opportunityGuide.id)return opportunityGuideHTML;
if(id===appsGuide.id)return appsGuideHTML;
if(id==='support')return parentsGuide();
if(id==='salary')return payslipGuide({title});
const a=articles.find(x=>x.id===id);if(!a)return discover();
const preparationTool=['commute','homeoffice','equipment','training'].includes(id)?'work':id==='household'?'household':'';
const preparationLink=preparationTool?'<p><a class="button secondary" href="#taxplan/'+preparationTool+'">Open '+(preparationTool==='work'?'detailed work-expense':'household-services')+' worksheet →</a></p>':'';
const references=(a.sources||[]).map(([label,url])=>'<p><a class="biglink" href="'+escapeHTML(url)+'" target="_blank" rel="noopener noreferrer">'+escapeHTML(label)+' ↗</a></p>').join('');
return title((guideSubject(a.id)?.label||a.cat).toUpperCase(),a.name,a.summary)+(id==='retirement'?retirementDepot:preparationLink)+(id==='housing'?rentingSteps:'')+'<article class="card guidebody"><h2>Understand the topic</h2><p>'+escapeHTML(a.overview)+'</p><h2>Questions and evidence to check</h2><ol>'+a.checks.map(x=>'<li>'+escapeHTML(x)+'</li>').join('')+'</ol><div class="note"><b>Important:</b> '+escapeHTML(a.caution)+'</div><h2>Official sources</h2>'+references+(a.reviewed?'<p class="muted">Reviewed '+escapeHTML(a.reviewed)+'. '+escapeHTML(a.applicability||'Confirm the rules for the relevant year and your circumstances.')+'</p>':'')+'<a class="biglink" href="/sources-and-updates/">Source directory →</a>'+(id==='accounts'?'<div class="note"><b>Official banking source:</b> <a class="biglink" href="https://www.rbi.org.in/commonman/english/scripts/FAQs.aspx?Id=3" target="_blank" rel="noopener noreferrer">RBI FAQs on NRE, NRO and FCNR(B) ↗</a></div>':'')+'</article><div class="sectionhead"><h2>Continue exploring</h2></div><div class="row fb-money-actions"><a href="#moneycheck" class="button secondary">Review my next actions →</a><a href="#ask" class="button">Ask or suggest a missing topic →</a></div>';
}

const expenseCategoryGuides={"Commuting":{"heading":"Commuting to your first workplace","text":"Enter your one-way distance and qualifying office days in the commuting calculator below. Keep train, bus and taxi spending separately for your personal budget. Ordinary travel spending is not automatically added to the distance-based tax allowance.","proof":"Office attendance log; distance; tickets; employer subsidies."},"Home office":{"heading":"Days worked mainly from home","text":"Track eligible home-working days, not just electricity or internet costs. The statutory daily allowance has an annual cap and special conditions; check the selected tax year.","proof":"Home-office dates; work arrangements; employer reimbursements."},"Work equipment":{"heading":"Items needed for your job","text":"Examples: laptop, monitor, keyboard, desk, office chair, headset, professional software and tools. Only the work-related share may count, and expensive assets can require different treatment.","proof":"Purchase invoice; purchase date; work-use percentage."},"Professional education":{"heading":"Learning related to your work","text":"Examples: professional courses, seminars, exams, specialist books, and eligible travel for training. Distinguish continuing professional education from initial education.","proof":"Course invoices; exam receipts; employer reimbursements."},"Business travel":{"heading":"Trips away from your usual workplace","text":"Examples: eligible business-trip train fares, mileage, hotels, parking and meal allowances. These use different rules from ordinary home-to-first-workplace commuting.","proof":"Trip purpose; dates; tickets; receipts; reimbursement amounts."},"Insurance":{"heading":"Potentially relevant insurance contributions","text":"Examples: qualifying health, long-term-care and liability insurance contributions. Some are special expenses (Sonderausgaben), not employee work expenses, and limits differ.","proof":"Annual provider certificates; contribution amounts; tax year."},"Support to family":{"heading":"Financial support to eligible relatives","text":"Examples: qualifying support to dependent relatives, including possible cross-border family support. Eligibility, income and asset checks, proof of payments and country-specific limits may apply. Not every family transfer is deductible.","proof":"Bank transfer evidence; relationship; recipient finances; required declarations."},"Other":{"heading":"Other expenses to review","text":"Examples: eligible job applications, union dues or professional memberships. Specify the expense and check its legal category before claiming; general personal spending is not automatically deductible.","proof":"Receipt; date; purpose; relevant tax year."}};
function expenseCategoryHelp(category){const g=expenseCategoryGuides[category]||expenseCategoryGuides.Other;return '<h3>'+escapeHTML(g.heading)+'</h3><p>'+escapeHTML(g.text)+'</p><p><b>Keep as evidence:</b> '+escapeHTML(g.proof)+'</p><p class="muted">Educational guidance only. Eligibility and thresholds depend on the tax year and your circumstances.</p>'}

const expenseItemChoices={
'Work equipment':['Laptop or computer','Monitor or screen','Office chair or desk','Keyboard / mouse / headset','Professional software','Tools / protective equipment','Mobile phone or tablet','Something else'],
'Professional education':['Professional course or seminar','Certification or exam fee','Specialist books / learning material','Conference or industry event','Course-related travel','Online learning subscription','Something else'],
'Business travel':['Train / bus / flight ticket','Hotel or accommodation','Business trip mileage','Parking / tolls','Taxi / local business transport','Meal allowance (eligibility review needed)','Other trip expenses','Something else'],
'Insurance':['Health insurance contribution','Long-term care insurance','Pension or retirement contribution','Personal liability insurance','Work-related professional insurance','Other insurance','Something else'],
'Support to family':['Financial support to parent','Financial support to other eligible relative','Direct rent support for dependent relative','Other family payment (not automatically deductible)','Something else'],
'Other':['Job applications','Union dues / professional association','Telephone or internet for work','Job-related relocation','Tax preparation or professional advice','Household-related services','Craftsmen labour','Donations','Something else']
};
const itemSelector=category=>{
const arr=expenseItemChoices[category];if(!arr)return '';
return '<div class="expense-item-select"><label class="field">What did you spend the money on?<select name="expenseItem">'+arr.map(x=>'<option value="'+escapeHTML(x)+'">'+escapeHTML(x)+'</option>').join('')+'</select></label><label class="field" id="expenseCustomLabel" style="display:none">Describe this expense<input name="customItem" maxlength="100" placeholder="Name the expense"/></label><p class="muted">Select the item to categorize your records. Selection is not proof of tax deductibility.</p></div>';
};
function showCustomExpenseItem(){
const form=document.getElementById('expenseForm');if(!form)return;
const selected=form.querySelector('[name=expenseItem]'),other=form.querySelector('#expenseCustomLabel');
if(other)other.style.display=selected?.value==='Something else'?'block':'none';
}

const expenseField=(label,name,placeholder='0',extra='')=>'<label class="field">'+label+'<input type="number" name="'+name+'" min="0" step="any" placeholder="'+placeholder+'" '+extra+' /></label>';
function expenseFields(category){
const yearControl='<label class="field">Tax year<select name="year"><option value="2026">2026</option><option value="2025">2025</option><option value="2024">2024</option></select></label>';
 if(category==='Commuting')return '<div class="tax-calc-fields"><h3>Commuting and home-office calculator</h3><p>Enter annual totals for one tax year. The distance is <b>one way</b> to your first workplace, not a round trip.</p><div class="formgrid">'+
'<label class="field">Tax year<select name="year"><option value="2026">2026</option><option value="2025">2025</option><option value="2024">2024</option></select></label>'+
'<label class="field">Main transport type<select name="transportMode"><option value="car">Own car / car use</option><option value="public">Train or public transport</option><option value="other">Other transport / mixed (review manually)</option></select></label>'+
expenseField('One-way distance (full km)','distance','50','required')+
expenseField('Days travelling to first workplace','officeDays','150','required')+
expenseField('Eligible home-office days (not counted above)','homeDays','50')+
expenseField('Actual train / bus passes and tickets (€)','publicCost','0')+
expenseField('Actual taxi / cab costs (€)','taxiCost','0')+
expenseField('Other actual commuting costs (€)','otherCost','0')+
expenseField('Employer tax-free commuting reimbursements (€)','reimbursement','0')+'</div><div class="note"><b>Example:</b> In 2026, 30 one-way km × 150 qualifying office days × €0.38 = €1,710 preliminary distance allowance. For 2025, (20 km × €0.30 + 10 km × €0.38) × 150 = €1,470. Do not double the distance for return trips. Eligible home-office days are considered separately (€6 per day, at most 210 days annually). Actual annual public-transport costs may be used if higher under the relevant rules; employer benefits and mixed journeys require additional review.</div></div>';
 if(category==='Home office')return '<div class="tax-calc-fields"><h3>Home-office day calculator</h3><p>The daily allowance is normally €6 per qualifying day, limited to 210 days per year. Do not claim the same days again in a commuting calculator entry.</p><div class="formgrid">'+yearControl+expenseField('Eligible home-office days','homeDays','50','required')+'</div></div>';
 if(category==='Work equipment')return '<div class="tax-calc-fields">'+itemSelector(category)+'<h3>Work equipment calculation</h3><p>Enter the purchase price and estimated professional-use share. The resulting amount is a preliminary candidate; depreciation, reimbursement and tax-year rules may change it.</p><div class="formgrid">'+yearControl+expenseField('Actual purchase price (€)','amount','400','required')+expenseField('Work-related use (%)','workShare','80','required')+'</div></div>';
 return '<div class="tax-calc-fields">'+itemSelector(category)+'<h3>Expense amount calculator</h3><p>Enter how many payments or items and the cost per item. AtlasEveryday calculates the spending total. Tax eligibility is assessed separately.</p><div class="formgrid">'+yearControl+expenseField('Number of items / payments','quantity','1','required')+expenseField('Cost per item / payment (€)','amount','120','required')+'</div></div>';
}
function calculateExpense(fd){
const record=calculateExpenseCore(fd),paymentDate=String(fd.get('paymentDate')||''),receiptRef=String(fd.get('receiptRef')||'').trim().slice(0,120);
if(paymentDate&&(!/^\d{4}-\d{2}-\d{2}$/.test(paymentDate)||!Number.isFinite(Date.parse(paymentDate+'T12:00:00Z'))||new Date(paymentDate+'T12:00:00Z').toISOString().slice(0,10)!==paymentDate||paymentDate.slice(0,4)!==String(record.year)))throw Error('Use a valid payment date in the selected tax year, or leave it blank for annual summaries.');
const basis=Object.fromEntries(['transportMode','distance','officeDays','homeDays','publicCost','taxiCost','otherCost','reimbursement','amount','quantity','workShare'].filter(key=>fd.has(key)).map(key=>[key,String(fd.get(key)).slice(0,80)]));
return {...record,paymentDate,receiptRef,basis};
}

function expensePreview(data){
const deduction=data.estimated===null?'Not assessed':money(data.estimated);
return '<div class="grid two"><div><div class="kicker">Actual spending recorded</div><div class="stat ew-spend-preview">'+escapeHTML(spendingLabel(data))+'</div></div><div><div class="kicker">Preliminary tax deduction</div><div class="stat">'+deduction+'</div></div></div><p>'+escapeHTML(data.breakdown)+'</p><div class="muted">'+escapeHTML(data.details)+'</div><div class="note">'+escapeHTML(data.warning)+'</div><p class="muted">A tax deduction is not a tax refund. Figures are for planning, not filing confirmation.</p>';
}
function updateExpensePreview(){
const form=document.getElementById('expenseForm'),out=document.getElementById('expensePreview');if(!form||!out)return;
try{out.innerHTML=expensePreview(calculateExpense(new FormData(form)));}catch(err){out.textContent=err.message;}
}
function updateExpenseFields(){
const form=document.getElementById('expenseForm');if(!form)return;
const category=form.querySelector('[name=category]').value;
document.getElementById('categoryHelp').innerHTML=expenseCategoryHelp(category);
document.getElementById('expenseDynamic').innerHTML=expenseFields(category);
showCustomExpenseItem();updateExpensePreview();
}

function tax(){
prepareExpenseWorkspace(state,save);
return '<div id="expenseWorkspace">'+title('GERMAN TAX RETURN','Guided tax expense workspace','Select a category, answer relevant questions, and compare what you actually spent with potential deductions.')+
'<div class="note"><a class="biglink" href="#taxplan/work">Detailed work-expense worksheet — dated records and 2025/2026 preparation checks →</a></div>'+
newcomerInvestmentTax()+workspaceOverview(state)+guideFlow('expenses')+
'<div class="fb-tax-grid" role="group" aria-label="Choose a tax expense category">'+Object.entries(fbTaxIcons).map(([name,[icon,label,description]])=>'<button type="button" class="fb-tax-choice '+(name==='Commuting'?'selected':'')+'" data-tax-category="'+escapeHTML(name)+'" aria-pressed="'+(name==='Commuting'?'true':'false')+'"><span class="fb-card-symbol">'+fbIcon(icon)+'</span><span class="fb-tax-copy"><b>'+escapeHTML(label)+'</b><small>'+escapeHTML(description)+'</small></span></button>').join('')+'</div>'+'<div class="note"><b>Choose your category:</b> Select a year and category, enter verified days and costs, then check the preview and keep evidence. A deduction reduces taxable income; it is not a euro-for-euro refund. Older records without a tax year remain visible for review. Never record the same home-office or commuting days twice.</div>'+
'<div class="card" style="margin:18px 0"><div class="fb-card-symbol">'+fbIcon('family')+'</div><h3>Married or changing family situation?</h3><p>Compare German tax-class choices and salary scenarios, including the IV/IV factor procedure.</p><a class="button secondary" href="#taxclasses">Compare tax classes →</a></div>'+'<div class="card" style="margin:18px 0"><div class="fb-card-symbol">'+fbIcon('home')+'</div><h3>Do you maintain a second home near work?</h3><p>Double-household expenses can involve second accommodation and trips to your main home. These have special eligibility rules and must not be mixed into ordinary daily commuting.</p><a class="button secondary" href="#doublehousehold">Check double-household expenses →</a></div>'+'<div class="sectionhead"><h2>Calculate and save an expense</h2></div>'+privacyNote('saved')+
'<form id="expenseForm" class="card"><label class="field">Expense category<select id="fbExpenseCategory" name="category"><option>Commuting</option><option>Home office</option><option>Work equipment</option><option>Professional education</option><option>Business travel</option><option>Insurance</option><option>Support to family</option><option>Other</option></select></label>'+
'<div id="expenseDynamic">'+expenseFields('Commuting')+'</div>'+
'<details class="note" style="margin-top:14px"><summary><b>What can I include? Examples and documents</b></summary><div id="categoryHelp" aria-live="polite">'+expenseCategoryHelp('Commuting')+'</div></details>'+
'<div class="formgrid"><label class="field">Payment date (optional; leave blank for annual summaries)<input name="paymentDate" type="date"/></label><label class="field">Private receipt reference (optional)<input name="receiptRef" maxlength="120" placeholder="e.g. invoice folder reference"/></label></div>'+
'<label class="field">Notes (optional)<input name="note" maxlength="180" placeholder="e.g. office trips in 2026"/></label>'+
expenseEditorExtras()+
'<div class="sectionhead"><h2>Calculation preview</h2></div><div id="expensePreview" class="result" aria-live="polite">Enter values to calculate.</div>'+
'<div class="row" style="justify-content:flex-start;gap:10px;flex-wrap:wrap"><button class="button secondary" id="recalculateExpense" type="button">Calculate now</button><button class="button" type="submit">Save calculation locally</button></div></form>'+
'<div class="row" style="gap:12px;flex-wrap:wrap;margin-top:18px"><a class="button secondary" href="#taxplan/finder">Find topics for my return →</a><a class="button secondary" href="#taxplan/export">Export adviser pack →</a></div>'+
workspaceComparison(state)+workspaceRecords(state)+workspacePlanning(state)+workspaceExports()+taxAdviserHelp+
'<div class="note"><b>Important:</b> Commuting and home-office allowances are generally employment expenses (Werbungskosten). Many insurance contributions are special expenses (Sonderausgaben); qualifying maintenance support can fall under extraordinary burdens (§33a EStG). They have different conditions, caps and tax treatment. Do not sum every category into one deduction or mistake a deduction for a refund.</div>'+
'<div class="sectionhead"><h2>Official calculation references</h2></div><div class="card"><a class="biglink" href="https://www.bundesfinanzministerium.de/Content/DE/Standardartikel/Themen/Steuern/das-aendert-sich-2026.html" target="_blank" rel="noopener noreferrer">BMF: commuting rates from 2026 ↗</a><div class="divider"></div><a class="biglink" href="https://lsth.bundesfinanzministerium.de/lsth/2026/B-Anhaenge/Anhang-14/anhang-14.html" target="_blank" rel="noopener noreferrer">BMF tax handbook: distance and public transport rules ↗</a><div class="divider"></div><a class="biglink" href="https://www.elster.de/eportal/helpGlobal?themaGlobal=help_est_ufa_12_2025" target="_blank" rel="noopener noreferrer">ELSTER: €6 home-office allowance, up to 210 days ↗</a></div></div>';
}

const taxItems=[
['Employment expenses','Commuting; home-office days; business travel; work-related equipment; professional training; job applications.','Relevant employment expense provisions and Anlage N; compare the combined qualifying amount with the applicable employee allowance.',['commute','homeoffice','equipment','training','moving']],
['Special expenses','Eligible pension, health and long-term-care contributions; donations; church tax; qualifying education and some family costs.','Often handled through Vorsorgeaufwand or other special-expense information; caps and automatic transmissions matter.',['insurance-tax','familytax']],
['Household tax reductions','Qualifying household services and craftsman labor; certain service-charge statement items.','These may reduce tax directly rather than taxable income. Bank payment and documented labor amounts are important.',['household','housing']],
['Extraordinary burdens & support','Qualifying medical/care costs and eligible support payments to financially dependent relatives abroad.','Individual eligibility, limits, reasonable burden, country classifications and financial-need evidence may apply.',['support']],
['Investment & international income','Dividends, ETFs, overseas bank interest, foreign fund transactions, property rent and other foreign income.','Some items are declarations rather than deductions; foreign withholding and treaty analysis require separate attention.',['capitaltax','indianinterest','property']],
['Family & life changes','Marriage, children, relocation, employment changes, separation and residence changes.','Review joint filing, benefit interactions and arrival/departure year rules.',['familytax','moving','returnindia']]
];

/* 2026: double-household screening tool. Estimates never modify the tax records. */

const taxClassStates=['Baden-Württemberg','Bavaria (Bayern)','Berlin','Brandenburg','Bremen','Hamburg','Hesse (Hessen)','Lower Saxony (Niedersachsen)','Mecklenburg-Vorpommern','North Rhine-Westphalia','Rhineland-Palatinate','Saarland','Saxony (Sachsen)','Saxony-Anhalt','Schleswig-Holstein','Thuringia (Thüringen)'];

// The rate directory records the check date. Benefit pages checked 2026-11-09.
// A missing benefit is NEVER displayed as proof that the insurer does not offer it.
import { funds, directory as gkvRateSource, checked as rateChecked, fundOptions, salaryFundField, updateFund, rateDirectory, mountRateDirectory, rateReference } from './gkv-rates.js?v=48f94c785e58';
const benefitDetails=[
{id:'tk',benefits:{
dental:{text:'€40 once/year for insured adults aged 18+',url:'https://www.tk.de/techniker/versicherung/tk-leistungen/zaehne/zahnvorsorge-und-bonusheft/zahlt-tk-professionelle-zahnreinigung-2002368'},
osteopathy:{text:'Up to three sessions × €40 (max €120/year), advance doctor certificate and qualified therapist required',url:'https://www.tk.de/techniker/versicherung/tk-leistungen/weitere-leistungen/alternative-medizin/osteopathie/zuzahlung-osteopathie-2001882'},
travel:{text:'Eligible STIKO-recommended private-travel vaccinations; check the co-payment for your vaccination date with TK',url:'https://www.tk.de/techniker/versicherung/tk-leistungen/weitere-leistungen/praevention/impfungen/voraussetzungen-kostenuebernahme-reiseschutzimpfung-2007720'}}},
{id:'barmer',benefits:{
dental:{text:'Bonus-program reimbursement, or special pregnancy benefit; no universal fixed PZR cash amount confirmed',url:'https://www.barmer.de/unsere-leistungen/leistungen-a-z/zahngesundheit/professionelle-zahnreinigung-1055474'},
osteopathy:{text:'Bonus-program reimbursement or eligible pregnancy/newborn extras; no general fixed osteopathy amount confirmed',url:'https://www.barmer.de/unsere-leistungen/leistungen-a-z/alternative-medizin/osteopathie-1055466'},
travel:{text:'100% for qualifying private travel vaccinations; STIKO/medical rules and claims process apply',url:'https://www.barmer.de/unsere-leistungen/leistungen-a-z/vorsorge/reiseschutzimpfungen'}}},
{id:'dak',benefits:{
dental:{text:'Up to €60/year for professional dental cleaning',url:'https://www.dak.de/dak/ihr-anliegen/zaehne/professionelle-zahnreinigung/hoehe-zuschuss-pzr-dak_15030'},
osteopathy:{text:'Up to 3 × €40 (€120/year), subject to conditions',url:'https://www.dak.de/dak/ihr-anliegen/osteopathie/wieviel-zahlt-die-dak_22794'},
travel:{text:'100% of qualifying private-travel vaccination costs, subject to eligibility',url:'https://www.dak.de/dak/leistungen/praevention-und-vorsorge/impfungen/reiseimpfungen_20802'}}},
];
const gkvOptions=funds.map(f=>({...f,benefits:benefitDetails.find(b=>b.id===f.id)?.benefits||{}}));


// Public-patient guide, separate from the recognition guide for healthcare workers.

function fbEverydayGermanyPage(){
const ext=(url,label)=>'<a class="biglink" target="_blank" rel="noopener noreferrer" href="'+url+'">'+label+' ↗</a>';
return title('LIVING IN GERMANY','Everyday life in Germany','Practical tasks, local services and routines for people who already live in Germany — from your apartment to transport, paperwork and community.')+
'<div class="note"><b>Start with your situation:</b> If you have just arrived, use the <a href="#journey/newcomer">arrival checklist</a>. If you are moving between German cities, update the address and contracts that apply to you. Rules and local services can vary by municipality.</div>'+
'<div class="grid two">'+
'<div class="card"><h3>Apps for everyday errands</h3><p>Find local transport apps on the Germany map, look up campus meals and compare grocery offers.</p><a class="biglink" href="guides/everyday-apps/">Choose an app for travel, food or shopping</a></div>'+
'<div class="card"><h3>Housing, address and Bürgeramt</h3><p>After moving into a home, register the new address with the local registration authority (Anmeldung or Ummeldung), normally within <b>two weeks</b>. Ask the landlord for a <b>Wohnungsgeberbestätigung</b>; a rental contract alone is not the same document. Keep your registration confirmation.</p><p>'+ext('https://www.make-it-in-germany.com/en/arriving-living/getting-started/housing-registration','Official housing and registration guidance')+'</p><a href="#journey/newcomer" class="biglink">Moving-in checklist →</a> · <a class="biglink" href="#guide/housing">Rent your first flat →</a></div>'+
'<div class="card"><h3>Electricity, heating and internet</h3><p>Check which utilities are covered by rent and which need separate contracts. Record meter readings when taking or handing over keys, compare contract terms and keep confirmations. Internet installation may require an appointment; notify providers when you move.</p>'+ext('https://www.make-it-in-germany.com/en/arriving-living/getting-started/housing-registration','Official guidance on utilities and contracts')+'</div>'+
'<div class="card"><h3>Public transport and getting around</h3><p>Check your local transport association for tickets, service areas and current fares. The Deutschlandticket has its own validity and cancellation conditions, so confirm the current terms before subscribing. Keep rail, bus and work-travel costs separate when tracking expenses.</p><a href="#budget" class="biglink">Plan transport expenses →</a><p>'+ext('https://www.bahn.de/angebot/regio/deutschland-ticket','Official Deutsche Bahn Deutschlandticket information')+'</p></div>'+
'<div class="card"><h3>Rundfunkbeitrag and household post</h3><p>The public broadcasting contribution generally applies <b>per dwelling</b>, not separately to every person living there. Check whether someone in the household already pays before registering or replying to a letter. Exemptions can apply to certain circumstances.</p>'+ext('https://www.rundfunkbeitrag.de/','Official Beitragsservice')+'</div>'+
'<div class="card"><h3>Doctors, pharmacies and emergencies</h3><p>Know how to find a Hausarzt and specialist, and keep your health insurance information available. For urgent medical help that is not life-threatening, contact <b>116117</b>; for an emergency, call <b>112</b>.</p><a href="#healthaccess" class="biglink">Family doctor, hospitals and appointments →</a><p><a href="#healthcompare" class="biglink">Compare health insurers →</a></p></div>'+
'<div class="card"><h3>Driving with a foreign licence</h3><p>Check how long you can drive after moving and how to arrange the exchange.</p><a class="biglink" href="#guide/driving-licence">Driving licence checklist and local office →</a></div>'+
'<div class="card"><h3>Everyday insurance</h3><p>Check cover for your rented home, family or pets.</p><a class="biglink" href="#guide/everyday-insurance">Which policy covers what? →</a></div>'+
'<div class="card"><h3>Waste sorting, house rules and neighbours</h3><p>Follow local rules for recycling, collection days and bulky waste. Check the building’s <b>Hausordnung</b> for quiet hours, communal facilities and other requirements. Your municipality and building management are the best sources for local rules.</p>'+ext('https://www.make-it-in-germany.com/en/arriving-living/getting-started/housing-registration','Official housing and daily-life guidance')+'</div>'+
'<div class="card"><h3>Banking, bills and monthly spending</h3><p>Use your bank account for rent and recurring bills, check direct debits (<b>Lastschrift</b>) and set aside money for annual statements and irregular costs. Keep important account and contract information private.</p><a href="#budget" class="biglink">Budget and expense manager →</a></div>'+
'<div class="card"><h3>German letters and appointments</h3><p>Look for the sender, any deadline (<b>Frist</b>) and required documents (<b>Unterlagen</b>). Book appointments using the official municipality or service website, and verify any payment request before responding.</p><a href="#language" class="biglink">Understand German terms →</a><p><a href="#discover" class="biglink">Find more practical guides →</a></p></div>'+
'</div>'+
'<div class="sectionhead"><h2>Useful next steps</h2></div>'+
'<div class="grid two"><a class="card link" href="#journey/newcomer"><h3>New to Germany?</h3><p>Follow the arrival checklist for registration, banking, contracts and setting up your household.</p><span class="arrow">Open checklist →</span></a><a class="card link" href="#location"><h3>Need local guidance?</h3><p>Review the German state used by AtlasEveryday and adjust it manually when needed.</p><span class="arrow">Location settings →</span></a></div>'+
'<p class="muted" style="margin-top:18px">Information last reviewed 11 November 2026. National rules, city services and provider terms may change; use the linked official services to verify the latest details.</p>';
}

function fbHealthcareAccessPage(){
const ext=(url,label)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer" class="biglink">'+label+' ↗</a>';
return title('LIVING IN GERMANY / HEALTH','Healthcare in Germany: doctors, hospitals and appointments','A practical guide to finding a family doctor, arranging care and understanding where to go in Germany. Reviewed 11 November 2026.')+
'<div class="note"><b>Emergency:</b> Call <a href="tel:112"><b>112</b></a> for life-threatening situations or serious emergencies. Call <a href="tel:116117"><b>116117</b></a> for urgent medical help that is not life-threatening, including outside normal practice hours. This page provides general system guidance, not medical diagnosis or triage advice. '+ext('https://verwaltungsportal.hessen.de/en/leistung?leistung_id=B100019_102837939','Official emergency-number explanation')+'</div>'+
'<div class="grid two">'+
'<div class="card"><h3>1. Find a family doctor (Hausarzt)</h3><p>A <b>Hausarzt</b> is often the first contact for everyday health problems, repeat prescriptions, preventive checks and coordinating care. You can choose a practice accepting new patients; ask whether it treats statutory (<b>gesetzlich</b>) or private (<b>privat</b>) patients and whether English is spoken.</p><p>When contacting a practice, ask: <i>“Nehmen Sie neue Patienten auf?”</i> (Are you accepting new patients?)</p>'+ext('https://www.116117.de/de/englisch.php','Search practices, including English-speaking doctors')+'<p class="muted" style="margin-top:12px">'+ext('https://gesund.bund.de/en/hausaerztliche-versorgung','Official guide to family doctors')+'</p></div>'+
'<div class="card"><h3>2. Book a specialist (Facharzt)</h3><p>Specialists include dermatologists, orthopaedists, ENT doctors and gynaecologists. Many can be consulted directly, but some services or specialist fields require a referral (<b>Überweisung</b>). A Hausarzt can coordinate referrals, and patients in a voluntary Hausarzt programme may face additional referral conditions.</p><p>Ask the practice about referral requirements and accepted insurance before booking.</p>'+ext('https://gesund.bund.de/en/arztwahl-und-terminsuche','Doctor choice and appointments')+'<p class="muted" style="margin-top:12px">'+ext('https://verwaltung.bund.de/leistungsverzeichnis/en/leistung/99000000033155','Official 116117 appointment service')+'</p></div>'+
'<div class="card"><h3>3. When the doctor is closed</h3><p>For urgent but non-life-threatening problems outside office hours, <b>116117</b> can help locate an on-call practice or recommend an appropriate level of care. For life-threatening emergencies and serious acute danger, use <b>112</b>. Do not use an emergency department simply to bypass routine appointment waiting times.</p>'+ext('https://www.116117.de/de/englisch.php','116117 information in English')+'</div>'+
'<div class="card"><h3>4. Find a hospital (Krankenhaus)</h3><p>For planned treatment, your treating doctor can explain whether hospital referral or admission is appropriate. The official <b>Bundes-Klinik-Atlas</b> helps compare hospitals and departments by services and quality information. Emergency hospital treatment follows a different pathway.</p>'+ext('https://gesund.bund.de/en/service/krankenhaussuche','Official hospital search')+'<p class="muted" style="margin-top:12px">'+ext('https://bundes-klinik-atlas.de/krankenhaussuche/','Open Federal Hospital Atlas')+'</p></div>'+
'<div class="card"><h3>5. Insurance card, prescriptions and records</h3><p>Bring your health insurance card (<b>elektronische Gesundheitskarte / eGK</b>) or other proof of coverage, relevant medical documents and a medication list. Most standard statutory-insurance prescription medicines use an <b>E-Rezept</b>, which may be redeemed at a pharmacy using the health card, an app or a printout. The <b>electronic patient record (ePA)</b> is available under the applicable opt-out and access rules.</p>'+ext('https://gesund.bund.de/en/das-e-rezept','Electronic prescriptions explained')+'<p class="muted" style="margin-top:12px">'+ext('https://www.bundesgesundheitsministerium.de/epa-na-sicher/','Official ePA information')+'</p></div>'+
'<div class="card"><h3>6. Typical costs and insurance cover</h3><p>Statutory health insurance usually covers medically necessary contracted treatment, but co-payments and exclusions can apply. For covered inpatient stays, the usual adult co-payment is <b>€10 per day through December 2026</b> and <b>€15 from 1 January 2027</b>, for up to 28 days per calendar year. Exemptions apply. See the <a href="https://www.vdek.com/politik/was-aendert-sich/gesundheitswesen-2027.html">2027 co-payment changes</a> for prescription costs. Private-insurance coverage depends on the contract; elective extras may cost more.</p>'+ext('https://gesund.bund.de/en/leistungen-und-wahlleistungen-im-krankenhaus','Hospital coverage and co-payments')+'<p class="muted" style="margin-top:12px">'+ext('https://gesund.bund.de/en/zuzahlungen-und-zuzahlungsbefreiung','Co-payments and exemptions')+'</p></div>'+
'</div>'+
'<div class="sectionhead"><h2>Useful German terms</h2></div>'+
'<div class="card"><div class="grid two"><div><p><b>Hausarzt</b> — family doctor / GP</p><p><b>Facharzt</b> — specialist doctor</p><p><b>Überweisung</b> — referral</p><p><b>Termin</b> — appointment</p></div><div><p><b>Notaufnahme</b> — emergency department</p><p><b>Rezept / E-Rezept</b> — prescription</p><p><b>Krankenversicherung</b> — health insurance</p><p><b>Apotheke</b> — pharmacy</p></div></div><a class="biglink" href="#language">More German terms and letters →</a></div>'+
'<div class="sectionhead"><h2>Related AtlasEveryday guidance</h2></div>'+
'<div class="grid two"><a href="#healthcompare" class="card link"><h3>Compare health insurance</h3><p>Understand public versus private cover, then review statutory contributions and published benefits.</p><span class="arrow">Compare providers →</span></a><a href="#healthcare" class="card link"><h3>Working in healthcare?</h3><p>Doctors, nurses, pharmacists and allied professionals: see the separate qualification-recognition guide.</p><span class="arrow">Professional recognition →</span></a></div>'+
'<p class="muted" style="margin-top:16px">Official sources are linked alongside each topic. Information may change; confirm insurance coverage and referral requirements with the treating practice or insurer before booking. No personal health information is collected by this guide.</p>';
}

function healthPlanFields(side, heading, selected){
  const options = fundOptions(selected,true);
  return '<fieldset class="card"><legend>'+heading+'</legend>'+
    '<label class="field">Plan<select name="'+side+'"><optgroup label="Public health insurance">'+options+'</optgroup><option value="private">Private health insurance</option></select></label>'+
    '<div data-public="'+side+'"><label class="field">2027 additional rate (%)<input type="number" min="0" max="10" step="any" name="'+side+'Rate" placeholder="Use listed rate"></label><p class="muted" data-fund-note="'+side+'"></p></div>'+
    '<div data-private="'+side+'" hidden><label class="field">Private insurer and tariff<input name="'+side+'Name" maxlength="100" placeholder="Name on your offer"></label>'+
    [2026,2027].map(year=>'<label class="field">'+year+' monthly employee share (€)<input type="number" min="0" step="any" name="'+side+year+'" placeholder="Health cover only"></label>').join('')+'</div>'+
    '<label class="field">Source of your 2027 entry<select name="'+side+'Basis"><option>What-if estimate</option><option>Insurer notice or offer</option></select></label></fieldset>';
}
function healthCompare(){
return title('INSURANCE / GERMANY','2027 health insurance comparison','Compare statutory health insurers, estimate your monthly employee share and check how a private offer compares.')+
rateDirectory(true)+
'<div class="note">The official 2027 average additional rate is <b>2.9%</b>. Each insurer sets its own rate. Estimates use the January 2027 GKV directory rate. Enter your own notice rate for a more specific comparison. The 2027 annual contribution ceiling is €76,500. SVLFG uses separate rules.</div>'+
'<div class="card"><h3>Compare your current provider and a possible switch</h3><form id="healthCompareForm" class="formgrid">'+
'<label class="field">Annual gross employee salary (€)<input name="salary" type="number" min="0" max="1000000" step="any" value="90000" required></label>'+
 '<p>For one employee, compare health cover after the employer share. Exclude long-term care premiums, family members and optional extras on both sides. Use the breakdown from payroll or your insurer.</p>'+
 '<div class="grid two">'+healthPlanFields('current','My current plan','tk')+healthPlanFields('next','Plan to compare','barmer')+'</div>'+
'</form><div id="healthCompareOutput" class="result" role="status" aria-live="polite"></div></div>'+
 '<section class="card"><h3>Published private plan examples</h3><p>Employee shares per month, checked 20 November 2026.</p><p>For a 32-year-old employee, ottonova illustrates monthly employee shares of about €284 for Premium Economy and €321 for Business Class. Its example assumes no risk surcharge, daily sickness cover of €150 from day 43 and a €200 premium relief option from age 67. Deductibles vary. </p><p>Allianz lists €390.62 per month for MeinGesundheitsschutz Plus 90 with Zahn 90 for a 30-year-old childless employee earning €80,000. The total premium is €781.24 including care cover. <a href="https://www.allianz.de/gesundheit/private-krankenversicherung/arbeitnehmer/">View the Allianz example and deductible</a>.</p><p>These bundled examples use a different scope from the health-only calculator.</p><p><a href="https://www.ottonova.de/v/private-krankenversicherung/angestellte">See the tariff examples and calculate a personal price</a> · <a href="https://www.pkv.de/verband/ueber-uns/mitglieder-pkv-verband/">Browse the PKV association insurer directory</a></p></section>'+
'<div class="sectionhead"><h2>Side-by-side benefits from insurer websites</h2></div>'+
'<div id="healthBenefitsOutput"></div>'+
healthInsuranceGuide()+
healthHouseholdReview()+
'<div class="sectionhead"><h2>How should I choose?</h2></div>'+
'<div class="grid two"><div class="card"><h3>Price and savings</h3><p>The mandatory statutory core benefits are broadly standardized. A lower Zusatzbeitrag saves employee premiums, but extra benefits may have value to you. Estimate your usage instead of automatically choosing the cheapest insurer.</p></div>'+
'<div class="card"><h3>Service and extra benefits</h3><p>Compare travel vaccinations, dental-cleaning assistance, osteopathy rules, reimbursement procedure, app and English-language support. We label unverified extra benefits as <b>Not verified</b>, not as unavailable.</p></div></div>'+
'<div class="sectionhead"><h2>Changing insurer: know the deadlines</h2></div>'+
'<div class="card guidebody"><p>Generally, there is a <b>12-month minimum membership period</b> and a <b>two-full-month switch notice period</b>. A higher insurer-specific Zusatzbeitrag creates a special switching right even during the ordinary binding period, but deadline and exceptional Wahl­tarif rules still matter. Normally, apply with the <b>new insurer</b>; it informs the old insurer electronically. A 2027 average-rate announcement alone does <b>not</b> trigger a special switching right for every insured person.</p>'+
'<p><a href="https://www.bundesgesundheitsministerium.de/themen/krankenversicherung/online-ratgeber-krankenversicherung/krankenversicherung/wahl-und-wechsel-der-krankenkasse" target="_blank" rel="noopener noreferrer" class="biglink">BMG official insurer-switching rules ↗</a></p></div>'+
'<div class="sectionhead"><h2>Sources & update policy</h2></div>'+
'<div class="card guidebody"><p><a href="'+gkvRateSource+'" target="_blank" rel="noopener noreferrer" class="biglink">GKV-Spitzenverband: current insurer-specific Zusatzbeiträge ↗</a></p>'+
'<p><a href="https://www.bundesgesundheitsministerium.de/presse/pressemitteilungen/zusatzbeitragssatz-gkv-2027-festgelegt" target="_blank" rel="noopener noreferrer" class="biglink">BMG: 2027 average contribution stays at 2.9% ↗</a></p>'+
'<p><a href="https://www.bmas.de/DE/Service/Gesetze-und-Gesetzesvorhaben/sozialversicherungs-rechengroessenverordnung-2027.html" target="_blank" rel="noopener noreferrer" class="biglink">BMAS: 2027 contribution-ceiling regulation and status ↗</a></p>'+
'<p><b>January 2027 rates checked:</b> '+rateChecked+'. <b>Benefits:</b> insurer-owned pages checked 9 November 2026. Only the benefits linked directly below were reviewed; no insurer receives an overall quality ranking. Rates, reimbursements, policy conditions and legal limits can change.</p></div>'+
'<div class="note"><b>Scope:</b> Model assumes a regular German employee with general statutory health-insurance entitlement and an employer paying half the health contribution, over 12 equal monthly salaries. Care insurance (Pflegeversicherung), pension and income tax are <b>excluded</b>. Self-employed people, pensioners, students and those with special payroll rules need a different calculation. The page does not send salary information to a server or save it.</div>';
}
function healthCompareCost(salary,rate,year){return employeeHealthAnnual(salary,rate,year===2027?76500:69750);}
function renderHealthCompare(){
  const form=document.getElementById('healthCompareForm'), output=document.getElementById('healthCompareOutput'), benefits=document.getElementById('healthBenefitsOutput');
  if(!form||!output||!benefits)return;
  mountRateDirectory(document.getElementById('gkvDirectory'),form);
  const value=name=>form.elements.namedItem(name).value;
  const salaryField=form.elements.namedItem('salary');
  const bothPrivate=['current','next'].every(side=>value(side)==='private');
  salaryField.disabled=bothPrivate;
  const eur=n=>new Intl.NumberFormat('en-DE',{style:'currency',currency:'EUR'}).format(n);
  function readPlan(side){
    const selector=form.elements.namedItem(side);
    if(selector.dataset.previous && selector.dataset.previous!==selector.value){
      form.elements.namedItem(side+'Rate').value='';
      form.elements.namedItem(side+'Basis').selectedIndex=0;
    }
    selector.dataset.previous=selector.value;
    const plan=gkvOptions.find(item=>item.id===selector.value);
    for(const [group,active] of [['public',Boolean(plan)],['private',!plan]]){
      const section=form.querySelector('[data-'+group+'="'+side+'"]');
      section.hidden=!active;
      section.querySelectorAll('input').forEach(input=>input.disabled=!active);
    }
    if(plan){
      form.elements.namedItem(side+'Rate').placeholder=(plan.next??plan.rate).toFixed(2);
      form.querySelector('[data-fund-note="'+side+'"]').innerHTML=rateReference(plan);
    }
    const basis=value(side+'Basis');
    if(plan && (!salaryField.validity.valid || !form.elements.namedItem(side+'Rate').validity.valid))return {provider:plan};
    if(plan){
      const rate=value(side+'Rate');
      return {name:plan.name, now:healthCompareCost(Number(salaryField.value),plan.rate,2026)/12,
        future:healthCompareCost(Number(salaryField.value),rate===''?(plan.next??plan.rate):Number(rate),2027)/12,
        basis:rate===''?(plan.next!==undefined?(plan.evidence==='reported'?'Reported · ':'GKV · ')+plan.next.toFixed(2)+'%':'Assumes unchanged 2026 additional rate'):basis, provider:plan};
    }
    const premium=year=>value(side+year)===''?null:Number(value(side+year));
    return {name:value(side+'Name').trim()||'Private plan',now:premium(2026),future:premium(2027),basis:premium(2027)===null?'Awaiting an estimate or offer':basis};
  }
  const left=readPlan('current'),right=readPlan('next');
  benefits.innerHTML='';
  if(!form.checkValidity()){output.textContent='Enter a valid salary and non-negative amounts in the active fields.';return;}
  const amount=n=>n===null?'Amount needed':eur(n);
  const diff=(a,b)=>a===null||b===null?'Both amounts needed':Math.abs(a-b)<0.005?'Same cost':eur(Math.abs(b-a))+(b>a?' more':' less');
  const row=(role,plan)=>'<tr><th>'+role+' · '+escapeHTML(plan.name)+'</th><td>'+amount(plan.now)+'</td><td>'+amount(plan.future)+'</td><td>'+escapeHTML(plan.basis)+'</td></tr>';
  output.innerHTML='<div class="tax-payroll-scroll"><table class="tax-payroll-table"><caption>Monthly employee cost for health cover</caption><thead><tr><th>Plan</th><th>2026</th><th>2027</th><th>2027 basis</th></tr></thead><tbody>'+
    row('Current',left)+row('Alternative',right)+'<tr><th>Cost of switching</th><td>'+diff(left.now,right.now)+'</td><td>'+diff(left.future,right.future)+'</td><td>Before deductibles</td></tr></tbody></table></div>';
  if(!left.provider||!right.provider){benefits.textContent='For private cover, check the benefits and annual deductible in the specific tariff.';return;}
  const current=left.provider,next=right.provider;
const keys=[['dental','Professional dental cleaning (PZR)'],['osteopathy','Osteopathy'],['travel','Private travel vaccinations']];
function itemCell(provider,key){const x=provider.benefits[key];return x?escapeHTML(x.text)+' <a target="_blank" rel="noopener noreferrer" class="biglink" href="'+x.url+'">Insurer source ↗</a>':'<span class="muted">Not yet verified from insurer website — check directly</span>'}
benefits.innerHTML='<div class="tax-payroll-scroll"><table class="tax-payroll-table"><thead><tr><th>Item</th><th>'+escapeHTML(current.name)+'</th><th>'+escapeHTML(next.name)+'</th></tr></thead><tbody>'+
'<tr><th>Listed additional rate (2027)</th><td>'+current.next.toFixed(2)+'%</td><td>'+next.next.toFixed(2)+'%</td></tr>'+
'<tr><th>Availability</th><td>'+escapeHTML(current.mergedInto||current.scope)+'</td><td>'+escapeHTML(next.mergedInto||next.scope)+'</td></tr>'+
keys.map(([key,label])=>'<tr><th>'+label+'</th><td>'+itemCell(current,key)+'</td><td>'+itemCell(next,key)+'</td></tr>').join('')+
'</tbody></table></div><p class="muted">Core statutory benefits are broadly the same. The compared extras are only those directly substantiated by the linked insurers’ pages; missing confirmation is not a negative finding. Benefits may carry medical requirements, age restrictions, bonus conditions and reimbursement caps.</p>';
}

function taxClasses(){
return title('WORK & SALARY / GERMANY','Tax-class guide for couples and families','Choose your circumstances, explore III/V and IV/IV with factor, and understand the difference between monthly take-home pay and final annual tax.')+
'<div class="note"><b>2026 guidance.</b> Tax class changes how much wage tax an employer withholds; it generally does not by itself change the final income tax owed after joint assessment. This page is a learning tool, not an official tax-class determination.</div>'+
'<div class="card"><h3>Health insurance in 2027</h3><p>The average Zusatzbeitrag remains 2.9% for 2027, but each insurer sets its own actual rate. The approved 2027 assessment ceiling is higher, which could affect costs even with unchanged premiums.</p><a class="button secondary" href="#healthcompare">Compare 2026 and 2027 health insurance contributions →</a></div>'+
'<div class="grid two"><div class="card"><h3>Which class usually applies?</h3><p><b>I:</b> single, divorced or permanently separated (subject to timing and exceptions).</p><p><b>II:</b> eligible single parents with the statutory relief conditions.</p><p><b>III/V:</b> eligible married couples; III normally assigned to the higher earner, V to the lower earner.</p><p><b>IV/IV:</b> usual married-couple default; <b>IV/IV with factor:</b> withholding better reflects expected joint tax while keeping both partners on IV.</p><p><b>VI:</b> generally an additional employment relationship.</p></div>'+
'<div class="card"><h3>What matters beyond salary?</h3><p>Germany’s federal states mainly matter here for church tax, and <b>Saxony</b> has a different employee share of long-term-care insurance. Your particular health insurer, children, religious-tax liability and benefits can also affect your payslip.</p><p><b>Separated, divorced or single parent?</b> Use the class overview above and check special eligibility. The couple comparison below assumes spouses who are not permanently separated and can use German marital tax classes.</p><p>Married spouses living outside Germany or subject to limited tax liability need a separate eligibility assessment.</p></div></div>'+
'<div class="sectionhead"><h2>Compare married-couple salaries</h2></div>'+
'<div class="card"><p class="muted">This comparison is for eligible married couples or registered partners, employed continuously for twelve months in 2026. Enter each partner’s details. No personal data is saved.</p><form id="taxClassForm">'+
'<div class="formgrid">'+
'<label class="field">Partner A annual gross (€)<input type="number" name="grossA" value="80000" min="0" max="1000000" step="100" required></label>'+
'<label class="field">Partner B annual gross (€)<input type="number" name="grossB" value="60000" min="0" max="1000000" step="100" required></label>'+
'<label class="field">Federal state of employment (both)<select name="state">'+taxClassStates.map(x=>'<option '+(x==='Hesse (Hessen)'?'selected':'')+'>'+escapeHTML(x)+'</option>').join('')+'</select><small>State affects church-tax rate and the care-insurance contribution in Saxony.</small></label>'+
'<label class="field">Working arrangement<select name="employment"><option value="regular">Both are regular employees, paid over 12 months</option><option value="different">Other employment arrangements / changing jobs (review manually)</option></select></label>'+
'</div>'+
'<div class="grid two" style="margin-top:22px">'+['A','B'].map(p=>'<div class="card" style="background:#fafafa"><h3>Partner '+p+'</h3><label class="field">Health insurance<select name="health'+p+'"><option value="average">Public (GKV) — do not know insurer (2.9% reference)</option>'+fundOptions('',true)+'<option value="custom">Manual rate (enter own rate)</option><option value="private">Private insurance (PKV) — manual review</option></select></label><label class="field" data-health-custom="'+p+'" hidden>Additional health contribution (Zusatzbeitrag) %<input name="extra'+p+'" type="number" value="2.9" min="0" max="6" step="0.01"></label>'+
'<label class="field" style="margin-top:12px">Church tax<select name="church'+p+'"><option value="no">No</option><option value="yes">Yes</option></select></label>'+
'<label class="field" style="margin-top:12px">Children for care-insurance purposes<select name="care'+p+'"><option value="none">No children (age 23 or older)</option><option value="one">One or more children, no under-25 sibling discount</option><option value="two">Two eligible children, including 2 under 25</option><option value="three">Three eligible children, including 3 under 25</option><option value="four">Four eligible children, including 4 under 25</option><option value="five">Five or more eligible children under 25</option><option value="under23">Under 23, no children</option></select><small>Only children under 25 count toward the extra 0.25 percentage-point discounts. Parenthood itself removes the childless surcharge permanently.</small></label></div>').join('')+
'</div>'+
'<div class="note">The tool uses the BMF 2026 wage-tax algorithm for supported standard payroll scenarios when the verified third-party calculator loads successfully. A pinned third-party code library loads on demand; salary values stay in your browser. No salary data is sent to a calculation service. With private insurance or unsupported arrangements, we show a limitation rather than an invented number.</div>'+
'</form>'+'<div id="taxClassResults" class="result" role="status" aria-live="polite"></div></div>'+
'<div class="card" style="margin-top:18px"><h3>Which public health insurer should you choose?</h3><p>Compare TK, Barmer, DAK and other statutory insurers by cost, current benefits and possible 2027 changes. Verify before switching.</p><a href="#healthcompare" class="button secondary">Compare health insurers →</a></div>'+'<div class="sectionhead"><h2>Understand your options</h2></div>'+
'<div class="grid two"><div class="card"><h3>IV / IV — equal treatment</h3><p>Generally the default after marriage. Good for similar incomes and simple payroll. It can withhold more than the expected joint tax where incomes differ; a tax return can reconcile that.</p></div>'+
'<div class="card"><h3>III / V — unequal monthly withholding</h3><p>Designed around approximately a 60/40 income division. Usually the higher earner takes III. The person in V often has substantially lower take-home pay, and there can be a year-end tax payment. A joint tax return is normally required.</p></div>'+
'<div class="card"><h3>IV / IV with factor — closer to joint tax</h3><p>The tax office determines a factor from forecast earnings, applies it to IV-class withholding, and reduces the risk of uneven payroll burden. Applying for the factor and filing an annual tax return are generally required.</p></div>'+
'<div class="card"><h3>Changing class / life changes</h3><p>Marriage generally produces IV/IV automatically; other eligible combinations can be requested via ELSTER. Permanent separation, divorce, single parenting, widowhood and wage-replacement benefits need separate rules and timing checks.</p></div></div>'+
'<div class="sectionhead"><h2>Understand your German payslip</h2></div>'+'<div class="grid two">'+[['Lohnsteuer','Wage tax withheld by your employer under your ELStAM tax class. Annual income tax is reconciled separately.'],['Solidaritätszuschlag (Soli)','A federal surcharge with exemption and phase-in rules; many employees pay none.'],['Kirchensteuer','Church tax for eligible registered religious communities, typically 8% of wage tax in Bavaria / Baden-Württemberg and 9% elsewhere, with exceptions.'],['Krankenversicherung (KV)','Statutory health insurance: general rate plus your insurer’s Zusatzbeitrag, shared between you and your employer, up to the assessment ceiling.'],['Pflegeversicherung (PV)','Long-term-care insurance, including the childless surcharge, parent reliefs and Saxony-specific employee rate.'],['Rentenversicherung (RV)','Statutory pension insurance contribution, generally split between employer and employee.'],['Arbeitslosenversicherung (AV)','Unemployment insurance contribution, generally split between employer and employee.'],['Brutto / Netto','Brutto is gross salary; Netto is take-home pay after payroll withholding and employee contributions.']].map(([name,meaning])=>'<div class="card"><h3>'+name+'</h3><p>'+meaning+'</p></div>').join('')+'</div>'+'<div class="sectionhead"><h2>Official sources & exact payslip calculation</h2></div>'+
'<div class="card guidebody"><p><a class="biglink" href="https://www.bmf-steuerrechner.de/" target="_blank" rel="noopener noreferrer">Federal Ministry of Finance: official wage-tax and factor calculator ↗</a> (computes wage tax, not complete net pay).</p>'+
'<p><a class="biglink" href="https://finanzamt-bw.fv-bwl.de/,Len/Welche+Steuerklassenkombinationen+koennen+Ehegatten_Lebenspartner+waehlen_" target="_blank" rel="noopener noreferrer">Finance administration: married-couple tax-class options ↗</a></p>'+
'<p><a class="biglink" href="https://www.bundesgesundheitsministerium.de/beitraege" target="_blank" rel="noopener noreferrer">Health insurance rates and 2026 ceilings ↗</a></p>'+
'<p><a class="biglink" href="https://www.bmas.de/DE/Service/Gesetze-und-Gesetzesvorhaben/sozialversicherungs-rechengroessenverordnung-2026.html" target="_blank" rel="noopener noreferrer">Official 2026 social insurance ceilings ↗</a></p>'+
'<p><a class="biglink" href="https://www.elster.de/eportal/" target="_blank" rel="noopener noreferrer">ELSTER: request a tax-class change ↗</a></p><p><a class="biglink" href="https://www.bundesfinanzministerium.de/Content/DE/Downloads/Steuern/Steuerarten/Lohnsteuer/Programmablaufplan/2025-11-12-PAP-2026.html" target="_blank" rel="noopener noreferrer">Official 2026 BMF payroll calculation plan ↗</a></p><p><a class="biglink" href="https://www.bundesgesundheitsministerium.de/themen/pflege/online-ratgeber-pflege/die-pflegeversicherung/finanzierung" target="_blank" rel="noopener noreferrer">BMG: care insurance rates by children and Saxony ↗</a></p><p><a class="biglink" href="https://github.com/canida-software/lohnsteuer" target="_blank" rel="noopener noreferrer">Independent open-source PAP implementation and MIT license ↗</a></p><p><b>Source years:</b> 2026 federal rates. The calculator is a planning tool; no professional tax advice or individualized payroll validation is claimed.</p></div>';
}

const taxClassHealthRates=Object.fromEntries(funds.map(f=>[f.id,f.rate]));
const taxClassEur=n=>new Intl.NumberFormat('en-DE',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(n);
function taxClassInput(f,p){
const number=name=>Number(f.elements.namedItem(name)?.value),healthOption=f.elements.namedItem('health'+p)?.value||'average';
return {name:p,gross:number('gross'+p),healthOption,rate:healthOption==='custom'?number('extra'+p):(taxClassHealthRates[healthOption]??2.9),church:f.elements.namedItem('church'+p)?.value==='yes',care:f.elements.namedItem('care'+p)?.value||'none'};
}
function updateTaxHealthOption(){
const f=document.getElementById('taxClassForm');if(!f)return;
for(const p of ['A','B']){
const option=f.elements.namedItem('health'+p)?.value;
const wrap=f.querySelector('[data-health-custom="'+p+'"]');
if(wrap)wrap.hidden=option!=='custom';
}
}
let taxClassPayrollPromise;
async function loadTaxClassPayroll(){
if(!taxClassPayrollPromise)taxClassPayrollPromise=import('./vendor/payroll-1.0.7/core.js?v=6908896cd6da').then(mod=>{
if(typeof mod.calculate!=='function')throw Error('Payroll module missing calculator');
const sample=mod.calculate(2026,{LZZ:2,RE4:500000,STKL:1,KVZ:2.5,PVZ:1});
if(Number(sample.LSTLZZ)!==78583||Number(sample.SOLZLZZ)!==0)throw Error('Payroll module failed published 2026 validation sample');
return mod.calculate;
}).catch(e=>{taxClassPayrollPromise=null;throw e});
return taxClassPayrollPromise;
}
function taxClassPAPInputs(person,state,stkl){
return {LZZ:1,RE4:Math.round(person.gross*100),STKL:stkl,KVZ:person.rate,
PVZ:person.care==='none'?1:0,PVS:state==='Saxony (Sachsen)'?1:0,
PVA:({two:1,three:2,four:3,five:4})[person.care]||0,
PKV:0,KRV:0,ALV:0,R:person.church?1:0,ZKF:0};
}
function taxClassWithholding(calc,person,state,stkl,optionalFactor){
const params=taxClassPAPInputs(person,state,stkl);
if(optionalFactor!==undefined){params.af=1;params.f=optionalFactor}
const output=calc(2026,params);
const wage=Number(output.LSTLZZ)/100,solz=Number(output.SOLZLZZ)/100;
const churchRate=(state==='Bavaria (Bayern)'||state==='Baden-Württemberg')?.08:.09;
const church=person.church?Math.max(0,Number(output.BK)/100)*churchRate:0;
if(![wage,solz,church].every(Number.isFinite))throw Error('The payroll calculator returned an invalid amount');
return {wage,solz,church,all:wage+solz+church};
}
let taxClassRenderSeq=0;
async function renderTaxClassResults(){
const f=document.getElementById('taxClassForm'),out=document.getElementById('taxClassResults');if(!f||!out)return;
const seq=++taxClassRenderSeq,state=f.elements.namedItem('state')?.value||'Hesse (Hessen)',people=['A','B'].map(p=>taxClassInput(f,p));
const [a,b]=people;
if(people.some(p=>!Number.isFinite(p.gross)||p.gross<0||p.gross>1000000||!Number.isFinite(p.rate)||p.rate<0||p.rate>6)){
out.textContent='Please enter valid annual gross salaries and insurer additional rates (0–6%).';return;
}
if(people.some(p=>p.healthOption==='private')){
out.innerHTML='<div class="note"><b>Private health insurance selected.</b> Individual premiums and employer subsidies are required for a reliable payroll calculation. We will not substitute public-insurance figures. The tax-class guide above still applies; compare your actual payslip with the official BMF calculator.</div>';return;
}
if(f.elements.namedItem('employment')?.value!=='regular'){
out.textContent='This model is currently for regular employees paid steadily over twelve months. Changing jobs, bonuses, mini-jobs, pension income and special benefits need separate payroll calculations.';return;
}
const contributions=people.map(p=>taxClassSocial2026(p.gross,state,p.rate,p.care)),sumGross=a.gross+b.gross,totalSocial=contributions[0].total+contributions[1].total;
const split=sumGross?Math.round(Math.max(a.gross,b.gross)/sumGross*100):0;
const taxable=people.map((p,i)=>Math.max(0,p.gross-contributions[i].total-1230));
const joint=2*taxClassESt2026((taxable[0]+taxable[1])/2);
const euro=taxClassEur;
const breakdown='<div class="grid two">'+people.map((p,i)=>'<div><h3>Partner '+p.name+' deductions (approx. annual)</h3><p>Gross: <b>'+euro(p.gross)+'</b><br>Pension: '+euro(contributions[i].pension)+'<br>Unemployment: '+euro(contributions[i].unemployment)+'<br>Health: '+euro(contributions[i].health)+'<br>Care: '+euro(contributions[i].care)+'<br><b>Total social contributions: '+euro(contributions[i].total)+'</b></p></div>').join('')+'</div>';
out.innerHTML='<p>Income split: <b>'+split+'% / '+(100-split)+'%</b>. Calculating 2026 payroll withholding…</p>';
try{
const calc=await loadTaxClassPayroll();
if(seq!==taxClassRenderSeq||!document.getElementById('taxClassForm'))return;
const iv=people.map(p=>taxClassWithholding(calc,p,state,4));
const iii=people.map((p,i)=>taxClassWithholding(calc,p,state,(i===(a.gross>=b.gross?0:1))?3:5));
const ivSum=iv[0].wage+iv[1].wage;
const factor=ivSum>0?Math.max(0.001,Math.min(1,Math.floor((joint/ivSum)*1000)/1000)):1;
const factorWithhold=people.map(p=>taxClassWithholding(calc,p,state,4,factor));
const scenarios=[{name:'IV / IV',values:iv,status:'Default for eligible spouses'}, {name:'III / V',values:iii,status:'Higher earner uses III; lower earner V'}, {name:'IV / IV with factor',values:factorWithhold,status:'Illustrative factor '+factor.toFixed(3)+' (must be set by Finanzamt)'}];
const cols=scenarios.map(scenario=>{
const v=scenario.values;const monthly=people.map((p,i)=>(p.gross-contributions[i].total-v[i].all)/12);
const withheld=v[0].wage+v[1].wage;
const difference=withheld-joint;
return {...scenario,monthly,withheld,difference};
});
let html='<h3>2026 estimated monthly take-home pay</h3><p class="muted">Uses a third-party implementation of the official BMF 2026 payroll algorithm for the class-specific wage-tax and solidarity-surcharge amounts, combined with simplified statutory social contributions. The factor is <b>illustrative</b>, not assigned by the Finanzamt.</p>';
html+='<div class="tax-payroll-scroll"><table class="tax-payroll-table"><thead><tr><th>Choice</th><th>Partner A/month</th><th>Partner B/month</th><th>Household/month</th></tr></thead><tbody>'+
cols.map(x=>'<tr><th scope="row">'+x.name+'<small>'+x.status+'</small></th><td>'+euro(x.monthly[0])+'</td><td>'+euro(x.monthly[1])+'</td><td><b>'+euro(x.monthly[0]+x.monthly[1])+'</b></td></tr>').join('')+'</tbody></table></div>';
html+='<h3>Possible annual reconciliation — broad illustration only</h3><p>The amounts below compare estimated annual <b>wage-tax withholding only</b> with a <b>simplified joint income-tax tariff</b> based on rough taxable-income assumptions. They are <b>not a prediction</b> of your tax assessment or guaranteed refund: deductions, taxable benefits, church tax, solidarity surcharge, allowances and foreign income can change the result materially.</p>';
html+='<div class="tax-payroll-scroll"><table class="tax-payroll-table"><thead><tr><th>Combination</th><th>Annual wage tax withheld (excl. church tax / Soli)</th><th>Difference from illustrative annual tax</th></tr></thead><tbody>'+
cols.map(x=>'<tr><td>'+x.name+'</td><td>'+euro(x.withheld)+'</td><td>'+(x.difference>=0?'Potential over-withholding: ':'Potential shortfall: ')+euro(Math.abs(x.difference))+'*</td></tr>').join('')+'</tbody></table></div>';
html+='<p class="muted">*Comparison uses an approximate annual income-tax benchmark of '+euro(joint)+', not an actual joint assessment; the simplified benchmark does not include several individual deductions, other income or tax adjustments. Consequently the difference must <b>not</b> be treated as a tax refund or amount payable. It is shown only to illustrate how withholding choices can diverge.</p>';
html+='<div class="note"><b>Decision guidance:</b> '+(split<=55?'Your salaries are relatively similar. IV/IV is a sensible baseline; IV/IV with factor can improve payroll accuracy.':split<=65?'For your approximately '+split+'/'+(100-split)+' split, compare IV/IV with factor and III/V. The latter shifts take-home pay toward the higher earner, not necessarily a lower total annual tax.':'With a larger income difference, III/V may change monthly cash flow substantially. Compare it with IV/IV with factor and keep money available for a possible assessment payment.')+' The factor displayed is not an official ELStAM factor. This example assumes you qualify for joint assessment, with no additional income or special reliefs.</div>';
html+=breakdown+'<p class="muted"><b>Calculation source:</b> BMF 2026 PAP implementation via lohnsteuerrechner v1.0.7, loaded on request from the version-pinned local website module. The library is independently published and not endorsed by the BMF; one published sample result is checked before results are shown. Verify individual figures with the <a href="https://www.bmf-steuerrechner.de/" class="biglink" target="_blank" rel="noopener noreferrer">official BMF wage-tax calculator ↗</a>. Salaries are not transmitted to a salary-calculation server.</p>';
out.innerHTML=html;
}catch(error){
if(seq!==taxClassRenderSeq)return;
out.innerHTML='<div class="note"><b>Class-by-class comparison temporarily unavailable.</b> The tax-calculation library could not load or did not pass the validation sample. No substitute values will be fabricated. Please try again or use the <a class="biglink" href="https://www.bmf-steuerrechner.de/" target="_blank" rel="noopener noreferrer">official BMF tax calculator ↗</a>.</div>'+breakdown;
}
}
function doubleHousehold(){return relocationPage()+moneyEvidencePanel('household',state.moneyEvidence);}

function taxguide(){
return title('PREPARE YOUR RETURN','What could I claim on my German tax return?','Explore categories of possible claims and declarations. No item is automatically deductible merely because it appears here.')+
'<div class="card"><h3>Prepare your own return in English</h3><p>Choose your circumstances, follow student or commuting preparation steps and recognise German ELSTER section names.</p><a class="button" href="elster-help/">ELSTER Help →</a></div>'+'<div class="card"><h3>Find the topics that fit your situation</h3><p>Build a preparation plan, check special expenses and export an adviser pack.</p><a class="button" href="#taxplan/finder">Start the opportunity finder →</a></div>'+'<div class="note"><b>Important distinction:</b> An income deduction, direct tax reduction, automatic allowance and required declaration are not the same. Your circumstances and the filing year decide the result.</div>'+
'<div class="card" style="margin-bottom:18px"><h3>Start with the records that apply to you</h3><p>Use the money check to identify your next actions. For arrival or departure years, include foreign income in the review; a part-year stay does not guarantee a refund.</p><div class="row fb-money-actions"><a class="button secondary" href="#moneycheck">Open my money check →</a><a class="biglink" href="#guide/arrival-tax">Arrival and departure tax years →</a></div></div>'+
'<div class="grid two">'+taxItems.map(([name,description,notes,ids])=>'<div class="card"><div class="tag">Review category</div><h3 style="margin-top:10px">'+escapeHTML(name)+'</h3><p>'+escapeHTML(description)+'</p><div class="divider"></div><p>'+escapeHTML(notes)+'</p><div style="display:flex;flex-wrap:wrap;gap:8px">'+ids.map(id=>{const article=articles.find(x=>x.id===id);return article?'<a class="button secondary" href="#guide/'+id+'">'+escapeHTML(article.name)+' →</a>':''}).join('')+'</div></div>').join('')+'</div>'+
'<div class="card" style="margin-top:18px"><h3>Need help choosing tax class?</h3><p>Understand I–VI, III/V, IV/IV and IV/IV with factor, plus a salary-based planning illustration.</p><a class="button secondary" href="#taxclasses">Open tax-class guide →</a></div>'+'<div class="card" style="margin-top:18px"><h3>Living in two places for work?</h3><p>Review relocation, two-household eligibility and dated 2026 expense records.</p><a class="button secondary" href="#doublehousehold">Explore double-household expenses →</a></div>'+'<div class="sectionhead"><h2>Prepare your own expense list</h2></div><div class="hero"><div><h2>Keep your records organized.</h2><p>Add amounts and receipt references to the local workspace. It will not file or submit anything to the tax office.</p></div><a href="#tax" class="button invert">Open tax workspace →</a></div>'
}


const salaryTaxClassNotes={
1:'Class I: Generally for single, divorced, or permanently separated employees.',
2:'Class II: For eligible single parents who qualify for the tax relief amount.',
3:'Class III: For eligible married couples or registered partners; often paired with Class V.',
4:'Class IV: Standard choice for married couples or registered partners who are both employed; a factor method may also be available.',
5:'Class V: Used by one partner when the other uses Class III; generally higher monthly withholding.',
6:'Class VI: For a second or additional employment relationship; typically higher withholding.'
};
function salaryTaxClassDescription(value){return escapeHTML(salaryTaxClassNotes[Number(value)]||salaryTaxClassNotes[1])+' Tax class affects monthly wage-tax withholding, not necessarily your final annual income tax. <a href="#taxclasses">Compare tax classes →</a>';}
function salaryPage(){
const p=state.salaryInputs||{};
const num=(v,d)=>Number.isFinite(Number(v))?Number(v):d;
const options=(items,value)=>items.map(([k,l])=>'<option value="'+escapeHTML(k)+'" '+(String(value)===String(k)?'selected':'')+'>'+escapeHTML(l)+'</option>').join('');
return title('SALARY / GERMANY','German net salary calculator','Enter your gross pay (Brutto) to estimate take-home pay (Netto).')+
'<div class="salary-layout"><div class="card salary-input"><form id="salaryForm" class="formgrid">'+
salaryControls(p,options,num)+
'<label class="field">Tax class<select name="taxClass" aria-describedby="salaryTaxClassHint">'+options([1,2,3,4,5,6].map(n=>[n,'Class '+n]),p.taxClass||1)+'</select></label>'+
'<span id="annualBasisHint" hidden>Include extra salary months in annual pay. Enter bonuses separately under Advanced.</span>'+
'<div id="payPreview" role="status"></div><strong id="payBand"></strong>'+
'<details id="salaryProfile"><summary>Job &amp; insurance<small id="salaryAssumptions"></small></summary><div class="formgrid">'+
employmentControls(p,options)+
'<label class="field">Federal state<select name="state">'+options(fbStates.map(row=>[row[0],row[0]]),p.state||fbGeoState.state||'Hesse (Hessen)')+'</select></label>'+
'<div class="note" id="salaryTaxClassHint" aria-live="polite" style="margin:0 0 12px;grid-column:1/-1">'+salaryTaxClassDescription(p.taxClass||1)+'</div>'+
salaryFundField(p)+
'<label class="field">Additional rate · Zusatzbeitrag (%)<input name="rate" type="number" required min="0" max="10" step=".01" value="'+num(p.rate,2.9)+'"></label>'+
'<label class="field">Care insurance<select name="care">'+options([['none','Childless, 23+'],['under23','Under age 23 / no childless surcharge'],['one','1 child'],['two','2 eligible children under 25'],['three','3 eligible children under 25'],['four','4 eligible children under 25'],['five','5+ eligible children under 25']],p.care||'none')+'</select></label>'+
'<label class="field">Church tax<select name="church">'+options([['no','No'],['yes','Yes']],p.church||'no')+'</select></label>'+
'</div></details>'+
salaryExtras(p,options,num)+
'<button type="submit" class="button">Calculate monthly net →</button></form>'+privacyNote('saved')+'</div>'+
'<div class="card salary-output"><div id="salaryResult" aria-live="polite" aria-atomic="true">Calculating…</div></div></div>'+
'<div class="note">2027 is provisional. The Finance Ministry instructs employers to use the 2026 wage-tax procedure temporarily. We apply 2027 insurance ceilings and the 0.9 percentage point childless care surcharge where applicable. Payroll corrections may follow. <a href="https://www.bundesfinanzministerium.de/Content/DE/Downloads/Steuern/Steuerarten/Lohnsteuer/Programmablaufplan/2026-12-04-berechnung-ermittlung-LSt-ab-Januar-2027.pdf?__blob=publicationFile&amp;v=3">Ministry guidance</a></div>'+
'<div class="card" style="margin-bottom:18px"><h3>Reading an actual payslip?</h3><p>Understand the seven common tax and insurance lines, gross figures, employer contributions and the amount transferred to your bank.</p><a class="biglink" href="#guide/salary">Read the payslip explainer →</a></div>'+
guideFlow('salary')+
'<div class="card" style="margin-top:16px"><h3>Annual bonuses and collective agreements</h3><p>IG Metall performance allowances, holiday pay, Christmas bonuses, T-ZUG and other special payments need their own payroll treatment. Include recurring monthly allowances in gross salary; do not add one-time bonuses to the regular monthly net estimate. This calculator displays bonus gross separately, rather than inventing a net bonus amount.</p><p>For couples, <a href="#taxclasses">compare tax classes and partner pay →</a></p></div>'+
'<div class="note">Estimates assume one job for a full month, statutory cover and no tax allowances or class IV factor. Multiple jobs, short-term work and fluctuating earnings need a separate payroll check. Enter your own insurer rate. Confirm with your payslip and the <a target="_blank" rel="noopener noreferrer" href="https://www.bmf-steuerrechner.de/">official BMF payroll tax calculator ↗</a>. Income tax assessment and salary withholding are not the same.</div>';
}
import { salaryControls, employmentControls, salaryExtras, salaryReport, updateSalaryOptions, needsWageTax } from './salary-options.js?v=b2c4ac13b2bf';
let salaryRequestSeq=0, salaryTimer;
function refreshSalaryFields(form){
  updateSalaryOptions(form);
  const el=form.elements;
  form.querySelector('#annualBasisHint').hidden=el.basis.value!=='annual';
  form.querySelector('#salaryAssumptions').textContent=[
    el.jobType.selectedOptions[0].textContent.split(' · ')[0],el.state.value,
    el.fund.value?el.fund.selectedOptions[0].textContent:'Manual rate '+el.rate.value+'%',
    el.care.selectedOptions[0].textContent,el.church.value==='yes'?'Church tax':'No church tax'
  ].join(' · ');
}
if(browser)document.addEventListener('input',event=>{
  const f=event.target.form;
  if(f?.id!=='salaryForm')return;
  updateFund(f,event.target.name);
  refreshSalaryFields(f);
  salaryRequestSeq++;
  clearTimeout(salaryTimer);
  if(f.dataset.review)return;
  const out=document.getElementById('salaryResult');
  out.setAttribute('aria-busy','true');
  document.getElementById('payPreview').setAttribute('aria-busy','true');
  const budget=out.querySelector('#salaryToBudget');
  if(budget)budget.disabled=true;
  salaryTimer=setTimeout(()=>{if(f.isConnected)salaryCalculate()},250);
});
async function salaryCalculate(){
const f=document.getElementById('salaryForm'),out=document.getElementById('salaryResult');if(!f||!out)return;
clearTimeout(salaryTimer);
delete f.dataset.review;
if(!f.dataset.fundReady){updateFund(f);f.dataset.fundReady='1'}
refreshSalaryFields(f);
const p=Object.fromEntries(new FormData(f));
const seq=++salaryRequestSeq;
const expanded=out.querySelector('.pay-table')?.open;
out.setAttribute('aria-busy','true');
try{
  const invalid=f.querySelector(':invalid');
  if(invalid){
    const group=invalid.closest('details');
    if(group)group.open=true;
    out.textContent=invalid.validationMessage;
    return;
  }
  if(!Number(p.gross)){out.textContent='Enter a positive gross amount.';return}
  const calc=needsWageTax(p)?await loadTaxClassPayroll():null;
  if(seq!==salaryRequestSeq||!f.isConnected)return;
  const estimate=salaryReport(p,(year,annual,rate,scenario)=>{
    const person={gross:annual,rate,care:p.care,church:p.church==='yes'};
    const monthlyTax=calc(payrollYears[year].taxYear,{
      ...taxClassPAPInputs(person,p.state,Number(p.taxClass)), ...(scenario.student||scenario.kind==='Minijob'?{ALV:1}:{}), LZZ:2, RE4:Math.round(annual*100/12)
    });
    const churchRate=['Bavaria (Bayern)','Baden-Württemberg'].includes(p.state) ? .08 : .09;
    const wage=Number(monthlyTax.LSTLZZ)*12/100;
    const solz=Number(monthlyTax.SOLZLZZ)*12/100;
    const church=person.church ? Number(monthlyTax.BK)*churchRate*12/100 : 0;
    const tax={wage,solz,church,all:wage+solz+church};
    const social=taxClassSocial2026(annual,p.state,rate,p.care,year);
    return {tax,social};
  },financeEur);
  p.fundManual=f.elements.fund.dataset.manual==='yes';
  state.salaryInputs=p;
  state.salaryEstimatedNet=Math.round(estimate.net*100)/100;
  save();
  out.innerHTML=estimate.html;
  document.getElementById('payPreview').innerHTML=estimate.totals;
  if(expanded && p.year!=='compare')out.querySelector('.pay-table').open=true;
}catch(e){
  if(seq===salaryRequestSeq&&f.isConnected)out.textContent='Estimate unavailable: '+e.message;
}finally{
  if(seq===salaryRequestSeq && f.isConnected){
    out.removeAttribute('aria-busy');
    document.getElementById('payPreview').removeAttribute('aria-busy');
    if(!out.querySelector('.pay-totals'))document.getElementById('payPreview').textContent=out.textContent;
  }
}
}

const financeEur=n=>new Intl.NumberFormat('de-DE',{style:'currency',currency:'EUR',minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(n)||0);
const financeCategories=[['housing','Housing & utilities'],['food','Groceries & dining'],['transport','Transport'],['insurance','Insurance'],['shopping','Shopping'],['health','Health'],['subscriptions','Subscriptions'],['india','Family transfers abroad'],['leisure','Travel & leisure'],['other','Other']];
const fbFinanceMonth=()=>browser?new Date().toISOString().slice(0,7):'';
const fbFinanceMonthValue=()=>state.financeViewMonth&&/^\d{4}-\d{2}$/.test(state.financeViewMonth)?state.financeViewMonth:fbFinanceMonth();
const fbFinanceRecords=()=>Array.isArray(state.financeTransactions)?state.financeTransactions.filter(x=>x&&/^\d{4}-\d{2}-\d{2}$/.test(String(x.date))&&['expense','income'].includes(x.type)&&Number.isFinite(Number(x.amount))&&Number(x.amount)>=0):[];
function fbFinanceCsv(){
const csv=[['Date','Type','Category','Amount EUR','Note'],...fbFinanceRecords().map(x=>[x.date,x.type,x.category,x.amount,x.note||''])].map(row=>row.map(v=>{const cell=String(v??'');const safe=/^[=+@\-\t\r]/.test(cell)?"'"+cell:cell;return '"'+safe.replace(/"/g,'""')+'"'}).join(',')).join('\r\n');
const blob=new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='atlaseveryday-expenses.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function budget(){
const b=state.budget||{income:0,housing:0,food:0,transport:0,other:0,india:0},plannedExpense=['housing','food','transport','other','india'].reduce((n,k)=>n+Number(b[k]||0),0);
const month=fbFinanceMonthValue(),records=fbFinanceRecords().filter(x=>x.date.slice(0,7)===month);
const extraIncome=records.filter(x=>x.type==='income').reduce((n,x)=>n+Number(x.amount),0),spent=records.filter(x=>x.type==='expense').reduce((n,x)=>n+Number(x.amount),0);
const income=Number(b.income||0)+extraIncome,remaining=income-spent;
const groups=financeCategories.map(([key,label])=>({key,label,value:records.filter(x=>x.type==='expense'&&x.category===key).reduce((n,x)=>n+Number(x.amount),0)})).filter(x=>x.value>0).sort((a,b)=>b.value-a.value);
const transactionRows=records.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(x=>'<div class="listrow fb-finance-row"><div><b>'+escapeHTML(x.note||financeCategories.find(c=>c[0]===x.category)?.[1]||'Income')+'</b><div class="muted">'+escapeHTML(x.date)+' · '+escapeHTML(x.type==='income'?'Additional income':(financeCategories.find(c=>c[0]===x.category)?.[1]||'Other'))+'</div></div><div class="fb-finance-row-end"><b>'+((x.type==='expense')?'−':'+')+financeEur(x.amount)+'</b><button type="button" class="quiet" data-finance-delete="'+escapeHTML(x.id)+'" aria-label="Delete this transaction">Delete</button></div></div>').join('');
const goal=Number(state.financeSavingsGoal||0),progress=goal>0?Math.min(100,Math.max(0,Math.round(Math.max(0,remaining)/goal*100))):0;
return title('PERSONAL FINANCES','Budget and expense manager','Set a monthly plan, record what you spend, and see where your money goes. Transactions stay in this browser.')+privacyNote('saved')+
'<div class="fb-finance-toolbar"><label class="field">Review month<input id="financeMonth" type="month" value="'+escapeHTML(month)+'"/></label><button type="button" class="button secondary" id="financeCsv">Export transactions (CSV)</button></div>'+
'<div class="grid three fb-finance-kpis"><div class="card"><div class="kicker">Income (base + extra)</div><div class="stat">'+financeEur(income)+'</div><p>Base income comes from your monthly plan. <a href="#salary">Edit salary calculation →</a></p></div><div class="card"><div class="kicker">Recorded spending</div><div class="stat">'+financeEur(spent)+'</div><p>Only expenses you entered for '+escapeHTML(month)+'.</p></div><div class="card"><div class="kicker">Remaining (before unrecorded bills)</div><div class="stat">'+financeEur(remaining)+'</div><p>This is not necessarily your available bank balance.</p></div></div>'+
'<div class="grid two" style="margin-top:16px"><div class="card"><h3>Where your money went</h3>'+(groups.length?groups.map(g=>'<div class="fb-spend-category"><div class="row"><span>'+escapeHTML(g.label)+'</span><b>'+financeEur(g.value)+'</b></div><div class="fb-spend-bar"><span style="width:'+Math.max(1,Math.round(g.value/spent*100))+'%"></span></div></div>').join(''):'<p class="muted">No expenses recorded for this month yet. Add your first transaction below.</p>')+'</div>'+
'<div class="card"><h3>Monthly savings goal</h3><form id="financeGoalForm" class="fb-finance-goal"><label class="field">Target leftover amount (€)<input type="number" name="goal" min="0" step=".01" value="'+(goal||0)+'" required></label><button class="button secondary">Save goal</button></form>'+(goal?'<p>Remaining amount compared with goal: '+financeEur(remaining)+' / '+financeEur(goal)+'</p><div class="fb-spend-bar"><span style="width:'+progress+'%"></span></div>':'<p class="muted">Set a monthly goal to compare with your remaining income.</p>')+'<p class="muted">This measures this month’s cash flow, not invested savings or savings accumulated in previous months.</p></div></div>'+
'<div class="sectionhead"><h2>Add a transaction</h2></div><form class="card formgrid" id="financeAddForm">'+
'<label class="field">Date<input type="date" name="date" required value="'+escapeHTML(browser?new Date().toISOString().slice(0,10):'')+'"></label>'+
'<label class="field">Type<select name="type"><option value="expense">Expense</option><option value="income">Extra income (not base salary)</option></select></label>'+
'<label class="field">Category<select name="category">'+financeCategories.map(([v,label])=>'<option value="'+v+'">'+escapeHTML(label)+'</option>').join('')+'</select></label>'+
'<label class="field">Amount (€)<input type="number" name="amount" min=".01" max="1000000" step=".01" required></label>'+
'<label class="field">Description (optional)<input name="note" maxlength="120" placeholder="e.g. Supermarket"></label><div><button class="button">Save transaction</button></div></form>'+
'<div class="sectionhead"><h2>Transactions for '+escapeHTML(month)+'</h2><span class="muted">'+records.length+' entries</span></div><div class="card">'+(transactionRows||'<p class="muted">No transactions in this month.</p>')+'</div>'+
'<div class="sectionhead"><h2>Monthly plan</h2></div><div class="grid two"><div class="card"><h3>Budget targets</h3><p>Planned spending: <b>'+financeEur(plannedExpense)+'</b> · Planned remaining: <b>'+financeEur(Number(b.income||0)-plannedExpense)+'</b>.</p><p class="muted">Targets do not count as transactions. Only logged expenses appear in the spending report.</p><form class="formgrid" id="budgetForm">'+[['income','Base monthly net income'],['housing','Housing / utilities plan'],['food','Food plan'],['transport','Transport plan'],['other','Other spending plan'],['india','Family transfers plan']].map(([k,label])=>'<label class="field">'+label+' (€)<input name="'+k+'" type="number" min="0" max="1000000" step=".01" value="'+Number(b[k]||0)+'" required>'+(k==='income'?'<small>Enter your actual net income, or <a href="#salary">edit your gross salary and recalculate net →</a></small>':'')+'</label>').join('')+'<div><button class="button secondary">Update monthly plan</button></div></form></div>'+
'<div class="card"><h3>Use your salary estimate</h3><p>Calculated your gross-to-net salary? You can copy its estimated net amount into your monthly budget, then replace it with the amount from your actual payslip.</p>'+(Number.isFinite(state.salaryEstimatedNet)?'<button class="button secondary" id="financeUseSalary">Use '+financeEur(state.salaryEstimatedNet)+' estimated net →</button><p><a class="biglink" href="#salary">Change salary details and recalculate →</a></p>':'<a class="biglink" href="#salary">Calculate monthly take-home pay →</a>')+'<div class="note">Your base salary is counted once in monthly income. Extra income transactions are added separately. Transfers to your own savings account should not be entered as expenses if you want to measure consumption.</div></div></div>';
}
function newcomerInvestmentTax() {
  return `<p><a class="biglink" href="guides/investments-income-tax/">Investments and income tax · compare your monthly budget →</a></p><details class="card"><summary><strong>New to Germany? Compare investments and income tax</strong></summary>
  <p>Suppose you can set aside €200 a month. Over a full year that is €2,400. The account you use determines when tax relief is possible and when you can use the money.</p>
  <h3>ETF savings plan in an ordinary brokerage account</h3>
  <p>You invest from take-home pay. Buying €2,400 of ETF units gives no income-tax deduction. German fund taxation can apply to distributions, an annual deemed amount (Vorabpauschale), and gains on sale. A Freistellungsauftrag lets a German bank apply your available savings allowance to eligible investment income. Keep the annual tax certificate.</p>
  <p>You can generally sell on trading days, including at a loss. Before moving abroad, ask whether your broker serves residents of the destination country and download your purchase records.</p>
  <h3>Workplace pension through gross salary conversion (Entgeltumwandlung)</h3>
  <p>With a qualifying employer plan, payroll can divert €200 of gross pay before wage tax, within the applicable limits. Ask HR for a sample payslip showing the drop in take-home pay, employer contribution and fees. Payroll already accounts for the relief. Claiming the same contribution again would count it twice.</p>
  <p>Benefits funded by tax-free contributions are generally taxable when paid. Health and care contributions can also apply. Leaving your job or Germany generally does not unlock the money. Ask the provider for your vested benefit and options for keeping or transferring it.</p>
  <h3>Certified basic pension (Basisrente or Rürup)</h3>
  <p>You pay from your bank account. Eligible contributions can reduce taxable income through the annual return, within the basic-pension ceiling shared with statutory pension contributions. Check the provider’s annual statement against the pension expenses in ELSTER (Anlage Vorsorgeaufwand).</p>
  <p>If all €2,400 qualifies and your marginal rate stays at 30%, the illustrative income-tax saving is €720. The actual change depends on your income and remaining deduction room. The contract normally pays a lifelong pension. Moving abroad does not create a cash-out right. Later German taxation depends in part on the pension start year. For either pension, check the destination country’s rules and applicable tax treaty before moving.</p>
  <p>Reviewed 1 December 2026. Official sources: <a href="https://www.gesetze-im-internet.de/invstg_2018/__16.html">Investment fund income</a>, <a href="https://www.gesetze-im-internet.de/estg/__20.html">savings allowance</a>, <a href="https://www.gesetze-im-internet.de/estg/__3.html">workplace pension exemption (§ 3 no. 63)</a>, <a href="https://www.gesetze-im-internet.de/estg/__10.html">basic pension deductions</a> and <a href="https://www.gesetze-im-internet.de/estg/__22.html">pension income</a>.</p></details>`;
}

function invest(){return investmentPage(state,{title: (...args) => title(...args) + newcomerInvestmentTax()});}

const parentsTasks=[
['year','Choose the tax year and support period','Check the year-specific maximum, India country-group adjustment and the months supported. Record these before comparing payments with a potential deduction.'],
['purpose','Check payment purpose','Payments are essential living support rather than birthday gifts, loans, or transfers to your own account.'],
['recipient','Confirm who is supported','Identify each parent, financial need, income, assets, residence and any other supporters.'],
['declaration','Collect a signed Unterhaltserklärung','Ask each parent to complete and sign their own statement; arrange local-authority confirmation or appropriate alternative supporting official records.'],
['income','Collect income and financial evidence','Pension or salary certificates, Indian tax assessment/ITR if relevant, bank-interest and asset details, and evidence of no income where needed.'],
['transfer','Keep traceable transfer evidence','Keep your outgoing statement plus transfer provider receipt showing recipient name, account, date and amount.'],
['timeline','Match outgoing payments with the receiving account','Prepare a dated payment list for the relevant year and reconcile it to the recipient or permitted household-member account. Keep confirmations if the payment path needs explanation.'],
['relationship','Keep relationship and household evidence','Record relationship and household members; obtain suitable birth/identity and address or authority records where needed.'],
['filing','Complete Anlage Unterhalt','In ELSTER choose your tax year, complete an Anlage Unterhalt for the supported household and foreign recipient details.'],
['review','Review before filing','Apply the year-specific country group, support months, need, other supporters and income; keep documents ready if requested.']
];
function parentsGuide(){
const done=parentsTasks.filter(x=>state['parents:'+x[0]]).length;
const official=[["Unterhaltserklärung — official form portal","https://www.formulare-bfinv.de/","Search for “Unterhaltserklärung” and choose the relevant language/year. This is the parent's declaration, not the ELSTER tax annex."],["Anlage Unterhalt — filing in ELSTER","https://www.elster.de/eportal/","Open Einkommensteuererklärung for the relevant year and add Anlage Unterhalt in the annex selection."],["Anlage Unterhalt — official 2025 field-by-field help","https://www.elster.de/eportal/helpGlobal?themaGlobal=help_est_ufa_10_2025","Explains recipients abroad, supported households, transfer evidence, income and the declaration requirement. Select matching help for other filing years."],["Tax office — documents checklist","https://finanzamt-bw.fv-bwl.de/site/pbs-bw-mlr-root/node/5267882/Lde/index.html","Confirms signed and locally certified declarations, parents' income documents, translations and records of payments."],["BMF — official October 2025 foreign-maintenance guidance","https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Einkommensteuer/2025-10-15-ausland-hinweise-unterhaltsaufw.html","Official explanation of eligibility and evidence, including bank transfers from tax year 2025."],["German Income Tax Act § 33a","https://www.gesetze-im-internet.de/estg/__33a.html","Legal basis for qualifying maintenance deductions and applicable conditions."]];

return title('PRACTICAL TAX GUIDE / GERMANY ↔ INDIA','How to claim support sent to parents in India','An actionable preparation checklist: what to request from parents, which bank records to keep, how to enter it in ELSTER, and what may prevent a deduction.')+
'<div class="note"><a class="biglink" href="#taxplan/parents">Parent-support worksheet — dated records and 2025/2026 preparation checks →</a></div>'+
'<div class="note"><b>Applicable rules:</b> This guide uses official German guidance applicable from tax year 2025, checked in November 2026. A payment is not automatically deductible. For 2026 or other years, verify the relevant law, maximum, recipient income, residence classification and payment periods before filing. No automatic verification is connected.</div>'+
'<div class="grid two">'+
'<div class="card"><div class="tag">First understand</div><h3>Support is different from a gift</h3><p>German §33a EStG may allow qualifying maintenance for parents who need financial support. Birthday gifts, loans, payments to your own Indian account and investment transfers are not maintenance merely because money was sent abroad.</p><p>For recipients in India, the country-group classification reduces the standard ceiling to one quarter for the applicable 2025+ country-group table. This is a ceiling, not a guaranteed claim or refund.</p></div>'+
'<div class="card"><div class="tag">Transfer requirements</div><h3>Send to a bank account</h3><p>From tax year 2025, financial support must generally be transferred to an account of the supported person. A regulated remittance provider can work when the money reaches the recipient bank account and evidence identifies them. Cash pickup or an untraceable wallet usually will not qualify.</p><p>For several supported people sharing one household, transfers to the account of one household member can be sufficient under the official conditions. Special documented direct-bill cases require separate review.</p></div></div>'+
privacyNote('saved')+'<div class="sectionhead"><h2>Documents to collect</h2><span class="pill" id="parentsProgress" role="status">'+done+' of '+parentsTasks.length+' steps marked</span></div>'+
'<div class="card">'+parentsTasks.map(([id,heading,desc],i)=>'<label class="listrow" style="align-items:flex-start;justify-content:flex-start;cursor:pointer"><input type="checkbox" data-parentstask="'+id+'" '+(state['parents:'+id]?'checked':'')+' style="margin-top:4px"/><span style="flex:1"><b>'+(i+1)+'. '+escapeHTML(heading)+'</b><span class="muted" style="display:block;font-size:13px;margin-top:4px">'+escapeHTML(desc)+'</span></span></label>').join('')+'</div>'+
'<div class="sectionhead"><h2>From your parents in India</h2></div>'+
'<div class="card guidebody"><p><b>1. Unterhaltserklärung (declaration of financial need):</b> one complete form for each supported parent, signed by that parent. The form asks about identity, relationship, address, occupation, household, income, assets, and support from others. Obtain the appropriate confirmation from a competent home authority; if the authority declines, official alternative records may sometimes establish the facts. A casual self-declaration is not sufficient by itself.</p><p><b>2. Financial position:</b> Indian pension statement, salary proof, tax assessment/ITR or other relevant certificates, evidence about bank interest, other support and assets, as applicable. If a parent has no earnings, collect reasonable evidence explaining their circumstances. Working-age recipients face additional ability-to-work scrutiny.</p><p><b>3. Relationship, identity and household:</b> documents showing the relationship and residency/household members as needed, plus translations of Indian-language evidence into German where required.</p><p><b>4. Indian bank documents:</b> you generally need proof that the transfer went to the parent’s account; the German bank or remittance-provider confirmation can establish this. The Finanzamt may ask for an Indian receiving statement or other confirmation if the payment trail is unclear. An Indian-bank certificate is not universally required for every transfer.</p></div>'+
'<div class="sectionhead"><h2>How to file it in Germany</h2></div>'+
'<div class="card guidebody"><ol><li>Sign in to <a class="biglink" href="https://www.elster.de/eportal/" target="_blank" rel="noopener noreferrer">Mein ELSTER</a>, select the correct tax year, and open your Einkommensteuererklärung.</li><li>Add <b>Anlage Unterhalt</b> for support to financially dependent people. The tax office describes one Anlage Unterhalt per supported household, with information for each relevant person. Follow the labels and year-specific guidance.</li><li>Enter the support period, amount paid, household/recipient details, recipient income and relevant foreign residence information truthfully. Do not assume the full amount is deductible.</li><li>Review India’s country-group adjustment, the recipient’s own income/assets, the months supported, other supporters, and household allocation. Financial support paid only late in the year can have special timing consequences.</li><li>Submit the return. Keep the signed declaration, bank records, official certifications and translations ready for the Finanzamt; they are usually provided <b>on request</b>, not necessarily uploaded with the initial return.</li><li>When the Steuerbescheid arrives, review whether the claim was accepted or reduced and respond within applicable deadlines if necessary.</li></ol><div class="note"><b>Worked illustration:</b> You transferred €250 per month (total €3,000 in a year) to a parent. This is the amount paid, <b>not</b> a €3,000 tax refund. The tax office first determines whether any portion qualifies as a deduction and then applies relevant restrictions. The actual tax effect depends on your overall return.</div></div>'+
'<div class="sectionhead"><h2>Important exceptions & common mistakes</h2></div>'+
'<div class="card guidebody"><ul><li><b>Gift versus support:</b> a family gift is generally not a maintenance deduction.</li><li><b>Transfer fees:</b> provider charges are not maintenance expenses.</li><li><b>Parents with pension or assets:</b> these can reduce or eliminate eligibility.</li><li><b>Two parents in one household:</b> recipient names, shared support, number of household members and allocation may affect calculation.</li><li><b>Paying rent directly:</b> the official 2025 guidance recognizes documented cases where the payer settles a recipient’s own rent liability directly, but do not generalize that to every third-party bill.</li><li><b>Sending to a sibling or personal account:</b> the recipient and household rules need careful checking before claiming.</li></ul></div>'+
'<div class="sectionhead"><h2>Find the forms and instructions</h2></div><div class="note"><b>Use the right document:</b> Unterhaltserklärung is the signed declaration completed by the supported parent; Anlage Unterhalt is the annex you complete with your German income-tax return. Anlage U is generally for a different maintenance situation (spouse/ex-spouse), not the usual parent-support claim. The federal forms portal may require searching by form name.</div><div class="card">'+official.map(([name,url,description])=>'<div class="listrow"><div style="flex:1"><b>'+escapeHTML(name)+'</b><div class="muted" style="font-size:12px;max-width:600px;margin-top:5px">'+escapeHTML(description)+'</div></div><a href="'+escapeHTML(url)+'" target="_blank" rel="noopener noreferrer" class="button secondary">Open ↗</a></div>').join('')+'</div>'+
'<div class="sectionhead"><h2>Next step</h2></div><div class="row fb-money-actions"><a href="#tax" class="button">Open your tax expense workspace →</a><a href="#moneycheck" class="button secondary">Review my money checklist →</a></div>';
}


const notices=[
{title:'Buying gold in Germany? Know the customs and tax rules before taking it to India.',href:'#gold'},
{title:'Supporting parents in India? Prepare your Unterhaltserklärung and bank evidence.',href:'#parentsguide'},
{title:'Your Nebenkostenabrechnung may contain household tax reductions.',href:'#guide/household'},
{title:'Keeping Indian savings accounts after moving to Germany? Review your NRI status.',href:'#guide/accounts'},
{title:'Receiving a gift or inheritance from India? Check German reporting rules.',href:'#guide/gift'},
{title:'Indian bank interest may still matter for German income tax.',href:'#guide/indianinterest'},
{title:'Check your German pension record for missing contribution periods.',href:'#guide/pension'},
{title:'Work equipment and professional training may qualify as tax expenses.',href:'#taxguide'},
{title:'Moving back to India? Check your German pension and tax status first.',href:'#guide/returnindia'},
{title:'Do you know what Werbungskosten or Steuerbescheid mean? Use Language Bridge.',href:'#language'},
{title:'Unknown tax-refund email? Verify the sender before opening links.',href:'#guide/fraud'},
{title:'Missing something from AtlasEveryday? Suggest a feature for review.',href:'#feedback'}
];
let currentNotice=0;
let noticePaused=false;
let noticeTimer=null;
const NOTICE_INTERVAL_MS=9000;
function showNotice(){
const t=document.getElementById('noticeText'),a=document.getElementById('noticeLink'),c=document.getElementById('noticeCount');
if(!t||!a||!c)return;
const n=notices[currentNotice];t.textContent=n.title;a.href=n.href;c.textContent=(currentNotice+1)+' / '+notices.length;
}
function advanceNotice(direction=1){currentNotice=(currentNotice+direction+notices.length)%notices.length;showNotice()}
function stopNoticeTimer(){if(noticeTimer!==null){clearInterval(noticeTimer);noticeTimer=null}}
function startNoticeTimer(){
stopNoticeTimer();
if(noticePaused||document.hidden||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
noticeTimer=setInterval(()=>advanceNotice(1),NOTICE_INTERVAL_MS);
}
function setupNoticeRotation(){
const strip=document.querySelector('.notice-strip'),pause=document.getElementById('noticePause');
document.getElementById('noticePrev')?.addEventListener('click',()=>{advanceNotice(-1);startNoticeTimer()});
document.getElementById('noticeNext')?.addEventListener('click',()=>{advanceNotice(1);startNoticeTimer()});
pause?.addEventListener('click',()=>{
noticePaused=!noticePaused;
pause.setAttribute('aria-pressed',String(noticePaused));
pause.setAttribute('aria-label',noticePaused?'Resume automatic rotation':'Pause automatic rotation');
pause.setAttribute('title',noticePaused?'Resume automatic rotation':'Pause automatic rotation');
pause.textContent=noticePaused?'▶':'Ⅱ';
startNoticeTimer();
});
strip?.addEventListener('mouseenter',stopNoticeTimer);
strip?.addEventListener('mouseleave',startNoticeTimer);
strip?.addEventListener('focusin',stopNoticeTimer);
strip?.addEventListener('focusout',e=>{if(!strip.contains(e.relatedTarget))startNoticeTimer()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopNoticeTimer();else startNoticeTimer()});
window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change',startNoticeTimer);
showNotice();startNoticeTimer();
}
const goldSources=[
['German VAT law: investment gold, §25c UStG','https://www.gesetze-im-internet.de/ustg_1980/__25c.html','Which gold bars and coins may qualify for the German VAT exemption.'],
['German income tax: private sales, §23 EStG','https://www.gesetze-im-internet.de/estg/__23.html','The one-year rule for private asset sales and relevant qualifications.'],
['European Commission: EU cash and gold declarations','https://taxation-customs.ec.europa.eu/customs/prohibitions-restrictions/eu-cash-controls_en','Gold coin and bullion purity tests and the €10,000 declaration threshold.'],
['German Customs (Zoll): travel and return allowances','https://www.zoll.de/','For goods brought back from India, personal goods, prior ownership and re-import evidence.'],
['Indian government: Baggage Rules, 2026','https://taxinformation.cbic.gov.in/view-pdf/1010571/ENG/Notifications','Official 2026 baggage framework, including jewellery concessions.'],
['CBIC: international travellers','https://www.cbic.gov.in/entities/internationalTravellers','Current baggage guidance, electronic declarations and customs procedures.'],
['Mumbai Customs: bringing gold to India','https://mumbaicustomszone3.gov.in/import-guidelines-for-gold-valuable','Eligibility for importing gold and references to the applicable notification.'],
['Delhi Customs: declaration forms','https://delhicustoms.gov.in/guide-to-travellers.html','Indian customs CBD forms and export/re-import documentation.']
];
const goldDocs=[
['invoice','German purchase invoice showing date, description, price and seller'],
['purity','Proof of weight, purity, serial number and gold type (bar, coin or jewellery)'],
['travel','Passport and evidence of residence abroad and travel history, if relevant'],
['eu','EU cash declaration, if qualifying bullion/coins reach the threshold'],
['india','Indian baggage declaration, where required for the gold being carried'],
['previous','Earlier Indian export certificate or prior ownership evidence, if bringing jewellery back'],
['entry','Receipts for any customs duty and assessments on arrival'],
['return','German re-entry evidence, if bringing Indian jewellery or other valuables back']
];
function goldGuide(){
const checked=goldDocs.filter(([id])=>state['gold:'+id]).length;
return title('PRACTICAL GUIDE • VERIFIED STARTING POINTS','Buying gold in Germany and travelling to India','Follow the chain: what you buy → German tax treatment → EU departure declaration → Indian arrival customs → return to Germany.')+
'<div class="note"><b>Important:</b> This guide is a general overview checked against official materials in November 2026. Customs rates and classifications change, and eligibility depends on your nationality, residence, type of gold and travel history. Confirm current rates and procedures before departure. No live check happens when you open this page.</div>'+
'<div class="gold-steps">'+
'<div class="card"><div class="tag">01 / GERMANY — PURCHASE</div><h3>Investment gold or jewellery?</h3><p>German §25c UStG generally exempts qualifying investment gold from VAT: qualifying gold bars with at least 995/1,000 fineness, and certain qualifying coins with at least 900/1,000 fineness and additional requirements. Ordinary jewellery does not automatically qualify.</p><p>Buying gold for personal investment is not a German income-tax deduction. Compare dealer premiums, resale spreads, security and insurance costs.</p></div>'+
'<div class="card"><div class="tag">02 / GERMANY — FUTURE SALE</div><h3>What if you sell the gold later?</h3><p>For privately held physical gold within §23 EStG, a disposal after more than one year can generally fall outside the private-sale taxation window. Sales within one year may be taxable, subject to the rules and annual threshold. Commercial trading, gold securities and other products can be treated differently.</p><p>Keep the original invoice so you can establish acquisition date and cost.</p></div>'+
'<div class="card"><div class="tag">03 / LEAVING THE EU</div><h3>Does gold need to be declared?</h3><p>EU cash controls treat gold coins containing at least 90% gold and bars/nuggets/clumps containing at least 99.5% gold as “cash”. If the combined amount of cash and qualifying gold carried into or out of the EU is €10,000 or more, you must declare it. This is not a general duty-free allowance.</p><p>Jewellery is not automatically part of this EU cash definition, but customs rules and supporting evidence can still matter.</p></div>'+
'<div class="card"><div class="tag">04 / ARRIVING IN INDIA</div><h3>Jewellery and bullion have different rules</h3><p>India introduced Baggage Rules, 2026 from 2 February 2026. Eligible residents and tourists of Indian origin returning after more than one year abroad may qualify for a special duty-free jewellery allowance: up to 40 g for female passengers and 20 g for other passengers. <b>These are jewellery allowances, not tax-free gold-bar allowances.</b></p><p>Under the separate baggage-gold provisions, eligible passengers of Indian origin or Indian passport holders returning after at least six months abroad may carry up to 1 kg of gold subject to conditions and payment of applicable duty. This is <b>not</b> a duty-free 1 kg entitlement.</p></div>'+
'<div class="card"><div class="tag">05 / INDIAN CUSTOMS</div><h3>What needs a declaration?</h3><p>If your gold is dutiable or subject to declaration, use the appropriate Indian customs process, ordinarily the Red Channel or the official electronic declaration procedure. Keep receipts and any duty-payment documents.</p><p>Some official customs pages display inconsistent duty percentages, possibly reflecting different notifications or update dates. AtlasEveryday therefore does not present a fixed current rate; check the applicable notification and customs office before you travel.</p></div>'+
'<div class="card"><div class="tag">06 / RETURNING TO GERMANY</div><h3>Bringing gold or jewellery back</h3><p>If you return with jewellery bought or received in India, German/EU customs import rules can apply. Traveller allowances for other goods are generally €430 by air/sea and €300 by other routes for eligible travellers, subject to the rules; these are not universal gold exemptions.</p><p>For jewellery already owned before leaving the EU, retain receipts or other prior-possession and re-import evidence to avoid being treated as a new purchase.</p></div>'+
'</div>'+
'<div class="sectionhead"><h2>Which scenario describes your plan?</h2></div>'+
'<div class="card"><label class="field">I want to understand<select id="goldScenario"><option value="bar">Buying investment bars or coins in Germany</option><option value="jewellery">Buying new jewellery to take to India</option><option value="old">Taking jewellery already owned in India and bringing it back</option><option value="return">Buying gold or jewellery in India and returning to Germany</option></select></label><div class="result" id="goldScenarioResult">For investment gold, start with German VAT rules, then check EU declaration requirements and Indian gold-import duty before travelling.</div></div>'+
privacyNote('saved')+'<div class="sectionhead"><h2>Travel and purchase document checklist</h2><span class="pill">'+checked+' / '+goldDocs.length+' ready</span></div>'+
'<div class="card"><div class="gold-doc">'+goldDocs.map(([id,label])=>'<label><input type="checkbox" data-golddoc="'+id+'" '+(state['gold:'+id]?'checked':'')+'/><span>'+escapeHTML(label)+'</span></label>').join('')+'</div><p class="muted" style="font-size:12px;margin-top:18px">Tick only the documents relevant to your situation. Progress is saved in this browser, not uploaded.</p></div>'+
'<div class="sectionhead"><h2>Official government sources</h2></div><div class="card">'+goldSources.map(([name,url,detail])=>'<div class="listrow"><div style="flex:1"><b>'+escapeHTML(name)+'</b><div class="muted" style="font-size:12px;margin-top:4px">'+escapeHTML(detail)+'</div></div><a class="button secondary" href="'+escapeHTML(url)+'" target="_blank" rel="noopener noreferrer">Official link ↗</a></div>').join('')+'</div>'+
'<div class="note">Gold rules differ for bars, coins, jewellery, previously owned items and temporary imports. The 20/40 g allowance, 1 kg conditional import route, €10,000 EU declaration threshold and German €430 traveller allowance relate to <b>different legal tests</b> and must not be substituted for one another.</div>'
}

function cross(){return title('GERMANY ↔ INDIA','Sending money to India',india.transfer)+quoteForm(india)+guideFlow('transfer')+'<div class="card"><h3>Which Germany–India situation are you planning?</h3><p>Review residence, account changes, income, gifts and return scenarios; compare two transfer quotes.</p><a class="button" href="#taxplan/cross">Open scenario guidance →</a></div>'+'<div class="card" style="margin-bottom:18px"><div class="tag">NEW / TRAVEL & CUSTOMS</div><h3 style="margin-top:10px">Gold between Germany and India</h3><p>Understand VAT, investment-gold sales, EU declaration rules and Indian arrival allowances before travelling.</p><a href="#gold" class="button">Read the gold guide →</a></div>'+'<div class="hero"><div><div class="eyebrow">STEP-BY-STEP GUIDE</div><h2>Sending money to your parents?</h2><p>See the documents to request in India and the steps for Anlage Unterhalt in your German tax return.</p></div><a href="#parentsguide" class="button invert">Open filing guide →</a></div>'+'<div class="grid">'+cardsFlat(['support','gift','accounts','property','residency','pension'])+'</div><div class="note">Moving funds is not the same as earning income or qualifying for a tax deduction. Keep transaction purpose, residency and documentation separate.</div>'}
function cardsFlat(ids){return ids.map(id=>{const a=articles.find(x=>x.id===id);return '<a class="card link" href="#guide/'+id+'"><span class="icon">↗</span><h3>'+escapeHTML(a.name)+'</h3><p>'+escapeHTML(a.summary)+'</p><span class="arrow">Read guidance →</span></a>'}).join('')}

const fbImmigrationProfiles={
 engineering:{name:'Engineering / STEM',details:'An academic STEM role may qualify for the lower EU Blue Card threshold if it falls within the official shortage occupation list. Job and qualification matching still apply.',source:'https://www.make-it-in-germany.com/en/visa-recognition/visa-types/eu-blue-card'},
 it:{name:'IT / software',details:'IT may qualify through a recognised qualification or, for certain specialist roles, via an experience-based Blue Card route with 3 relevant years during the last 7 years. A separate experienced-worker route has different criteria.',source:'https://www.make-it-in-germany.com/en/visa-recognition/visa-types/eu-blue-card'},
 medical:{name:'Doctors / regulated healthcare',details:'Doctors and other listed academic healthcare professions may be Blue Card shortage occupations, but professional recognition/licensing is essential. Professional nursing has distinct rules and the nursing route must not be assumed to qualify for a Blue Card.',source:'https://www.make-it-in-germany.com/en/working-in-germany/job-search-application/professions-in-demand/nursing'},
 education:{name:'Teaching / education',details:'Some academic educators are Blue Card shortage occupations, but regulated teaching posts may require formal recognition and/or professional authorization.',source:'https://www.make-it-in-germany.com/en/visa-recognition/visa-types/eu-blue-card'},
 trades:{name:'Skilled trades / vocational',details:'Check the qualified professional visa under §§18a/18b. A recognised qualification and qualified job offer are central. The Blue Card is not automatically the correct residence route.',source:'https://www.make-it-in-germany.com/en/visa-recognition/visa-types/qualified-professionals'},
 business:{name:'Management / business',details:'Some management occupations fall on the shortage list, but many do not. Whether a lower Blue Card threshold applies depends on the exact occupation classification, not the broad job title.',source:'https://www.make-it-in-germany.com/en/visa-recognition/visa-types/eu-blue-card'},
 experienced:{name:'Professionally experienced / other',details:'The professionally experienced-worker visa normally concerns qualified non-regulated work, with 2 relevant years of experience in the last 5 years and specific qualification/job conditions. IT has a special experience-based provision.',source:'https://www.make-it-in-germany.com/en/visa-recognition/visa-types/professionally-experienced-workers'},
 self:{name:'Self-employed',details:'Self-employed pathways use different residence provisions and economic/financing criteria. The employee Blue Card salary thresholds are not a self-employment test. Ask the responsible authority for the applicable checklist.',source:'https://www.make-it-in-germany.com/en/visa-recognition/visa-types/other/self-employment'}
};
const fbImmigrationMissing={
 language:{name:'German B1 certificate',cit:'For naturalisation, authorities may also accept appropriate German schooling or university graduation, an integration-course certificate, or the German Test for Immigrants. Check the exact qualification and exceptions; PR routes can differ.',url:'https://www.einbuergerung.de/ablauf.php?l=en'},
 test:{name:'Citizenship knowledge test',cit:'The Life in Germany test can count; appropriate German school, vocational-school or university qualifications may also be accepted for naturalisation. A PR authority may impose its own evidence requirements.',url:'https://www.einbuergerung.de/ablauf.php?l=en'},
 pension:{name:'Pension history',cit:'Request your official insurance history from Deutsche Rentenversicherung. Some settlement-permit rules recognise comparable pension provision; ask the local immigration authority before relying on this.',url:'https://www.make-it-in-germany.com/en/visa-residence/living-permanently/settlement-permit'},
 income:{name:'Income / employment proof',cit:'For naturalisation, examples include employment contracts, payslips and tax assessment notices. For a visa, a job offer and employer declaration may be specifically required and cannot simply be substituted.',url:'https://www.einbuergerung.de/ablauf.php?l=en'},
 identity:{name:'Passport / ID',cit:'For naturalisation, a valid passport is typical. An expired passport, other photographic identification or civil-status records may help under the authority’s identity-evidence process. No substitute is automatically accepted.',url:'https://www.einbuergerung.de/ablauf.php?l=en'},
 degree:{name:'Foreign degree recognition',cit:'For an academic qualification, check anabin university/degree evidence; a ZAB Statement of Comparability may be required if the information is missing or inconclusive. Regulated professions require their own recognition/licensing.',url:'https://www.make-it-in-germany.com/en/visa-recognition/recognition'},
 housing:{name:'Housing documents',cit:'For naturalisation, an accommodation lease is a common example. If missing, request appropriate proof from your landlord or ask the responsible authority whether other housing evidence is accepted.',url:'https://www.einbuergerung.de/ablauf.php?l=en'}
};
function nextBlueCardGuide(){
  const {standard,reduced}=blueCardThresholds(2026);
  const gross=new Intl.NumberFormat('en-IE',{style:'currency',currency:'EUR'});
  return '<p><b>For comparison, in 2026</b> the annual gross Blue Card threshold was '+gross.format(standard)+
    ' or '+gross.format(reduced)+' for eligible applicants at the lower threshold. Check your category and approval requirements. '+
    '<a class="biglink" href="guides/germany-2027/">See the calculation and eligibility rules →</a></p>';
}
function fbImmigrationToolResult(){
const profession=document.getElementById('fbImmigrationProfession')?.value||'engineering';
const goal=document.getElementById('fbImmigrationGoal')?.value||'blue';
const missing=document.getElementById('fbImmigrationMissing')?.value||'none';
const profile=fbImmigrationProfiles[profession],documentInfo=fbImmigrationMissing[missing];
const target=document.getElementById('fbImmigrationToolResult');if(!target||!profile)return;
let description='',url='';
if(goal==='citizenship'){description='Standard naturalisation generally requires five years of lawful habitual residence and proof of livelihood, B1 German and other conditions. There is no single Blue Card-like gross salary threshold for citizenship. Your profession affects which income and qualification evidence may be available.';url='https://www.einbuergerung.de/fragebogen.php?l=en'}
else if(goal==='pr'){description='Permanent residence depends on your existing residence title. For eligible Blue Card holders, the route can be 27 qualifying months with A1 or 21 with B1; other skilled-worker or general routes differ. Profession alone does not establish eligibility.';url='https://www.make-it-in-germany.com/en/visa-residence/living-permanently/settlement-permit'}
else{description='2027 EU Blue Card: standard annual gross threshold €53,100; eligible shortage occupations, recent graduates and qualifying experience-based IT routes may use €48,108.60 with the applicable conditions/approval. Another visa for experienced non-regulated workers uses €47,790, or a relevant collectively agreed salary. For certain first-time workers aged over 45, €58,410 or adequate pension provision may apply. These are different routes, not interchangeable salary choices.';url='https://www.make-it-in-germany.com/en/visa-recognition/visa-types/eu-blue-card'}
const link=(href,label)=>'<a class="biglink fb-immigration-source" href="'+escapeHTML(href)+'" target="_blank" rel="noopener noreferrer">'+escapeHTML(label)+' ↗</a>';
target.innerHTML='<h3>Guidance for '+escapeHTML(profile.name)+'</h3><p>'+escapeHTML(description)+'</p><p>'+escapeHTML(profile.details)+'</p>'+link(url,'Official pathway requirements')+' '+link(profile.source,'Profession details')+(documentInfo?'<div class="divider"></div><h3>Missing: '+escapeHTML(documentInfo.name)+'</h3><p>'+escapeHTML(documentInfo.cit)+'</p>'+link(documentInfo.url,'Official alternative evidence'):'')+'<p class="muted" style="margin-top:13px">Indicative educational guidance only. Exact occupation classification, the residence title and local authority determine eligibility and accepted documents. The amounts above are for 2026.</p>'+(goal==='blue'?nextBlueCardGuide():'');
}
function fbImmigrationTool(){
const opts=(items)=>items.map(([v,l])=>'<option value="'+escapeHTML(v)+'">'+escapeHTML(l)+'</option>').join('');
return '<div class="card fb-immigration-tool" id="fbImmigration-professions"><h2>Find requirements for your situation</h2><p>Choose your goal and professional background to find the relevant pathway and official sources. Nothing entered here is sent to AtlasEveryday.</p><div class="formgrid">'+
'<label class="field">Your goal<select id="fbImmigrationGoal">'+opts([['blue','Work permit / EU Blue Card'],['pr','Permanent residence'],['citizenship','German citizenship']])+'</select></label>'+
'<label class="field">Profession / situation<select id="fbImmigrationProfession">'+opts([['engineering','Engineering / STEM'],['it','IT / software'],['medical','Healthcare / doctors / nurses'],['education','Teaching / education'],['trades','Skilled trades / vocational'],['business','Management / business'],['experienced','Experienced worker / other'],['self','Self-employed']])+'</select></label>'+
'<label class="field">Missing a document? (optional)<select id="fbImmigrationMissing">'+opts([['none','No / just exploring'],['language','German language certificate'],['test','Naturalisation / Life in Germany test'],['pension','Pension history'],['income','Income or employment proof'],['identity','Passport or identity evidence'],['degree','Qualification recognition'],['housing','Housing proof']])+'</select></label></div><div class="result" id="fbImmigrationToolResult" aria-live="polite"></div></div>';
}

const fbHealthcareRoles={
 physician:['Doctor / physician','physician','Medicine licence (Approbation)','A medical qualification needs a full Approbation or, where granted, a restricted temporary Berufserlaubnis. State licensing authorities assess the primary medical degree.'],
 surgeon:['Surgeon','specialist','Physician licence + surgical specialty','A surgeon first needs physician Approbation or appropriate temporary licence. An existing foreign surgical Facharzt qualification is assessed separately by the relevant State Chamber of Physicians; being a surgeon abroad does not automatically confer German specialist status.'],
 specialist:['Medical specialist / consultant (Facharzt)','specialist','Physician licence + specialist recognition','Medical licensing and foreign specialty recognition are different decisions. Specialist recognition is handled by the competent Landesärztekammer after medical licensing and chamber membership.'],
 resident:['Resident / doctor in specialist training (Assistenzarzt)','physician','Medical licence and approved training placement','To practise and undertake specialist training, a physician requires appropriate medical licensing. A recognised German specialist title is not required before starting specialist training.'],
 dentist:['Dentist / dental surgeon','dentist','Dental Approbation / temporary permission','Dentists follow a separate dentistry licensing process. General medical Approbation does not replace dental Approbation.'],
 dental_specialist:['Specialist dentist / orthodontist','dental_specialist','Dentistry licence + specialty recognition','Assess dentistry licensing first. Recognition of an orthodontic or other dental specialist qualification must be checked with the responsible state dental chamber.'],
 pharmacist:['Pharmacist','pharmacist','Pharmacy Approbation','A regulated pharmacy qualification must be recognised and permission to practise obtained. Language, suitability and possible examinations depend on the state and qualification origin.'],
 nurse:['Registered nurse / nursing professional','nurse','Nursing professional authorisation','Professional nursing is regulated. Recognition of qualification, usually B2 German, health suitability and personal reliability are required.'],
 nursing_specialist:['Specialist nurse / ICU / anaesthesia / theatre nurse','nurse_specialist','Nursing authorisation + specialty/advanced qualification','First obtain recognition to work as a qualified nurse. Whether intensive care, anaesthesia, operating-theatre or other advanced certificates are separately recognised depends on state professional rules and employer requirements.'],
 nursing_assistant:['Nursing assistant / healthcare aide','assistant','Assistant-level profession or employment','Nursing assistant and fully qualified registered nurse are different occupations with different training and recognition rules. Do not claim full nursing authorisation from an assistant role.'],
 midwife:['Midwife','allied','Midwifery recognition and authorisation','Midwifery is a regulated health profession and has its own authority, qualification, suitability and language requirements.'],
 physiotherapist:['Physiotherapist','allied','Physiotherapy recognition and authorisation','A physiotherapist needs recognition and permission to use the regulated professional title; requirements depend on the responsible state authority.'],
 occupational:['Occupational therapist','allied','Occupational therapy recognition','A regulated occupational therapy qualification requires recognition and authorisation, normally with profession-specific language and suitability evidence.'],
 speech:['Speech and language therapist / Logopäde','allied','Speech therapy professional authorisation','Speech therapy is regulated; recognition and permission must be checked against the German reference occupation and responsible authority.'],
 radiology:['Medical technologist for radiology / radiographer','allied','Medical technologist recognition','The regulated profession of medical technologist for radiology has recognition and permission requirements. Radiation-protection duties may add workplace-specific compliance obligations.'],
 laboratory:['Medical laboratory technologist','allied','Medical laboratory technologist recognition','Check the German reference occupation Medizinische Technologin / Medizinischer Technologe für Laboratoriumsanalytik and regulated authorisation requirements.'],
 paramedic:['Emergency paramedic (Notfallsanitäter)','allied','Emergency paramedic professional authorisation','Notfallsanitäter is a regulated occupation. It is distinct from rescue assistants or general first-aid positions. Recognition depends on the state.'],
 dietitian:['Dietitian (Diätassistent)','allied','Dietitian professional recognition','The protected German profession requires recognition and permission to use the title. Distinguish it from non-regulated nutrition counselling roles.'],
 podiatrist:['Podiatrist (Podologe)','allied','Podiatry professional authorisation','The protected professional title requires state-recognised qualification and authorisation.'],
 psychotherapist:['Licensed psychotherapist','psychotherapist','Psychotherapist Approbation','Psychological psychotherapist licensing is a distinct regulated route from physician licensing and from non-clinical psychology jobs.'],
 psychologist:['Psychologist / non-clinical psychology','psychologist','Check the actual job and protected activities','General psychology roles and licensed psychotherapist roles have different rules. Do not assume Approbation is required for every psychology job or that a psychology degree allows independent psychotherapy.'],
 medical_assistant:['Medical assistant (MFA)','assistant','Vocational role, check applicable recognition and visa rules','A medical practice assistant (Medizinische Fachangestellte) is not a doctor or registered nurse. Recognition may be relevant for visa eligibility but professional authorisation rules differ from regulated medical roles.'],
 care:['Caregiver / elderly-care assistant','assistant','Clarify registered nursing vs care assistant','Caregiver and nursing assistant roles may have state-specific training rules. The title alone is insufficient to decide if the role is regulated or which residence permit applies.'],
 researcher:['Medical researcher / biomedical scientist','research','Research or non-clinical employment','Non-clinical research may follow academic employment or research residence rules, rather than medical Approbation, provided no regulated patient-care activities are undertaken.']
};
const fbHealthcareSpecialties=['General surgery','Orthopaedics and trauma surgery','Cardiac surgery','Neurosurgery','Paediatric surgery','Plastic and reconstructive surgery','Vascular surgery','Visceral surgery','Internal medicine','Cardiology','Neurology','Anaesthesiology','Radiology','Dermatology','Paediatrics','Obstetrics and gynaecology','Psychiatry','Emergency medicine','Family medicine','Other medical specialty'];
const fbHealthcareLinks={
 finder:['Official recognition finder','https://www.anerkennung-in-deutschland.de/en/interest/finder/profession'],
 docs:['Recognition procedure and documents','https://www.anerkennung-in-deutschland.de/html/en/getting-recognition.php'],
 doctors:['German Medical Association: medical licensing and specialist recognition','https://www.bundesaerztekammer.de/en/work-and-training-in-germany/recognition'],
 doctorStates:['Doctors: state-by-state German language examination rules (Oct 2026)','https://www.marburger-bund.de/bundesverband/service/auslaendische-aerzte/foreign-physicians/anforderungen-deutschkenntnisse'],
 nurse:['Federal information: nursing recognition and adaptation options','https://www.make-it-in-germany.com/en/looking-for-foreign-professionals/entering/admission-labour-market/nursing-and-care-professionals'],
 dentist:['Official dentist recognition example','https://www.anerkennung-in-deutschland.de/en/interest/finder/result?arrangement=Nein&location=47619&nationality=Drittstaat&profession=447&qualification=&whereabouts=null&zipSearch=0'],
 pharmacist:['Official pharmacist recognition example','https://www.anerkennung-in-deutschland.de/en/interest/finder/result?arrangement=Nein&location=47619&nationality=Drittstaat&profession=349&qualification=&whereabouts=null&zipSearch=0'],
 physio:['Official physiotherapist recognition profile','https://www.anerkennung-in-deutschland.de/en/interest/finder/profession/365'],
 visa:['Visa for qualified professionals','https://www.make-it-in-germany.com/en/visa-recognition/visa-types/qualified-professionals'],
 recognitionVisa:['Residence for recognition partnership','https://www.make-it-in-germany.com/en/visa-recognition/visa-types/recognition-partnership'],
 profilter:['Official state and occupation authority directory','https://www.anerkennung-in-deutschland.de/en/pro/profi-filter']
};
function fbHealthcareOptions(items){return items.map(([v,l])=>'<option value="'+escapeHTML(v)+'">'+escapeHTML(l)+'</option>').join('')}
function fbHealthcareGuide(){
const profession=Object.entries(fbHealthcareRoles).map(([key,v])=>[key,v[0]]);
const stateOpts=fbStates.map(([label,value])=>[value,label]);
const official=(key)=>'<a href="'+escapeHTML(fbHealthcareLinks[key][1])+'" target="_blank" rel="noopener noreferrer" class="biglink">'+escapeHTML(fbHealthcareLinks[key][0])+' ↗</a>';
return title('GERMANY / HEALTHCARE','Healthcare professions: recognition, licences and visas','Choose your exact healthcare role, location and current situation to see the proper sequence, document checklist and official recognition authority finder. Updated 11 November 2026.')+guideFlow('recognition')+
'<div class="note"><b>Important:</b> Recognition of the qualification, permission to practise, permission to use a protected title, recognition of specialist training, and permission to live/work in Germany are separate decisions. This tool gives an evidence-based route, not an individual eligibility or licensing decision.</div>'+
'<div class="card fb-healthcare-tool"><h2>Your healthcare pathway</h2><p>Selections remain on your device during this visit. No identity or medical records are requested or sent to AtlasEveryday.</p>'+
'<div class="formgrid">'+
'<label class="field">Exact profession / position<select id="fbHealthRole">'+fbHealthcareOptions(profession)+'</select></label>'+
'<label class="field">Federal state where you want to work<select id="fbHealthState">'+fbHealthcareOptions([['','Choose a federal state'],...stateOpts])+'</select></label>'+
'<label class="field">Where was your qualification awarded?<select id="fbHealthOrigin">'+fbHealthcareOptions([['third','Outside EU/EEA/Switzerland'],['eu','EU/EEA/Switzerland'],['germany','Germany']])+'</select></label>'+
'<label class="field">Your current situation<select id="fbHealthSituation">'+fbHealthcareOptions([['abroad','Outside Germany, exploring'],['offer','Job offer / contract received'],['germany','In Germany, seeking recognition'],['submitted','Recognition application submitted'],['partial','Deficits / partial recognition decision received'],['adaptation','Taking adaptation course / preparing exam'],['licensed','Fully licensed / recognised in Germany'],['temporary','Temporary or restricted professional permission'],['rejected','Application refused / unclear decision']])+'</select></label>'+
'<label class="field">German language progress<select id="fbHealthGerman">'+fbHealthcareOptions([['none','Not started'],['a1','A1'],['a2','A2'],['b1','B1'],['b2','B2'],['c1','C1 or above'],['professional','Passed relevant professional language exam']])+'</select></label>'+
'<label class="field" id="fbHealthSpecialtyWrap">Do you have a physician specialist qualification?<select id="fbHealthSpecialty">'+fbHealthcareOptions([['','None / not applicable'],...fbHealthcareSpecialties.map(x=>[x,x])])+'</select></label>'+
'<label class="field">Missing a document? (optional)<select id="fbHealthMissing">'+fbHealthcareOptions([['none','None / just exploring'],['degree','Diploma, transcript, or training hours'],['license','Home-country registration / good standing'],['language','German or professional language certificate'],['fitness','Medical fitness / police clearance'],['specialty','Specialist training certificates or logbooks'],['employment','Employment contract / employer support']])+'</select></label>'+
'</div><div class="result" id="fbHealthResult" aria-live="polite"></div></div>'+
translatorHelp+'<div class="sectionhead"><h2>All 16 federal states: find the right authority</h2></div>'+
'<div class="card"><p>Select your intended work state above, then follow the official Recognition Finder. Enter your <b>exact German reference profession and location</b>. The finder identifies the responsible authority, state-specific requirements and application options. Different healthcare professions within one state can have different offices; we do not guess those assignments.</p>'+
official('finder')+' '+official('profilter')+' '+official('doctorStates')+'</div>'+
'<div class="sectionhead"><h2>Understanding the different decisions</h2></div>'+
'<div class="grid two"><div class="card"><h3>Doctor, surgeon or medical specialist</h3><p>Full medical Approbation and temporary Berufserlaubnis are different. Recognition of a foreign Facharzt/surgical specialty is a further step through the relevant Landesärztekammer; it is not automatically covered by the basic medical licence.</p>'+official('doctors')+'</div>'+
'<div class="card"><h3>Nursing and allied health</h3><p>Registered nursing, nursing assistants, midwives, radiographers, laboratory technologists and therapy professions have separate German reference occupations. Some routes allow an adaptation period or knowledge examination after an equivalence assessment.</p>'+official('nurse')+' '+official('physio')+'</div></div>'+
'<div class="sectionhead"><h2>Recognition explained: six practical steps</h2></div>'+
'<div class="grid two">'+
'<div class="card"><h3>1. Match the profession</h3><p>Start with the exact German reference profession and responsible authority. Doctors, nurses, physiotherapists, pharmacists and assistants follow different rules.</p>'+official('finder')+'</div>'+
'<div class="card"><h3>2. Qualification vs professional licence</h3><p>Recognition of a diploma, permission to use a protected title, professional Approbation or Berufserlaubnis, and immigration permission are different decisions. A job offer is not a clinical licence.</p>'+official('docs')+'</div>'+
'<div class="card"><h3>3. German-language evidence</h3><p>General German and profession-specific language examinations are different. For physicians, general B2 and a medical language assessment around C1 are common; registered nurses generally need B2. Confirm the requirements with your state authority.</p>'+official('doctorStates')+'</div>'+
'<div class="card"><h3>4. Differences in training</h3><p>If the authority finds substantial differences, an adaptation period or knowledge examination may be an option depending on profession, qualification origin and official decision. Do not assume everyone follows the same examination pathway.</p>'+official('docs')+'</div>'+
'<div class="card"><h3>5. Typical documents</h3><p>Prepare identity documents, degree and detailed training content, home-country registration or good standing, CV, experience records, language evidence and, where requested, certified translations, fitness and conduct documents. Requirements vary by authority.</p>'+official('finder')+'</div>'+
'<div class="card"><h3>6. Employment and visa</h3><p>Check which duties are legally permitted while recognition is pending. Confirm the correct employment or recognition residence route and never begin restricted patient-care work solely on an employment offer.</p>'+official('visa')+' '+official('recognitionVisa')+'</div></div>'+
'<div class="sectionhead"><h2>For doctors and surgeons: general and specialist licensing</h2></div>'+
'<div class="card guidebody"><p><b>Approbation</b> is the full medical licence. <b>Berufserlaubnis</b> is a limited temporary permission subject to conditions. A foreign medical specialist must separately check <b>Facharzt</b> recognition with the relevant Landesärztekammer; an overseas consultant or surgeon title does not automatically become a German specialist title.</p><p>Before accepting a hospital role, ask whether the intended duties and title are allowed under your current permission, whether supervision is required, and how recognition, specialist assessment, examinations and pay grade are handled.</p>'+official('doctors')+'</div>'+
'<div class="sectionhead"><h2>Frequently asked questions</h2></div>'+
'<div class="card guidebody"><p><b>Can I start from abroad?</b> Many recognition applications can be initiated from abroad. The competent authority and visa route remain separate.</p><p><b>Does passing B2 mean I can treat patients?</b> No, language proof alone is not professional authorisation.</p><p><b>Does doctor Approbation automatically recognise my specialty?</b> No, specialist recognition requires a separate review.</p><p><b>Are nurses and care assistants the same role?</b> No, titles, regulated responsibilities and licensing can differ.</p><p><b>What if there are training gaps?</b> Follow the written authority decision on possible knowledge tests or adaptation routes.</p><p class="muted">Reviewed November 2026. Always use the competent state authority for your exact profession and circumstances.</p></div>'+
'<div class="sectionhead"><h2>Questions to verify before submitting</h2></div>'+
'<div class="card"><ul><li>Is the professional title regulated, and which exact German reference occupation matches the training?</li><li>Which state authority processes the primary qualification, professional licence and, if applicable, specialty recognition?</li><li>Does your original qualification fall under automatic recognition, an individual equivalence assessment or an aptitude/knowledge examination?</li><li>What German and professional-language evidence is accepted, and must the test be taken at a named chamber?</li><li>Which certified translations, validity periods, identity and good-standing evidence are required?</li><li>Do you need a residence permit for employment, a recognition measure or a recognition partnership?</li><li>What is the official fee and current application processing information for this exact office?</li></ul>'+
'<p><b>Costs and salaries:</b> Medical salaries vary by hospital tariff agreement, grade, specialty, seniority, shifts and employer. Recognition and exam fees vary by state and profession. Do not use an EU Blue Card minimum as a promise of actual take-home pay.</p>'+
'<a class="biglink" href="#salary">Estimate regular gross-to-net salary in Germany →</a></div>';
}
function fbHealthcareResult(){
const out=document.getElementById('fbHealthResult');if(!out)return;
const get=id=>document.getElementById(id)?.value||'';
const role=fbHealthcareRoles[get('fbHealthRole')]||fbHealthcareRoles.physician,type=role[1],state=get('fbHealthState'),origin=get('fbHealthOrigin'),situation=get('fbHealthSituation'),language=get('fbHealthGerman'),specialty=get('fbHealthSpecialty');
const stateName=fbStates.find(x=>x[1]===state)?.[0]||'your intended federal state';
const isDoctor=['physician','specialist'].includes(type),isDental=['dentist','dental_specialist'].includes(type),isNurse=['nurse','nurse_specialist'].includes(type);
const specialtyWrap=document.getElementById('fbHealthSpecialtyWrap');if(specialtyWrap)specialtyWrap.hidden=!isDoctor;const missing=get('fbHealthMissing');
const regulated=!['psychologist','research','assistant'].includes(type);
const steps=[];
steps.push('Confirm the German reference profession for '+role[0]+' and the exact employer/state of intended work.');
if(origin==='third')steps.push('Check individual recognition of the non-EU/EEA/Swiss qualification. Substantial differences may lead to a knowledge or compensatory measure determined by the competent authority.');
if(origin==='eu')steps.push('Check whether the specific EU/EEA/Swiss qualification meets automatic recognition criteria. Automatic recognition is occupation- and qualification-dependent and does not bypass other licence conditions.');
if(origin==='germany')steps.push('Check whether your German qualification already grants the relevant professional status or whether the official licence still must be issued.');
if(origin==='germany'&&(isDoctor||isNurse))steps.push('Confirm whether your licence or professional title has been issued.');
else if(isDoctor)steps.push('Contact the state medical licensing authority for Approbation or, where appropriate, a limited temporary Berufserlaubnis. General B2 German plus medical professional language at around C1 is usually required; verify the state-approved examination.');
else if(isDental)steps.push('Contact the state dentistry licensing authority for dental Approbation. General German B2 and usually a C1-level dental Fachsprachprüfung are required, subject to state-approved exceptions; verify the approved examination and equivalence criteria.');
else if(isNurse)steps.push('Registered nursing normally requires qualification recognition, B2 German and professional authorisation. Deficits may lead to adaptation or a knowledge test; an assistant role is not the same as registered nursing.');
else if(type==='pharmacist')steps.push('Pharmacists require their own Approbation. General German B2 and usually a C1-level pharmacy Fachsprachprüfung are required; confirm the approved examination and exceptions with the state authority.');
else if(type==='psychotherapist')steps.push('Confirm the distinct psychotherapist Approbation pathway and language examinations with the competent state authority; a psychology degree alone does not authorise psychotherapy.');
else if(regulated)steps.push('Confirm profession-specific recognition, language, medical-fitness and good-conduct requirements. Physiotherapy, for example, needs permission to use a protected title, not medical Approbation. Do not copy doctors’ or nurses’ requirements to another profession.');
else steps.push('Clarify whether this role is regulated or non-regulated and whether recognition is needed for the visa or employer, rather than assuming a clinical licence is required.');
if((isDoctor||isDental)&&specialty)steps.push('You selected '+specialty+'. After obtaining the appropriate primary licence, ask the responsible state professional chamber about recognition of foreign specialist training. This is separate from the Approbation.');
if(situation==='offer')steps.push('Ask the employer for a signed contract or offer, accurate job duties, and support with recognition or immigration documentation. A job offer does not replace a professional licence.');
if(situation==='submitted')steps.push('Track the application reference and authority requests; do not assume processing is complete until the official decision is issued.');
if(situation==='partial'||situation==='adaptation')steps.push('Follow the exact authority decision for any adaptation period, aptitude/knowledge examination or additional training; request written clarification of missing evidence.');
if(situation==='temporary')steps.push('Review the scope, employer/state, work activities and expiry date of the temporary professional permit before changing job or state.');
if(situation==='licensed')steps.push('Check that the licence and, where relevant, specialist title cover your intended activities; visa/residence and registration obligations may still apply.');
if(situation==='rejected')steps.push('Read the written decision, deadline and appeal notice; seek qualified recognition counselling or professional legal advice before reapplying.');
if(situation==='abroad')steps.push('Start from the competent authority and qualification recognition process before paying for examinations or travel.');
if(origin!=='germany'&&!['b2','c1','professional'].includes(language)&&isDoctor)steps.push('Language priority: develop B2 general German and prepare for the relevant approved medical Fachsprachprüfung; this is separate from any medical knowledge exam.');
if(origin!=='germany'&&!['b2','c1','professional'].includes(language)&&isNurse)steps.push('Language priority: work towards the normally required B2 level for full nursing recognition.');
steps.push('Check the correct national-visa/residence category. For regulated patient-facing work, having permission to enter Germany or an employer partnership is not equivalent to full professional authorisation.');
if(isNurse)steps.push('Registered nurses should compare fully recognised skilled-worker employment with recognition measures under Section 16d. The EU Blue Card is not the nursing route.');
if(origin==='third'&&regulated)steps.push('Recognition partnerships and recognition-measures residence permits can support entry in qualifying cases but do not independently authorise unrestricted clinical practice. Confirm permitted duties.');
const docs=[
'Passport or accepted identity evidence; name-change/civil-status records where relevant',
'Original qualification award, degree/diploma, transcripts, detailed modules, training hours and clinical-placement records',
'Professional registration/licence from training country and employment references, where applicable',
'CV, employment history and intended work location or employer information',
'German translations/certification or legalisation as instructed by the competent authority',
'German language certificates and, where required, professional-language examination evidence',
'Medical fitness and criminal-record / certificate of good standing when the authority requests them',
'Job offer/employment contract, or recognition-measure/partnership documents if applicable'
];
if(isDoctor)docs.push('Medical internship/housemanship and primary medical-training records; for specialists, case logbooks, residency curricula, rotation certificates and specialty award');
if(isNurse)docs.push('Detailed nursing theoretical/practical training and supervised clinical hours for equivalence review');
if(situation==='partial'||situation==='adaptation'||situation==='rejected')docs.push('Prior recognition notice (Bescheid), identified deficits, course/exam documentation and any deadline/appeal notice');
const missingHelp={
 degree:'Ask the university or training school for certified duplicate records, detailed syllabus, training hours and clinical placement evidence. The authority decides whether alternate records suffice and whether a skills/knowledge assessment is necessary.',
 license:'Request a current certificate of professional status or good standing from the original registration council. If unobtainable, ask the German authority what documented alternative it will consider; do not assume an employment letter replaces it.',
 language:'Ask which exam providers and certificates the selected state accepts. For doctors, B2 general German and a medical C1-oriented Fachsprachprüfung are normally separate. A recognition-partnership visa language condition is not the same as full clinical licence requirements.',
 fitness:'Ask the designated authority about accepted issuing country, format and certificate recency. Medical suitability and police-clearance evidence may have strict issuance dates; do not upload sensitive details here.',
 specialty:'Contact the state professional chamber about substitute training records, rotation certificates, case logs, supervision and individual assessment. Primary Approbation alone does not confer a Facharzt title.',
 employment:'Ask the employer for a written job offer, duties, hours, salary and any formal recognition-partnership agreement. If you do not have an offer, first confirm which recognition steps can begin from abroad.'
};
const official=(key)=>'<a class="biglink" href="'+escapeHTML(fbHealthcareLinks[key][1])+'" target="_blank" rel="noopener noreferrer">'+escapeHTML(fbHealthcareLinks[key][0])+' ↗</a>';
out.innerHTML='<h3>'+escapeHTML(role[0])+' — '+escapeHTML(stateName)+'</h3>'+
'<p><b>Professional authorisation:</b> '+escapeHTML(role[2])+'. '+escapeHTML(role[3])+'</p>'+
(state?'<p><b>Selected state:</b> '+escapeHTML(stateName)+'. Use the official Recognition Finder and select this state and your exact German reference profession. AtlasEveryday does not assume a particular office is competent without the profession-specific official lookup.</p>':'<p><b>Choose a state</b> above for location-specific authority lookup instructions.</p>')+
(isDoctor||isNurse?professionalExams(isDoctor,origin,state):'')+
'<h4>Your next steps</h4><ol>'+steps.map(x=>'<li>'+escapeHTML(x)+'</li>').join('')+'</ol>'+
'<h4>Documents to prepare or ask about</h4><p class="muted">This is a preparation list, not a declaration that every item is mandatory or that a substitute will be accepted. Ask the authority which versions and dates are required.</p><ul>'+docs.map(x=>'<li>'+escapeHTML(x)+'</li>').join('')+'</ul>'+
(missing!=='none'&&missingHelp[missing]?'<h4>When evidence is missing</h4><p>'+escapeHTML(missingHelp[missing])+'</p>':'')+
'<h4>Official verification and contact</h4>'+official('finder')+' '+official('profilter')+' '+(isDoctor?official('doctors')+' '+official('doctorStates'):isNurse?official('nurse'):'')+' '+(isDental?official('dentist'):type==='pharmacist'?official('pharmacist'):get('fbHealthRole')==='physiotherapist'?official('physio'):'')+' '+official('docs')+' '+official('visa')+' '+official('recognitionVisa')+
'<p class="muted" style="margin-top:12px">Your role, qualification country, recognition decision, employer and exact work address can change the result. Official decisions, permitted language-test providers, deadlines and fees must be confirmed directly with the designated office.</p>';
}

function immigrationGuide(){
const out=(label,url)=>'<a class="biglink" href="'+escapeHTML(url)+'" target="_blank" rel="noopener noreferrer">'+escapeHTML(label)+' ↗</a>';
return title('GERMANY / IMMIGRATION','Residence permits, permanent residence & citizenship','A practical overview of the different legal statuses, typical eligibility rules and documents. Official sources checked 11 November 2026.')+
'<div class="note"><b>Preparing for citizenship?</b> <a class="biglink" href="#language/exams">Check B1 evidence, Leben in Deutschland and Einbürgerungstest centres →</a></div>'+
'<div class="note"><b>Medical and healthcare professions?</b> Licensing and qualification recognition depend on your exact role and German state. <a class="biglink" href="#healthcare">Open the healthcare profession & state finder →</a></div>'+ 
'<nav class="fb-guide-index" aria-label="Jump to immigration topics"><a href="#immigration/stages">Overview</a><a href="guides/opportunity-card/">Opportunity Card (Chancenkarte)</a><a href="#immigration/professions">Profession & salary</a><a href="#immigration/pr">Permanent residence</a><a href="#immigration/citizenship">Citizenship</a><a href="#immigration/alternatives">Missing documents</a><a href="#immigration/documents">Checklist</a></nav>'+fbImmigrationTool()+
'<div class="note"><b>Rule status:</b> The ordinary naturalisation residence period remains <b>5 years</b>. The former 3-year special-integration naturalisation route was abolished effective 30 October 2025. A future return to 8 years must not be presented as enacted law without an official legal change.</div>'+
'<div class="sectionhead" id="fbImmigration-stages"><h2>Understand the three stages</h2></div><div class="grid three">'+
'<div class="card"><h3>1. Temporary residence</h3><p>A residence permit or EU Blue Card allows residence for a specified purpose and under particular conditions. Its validity and employment rights depend on the title.</p></div>'+
'<div class="card"><h3>2. Permanent residence (PR)</h3><p>A Niederlassungserlaubnis is generally an indefinite settlement permit. It is <b>not</b> German citizenship and can still be affected by certain prolonged absences or departure circumstances.</p></div>'+
'<div class="card"><h3>3. German citizenship</h3><p>Naturalisation changes nationality. It normally involves a separate application, including residence, language, knowledge, livelihood and identity requirements.</p></div></div>'+
'<div class="sectionhead" id="fbImmigration-pr"><h2>Permanent residence pathways</h2></div>'+
'<div class="card" id="fbImmigration-bluecard"><h3>EU Blue Card → settlement permit</h3><p><b>27 months</b> of qualifying employment and pension contributions with German <b>A1</b>, or <b>21 months</b> with German <b>B1</b>, under §18c(2) AufenthG. Both routes also require the other statutory conditions, including secure livelihood, relevant knowledge and sufficient housing. The months are not merely months since arriving in Germany.</p>'+
'<div class="note">For both routes, confirm which employment/contribution periods count with your local Ausländerbehörde. A language certificate alone does not grant PR.</div>'+
out('Official skilled-worker settlement-permit guidance','https://www.make-it-in-germany.com/en/arriving-living/long-term/settlement-permit')+' '+out('Residence Act §18c','https://www.gesetze-im-internet.de/aufenthg_2004/__18c.html')+'</div>'+
'<div class="card" id="fbImmigration-skilled"><h3>Other skilled-worker routes</h3><p>For certain qualified workers with residence under §§18a, 18b, 18d or 18g, the regular skilled-worker route generally requires <b>3 years</b> holding a qualifying title, <b>36 months</b> of relevant pension contributions, <b>B1</b> German and other conditions. A qualifying German degree or vocational qualification can reduce applicable periods to 2 years and 24 months. Different residence groups have separate rules.</p></div>'+
'<div class="sectionhead" id="fbImmigration-citizenship"><h2>German citizenship (Einbürgerung)</h2></div>'+
'<div class="card"><h3>Standard naturalisation — generally after 5 years</h3><p>Under §10 StAG, the usual route requires <b>5 years of lawful habitual residence</b> and further conditions. These generally include a qualifying residence status, established identity and nationality, secure livelihood, <b>B1</b> German, knowledge of German civic and legal life (usually an accepted test), constitutional commitments and no disqualifying circumstances. Special statutory exceptions may apply.</p><p><b>Important:</b> You do not necessarily need to obtain a settlement permit first if you already hold another residence title qualifying under citizenship law. A Blue Card may satisfy the residence-title requirement, but the authority checks the full case.</p>'+
out('Naturalisation requirements — Federal Government','https://www.einbuergerung.de/fragebogen.php?l=en')+' '+out('Citizenship Act §10','https://www.gesetze-im-internet.de/stag/__10.html')+'</div>'+
'<div class="grid two" id="fbImmigration-language"><div class="card"><h3>Language and citizenship test</h3><p>For ordinary naturalisation, prepare B1 language evidence and an accepted citizenship or “Life in Germany” knowledge test. Specific qualifications or statutory exceptions may replace or waive evidence.</p></div>'+
'<div class="card" id="fbImmigration-fees"><h3>Fees and processing</h3><p>The standard naturalisation fee is generally <b>€255 per person</b>; reduced fees may apply for eligible minor children. Processing depends on the responsible authority and can be lengthy. Verify the authority’s current checklist before applying.</p></div></div>'+
'<div class="sectionhead" id="fbImmigration-alternatives"><h2>If a document is missing</h2></div>'+
'<div class="card"><p><b>Alternative proof is not automatic acceptance.</b> The local authority decides what evidence is required and whether alternatives meet the applicable law. Examples that may help:</p><ul>'+
'<li><b>Language:</b> accepted German school, vocational or university qualifications, BAMF course evidence or DTZ where relevant to naturalisation</li>'+
'<li><b>Civic-knowledge test:</b> “Life in Germany” or qualifying German educational certificates for naturalisation</li>'+
'<li><b>Identity:</b> expired passport, photographic ID or civil-status records may help through the official identity-verification process</li>'+
'<li><b>Residence continuity:</b> pension record, enrolment evidence, payslips or bank transactions as supporting examples</li>'+
'<li><b>Foreign degrees:</b> anabin equivalence evidence or a ZAB Statement of Comparability where applicable</li>'+
'<li><b>Income:</b> employment contract, payslips or tax assessment as appropriate to the application</li>'+
'</ul><p>Missing proof of professional licensing for regulated work is not replaced by unrelated documents. Request a written checklist from the responsible authority before applying.</p>'+
out('Official naturalisation documents and alternatives','https://www.einbuergerung.de/ablauf.php?l=en')+' '+out('Degree comparability and recognition','https://www.make-it-in-germany.com/en/visa-recognition/recognition')+'</div>'+
'<div class="sectionhead"><h2>2027 work-permit salary comparison</h2></div>'+
'<div class="card"><p><b>Standard EU Blue Card:</b> €53,100 annual gross; eligible shortage occupations, recent graduates and some qualifying IT routes: €48,108.60. <b>Experienced-worker visa:</b> €47,790 or qualifying collectively agreed conditions. A €58,410 threshold or adequate pension provision can apply to certain applicants aged over 45. The applicable route and requirements must be checked individually.</p><p><b>Citizenship:</b> no fixed profession-wide annual gross salary threshold; the relevant test is securing livelihood under applicable rules and exceptions.</p>'+
nextBlueCardGuide()+out('Official Blue Card requirements','https://www.make-it-in-germany.com/en/visa-recognition/visa-types/eu-blue-card')+' '+out('Experienced-worker visa conditions','https://www.make-it-in-germany.com/en/visa-recognition/visa-types/professionally-experienced-workers')+'</div>'+
'<div class="sectionhead" id="fbImmigration-documents"><h2>Documents to prepare</h2></div>'+
'<div class="card"><ul><li>Passport, identity evidence and current residence title</li><li>Residence history, Anmeldung and accommodation evidence if requested</li><li>Employment contract, recent payslips and livelihood evidence</li><li>Health-insurance coverage and pension contribution history (especially for PR)</li><li>German-language certificate and civic-knowledge or naturalisation test evidence as applicable</li><li>Marital-status and family documents where relevant</li><li>Local authority application form, biometric photo and any additional requested originals</li></ul><p><b>Application:</b> Contact your local Ausländerbehörde for PR and Staatsangehörigkeitsbehörde for citizenship. Requirements and document formats vary by office; this list is a preparation checklist, not a guaranteed exhaustive list.</p></div>'+
'<div class="sectionhead" id="fbImmigration-travel"><h2>Travel, family and legal changes</h2></div>'+
'<div class="card"><p><b>Travel:</b> Even a permanent settlement permit may lapse on departure for a non-temporary purpose or after certain time abroad. §51 AufenthG contains important exceptions. Ask your Ausländerbehörde before an extended stay outside Germany.</p><p><b>Family:</b> Spouse and children may qualify through different residence and naturalisation routes; do not assume one person’s PR or citizenship automatically gives everyone the same status.</p><p><b>Law changes:</b> Distinguish enacted changes from draft bills and political proposals. Check both the effective date and the current law before publishing a new threshold.</p>'+
out('Residence Act §51 — expiry and exceptions','https://www.gesetze-im-internet.de/aufenthg_2004/__51.html')+' '+out('Naturalisation process and fees','https://www.einbuergerung.de/service.php?l=en')+'</div>'+
'<div class="note">AtlasEveryday provides general educational information, not a legal eligibility decision. Exact qualifying periods, exceptions, recognition of tests and application procedures depend on your circumstances and competent authority. Verified: 11 November 2026.</div>';
}

function residency(){return title('CROSS-BORDER RESIDENCY','Residency and pension checker','Review Indian tax-year residence tests, then keep German residence, FEMA banking status and pension rights separate.')+privacyNote('temporary')+'<div id="taxResidenceRoot">'+residenceScreenHTML()+'</div>'+'<div class="card"><h3>German pension history</h3><p>A refund depends on contribution periods, nationality, residence, waiting times and legal insurance rights.</p><label class="field">Approximate contribution months<input id="pensionMonths" type="number" min="0" max="600" value="48"/></label><button id="pensionCheck" type="button" class="button secondary" style="margin-top:15px">Explore conditions</button><div class="result" id="pensionResult">Always confirm eligibility with Deutsche Rentenversicherung.</div></div>'+'<div class="note">German tax residence can depend on an available dwelling or habitual abode. Treaty residence and the scope of taxable income need separate review. <a href="#taxplan/cross">Germany–India scenario guidance →</a></div>'+'<div class="sectionhead"><h2>Guides</h2></div>'+cards(articles.filter(x=>['residency','pension'].includes(x.id)))}

const newcomerGroups=[
{id:'essentials',name:'First days — everyone',items:[
['housing','Find housing and confirm legal move-in arrangements','Compare WG, student residence, temporary accommodation and rentals. Inspect contracts, deposits, utilities and scams before paying.'],
['confirmation','Request Wohnungsgeberbestätigung','Ask the housing provider for the official landlord confirmation used for registration; a rental contract alone may not suffice.'],
['anmeldung','Register your address (Anmeldung)','Book Bürgeramt/Bürgerbüro registration. Generally within two weeks after moving in; requirements and appointment availability vary by city.'],
['bank','Open a German bank account','Compare fees, debit cards, SEPA payments, online banking and identity checks. A basic account may be available under statutory conditions.'],
['sim','Get mobile service','Compare prepaid SIM/eSIM with contracts, data volumes, roaming and cancellation terms.'],
['internet','Arrange home internet','Check broadband availability, contract length, activation, router costs, installation dates and your right to cancellation on moving. Ask whether internet is included in rent.'],
['transport','Choose local transport / Deutschlandticket','Compare local tickets, Deutschlandticket, employer Jobticket and any student semester ticket before paying twice. Deutschlandticket generally covers local/regional transport, not ICE/IC.'],
['insurance','Confirm appropriate health insurance','Health insurance is required. Coverage and options differ by employment, age, nationality, student status and family circumstances.'],
['residence','Check visa and residence-permit steps','If you require a residence title, check your entry visa, appointment deadlines, current documents and permit conditions. EU/EEA citizens follow different rules.'],
['broadcast','Check Rundfunkbeitrag (broadcasting fee)','Generally one contribution per dwelling, including shared apartments. Check whether someone in your WG already pays or you qualify for an exemption.'],
['electric','Set up electricity and utilities','Record electricity meter reading on handover; clarify gas, heating and water in the contract. Avoid duplicate provider contracts.'],
['taxid','Receive your Steuer-ID and organize documents','After registration the personal tax ID is normally sent by post. Keep Anmeldung, contracts, payslips and relevant official correspondence.'],
['budget','Plan the first three months','Allow for deposit, furnishings, transport, groceries, insurance and emergency money. Record recurring commitments.']
]},
{id:'employee',name:'Starting a job — employees',items:[
['workcontract','Check employer onboarding','Confirm start date, contract, bank details, payroll tax ID, social-insurance registration and health-insurance notification.'],
['payslip','Understand first payslip','Review gross salary, wage tax class, health/pension/long-term-care/unemployment contributions and any allowances.'],
['bluecard','Review work permit / EU Blue Card conditions','If relevant, check your job title, salary threshold, degree recognition and residence-permit application requirements.'],
['jobticket','Compare employer Jobticket and commute options','Ask HR whether discounted local transport or a Deutschlandticket is offered. Keep first-workplace and home-office dates for tax records.'],
['movejob','Keep evidence of job-related relocation','If moving from abroad for employment, record the job connection and retain travel, shipment, removal, housing-related and employer reimbursement records; tax treatment requires review.'],
['worktax','Prepare first-year tax return evidence','Review arrival-year income, German work expenses, potentially foreign earnings and the correct tax residency analysis.']
]},
{id:'student',name:'Studying in Germany — students',items:[
['enroll','Complete university enrolment (Immatrikulation)','Submit required documents, pay semester contribution and obtain your student ID and enrollment certificate.'],
['studenthealth','Arrange eligible student health insurance','Check whether you qualify for statutory student rates or need another approved form of coverage. A short travel policy may be insufficient.'],
['blocked','Activate blocked account / financing','Where required by your visa, arrange the blocked-account monthly releases to your German bank account or provide accepted alternative funding proof.'],
['semesterticket','Check Deutschlandsemesterticket before buying D-ticket','Some universities include a subsidized regional/nationwide ticket in their semester contribution; coverage and availability vary by university.'],
['studentpermit','Residence permit for studying','Prepare enrollment, passport, funding evidence, valid insurance and any local appointment requirements before permit expiry.'],
['uniaccess','Set up university essentials','Student portal, email, library, campus Wi-Fi, student union, academic calendar and course registration.'],
['studentwork','Learn student work and tax rules','Check residence-permit employment limits, contracts, mini-jobs and whether an income-tax return could be useful.'],
['studenthousing','Understand WG and student-housing contracts','Check deposit, sublease permission, cleaning duties, shared bills, internet, notice periods and broadcasting-fee sharing.']
]},
{id:'family',name:'Moving with partner or children',items:[
['familypermit','Check family members’ residence status','Each non-EU family member may need individual visa or residence-permit steps and evidence.'],
['familyinsurance','Review family health-insurance arrangements','Check eligibility for family coverage or separate insurance; do not assume your partner or children are automatically covered.'],
['childcare','Investigate Kita, schools and registration','Ask your local city about daycare applications, school enrollment, language support and waiting lists.'],
['familybenefits','Review Kindergeld and relevant benefits','Benefits depend on personal and residence circumstances, and may have cross-border conditions.'],
['familytax','Review family tax options','Tax class, marriage registration and joint filing can affect payroll and annual tax calculations; verify current rules.']
]},
{id:'jobseeker',name:'Job seeker / Opportunity Card',items:[
['js_status','Check job-search residence conditions','Check visa validity, permitted work or trial jobs, and transition requirements after an offer.'],
['js_money','Confirm living funds and insurance','Plan job-search costs and suitable health cover.'],
['js_activate','Activate your monthly payment','Ask the blocked account provider which ID and receiving account it needs. Keep enough accessible money for the deposit and first bills.'],
['js_switch','Confirm your insurance changeover','Ask payroll and the new insurer for the coverage start date before ending your current policy.'],
['js_apply','Prepare applications and qualifications','Review German CV expectations, recognition and employer requirements.']
]},
{id:'spouse',name:'Spouse / family reunification',items:[
['sp_residence','Check family residence status','Review your own permit, family documents and conditions for employment.'],
['sp_insurance','Arrange health insurance','Check family-insurance eligibility or separate cover.'],
['sp_language','Explore German and integration courses','Check local courses and any individual participation requirements.']
]},
{id:'ausbildung',name:'Vocational training / Ausbildung',items:[
['az_contract','Check training contract and residence title','Confirm workplace, start date, training permission and insurance.'],
['az_school','Organise vocational school','Arrange Berufsschule attendance, travel and materials.'],
['az_budget','Plan monthly trainee budget','Include training income, housing and transportation.']
]},
{id:'researcher',name:'Researcher / PhD candidate',items:[
['phd_status','Clarify researcher, employee or student status','A scholarship, employment contract or student enrolment can lead to different requirements.'],
['phd_onboard','Complete institute onboarding','Check hosting arrangements, university access and start dates.'],
['phd_cover','Review funding and insurance','Verify scholarship or payroll arrangements and health coverage.']
]},
{id:'entrepreneur',name:'Self-employed / entrepreneur',items:[
['se_permission','Check permission for self-employment','Your nationality and residence title may affect which business activities are allowed.'],
['se_register','Check trade and tax registration','Determine whether Gewerbe, freelance tax registration or a professional chamber applies.'],
['se_cover','Plan insurance, invoicing and records','Review health insurance, liability insurance if relevant, VAT and bookkeeping.']
]},
{id:'eu',name:'EU / EEA citizen',items:[
['eu_rights','Review EU/EEA freedom-of-movement rules','Most EU/EEA citizens follow different residence rules than third-country nationals.'],
['eu_tax','Arrange tax and employment registrations','Set up payroll, health coverage and social insurance where applicable.'],
['eu_family','Check family-member documentation','Non-EU family members may need separate documents.']
]},
{id:'other',name:'Other / not sure yet',items:[
['ot_route','Find the correct residence pathway','Consult official immigration guidance for your specific purpose.'],
['ot_office','Check the competent authority and deadlines','Confirm local appointments and documents.']
]}
];
const newcomerOptions=[['employee','Employee / skilled professional'],['student','University student'],['jobseeker','Job seeker / Opportunity Card'],['spouse','Spouse / family reunification'],['ausbildung','Vocational training (Ausbildung)'],['researcher','Researcher / PhD candidate'],['entrepreneur','Self-employed / entrepreneur'],['eu','EU / EEA citizen'],['other','Other / not sure yet']];
const newcomerPhases=[['before','Before arrival'],['week','First 7 days'],['month','First 30 days'],['quarter','First 90 days'],['later','Later / when applicable']];
const newcomerPhaseIds={
before:['housing','bank','insurance','residence','budget','workcontract','bluecard','movejob','enroll','studenthealth','blocked','studentpermit','studenthousing','js_status','js_money','js_apply','sp_residence','sp_insurance','az_contract','phd_status','phd_onboard','phd_cover','se_permission','se_cover','eu_rights','ot_route'],
week:['js_activate','confirmation','anmeldung','sim','transport','electric','semesterticket','uniaccess','az_school','ot_office'],
month:['js_switch','internet','broadcast','taxid','payslip','jobticket','studentwork','sp_language','az_budget','se_register','eu_tax','eu_family','familypermit','familyinsurance','childcare'],
quarter:['worktax','familybenefits','familytax']
};
function newcomerPhaseFor(id){for(const [phase,ids] of Object.entries(newcomerPhaseIds)){if(ids.includes(id))return phase;}return 'later';}
const returnIndiaGroups=[
{id:'prepare',name:'Before leaving Germany — 2 to 3 months',items:[
['decision','Confirm whether your return is permanent or temporary','Taxes, insurance, bank arrangements and German residence permits depend on whether you keep a home or employment in Germany.'],
['employment','Plan employment resignation or transfer','Check notice period, unused vacation, bonus, employer benefits, payroll records, reference letter (Arbeitszeugnis) and final payslip.'],
['housing','Give notice on your German rental agreement','Check contractual and statutory notice periods. Arrange final inspection, handover report, deposit return and landlord communication.'],
['utilities','End or transfer electricity and gas contracts','Notify providers of the actual move-out; capture dated meter photos, readings and final invoices.'],
['internet','Review internet and mobile contracts','Check cancellation options when moving abroad, SIM number retention, router return, roaming and two-factor authentication dependencies.'],
['transport','Cancel Deutschlandticket or local subscriptions','Follow the provider’s cancellation deadline. Also review BahnCard, Jobticket and bike/car subscriptions.'],
['insurance','Inform health and other insurers','Ask TK/AOK/other insurer about the requirements and effective termination when moving abroad; check private insurance, personal liability and car coverage individually.'],
['broadcast','Notify Rundfunkbeitrag of departure','Use the official deregistration process when leaving the dwelling; retain confirmation and proof of moving abroad.'],
['bank','Plan German bank account and SEPA access','Consider retaining access for final salary, deposits and refunds; verify provider residency rules, fees and address change. Avoid closing too early.'],
['documents','Collect digital and physical paperwork','Save German employment contracts, yearly Lohnsteuerbescheinigungen, payslips, insurance and pension history, residence permits, rental handover and education records.'],
['shipping','Check shipping and customs paperwork','Inventory belongings, use insured movers, check Indian transfer-of-residence concessions and restricted goods, and plan transport of valuables and medicines.'],
['mail','Arrange a reliable postal/contact address','Update important senders and consider forwarding arrangements for final notices and German tax correspondence.']
]},
{id:'departure',name:'Final weeks and departure',items:[
['abmeldung','Complete Abmeldung if leaving Germany without a new German home','Under §17 Bundesmeldegesetz, deregister within two weeks after moving out; earliest one week before. Obtain and keep the Abmeldebestätigung.'],
['handover','Document apartment and vehicle handover','Photograph meter readings, check keys, handover condition and outstanding claims; arrange sale/export of car or bicycle where applicable.'],
['lastsalary','Collect employment exit documents','Request final payroll, annual wage tax certificate, employment reference and relevant social-insurance records.'],
['residencetitle','Check how departure affects German residence status','Residence permits and permanent residence can lapse after particular periods abroad or when departing for a non-temporary reason. Seek Ausländerbehörde advice before relying on a return entitlement.'],
['flight','Check passports, entry rights, banking and travel cover','Check transit visas if relevant, baggage allowances, airline restrictions and adequate health cover for travel and arrival.']
]},
{id:'after',name:'After arriving in India',items:[
['indiabank','Inform Indian banks of changed residency','Ask for NRE/NRO redesignation to appropriate resident accounts when status changes, and assess whether RFC accounts are relevant. Do not assume accounts convert automatically.'],
['indiatax','Determine Indian income-tax residence and RNOR position','Review the applicable Indian financial-year day counts, previous years, RNOR rules and treaty questions with an adviser if necessary.'],
['germantax','Prepare any German final or later tax filings','Review the departure year, foreign-source income, residency period and outstanding tax assessments/refunds. Keep a reliable contact address.'],
['investments','Review investments, broker accounts and foreign assets','German brokers, Indian demat/mutual-fund providers and banks may restrict services after residency changes; check asset and tax reporting.'],
['pension','Review German pension entitlements and records','Download the Versicherungsverlauf and obtain a Deutsche Rentenversicherung assessment; contributions are not automatically refundable on leaving.'],
['healthindia','Set up health insurance and routine services in India','Review health coverage, local banking, Indian mobile/OTP, utilities, address and employer onboarding if applicable.'],
['foreignassets','Check foreign asset and currency reporting','Review Indian foreign-asset disclosures, repatriation records and permissible overseas holdings with the tax-year-specific rules.'],
['security','Keep German accounts secure during transition','Update banking authentication, trusted devices, postal address, password recovery and emergency contact methods.']
]},
{id:'employee',name:'Extra tasks — employed or Blue Card / PR holder',items:[
['employergoodbye','Review employer relocation benefits and tax-free reimbursements','Keep employer-paid flight, shipment or relocation documents separate from amounts you paid personally.'],
['drvstatus','Ask DRV about pension rights instead of assuming a refund','Nationality, Germany–India social security agreement and eligibility can affect rights. Check with DRV before any application.'],
['prstatus','Clarify Blue Card / permanent residence travel implications','Check with Ausländerbehörde whether your title persists after leaving, including any special legal provisions and permitted absences.']
]},
{id:'student',name:'Extra tasks — returning after studies',items:[
['university','Complete university deregistration (Exmatrikulation)','Check certificate, semester fees, transcripts, diploma and library returns.'],
['studentinsurance','Close student insurance and housing arrangements','Check coverage expiry, student residence deposit, semester ticket and blocked account release rules.'],
['studentloans','Organize education financing and bank account history','Keep scholarship, blocked account, loans, student work payslips and any study-related tax records.']
]}];
const returnIndiaSources=[
['Federal Registration Act §17 — Abmeldung','https://www.gesetze-im-internet.de/bmg/__17.html'],
['German Pension Insurance','https://www.deutsche-rentenversicherung.de/'],
['Reserve Bank of India — bank accounts for NRIs and returning residents','https://www.rbi.org.in/commonman/English/Scripts/FAQs.aspx?Id=3'],
['German Income Tax Act','https://www.gesetze-im-internet.de/estg/'],
['Indian Income Tax Department','https://www.incometax.gov.in/'],
['German residence law §51 — expiry of residence titles','https://www.gesetze-im-internet.de/aufenthg_2004/__51.html'],
['German broadcasting contribution service','https://www.rundfunkbeitrag.de/']
];
function returnIndiaJourney(){
const audience=state.returnAudience||'employee';
const groups=returnIndiaGroups.filter(x=>['prepare','departure','after',audience].includes(x.id));
const count=groups.reduce((sum,g)=>sum+g.items.length,0);
const done=groups.reduce((sum,g)=>sum+g.items.filter(t=>state['return:'+t[0]]).length,0);
return title('LIFE JOURNEY / RELOCATION','Moving back to India','A practical checklist for winding down life in Germany and restarting in India. Review requirements based on your residency, employment and financial situation.')+
'<div class="card"><label class="field">I am returning as<select id="returnAudience"><option value="employee" '+(audience==='employee'?'selected':'')+'>Employee / Blue Card or permanent residence holder</option><option value="student" '+(audience==='student'?'selected':'')+'>Student or recent graduate</option></select></label><div class="row" style="justify-content:flex-start;gap:10px;margin-top:15px"><span class="pill">'+done+' of '+count+' completed</span><span class="muted">Progress stays in this browser</span></div></div>'+privacyNote('saved')+
groups.map(group=>'<div class="sectionhead"><h2>'+escapeHTML(group.name)+'</h2><span class="pill">'+group.items.filter(t=>state['return:'+t[0]]).length+' / '+group.items.length+'</span></div><div class="card fb-journey-card">'+fbSteps(group.items,'return',fbReturnIcons)+'</div>').join('')+
'<div class="sectionhead"><h2>Key details people often miss</h2></div><div class="grid two">'+
'<div class="card"><h3>Leaving Germany does not erase tax obligations</h3><p>During the departure year you may need to review German tax residence, German employment income, foreign income, assessment notices and possible refunds. Keep German bank and postal access until your final refunds and bills are resolved.</p><a href="#tax" class="button secondary">Open tax workspace →</a></div>'+
'<div class="card"><h3>NRE / NRO accounts and currency</h3><p>Returning to India for a lasting stay can require redesignating NRE/NRO accounts under RBI rules. Depending on eligibility, an RFC account can help hold certain foreign-currency assets. Review Indian tax residence separately from FEMA residence.</p><a href="#guide/accounts" class="button secondary">Read bank account guide →</a></div>'+
'<div class="card"><h3>German pension and insurance</h3><p>Keep your German pension history even if you move permanently. There is no automatic refund of all contributions; rights and refund rules depend on the individual and applicable agreements.</p><a href="#guide/pension" class="button secondary">Read pension guide →</a></div>'+
'<div class="card"><h3>Abmeldung and immigration status</h3><p>Abmeldung of a German dwelling is required when moving abroad without another domestic dwelling. German residence permits can have separate expiry rules, which Abmeldung does not determine on its own.</p><a href="https://www.gesetze-im-internet.de/bmg/__17.html" target="_blank" rel="noopener noreferrer" class="biglink">Registration law §17 ↗</a></div></div>'+
moneyEvidencePanel('departure',state.moneyEvidence)+
'<div class="sectionhead"><h2>Official resources</h2></div><div class="card">'+returnIndiaSources.map(([label,url])=>'<div class="listrow"><span>'+escapeHTML(label)+'</span><a href="'+escapeHTML(url)+'" class="biglink" target="_blank" rel="noopener noreferrer">Official link ↗</a></div>').join('')+'</div>'+
'<div class="note">Checklist items are planning prompts, not legal determinations. Requirements and cancellation terms vary by provider, tax year, citizenship and immigration status. Verify important decisions before your actual departure.</div>';
}

const legacyJourneyData=[['support','Supporting family abroad',['Identify support versus gift.','Check recipient income and evidence.','Keep bank records and verify the relevant tax rules.','Prepare the tax-return evidence pack.']],['return','Moving back abroad',['Check German tax residence and final filing.','Review pension rights with DRV.','Plan bank, insurance and contract changes.','Check Indian residency transition and account updates.']],['invest','Starting to invest',['Set an emergency fund and debt priorities.','Define goal and time horizon.','Understand ETF costs and risk.','Review Germany–India tax reporting if applicable.']]];
const newcomerLinks=[
['Make it in Germany — working and living','https://www.make-it-in-germany.com/en/'],
['DAAD — getting started as a student','https://www.daad.de/ziel-deutschland/pages/en/ankommen.html'],
['Deutschlandticket — official information','https://www.bundesregierung.de/breg-de/service/fragen-und-anworten/deutschlandticket-2134074'],
['Rundfunkbeitrag — student and WG information','https://www.rundfunkbeitrag.de/buergerinnen-und-buerger/informationen/informationen-fuer-studierende'],
['Federal tax administration — moving expenses guidance','https://esth.bundesfinanzministerium.de/lsth/2026/A-Einkommensteuergesetz/II-Einkommen-2-24b/4-Ueberschuss-d-Einnahmen-ueber-die-Werbungsk-8-9a/Paragraf-9/r-9-9.html']
];
function newcomerJourney(){
 const audience=newcomerOptions.some(x=>x[0]===state.newcomerAudience)?state.newcomerAudience:'employee';
 const companions=['alone','partner','children'].includes(state.newcomerCompanions)?state.newcomerCompanions:'alone';
 const familyTasks=companions==='alone'?[]:newcomerGroups.find(g=>g.id==='family').items.filter(x=>companions==='children'||!['childcare','familybenefits'].includes(x[0]));
 const enabled=[...newcomerGroups.filter(g=>g.id==='essentials'||g.id===audience),...(familyTasks.length?[{id:'family',name:'Family arrangements',items:familyTasks}]:[])];
 const allTasks=enabled.flatMap(g=>g.items);
 const count=allTasks.length;
 const done=allTasks.filter(x=>state['newcomer:'+x[0]]).length;
 return title('LIFE JOURNEY / FIRST 90 DAYS','Just arrived in Germany','Choose who’s moving to personalise your first 90 days.')+
 '<div class="card"><div class="grid two"><label class="field">I am arriving as<select id="newcomerAudience">'+newcomerOptions.map(([id,label])=>'<option value="'+id+'" '+(audience===id?'selected':'')+'>'+escapeHTML(label)+'</option>').join('')+'</select></label>'+
 '<label class="field">Who is moving with me?<select id="newcomerCompanions">'+[['alone','Just me'],['partner','With my partner'],['children','With children / family']].map(([id,label])=>'<option value="'+id+'" '+(companions===id?'selected':'')+'>'+label+'</option>').join('')+'</select></label></div>'+
 (audience==='jobseeker'?'<p><a class="biglink" href="guides/opportunity-card/">Read the Opportunity Card guide for jobseekers →</a></p><p>Plan with the amount available each month. Include rent, insurance, transport and interview travel. Keep one-off costs such as a deposit separate. <a class="biglink" href="#budget">Plan my job-search budget →</a></p>':'')+
 '<p class="muted" style="font-size:13px">The phases below are suggested planning windows, not guaranteed legal deadlines. Check your specific residence title and local authority guidance.</p>'+
 '<div class="row" style="justify-content:flex-start;gap:10px;margin-top:15px"><span class="pill">'+done+' of '+count+' completed</span><span class="muted">Saved in this browser only</span></div></div>'+privacyNote('saved')+
 localServices()+
 '<p><a class="biglink" href="#guide/housing">Rent your first flat or WG room →</a></p><p><a class="biglink" href="#guide/driving-licence">Using or exchanging a foreign driving licence →</a></p>'+
"<p><a class=\"biglink\" href=\"#language\">Find German courses and exam centres near you →</a></p>"+
"<div class=\"card\"><h3>Find second-hand essentials nearby</h3><p>On <a href=\"https://www.kleinanzeigen.de/\">Kleinanzeigen</a>, search for <i>Schreibtisch</i> (desk), <i>Esstisch</i> (dining table) or <i>Fahrrad</i> (bicycle). Enter your city or postcode and choose a <a href=\"https://hilfe.kleinanzeigen.de/hc/de/articles/17105421380764-Wie-funktioniert-die-Umkreissuche\">search radius</a> you can travel for pickup.</p><p><i>Zu verschenken</i> means free. <i>Nur Abholung</i> means pickup only. To ask about pickup: <span lang=\"de\">„Ist der Artikel noch da? Wann könnte ich ihn abholen?“</span></p></div>"+
 guideFlow('registration')+newcomerPhases.map(([phase,label])=>{const items=allTasks.filter(x=>newcomerPhaseFor(x[0])===phase);if(!items.length)return '';return '<div class="sectionhead"><h2>'+label+'</h2><span class="pill">'+items.filter(x=>state['newcomer:'+x[0]]).length+' / '+items.length+'</span></div><div class="card fb-journey-card">'+fbSteps(items,'newcomer',fbNewcomerIcons)+'</div>';}).join('')+
 '<div class="sectionhead"><h2>Can moving to Germany from abroad reduce tax?</h2></div>'+
 '<div class="card guidebody"><p><b>Possibly, for a job-related move.</b> German 2026 income-tax guidance (LStR R 9.9) recognizes qualifying employee relocation expenses when a move is professionally motivated, including certain moves from abroad to Germany. The German rules draw on the Bundesumzugskostengesetz and Auslandsumzugskostenverordnung. This is not an automatic refund, and the applicable allowances and actual costs need careful review.</p>'+
 '<p><b>What to document:</b> offer/contract and starting date; flight and transport costs; moving company, luggage and shipment invoices; eligible travel and housing-related costs; relevant exchange rates; and each employer reimbursement. Personal shopping, furniture purchases and unrelated private expenses are not automatically eligible.</p>'+
 '<p><b>Important:</b> Employer tax-free reimbursement generally reduces the amounts you can claim. An international student moving primarily to study does not automatically qualify for this employment-expense treatment; education-related tax treatment is a separate issue.</p>'+
 '<a href="#doublehousehold" class="button secondary">Review relocation and double-household costs →</a> <a href="#tax" class="biglink">Expense records →</a></div>'+
 '<div class="sectionhead"><h2>Official starting points</h2></div><div class="card">'+newcomerLinks.map(([label,url])=>'<div class="listrow"><span>'+escapeHTML(label)+'</span><a class="biglink" target="_blank" rel="noopener noreferrer" href="'+escapeHTML(url)+'">Open ↗</a></div>').join('')+'</div>'+
 '<div class="sectionhead"><h2>Related AtlasEveryday guides</h2></div>'+cards(articles.filter(x=>['newcomer','salary','commute','accounts'].includes(x.id)));
}
function journeys(){
return title('GUIDED PATHS','Choose a life moment','Get a clear step-by-step plan for arriving in Germany, supporting family abroad and moving back.')+privacyNote('saved')+
'<div class="fb-feature-grid"><a class="card link fb-feature-card" href="#journey/newcomer"><span class="fb-card-symbol">'+fbIcon('suitcase')+'</span><h3>Just arrived in Germany</h3><p>Set up housing, registration, banking, internet and more with a simple checklist.</p><span class="arrow">Start arrival guide '+fbIcon('arrow','fb-arrow')+'</span></a>'+
legacyJourneyData.map(([id,label,steps])=>'<a class="card link fb-feature-card" href="#journey/'+id+'"><span class="fb-card-symbol">'+fbIcon(id==='return'?'plane':id==='support'?'family':'chart')+'</span><h3>'+escapeHTML(label)+'</h3><p>'+(id==='return'?'Detailed departure stages for employees and students.':steps.length+' practical steps to help you plan and track progress.')+'</p><span class="arrow">Open journey '+fbIcon('arrow','fb-arrow')+'</span></a>').join('')+'</div>';
}
function journey(id){
if(id==='newcomer')return newcomerJourney();
if(id==='return')return returnIndiaJourney();
const data=legacyJourneyData.find(item=>item[0]===id);
if(!data)return journeys();
const [_,label,steps]=data;
return title('LIFE JOURNEY',label,'Follow the steps at your own pace. The checklist is general guidance.')+privacyNote('saved')+
'<div class="card fb-journey-card"><div class="fb-steps">'+steps.map((step,i)=>'<label class="fb-step"><input type="checkbox" data-journey="'+id+':'+i+'" '+(state['j:'+id+':'+i]?'checked':'')+'/><span class="fb-step-icon">'+fbIcon(id==='support'?'family':'checklist')+'</span><span class="fb-step-copy"><b>'+escapeHTML(step)+'</b></span></label>').join('')+'</div></div>'+
'<div class="sectionhead"><h2>Continue researching</h2></div>'+cards(articles.filter(item=>id==='support'?['support','gift'].includes(item.id):['etf','salary'].includes(item.id)));
}

function feedback(correction=false){
const ready=Boolean(feedbackEndpoint&&turnstileSiteKey);
return (correction ? title('ATLASEVERYDAY NEWS','Report a correction','Include the article title or link, the detail that looks wrong and a source we can check.') :
 title('BUILD ATLASEVERYDAY TOGETHER','Share private feedback','Report a bug, suggest a guide or request an improvement without a GitHub account.'))+
(!ready?'<div class="note"><b>Feedback submissions are temporarily unavailable.</b> The secure submission service has not been configured in this version. No message can be sent from this page yet.</div>':'')+
'<div class="split"><div class="card"><h3>'+(correction?'Tell us what needs correcting':'Send your suggestion')+'</h3><p>Please avoid names, addresses, account numbers, tax IDs or confidential documents.</p>'+
'<form id="feedbackForm" class="formgrid">'+
'<label class="field">Type<select name="kind"><option>Missing guide</option><option>Feature request</option><option'+(correction?' selected':'')+'>Incorrect or unclear information</option><option>Bug / technical issue</option></select></label>'+
'<label class="field">Area<select name="area"><option>German tax</option><option>Germany–India</option><option value="Other">Other cross-border guides</option><option>Investments and savings</option><option>Personal finances</option><option>Family and life events</option><option>Forms and documents</option><option'+(correction?' selected':'')+'>Other</option></select></label>'+
'<label class="field" style="grid-column:1/-1">Short title<input name="title" maxlength="100" minlength="4" required placeholder="'+(correction?'Article title':'What should we improve?')+'"></label>'+
'<label class="field" style="grid-column:1/-1">Details<textarea name="details" maxlength="1800" minlength="10" required placeholder="'+(correction?'Which detail needs correcting?':'What happened, or what would you like to see?')+'"></textarea></label>'+
'<label class="field" style="grid-column:1/-1">'+(correction?'Source link':'Why would it help?')+' (optional)<textarea name="benefit" maxlength="800"></textarea></label>'+
'<label style="display:none" aria-hidden="true">Leave this blank<input name="_honey" tabindex="-1" autocomplete="off"></label>'+
'<label style="grid-column:1/-1;display:flex;align-items:flex-start;gap:9px;font-size:13px"><input type="checkbox" name="privacyConsent" required style="margin-top:4px"><span>I agree to send my feedback to Cloudflare for validation and storage as a private GitHub Issue accessible to the AtlasEveryday team. <a href="#privacy">Read privacy information</a>.</span></label>'+
(ready?'<div id="feedbackTurnstile" style="grid-column:1/-1"></div>':'')+
'<div style="grid-column:1/-1"><button type="submit" id="submitFeedback" class="button" '+(ready?'':'disabled')+'>Send feedback</button><p class="muted" style="font-size:12px;margin-top:10px">'+(ready?'Complete the spam check, then send. No GitHub account is required.':'The form will open after secure storage and anti-spam protection are configured.')+'</p></div>'+
'</form><div class="result" id="feedbackResult" role="status" aria-live="polite">'+(ready?'Nothing is sent until you click Send feedback.':'Feedback submission is not active yet; please do not enter sensitive information.')+'</div></div>'+
'<div class="card"><h3>What happens next?</h3><p>'+(correction?'We check the article against its sources and update it if the facts need correcting.':'We group similar requests and review which changes would help readers.')+'</p><a class="biglink" href="/sources-and-updates/">Sources &amp; editorial policy</a></div></div>';
}
let feedbackWidgetId=null;
function setupFeedbackWidget(){
 if(!feedbackEndpoint||!turnstileSiteKey)return;
 const el=document.getElementById('feedbackTurnstile');
 if(!el)return;
 feedbackWidgetId=null;
 function mount(){
  const target=document.getElementById('feedbackTurnstile');
  if(!target||!window.turnstile||feedbackWidgetId!==null)return;
  feedbackWidgetId=window.turnstile.render(target,{sitekey:turnstileSiteKey,theme:'auto'});
 }
 if(window.turnstile){mount();return}
 if(!document.getElementById('feedbackTurnstileScript')){
  const script=document.createElement('script');
  script.id='feedbackTurnstileScript';
  script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
  script.async=true;script.defer=true;script.onload=mount;
  document.head.appendChild(script);
 }else{
  const script=document.getElementById('feedbackTurnstileScript');
  script.addEventListener('load',mount,{once:true});
 }
}

function ask(){return title('QUESTIONS & INSIGHTS','Ask better questions','Search published guides, or save a question locally for later research. This page searches guides locally. Use Ask Atlas on any page for an AI conversation.')+privacyNote('optional')+'<div class="split"><div class="card"><h3>Find guidance</h3><form id="questionForm"><label class="field">Your question<textarea name="question" maxlength="1000" required placeholder="Can I deduct the money I send to my parents abroad?"></textarea></label><label class="field" style="margin:12px 0"><input type="checkbox" name="store" '+(state.consent?'checked':'')+'/> Also save this question to my local history</label><button class="button">Find matching guides</button></form><div id="questionResult" class="result">Enter a question to match related educational guides.</div></div><div class="card"><h3>Local question history</h3><p>Opt-in only. Questions remain on this device unless you explicitly export them.</p><div id="questionHistory">'+questionHistoryHTML(state.questions)+'</div></div></div>'}
function sources(){
  return title('TRANSPARENCY','Sources and editorial policy','How we review news, handle corrections and choose sources for our guides.')+
  editorialPolicy()+
  '<div class="card guidebody"><h2>Latest updates · 21 December 2026</h2><ul>'+
  '<li><a class="biglink" href="guides/germany-2027/">Germany in 2027</a> · New salary thresholds, deadlines and proposed changes to family benefits.</li>'+
  '<li><a class="biglink" href="guides/health-insurance-rates/">Compare health insurers</a> · Check January rates against your own notice.</li>'+
  '<li><a class="biglink" href="news/">News and archive</a> · Filter updates by year, topic and status.</li></ul>'+
  '<p>We cover residence, citizenship, work, tax, housing, transport, family life and cross-border issues. Check the publication and verification dates on each story.</p></div>'+
  '<div class="sectionhead"><h2>Primary source directory</h2></div>'+
  '<div class="card source-links">'+sourceLinks.map(([name,url])=>'<div class="listrow"><div><b>'+escapeHTML(name)+'</b><div class="muted">'+escapeHTML(new URL(url).host)+'</div></div><a class="button secondary" href="'+url+'" target="_blank" rel="noopener noreferrer">Open source ↗</a></div>').join('')+'</div>'+
  '<div class="sectionhead"><h2>Maintenance policy</h2></div><div class="card"><p>Each guide or calculation applies to the years and situations stated on its page. Check the official publication for the period and circumstances that apply to you.</p></div>';
}

function privacyNote(kind='temporary'){
const config={
temporary:['Processed in this browser','Local lookups stay out of your question history. Leave out personal identifiers.'],
saved:['Saved only in this browser','Anyone using this browser profile may see your entries.'],
optional:['Optional local question history','Your question is searched in your browser. It is saved in local history only if you select the checkbox. AtlasEveryday does not centrally collect these questions.'],
public:['Public GitHub feedback','Public GitHub Issues may expose submissions; avoid sharing private information.'],
localupload:['Local backup import','Your selected JSON backup is read in this browser and replaces local AtlasEveryday data only after your confirmation. The file is not uploaded to AtlasEveryday.']
};
const p=config[kind]||config.temporary;
return '<p class="privacy-inline" role="note"><b>'+escapeHTML(p[0])+'.</b> '+escapeHTML(p[1])+' <a href="/privacy/">Privacy details</a></p>';
}
function privacyPage(){
return title('YOUR PRIVACY','How AtlasEveryday handles information','What stays in your browser and what is shared when you use online features.')+
'<div class="note">You can browse guides and search on your device. Submitting an AI question, sharing your location or sending feedback uses separate online services. GitHub Pages delivers the site and the Cloudflare Web Analytics beacon loads when you visit. <a href="impressum.html">Website operator and privacy contact (Impressum)</a>.</div>'+
'<div class="grid two">'+
'<div class="card"><h2>Who controls your data?</h2><p>Nikunj Selani operates AtlasEveryday and decides how the site uses personal data. The <a href="impressum.html">Impressum</a> lists his postal address. For a question, objection or rights request, email <a href="mailto:atlas.everyday2026@gmail.com">atlas.everyday2026@gmail.com</a>. Google processes the sender address, message and any attachments to deliver email to this Gmail inbox. Include only what is needed to answer your request.</p></div>'+
'<div class="card"><h2>Why we process personal data</h2><p>Delivering the website and protecting it against abuse serve our legitimate interests in operating a reliable service (GDPR Article 6(1)(f)). Handling statutory data-rights requests serves a legal obligation (Article 6(1)(c)). Optional topic statistics and the separate precise-location trial are choices you can withdraw (Article 6(1)(a)). You can browse without enabling either.</p><p>Regional audience counts and the website traffic beacon are described below. Declining device location can still generate a network-area count. Browser permission for precise location does not express consent to those separate statistics.</p></div>'+

'<div class="card"><h2>Information saved on your device</h2><p>Budget amounts, recorded tax-expense candidates, private receipt references, checklist selections, saved insights and questions you explicitly choose to record use your browser’s localStorage. Tax preparation answers, check results, work-expense/parent-support/household-service/relocation worksheets and tariff illustrations are saved only when you choose their save buttons. Saved worksheets include self-reported dates, amounts and private references; they are included in local backup and adviser TXT/print exports, without automatically adding an expense. Property-purchase inputs and up to three property comparisons are saved only on request and included in the general JSON backup; property TXT/CSV plans are downloaded separately. Investment planner inputs and up to three comparisons are also saved only when you choose Save inputs or Add to comparison; they are included in your local JSON backup. These records stay on the device until you clear site data or remove them in the app.</p><p>Browser storage is not an encrypted vault: other people using the same browser profile may see these entries. Avoid storing bank credentials, tax identifiers or highly sensitive documents.</p></div>'+
'<div class="card"><h2>How location is used</h2><p>On the first visit each local calendar day, AtlasEveryday requests device location. Your browser decides whether to show a prompt or apply a saved permission. We remember the check date in this browser so revisiting the site the same day skips the automatic request. You can retry in My location &amp; guidance or reset your choice in Privacy &amp; backup. The site uses the coordinates on your device to look up your German state. If it finds one, it saves the country and state in this browser. Declining this automatic check lets you continue browsing.</p><p>On the location page, choosing <b>Share my location</b> and granting permission sends coordinates, accuracy, your selected country and state, and a random browser identifier to a dedicated Cloudflare Worker. It records the time and approximate network city, region and country in a private D1 database. The identifier limits precise records to one per browser in 24 hours.</p><p>If your browser denies location, or you return with a remembered denial and no saved location, the site may count the approximate network city, region and country at most once per tab per local calendar day. Saving a manual selection also counts the chosen country and state alongside the approximate network area. These daily counts omit coordinates, browser identifiers and IP addresses. The network area may be inaccurate.</p><p>The location service sets a 14-day expiry and schedules daily cleanup. To request earlier deletion of precise records, use Clear data in the same browser before deleting its site storage. This action also clears your saved local entries. <a href="#settings">Privacy &amp; backup</a></p></div>'+
'<div class="card"><h2>Search, AI and salary calculations</h2><p>Guide searches, letter scanning and German reply templates run in your browser. If you choose an AI explanation, the full text you provide is sent in sections to Cloudflare Workers AI. Remove private details first. Submitting a question to the AI assistant sends the question, selected language and situation, guide topic and up to four previous messages to Cloudflare Workers AI to generate a reply. Reloading clears the on-screen chat. The Worker does not write conversations to D1. Cloudflare may process inference requests and technical logs. Please leave personal details out of questions.</p><p>The tax-class comparison may download payroll code from jsDelivr. The provider receives connection information such as your IP address. Your salary inputs stay in the browser.</p></div>'+
'<div class="card"><h2>Optional topic-level insights</h2><p>AtlasEveryday offers an off-by-default, optional feature for aggregate topic statistics. If you explicitly enable it in Privacy &amp; backup, the browser sends only a predefined source (homepage search, library search or AI question), broad category (for example immigration or salary), and result (matched/unmatched or success/error) to the separate Cloudflare Insights Worker. It does not send the search wording, AI questions, AI responses, histories, financial amounts, location, or a visitor identifier. Technical connection metadata, including an IP address, is necessarily processed by Cloudflare for delivery and abuse protection, but is not saved in the Insights D1 table. The service is configured to retain the most recent 30 UTC dates and run cleanup daily. You can turn the option off to stop future reports. Individual deletion of previously aggregated counts is impossible without visitor identifiers. Counts represent only visitors who opt in and may include automated or repeated events.</p><a class="biglink" href="#settings">Manage optional topic statistics →</a></div>'+'<div class="card"><h2>Website traffic and performance</h2><p>AtlasEveryday loads the Cloudflare Web Analytics beacon from static.cloudflareinsights.com. Cloudflare provides aggregated statistics about visits, page views, approximate countries, device types, referrers and performance. No advertising analytics or cross-site identifiers are intentionally added by AtlasEveryday. Cloudflare says this service does not require cookies or track individual visitors across different websites.</p><p>Technical request data (including connection information such as IP address) is processed by Cloudflare to deliver and protect the service, even though it does not provide AtlasEveryday with your exact address or an individual visitor profile. AtlasEveryday’s financial inputs and local saved records are not sent to Cloudflare Web Analytics. We do not attempt to identify individual visitors. Due to AtlasEveryday’s hash-based navigation, analytics for individual internal sections may be incomplete; visit counts are not a precise census of people.</p><p>Source: <a class="biglink" href="https://developers.cloudflare.com/web-analytics/about/" target="_blank" rel="noopener noreferrer">Cloudflare Web Analytics information ↗</a>.</p></div>'+'<div class="card"><h2>Private feedback and page ratings</h2><p>The Was this helpful? buttons send your vote, the page name and any selected reason privately through Cloudflare and GitHub. No account is needed. After successful submission, a local browser record limits repeat votes for that page; clearing browser data or switching browsers can bypass that limit. Public vote counts are not shown. Spam protection loads only when you choose to send a rating.</p><p>After you click Send feedback and complete the Turnstile check, the message and chosen categories are sent to a Cloudflare Worker. Cloudflare verifies the anti-spam token, and the Worker requests creation of an Issue in AtlasEveryday’s private GitHub feedback repository. Only authorized repository collaborators should be able to read it. This submission is not stored in your local browser history or posted to public GitHub Issues.</p><p>The form does not ask for your email address. Cloudflare processes technical request data for security, and GitHub stores the submitted issue text until it is deleted. Do not send names, bank details, tax identifiers, addresses or confidential documents. We cannot promise automatic deletion after a fixed number of days.</p><a class="biglink" href="#feedback">Open feedback form →</a></div>'+
'<div class="card"><h2>Hosting and links to outside sites</h2><p>GitHub Pages serves AtlasEveryday. As with other hosted sites, GitHub may process access data such as IP address, request information and technical logs according to its policies. GitHub, Cloudflare and Google may process information outside the European Economic Area. You can ask the operator about the safeguards applicable to a particular service. See the <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare privacy policy</a> and <a href="https://policies.google.com/privacy/frameworks">Google transfer information</a>. Opening third-party sites transfers you to their respective privacy practices.</p><a class="biglink" href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">GitHub privacy statement ↗</a></div>'+
'<div class="card"><h2>Your local controls</h2><p>Tax receipts can be stored separately in this browser as PDF, JPEG or PNG originals. They are not uploaded or processed by AI. Use the tax workspace ZIP backup to include receipt bytes; the general JSON backup contains record metadata only.</p><p>You can export a backup as JSON, restore it or clear all AtlasEveryday local records using the Privacy & backup page. If a linked location deletion request fails, local clearing stops. Retry before removing browser data so that the identifier remains available. Downloaded copies and aggregate counts are separate. Clearing your browser’s site data may also remove local entries, and the records do not automatically reappear on another device.</p><a class="button secondary" href="#settings">Open local data controls →</a></div>'+
'<div class="card"><h2>Your privacy rights</h2><p>Depending on the processing, you may request access, correction, deletion, restriction or portability of personal data, object to its use or withdraw consent. For privacy requests, email <a href="mailto:atlas.everyday2026@gmail.com">atlas.everyday2026@gmail.com</a>. You can also complain to a data protection authority. <a href="impressum.html">Operator and privacy contact</a> · <a href="https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/dealing-requests-individuals_en">European Commission guidance</a></p></div></div>'
}

// Start-page preferences stay separate from financial records and imported backups.
const fbStartPages=new Map([
 ...sections.map(([id,label])=>[id,label]),
 ...articles.map(a=>['guide/'+a.id,a.name]),
 ...portalTopics.map(t=>['topic/'+t.id,t.label]),
 ['anmeldung','Address registration'],
 ['language/courses','German courses'],
 ['language/exams','German exams and citizenship tests'],
 ['year2027','Germany 2027'],
 ['invest/compare','Investments and income tax'],
 ['journey/newcomer','Just arrived in Germany'],
 ...legacyJourneyData.map(([id,label])=>['journey/'+id,label]),
 ...[['prepare','Find your situation / ELSTER'],['finder','Find tax opportunities'],['work','Work expenses'],['parents','Parent support'],['household','Household services'],['checks','Insurance & donations'],['cases','Family & studies'],['cross','Cross-border tax preparation'],['export','Adviser pack'],['effect','Tax effect']].map(([id,label])=>['taxplan/'+id,label])
]);
// Save a tab in the section where the reader marked it. Only published
// routes and known sections can become start-page preferences.
const scopedPages=[...fbStartPages];
for(const topic of portalTopics){
 for(const [key,label] of scopedPages){
  if(contentRoute('#'+key,sections,topic))fbStartPages.set(topicHref(topic,key).slice(1),topic.label+' / '+label);
 }
}
for(const page of countryPages){
 const title='Germany ↔ '+page.country.name+' / '+page.label;
 fbStartPages.set(countryHref(page.country,page.index).slice(1),title);
}
for(const [key,label] of [...fbStartPages]){
 const bare=key.replace(/^topic\/[^/]+\//,'');
 if(!Object.hasOwn(detailTopics,bare)&&bare!=='taxplan/parents'&&!countrySections.slice(1).some(x=>x[2]===bare))continue;
 for(const c of countries.slice(1))fbStartPages.set(guideAddress(key,c).slice(1),c.name+' / '+(bare==='taxplan/parents'?'Parent support':countrySections[detailTopics[bare]??countrySections.findIndex(x=>x[2]===bare)][1]));
}
function fbStartPageSettings(){
 const preferred=readStartPage(fbStartPages);
 const choices=sections.map(([id,label])=>[id,label]);
 if(!choices.some(([id])=>id===preferred))choices.push([preferred,fbStartPages.get(preferred)]);
 return '<section class="card fb-start-settings" aria-labelledby="fbStartHeading"><h2 id="fbStartHeading">Your start page</h2><p>Choose what opens when you visit the website without a specific page link. You can also mark a guide or tool using “Make this my start page”.</p><form id="fbStartPageForm"><label class="field">Start page<select name="startPage">'+choices.map(([id,label])=>'<option value="'+escapeHTML(id)+'"'+(id===preferred?' selected':'')+'>'+escapeHTML(label)+'</option>').join('')+'</select></label><div class="ew-actions"><button class="button" type="submit">Save start page</button><button class="button secondary" type="button" id="fbStartReset">Reset to Overview</button></div></form><p id="fbStartSettingsStatus" role="status">Saved on this browser only. No account is required. Specific shared links always open their own page.</p></section>';
}
function fbUpdateStartPage(){
 const tools=document.getElementById('fbStartPageTools');if(!tools)return;
 const {route:raw,section}=currentPage();
 const page=fbStartPages.has(raw)?raw:(fbStartPages.has(raw.split('/')[0])?raw.split('/')[0]:'overview');
 const scoped=topicHref(currentTopic(),page).slice(1);
 const international=countryPage(raw);
 const active=document.body.dataset.page;
 const route=fbStartPages.has(active) && active.includes('?country=') ? active : international?countryHref(international.country,international.index).slice(1):section && fbStartPages.has(scoped)?scoped:page;
 const preferred=readStartPage(fbStartPages),selected=route===preferred;
 tools.innerHTML='<button class="fb-start-button" type="button" id="fbStartMark"'+(selected?' disabled':'')+'><span aria-hidden="true">'+(selected?'★':'☆')+'</span> '+(selected?'Your start page':'Make this my start page')+'</button><a class="biglink" href="#settings">Change start page</a><span class="sr" id="fbStartPageStatus" role="status"></span>';
 document.getElementById('fbStartMark').addEventListener('click',()=>fbSaveStartPage(route));
}
function fbSaveStartPage(route){
 const fromMark=document.activeElement?.id==='fbStartMark';
 const ok=writeStartPage(route,fbStartPages);
 if(ok){fbUpdateStartPage();if(fromMark)document.querySelector('#fbStartPageTools a')?.focus({preventScroll:true});}
 const message=ok?'Start page saved: '+fbStartPages.get(route)+'. This browser only.':'Could not save the start page. Browser storage may be blocked or full.';
 document.getElementById('fbStartPageStatus').textContent=message;
 const status=document.getElementById('fbStartSettingsStatus');if(status)status.textContent=message;
 const choice=document.querySelector('#fbStartPageForm select');
 if(ok&&choice){if(![...choice.options].some(o=>o.value===route))choice.add(new Option(fbStartPages.get(route),route));choice.value=route;}
}
function settings(){return title('PRIVACY FIRST','Your data and backups','All workspace entries currently live only in your browser. Keep a backup if you rely on them.')+privacyNote('saved')+fbStartPageSettings()+'<div class="card" style="margin-bottom:18px"><h3>Optional anonymous topic insights</h3><p>Help us improve guides by sharing only the broad category of a search or AI question, where it was asked, and whether it matched or succeeded. <b>No question text, AI conversation, financial amounts, names, coordinates, IP address or browser ID is stored in the insights database.</b> Off by default. The separate service is connected, but no tracking occurs unless you actively enable this option. You can withdraw here at any time, which stops future optional events. Aggregate counts already collected cannot be linked back to a visitor for individual deletion.</p><label class="field"><input type="checkbox" id="fbInsightsOptIn" '+(browser&&localStorage.getItem(fbInsightsConsentKey)==='yes'?'checked ':'')+(finbridgeInsightsEndpoint?'':'disabled ')+'/> Share anonymous topic statistics (optional)</label><p class="muted">'+(finbridgeInsightsEndpoint?'Enabled only when you check the box.':'Not available yet — awaiting privacy review and deployment.')+'</p></div>'+'<div class="grid two"><div class="card"><h3>Export local data</h3><p><b>Receipt attachment bytes are separate.</b> Use the <a class="biglink" href="#tax">tax workspace ZIP backup</a> to keep original files. This JSON contains metadata, planning settings and records only.</p><p>Download your local budget, candidate expenses, tax preparation plans/checks/illustrations, saved work-expense/parent-support/household-service/relocation worksheets by year, investment inputs/comparisons, voluntary question history and checklist status as JSON.</p><button class="button" id="exportData">Export backup</button></div><div class="card"><h3>Import a backup</h3><p>Restore a previously exported JSON file. Existing local entries will be replaced.</p>'+privacyNote('localupload')+'<label class="field">Choose JSON file<input type="file" id="importData" accept=".json,application/json"/></label></div><div class="card"><h3>Clear personal information</h3><p>Delete AtlasEveryday local entries from this browser only.</p><button class="button secondary" id="clearData">Clear local data</button></div><div class="card"><h3>Your location preference</h3><p>Only the country and German state are kept locally. Correct them whenever needed. Clear local data to remove the selection.</p><a class="button secondary" href="#location">Change location →</a></div><div class="card"><h3>What stays online?</h3><p>The website files can be served from GitHub-backed hosting. AtlasEveryday does not upload financial form entries to a AtlasEveryday backend. GitHub Pages may process standard technical access logs. Feedback submitted through the separate form is processed by Cloudflare and stored as private GitHub Issues, not in the browser-only tax workspace.</p></div></div>'}


// Optional AtlasEveryday Insights: opt-in, enum-only, with endpoint empty until deployment review.
const fbInsightsConsentKey='finbridge-insights-optin-v1';
const fbInsightsTopics=new Set(['immigration','healthcare','salary','tax','budget','insurance','crossborder','moving','language','other']);
const fbInsightsTopicForRoute=route=>{
 const p=String(route||'').split('/')[0];
 return ({immigration:'immigration',healthcare:'healthcare',salary:'salary',taxclasses:'tax',tax:'tax',budget:'budget',healthcompare:'insurance',cross:'crossborder',journey:'moving',journeys:'moving',language:'language'})[p]||'other';
};
function fbInsightsTopicForSearch(query){
 const q=String(query||'').toLowerCase();
 if(/approbation|doctor|nurs|pharmac|surgeon|medical|healthcare|facharzt/.test(q))return 'healthcare';
 if(/blue card|citizen|natural|permanent resid|immigra|visa|\bpr\b|niederlass/.test(q))return 'immigration';
 if(/health insur|krankenkasse|gkv|insurance/.test(q))return 'insurance';
 if(/tax class|steuerklasse|tax return|deduct|lohnsteuer|income tax/.test(q))return 'tax';
 if(/salary|gross|net pay|brutto|netto|payslip|wage/.test(q))return 'salary';
 if(/budget|spend|saving|expense|money manager/.test(q))return 'budget';
 if(/india|nre|nro|turkey|türkiye|turkiye|pakistan|nepal|bra[sz]il|united kingdom|\buk\b|cross.border|transfer|inheritance/.test(q))return 'crossborder';
 if(/move|arrival|anmeldung|registration|rent|housing|return/.test(q))return 'moving';
 if(/language|german word|letter|translation|b1|a1/.test(q))return 'language';
 return 'other';
}
function fbInsightsSend(source,topic,outcome){
 if(!finbridgeInsightsEndpoint||localStorage.getItem(fbInsightsConsentKey)!=='yes')return;
 if(!['overview_search','library_search','ai_question'].includes(source)||!fbInsightsTopics.has(topic))return;
 if(!(({overview_search:['matched','unmatched'],library_search:['matched','unmatched'],ai_question:['success','error']})[source]||[]).includes(outcome))return;
 // No user text, ID, session, precise location or calculated financial values leave the browser.
 fetch(finbridgeInsightsEndpoint,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({source,topic,outcome}),credentials:'omit',keepalive:true}).catch(()=>{});
}

const fbAiTopics={healthcare:'Healthcare qualifications and recognition',immigration:'Immigration, PR and citizenship',salary:'Salary and payroll',budget:'Money and expenses',taxclasses:'Tax classes and salary',tax:'Tax expenses'};
let atlasTransfer;
const atlas = browser && mountAtlas({
  states:fbStates, explainLetter,
  report:(topic,outcome)=>fbInsightsSend('ai_question',fbInsightsTopicForRoute(topic),outcome),
  openCalculator(page,values) {
    atlasTransfer={page,values};
    if(currentPage().route===page) render();
    else navigate(inSection(page));
  }
});
function applyAtlasTransfer(page){
  const transfer=atlasTransfer;
  atlasTransfer=null;
  if(!transfer || transfer.page!==page) return false;
  const form=document.getElementById(page+'Form');
  for(const [name,value] of Object.entries(transfer.values)) form.elements[name].value=value;
  if(page==='salary'){
    updateFund(form);
    form.dataset.fundReady='1';
    form.dataset.review='true';
    refreshSalaryFields(form);
    salaryRequestSeq++;
    form.elements.taxClass.dispatchEvent(new Event('change',{bubbles:true}));
    document.getElementById('salaryResult').textContent='Review your inputs, including any saved settings, then calculate.';
  }
  const note=document.createElement('p');
  note.className='note';
  note.textContent='Ask Atlas filled in your figures. Review all fields and submit the form to apply them.';
  form.before(note);
  requestAnimationFrame(()=>note.scrollIntoView({block:'center'}));
  return true;
}
// Navigation uses one sidebar on all devices: collapsible desktop and modal mobile drawer.
const fbMobileNavQuery=browser && window.matchMedia('(max-width:700px)');
const fbSidebarStorageKey='finbridge-sidebar-collapsed';
function fbFocusContent(scroll=false){
 const target=document.querySelector('#content h1')||document.getElementById('content');
 target.setAttribute('tabindex','-1');
 target.focus({preventScroll:true});
 if(scroll)target.scrollIntoView({block:'start'});
}
function fbInitNavigation(){
 watchTopicLinks(document.getElementById('content'),sections,catalogue);
 const sidebar=document.getElementById('fbSidebar');
 const toggle=document.getElementById('fbMenuToggle');
 const close=document.getElementById('fbNavClose');
 const filter=document.getElementById('fbNavFilter');
 const navigation=document.getElementById('navigation');
 const status=document.getElementById('fbNavFilterStatus');
 const main=document.querySelector('main');
 const skip=document.getElementById('fbSkipContent');
 try{if(localStorage.getItem(fbSidebarStorageKey)==='yes')document.body.classList.add('fb-sidebar-hidden')}catch{}

 const results=document.getElementById('fbNavMatches');
 const aliases={'guide/driving-licence':'drivers license driver licence Führerschein Fuehrerschein Umschreibung','guide/housing':'housing rent renting flat Wohnung WG','guide/everyday-insurance':'home insurance Hausrat Haftpflicht','healthcompare':'Krankenkasse','taxplan/export':'Steuerberater tax adviser','healthcare':'sworn translator recognition'};
 function filterPages(){
  const terms=normalizeTerm(filter.value).split(' ').filter(Boolean);
  const searching=terms.length>0;
  navigation.hidden=searching;
  results.hidden=!searching;
  results.replaceChildren();
  status.textContent='';
  if(!searching)return;
  const found=new Set();
  for(const match of searchToolMatches(filter.value)){
   found.add(match.id);
   const result=document.createElement('a');
   result.className='navitem';result.href='#'+match.id;result.textContent=match.title;
   results.append(result);
  }
  for(const link of navigation.querySelectorAll('a')){
   if(link.closest('[data-current-detail]'))continue;
   const route=link.dataset.route||link.hash.slice(1);
   const group=link.closest('.fb-page-branch')?.querySelector('.fb-nav-text')?.textContent||sections.find(section=>section[0]===route)?.[3]||'';
   const label=normalizeTerm([link.textContent,group,aliases[route]].join(' '));
   const key=readTopicRoute(route).route;
   if(found.has(key)||!terms.every(term=>label.includes(term)))continue;
   found.add(key);
   const result=document.createElement('a');
   result.className='navitem';result.href='#'+route;result.textContent=link.textContent;
   results.append(result);
  }
  for(const entry of catalogue.pages){
   if(found.has(entry.route)||!entry.indexable)continue;
   const label=normalizeTerm(entry.title+' '+entry.href.replace(/[/-]/g,' '));
   if(!terms.every(term=>label.includes(term)))continue;
   const result=document.createElement('a');
   result.className='navitem';result.href=entry.href;result.textContent=entry.title;
   results.append(result);found.add(entry.route);
  }
  status.textContent=found.size?found.size+' '+(found.size===1?'page':'pages')+' found':'No matching pages. Try another word.';
 }
 function sync(){
  const mobile=fbMobileNavQuery.matches;
  const header=document.querySelector('header.top');
  const strip=document.querySelector('.notice-strip');
  if(mobile)document.getElementById('content').after(strip);
  if(!mobile && strip.parentElement!==header)header.insertBefore(strip,header.querySelector('.tools'));
  if(!mobile)document.body.classList.remove('fb-mobile-nav-open');
  const modal=mobile&&document.body.classList.contains('fb-mobile-nav-open');
  const open=mobile?modal:!document.body.classList.contains('fb-sidebar-hidden');
  main.inert=modal;
  skip.inert=modal;
  sidebar.inert=!open;
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',mobile?(open?'Close navigation menu':'Open navigation menu'):(open?'Collapse sidebar':'Expand sidebar'));
  if(modal){
   sidebar.setAttribute('role','dialog');
   sidebar.setAttribute('aria-modal','true');
  }else{
   sidebar.removeAttribute('role');
   sidebar.removeAttribute('aria-modal');
   if(filter.value){filter.value='';filterPages()}
  }
 }
 function closeMobile(restoreFocus=true){
  if(!document.body.classList.contains('fb-mobile-nav-open'))return;
  document.body.classList.remove('fb-mobile-nav-open');
  sync();
  if(restoreFocus)toggle.focus({preventScroll:true});
 }
 toggle.addEventListener('click',()=>{
  if(fbMobileNavQuery.matches){
   document.body.classList.add('fb-mobile-nav-open');
   sync();
   navigation.querySelector('[aria-expanded="true"]')?.closest('.fb-page-branch').querySelector('[aria-current],a')?.scrollIntoView({block:'nearest'});
   close.focus({preventScroll:true});
  }else{
   document.body.classList.toggle('fb-sidebar-hidden');
   try{localStorage.setItem(fbSidebarStorageKey,document.body.classList.contains('fb-sidebar-hidden')?'yes':'no')}catch{}
   sync();
  }
 });
 close.addEventListener('click',()=>closeMobile());
 document.getElementById('fbNavBackdrop').addEventListener('click',()=>closeMobile());
 filter.addEventListener('input',filterPages);
 sidebar.addEventListener('keydown',e=>{
  if(!document.body.classList.contains('fb-mobile-nav-open'))return;
  if(e.key==='Escape'){e.preventDefault();closeMobile();return}
  if(e.key!=='Tab')return;
  const first=sidebar.querySelector('.brand');
  const last=[...sidebar.querySelectorAll('a,button,input,summary')].filter(el=>el.getClientRects().length&&el.checkVisibility?.()!==false).pop()||filter;
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
  if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
 });
 sidebar.addEventListener('click',e=>{
  const link=e.target.closest('a[href]');
  if(!link||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  closeMobile(false);
  if(filter.value){filter.value='';filterPages()}
  if(link.href===location.href && !link.dataset.route){e.preventDefault();window.scrollTo(0,0);fbFocusContent()}
 });
 skip.addEventListener('click',e=>{e.preventDefault();fbFocusContent(true)});
 fbMobileNavQuery.addEventListener('change',()=>{
  const wasOpen=document.body.classList.contains('fb-mobile-nav-open');
  const wasInSidebar=sidebar.contains(document.activeElement);
  sync();
  if(wasOpen||(wasInSidebar&&sidebar.inert))toggle.focus({preventScroll:true});
 });
 sync();
 return (restoring)=>{
  atlas.close();
  closeMobile(false);
  render();
  if(!currentPage().route.startsWith('immigration/'))window.scrollTo({top:restoring ? history.state?.atlasY || 0 : 0,left:0,behavior:'instant'});
  fbFocusContent();
 };
}

function currentPage(){
 const raw=document.body.dataset.page||'overview';
 const {base,country}=selectedContext(raw);
 return {...readTopicRoute(base),country};
}
function currentTopic(){
 const id=document.getElementById('atlasTopicNav')?.dataset.section;
 return portalTopics.find(t=>t.id===id);
}
function inSection(route){
 return topicHref(currentTopic(),route).slice(1);
}
export const catalogue=makeCatalogue(articles,searchableTools,expatNews);

function pageDirectory(){
 const groups=new Map();
 for(const entry of catalogue.pages){
  if(entry.route==='directory')continue;
  const group=!entry.indexable?'Site settings and help':entry.href.startsWith('/news/')||entry.route==='news/archive'?'News and archive':
    entry.href.startsWith('/glossary/')?'German terms in English':(entry.href.startsWith('/tools/')||entry.route.startsWith('journey'))?'Calculators and checklists':
    /^\/guides\/germany-(india|uk|turkiye|pakistan|nepal|brazil)\//.test(entry.href)?'Country guides':'Life in Germany';
  if(!groups.has(group))groups.set(group,[]);
  groups.get(group).push(entry);
 }
 const ordered=['Calculators and checklists','Life in Germany','Country guides','German terms in English','News and archive','Site settings and help'];
 return title('PAGE DIRECTORY','All AtlasEveryday pages','Browse by subject or use your browser’s Find command to look for a word.')+
 ordered.map(group=>{
   const items=groups.get(group);
   if(group!=='News and archive')items.sort((a,b)=>a.title.localeCompare(b.title,'en'));
   return '<section class="card atlas-directory"><h2>'+group+'</h2><ul>'+items.map(x=>'<li><a href="'+escapeHTML(x.href)+'">'+escapeHTML(x.title)+'</a></li>').join('')+
    (group==='Site settings and help'?'<li><a href="impressum.html">Impressum</a></li>':'')+'</ul></section>';
 }).join('');
}

// Share the guide and calculator markup between the static build and the browser.
export function pageContent(raw){
 const {base,country:selectedCountry}=selectedContext(raw);
 const {route:hash}=readTopicRoute(base);
const [page,id]=hash.split('/');
const country=selectedCountry && selectedCountry.slug!=='india'?selectedCountry:null;
const index=detailTopics[hash]??countrySections.findIndex(([, ,route])=>route===hash);
const article=country && detailHTML(hash,country);
const international=countryPage(hash) || (country && !article && index>0 ? countryPage(tabsForCountry(country)[index][0]) : undefined);
let content='';
if(article)content=article;
else if(international && hash==='taxplan/cross'){
 const alternative=renderCountryPage(international).replace(/<div class="eyebrow page-kicker">.*?<\/div>/,'').replace('<h1 class="h1">','<h2>').replace('</h1>','</h2>');
 content=taxPlanningPage('cross',state,{title,alternative:alternative+'<div class="world-links">'+[1,2,3,5].map(i=>'<a href="'+countryHref(country,i)+'">'+countrySections[i][1]+' →</a>').join('')+'</div>'});
}
else if(international)content=renderCountryPage(international);
else switch(page){
case 'directory':content=pageDirectory();break;case 'year2027':content=yearGuide;break;case 'anmeldung':content=registrationChecklist;break;case 'overview':content=overview();break;case 'location':content=fbLocationPage();break;case 'news':content=renderNews(expatNews,undefined,id);break;case 'discover':content=discover(fbDiscoverQuery);break;case 'language':content=languagePage(id);break;case 'insights':content=insightsPage();break;
case 'topic':content=portalTopicPage(id,articles,fbIcon);break;
case 'taxplan':content=taxPlanningPage(id,state,{title});break;
case 'moneycheck':content=moneyCheckPage(state.moneyCheck,{title});break;
case 'guide':content=guide(id);break;case 'term':content=termPage(id);break;case 'parentsguide':content=parentsGuide();break;case 'tax':content=tax();break;case 'taxguide':content=taxguide();break;case 'taxclasses':content=taxClasses();break;case 'salary':content=salaryPage();break;case 'healthcompare':content=healthCompare();break;case 'doublehousehold':content=doubleHousehold();break;case 'budget':content=budget();break;
case 'propertyplan':content=propertyPage();break;case 'invest':content=id==='compare'?comparisonHTML:invest();break;case 'everyday':content=fbEverydayGermanyPage();break;case 'healthaccess':content=fbHealthcareAccessPage();break;case 'healthcare':content=fbHealthcareGuide();break;case 'immigration':content=immigrationGuide();break;case 'cross':content=cross();break;case 'gold':content=goldGuide();break;case 'residency':content=residency();break;
case 'journeys':content=journeys();break;case 'journey':content=journey(id);break;case 'ask':content=ask();break;case 'feedback':content=feedback(id==='correction');break;
case 'sources':content=sources();break;case 'privacy':content=privacyPage();break;case 'settings':content=settings();break;default:content=overview();
}
if(!country && ['guide/pension','guide/returnindia','journey/return','topic/living'].includes(hash))content+=retirementLink;
if(hash==='anmeldung'||hash==='guide/newcomer')content+=localServices();
if(international?.key==='return'||hash==='journey/return'){
 const destination=international?.country||country||india;
 const plan=departure(destination,state);
 const lead=content.match(/<p class="lead"[^>]*>.*?<\/p>/s);
 content=lead?content.replace(lead[0],lead[0]+plan):content+plan;
}
if(!country)content+=renderGuideFaqs(hash,escapeHTML);
if(!country&&['guide','healthcompare','everyday','salary','topic'].includes(page))content+=relatedNews(expatNews,'#'+hash);
if(!country && (page==='taxplan'||['invest','budget','propertyplan','doublehousehold','tax','insights'].includes(hash))){
 const heading=catalogue.resolveRoute(hash)?.page.title.split(' | ')[0];
 if(heading)content=content.replace(/(<h1[^>]*>)[^<]*(<\/h1>)/,(_,start,end)=>start+escapeHTML(heading)+end);
}
return {content,international,country};
}

function render(){
clearPageFeedback();
const {route:hash,section:topicId,country:selectedCountry}=currentPage();
const previous=document.getElementById('atlasTopicNav')?.dataset;
const [page,id]=hash.split('/');
const {content,international,country}=pageContent(document.body.dataset.page || 'overview');
$('#content').innerHTML=content;
if(international||page==='cross')mountCountryTools($('#content'),international);
if(['tax','taxclasses','doublehousehold','healthcompare'].includes(page)){
 const intro=$('#content .lead')||$('#content h1');
 intro?.insertAdjacentHTML('afterend',fbTaxLocationSuggestion());
}
if(page==='year2027')mountYearGuide();
if(['overview','salary','healthcompare','immigration','taxguide','taxplan/prepare'].includes(hash)){
 const heading=$('#content .salary-layout')||$('#content h1 + .lead, #content .atlas-home-intro h1 + p')||$('#content h1')||$('#content');
 const reminder=['taxguide','taxplan/prepare'].includes(hash)&&Date.now()<Date.parse('2026-12-31T23:00:00Z')?filingReminder:'';
 heading.insertAdjacentHTML(heading.id==='content'?'afterbegin':'afterend',reminder+'<p>'+yearLink+'</p>');
}
atlas.setPage(hash);
if(Object.hasOwn(fbAiTopics,page)||page==='ask'){
 const anchor=$('#content .salary-layout')||$('#content .lead')||$('#content h1')||$('#content');
 const askButton=document.createElement('button');
 askButton.className='biglink atlas-inline';
 askButton.textContent='✦ Ask Atlas · '+(fbAiTopics[page]||'Ask a question');
 askButton.onclick=()=>atlas.open('chat');
 anchor.after(askButton);
}
const transferred=applyAtlasTransfer(page);
if(page==='immigration'&&id)requestAnimationFrame(()=>fbJumpToImmigrationSection(id));
fbUpdateLocationHeader();
if(page==='taxclasses'&&fbGeoState.country==='Germany'&&fbGeoState.state){const field=document.querySelector('#taxClassForm [name=state]');if(field)field.value=fbGeoState.state;}
if(page==='healthcare'){
 const stateField=document.getElementById('fbHealthState');
 if(stateField&&fbGeoState.country==='Germany'&&fbGeoState.state&&[...stateField.options].some(option=>option.value===fbGeoState.state))stateField.value=fbGeoState.state;
}
if(page==='news')mountNewsFilters(expatNews);
if(page==='language'&&id==='exams')mountExamGuide();
mountServices();
if(page==='language'&&id==='courses')mountCourseFinder();
if(page==='language'&&id!=='exams'&&id!=='courses'){
 const sections={glossary:'languageGlossary',letters:'languageLetters',concepts:'languageConcepts'};
 const section=document.getElementById(sections[id]);
 if(section)requestAnimationFrame(()=>{
  section.setAttribute('tabindex','-1');
  section.focus({preventScroll:true});
  section.scrollIntoView({block:'start'});
 });
}
if(page==='feedback')setupFeedbackWidget();
mountPageFeedback({root:document.getElementById('content'),route:country?'cross/'+country.slug+'-'+hash.replace('/','-'):international?'cross/'+hash.replace('/','-'):hash,endpoint:feedbackEndpoint,siteKey:turnstileSiteKey});
if(page==='taxplan'||page==='residency')mountTaxPlanning({state,save});
if(page==='invest'){
 if(id==='compare')mountComparison();else mountInvestmentPlanner({state,save});
}
if(page==='propertyplan')mountPropertyPlanner({state,save});
if(page==='immigration')fbImmigrationToolResult();if(page==='healthcare'){
 const select=document.getElementById('fbHealthRole');
 if(id==='nurse'||id==='physician')select.value=id;
 fbHealthcareResult();
}if(page==='salary'&&!transferred)salaryCalculate();
if(page==='tax'){updateExpensePreview();mountExpenseWorkspace({state,save,render,updateExpenseFields,updateExpensePreview});}if(page==='doublehousehold')mountRelocation({state,save});if(page==='taxclasses'){updateTaxHealthOption();renderTaxClassResults();}if(page==='healthcompare')renderHealthCompare();
const locationTab=document.getElementById('fbLocationButton');if(locationTab)locationTab.hidden=(page==='overview');
applyPageAccents($('#content'),page,id,portalTopics,articles);
renderTopicNavigation(hash,{section:topicId,sections,articles,startPages:fbStartPages,previous,selectedCountry,navigate,catalogue});
mountContext($('#content'),hash,selectedCountry,navigate);
fbUpdateStartPage();
if(page==='guide' && id===appsGuide.id){
 mountCampusFinder($('#content'));
 const code=Object.keys(fbStateCode).find(key=>fbStateCode[key]===fbGeoState.state);
 mountTransport($('#content'),fbGeoState.country==='Germany'?code?.slice(3):'');
}
mountIllustrations($('#content'));
}
let navigate;
if(browser){
document.addEventListener('change',e=>{
 if(e.target.form?.id!=='fbLocationForm')return;
 const form=e.target.form;
 if(form.elements.country.value==='Germany'&&!form.elements.state.value)return;
 form.elements.state.removeAttribute('aria-invalid');
 document.getElementById('fbManualStateError').textContent='';
});
document.addEventListener('change',e=>{if(e.target.matches('#salaryForm select[name="taxClass"]')){const hint=document.getElementById('salaryTaxClassHint');if(hint)hint.innerHTML=salaryTaxClassDescription(e.target.value);return;}if(e.target.id==='financeMonth'){if(/^\d{4}-\d{2}$/.test(e.target.value)){state.financeViewMonth=e.target.value;save();render()}return}if(e.target.matches('#fbImmigrationGoal,#fbImmigrationProfession,#fbImmigrationMissing'))fbImmigrationToolResult();if(e.target.matches('#fbHealthRole,#fbHealthState,#fbHealthOrigin,#fbHealthSituation,#fbHealthGerman,#fbHealthSpecialty,#fbHealthMissing'))fbHealthcareResult();if(e.target.matches('#taxClassForm select')){updateTaxHealthOption();renderTaxClassResults();}if(e.target.matches('#healthCompareForm select'))renderHealthCompare();if(e.target.matches('#expenseForm select[name="category"]')){updateExpenseFields();document.querySelectorAll('[data-tax-category]').forEach(button=>{const selected=button.dataset.taxCategory===e.target.value;button.classList.toggle('selected',selected);button.setAttribute('aria-pressed',String(selected));});}else if(e.target.matches('#expenseForm select[name="expenseItem"]')){showCustomExpenseItem();updateExpensePreview()}else if(e.target.closest('#expenseForm'))updateExpensePreview()});
document.addEventListener('input',e=>{if(e.target.closest('#expenseForm'))updateExpensePreview();if(e.target.closest('#taxClassForm'))renderTaxClassResults();if(e.target.closest('#healthCompareForm'))renderHealthCompare()});
document.addEventListener('submit',async e=>{
if(e.target.id==='fbStartPageForm'){e.preventDefault();fbSaveStartPage(new FormData(e.target).get('startPage'));return}

if(['fbDiscoverSearchForm','fbOverviewQuestionForm'].includes(e.target.id)){
 e.preventDefault();
 const home=e.target.id==='fbOverviewQuestionForm';
 fbDiscoverQuery=String(new FormData(e.target).get(home?'question':'query')||'').trim().slice(0,200);
 if(!fbDiscoverQuery)return;
 const found=searchToolMatches(fbDiscoverQuery).length>0||articles.some(x=>normalizeTerm(x.name+' '+x.cat+' '+(guideSubject(x.id)?.label||'')+' '+x.summary+' '+x.overview).includes(normalizeTerm(fbDiscoverQuery)))||glossaryResults(fbDiscoverQuery,1).length>0;
 fbInsightsSend(home?'overview_search':'library_search',fbInsightsTopicForSearch(fbDiscoverQuery),found?'matched':'unmatched');
 if(currentPage().route==='discover'){render();fbFocusContent(true);}
 else navigate('discover');
 return;
}
if(e.target.id==='fbLocationForm'){e.preventDefault();const values=new FormData(e.target),country=String(values.get('country')),state=String(values.get('state'));if(country==='Germany'&&!state){const field=e.target.elements.state;document.getElementById('fbManualStateError').textContent='Choose a federal state before saving.';field.setAttribute('aria-invalid','true');field.focus();return}fbSaveLocation(country,state,'manual');fbGeoCheckStatus='resolved';fbUpdateLocationHeader();const recorded=await fbRecordManualLocation(country,state);if(!recorded)console.warn('Manual place selected locally; server analytics did not confirm save.');fbGoToLocationGuide();return}
if(e.target.id==='taxClassForm'){e.preventDefault();renderTaxClassResults();return;}if(e.target.id==='healthCompareForm'){e.preventDefault();renderHealthCompare();return;}
if(e.target.id==='feedbackForm'){
 e.preventDefault();
 const form=e.target,result=$('#feedbackResult'),button=$('#submitFeedback'),fd=new FormData(form);
 if(!feedbackEndpoint||!turnstileSiteKey){result.textContent='Feedback is not enabled yet.';return}
 if(String(fd.get('_honey')||'').trim()){result.textContent='Thank you.';return}
 if(!fd.get('privacyConsent')){result.textContent='Please agree to the privacy notice.';return}
 const token=window.turnstile?.getResponse(feedbackWidgetId)||'';
 if(!token){result.textContent='Please complete the anti-spam check before sending.';return}
 const payload={kind:String(fd.get('kind')||''),area:String(fd.get('area')||''),title:String(fd.get('title')||'').trim(),details:String(fd.get('details')||'').trim(),benefit:String(fd.get('benefit')||'').trim(),_honey:String(fd.get('_honey')||''),consent:true,turnstileToken:token};
 button.disabled=true;button.textContent='Sending…';result.textContent='Sending your feedback…';
 try{
  const response=await fetch(feedbackEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
  const reply=await response.json().catch(()=>({message:'Unexpected server response'}));
  if(!response.ok||reply.ok!==true)throw Error(reply.message||'The server did not accept the feedback');
  result.textContent='Feedback received and stored privately. Thank you!';
  form.reset();
 }catch(error){result.textContent='Feedback not submitted: '+String(error.message||error)+'. Please try again later.'}
 finally{button.disabled=false;button.textContent='Send feedback';if(window.turnstile&&feedbackWidgetId!==null)window.turnstile.reset(feedbackWidgetId)}
}
if(e.target.id==='languageSearchForm'){e.preventDefault();const q=String(new FormData(e.target).get('query')||'').trim();document.getElementById('languageResults').innerHTML=glossaryMatches(q)}
if(e.target.id==='letterExplainForm'){e.preventDefault();const x=String(new FormData(e.target).get('letter')||'').trim();document.getElementById('letterExplanation').innerHTML=explainLetter(x)}
if(e.target.id==='expenseForm'){e.preventDefault();try{const record=calculateExpense(new FormData(e.target));if(!Array.isArray(state.expenses))state.expenses=[];commitExpense(state,record,new FormData(e.target));save();render();updateExpensePreview()}catch(error){document.getElementById('expensePreview').textContent=error.message}}
if(e.target.id==='salaryForm'){e.preventDefault();await salaryCalculate();return}
if(e.target.id==='financeAddForm'){
e.preventDefault();const d=new FormData(e.target),date=String(d.get('date')||''),amount=Number(d.get('amount')),type=String(d.get('type')),category=String(d.get('category')),note=String(d.get('note')||'').trim();
if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date+'T12:00:00Z'))||!Number.isFinite(amount)||amount<=0||amount>1000000||!['income','expense'].includes(type)||!financeCategories.some(x=>x[0]===category))return;
state.financeTransactions=[...fbFinanceRecords(),{id:crypto.randomUUID(),date,amount:Math.round(amount*100)/100,type,category,note:note.slice(0,120)}];state.financeViewMonth=date.slice(0,7);save();render();return}
if(e.target.id==='financeGoalForm'){e.preventDefault();const goal=Number(new FormData(e.target).get('goal'));if(!Number.isFinite(goal)||goal<0||goal>1000000)return;state.financeSavingsGoal=goal;save();render();return}
if(e.target.id==='budgetForm'){e.preventDefault();state.budget=Object.fromEntries([...new FormData(e.target)].map(([k,v])=>[k,Number(v)]));save();render()}

if(e.target.id==='daysForm'){e.preventDefault();const f=new FormData(e.target),days=Number(f.get('days')),year=String(f.get('year')||'selected year');if(!Number.isInteger(days)||days<0||days>366){$('#daysResult').textContent='Enter whole days between 0 and 366.';return;}$('#daysResult').textContent=days>=182?'For financial year '+year+', '+days+' days meets the standard 182-day Indian residence test. Whether the person is ordinarily resident (ROR) or not ordinarily resident (RNOR) depends on additional rules and prior years.':'For financial year '+year+', '+days+' days is below the standard 182-day test, but this does not prove non-resident status. The general 60 days plus 365 days in the previous four years test and special rules for certain Indian citizens/PIOs may apply. Check official criteria.'}
if(e.target.id==='questionForm'){e.preventDefault();const f=new FormData(e.target),q=String(f.get('question')||'').trim();if(!q)return;const terms=q.toLowerCase().match(/[a-zäöüß]{4,}/g)||[];let ranked=articles.map(a=>({a,n:terms.filter(t=>(a.name+' '+a.summary+' '+a.overview).toLowerCase().includes(t)).length})).sort((a,b)=>b.n-a.n).filter(x=>x.n);const found=ranked.slice(0,3);const toolMatches=searchToolMatches(q).slice(0,3);$('#questionResult').innerHTML=(found.length||toolMatches.length)?'<b>Related guides and tools (not an AI answer):</b>'+toolMatches.map(x=>'<div class="listrow"><a href="#'+x.id+'">'+escapeHTML(x.title)+' →</a><span class="muted">'+escapeHTML(x.summary)+'</span></div>').join('')+found.map(x=>'<div class="listrow"><a href="#guide/'+x.a.id+'">'+escapeHTML(x.a.name)+' →</a></div>').join(''):'No reliable matching guide or tool found. Try a shorter query, official sources or professional advice for time-sensitive decisions.';if(f.get('store')){state.questions.push({q,date:new Date().toISOString().slice(0,10)});state.consent=true;save();$('#questionHistory').innerHTML=questionHistoryHTML(state.questions)}}
});
document.addEventListener('click',async e=>{
if(e.target.closest('#fbStartReset')){fbSaveStartPage('overview');return}
if(e.target.id==='moneyCheckReset'){state.moneyCheck={};render();document.getElementById('moneyCheckReset')?.focus();fbSaveMoneyProgress('moneyCheckSaveStatus');return}
if(e.target.id==='fbLocateNow'){fbUseDeviceLocation();return}
if(e.target.id==='fbTrialShare'){fbRecordTrialCoordinates();return}
const taxPick=e.target.closest('[data-tax-category]');if(taxPick){const select=document.querySelector('#expenseForm select[name="category"]');if(select){select.value=taxPick.dataset.taxCategory;updateExpenseFields();updateExpensePreview();document.querySelectorAll('[data-tax-category]').forEach(button=>{const selected=button.dataset.taxCategory===select.value;button.classList.toggle('selected',selected);button.setAttribute('aria-pressed',String(selected));});select.scrollIntoView({behavior:'smooth',block:'center'});}return;}
const rm=e.target.closest('[data-delete-expense]');if(rm){state.expenses.splice(Number(rm.dataset.deleteExpense),1);save();render()}
if(e.target.dataset.saveinsight!==undefined){const i=Number(e.target.dataset.saveinsight);state.savedInsights=state.savedInsights||[];state.savedInsights=state.savedInsights.includes(i)?state.savedInsights.filter(x=>x!==i):[...state.savedInsights,i];save();render()}
if(e.target.dataset.dismissinsight!==undefined){const i=Number(e.target.dataset.dismissinsight);state.dismissedInsights=[...(state.dismissedInsights||[]),i];save();render()}
if(e.target.dataset.unsaveinsight!==undefined){state.savedInsights=(state.savedInsights||[]).filter(x=>x!==Number(e.target.dataset.unsaveinsight));save();render()}
if(e.target.id==='openAtlasLetters'){atlas.open('letter');return}
if(e.target.id==='fbDiscoverClear'){fbDiscoverQuery='';render();document.getElementById('fbDiscoverSearch')?.focus();return}
if(e.target.id==='financeCsv'){fbFinanceCsv();return}
if(e.target.id==='financeUseSalary'){if(!Number.isFinite(state.salaryEstimatedNet))return;state.budget.income=state.salaryEstimatedNet;save();render();return}
if(e.target.dataset.financeDelete!==undefined){const id=e.target.dataset.financeDelete;state.financeTransactions=fbFinanceRecords().filter(x=>x.id!==id);save();render();return}
if(e.target.id==='salaryToBudget'){if(!Number.isFinite(state.salaryEstimatedNet))return;state.budget.income=state.salaryEstimatedNet;save();navigate(inSection('budget'));return}
if(e.target.id==='recalculateExpense'){updateExpensePreview()}
if(e.target.id==='resetInsights'){state.dismissedInsights=[];save();render()}
if(e.target.id==='pensionCheck'){const m=Number($('#pensionMonths').value);$('#pensionResult').textContent=m>=60?'60 or more German contribution months: pension rights and voluntary insurance eligibility may affect refund possibilities. Obtain an individual DRV assessment.':'Fewer than 60 months: a refund may be possible in some circumstances after waiting periods, but nationality, residence, insurance rights and agreements must be assessed by DRV.'}
if(e.target.id==='copyFeedback'&&window.__feedbackDraft){navigator.clipboard?.writeText(window.__feedbackDraft).then(()=>{e.target.textContent='Copied';}).catch(()=>{alert('Select and copy your feedback manually if clipboard permission is blocked.');})}
if(e.target.id==='exportData'){const b=new Blob([JSON.stringify({version:1,data:state},null,2)],{type:'application/json'});const url=URL.createObjectURL(b),a=document.createElement('a');a.href=url;a.download='atlaseveryday-local-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
if(e.target.id==='clearData'&&confirm('Delete all local AtlasEveryday data and request deletion of saved location records associated with this browser?')){const removed=await fbWithdrawTrialData();if(!removed){alert('Saved location records could not be deleted from Cloudflare. Nothing has been cleared locally; please retry.');return}try{await clearEvidence();}catch(error){alert(error.message+' Local records have not been cleared.');return;}localStorage.removeItem(storageKey);localStorage.removeItem(START_PAGE_KEY);localStorage.removeItem(PAGE_FEEDBACK_KEY);localStorage.removeItem(fbGeoKey);localStorage.removeItem(fbGeoChoiceKey);localStorage.removeItem(fbGeoDayKey);localStorage.removeItem(fbInsightsConsentKey);sessionStorage.removeItem(fbGeoSessionKey);location.reload()}
});
document.addEventListener('change',async e=>{
if(e.target.id==='fbTaxFallbackState'){
 const chosen=String(e.target.value||'');
 if(!fbStates.some(([,value])=>value===chosen))return;
 fbSaveLocation('Germany',chosen,'manual');fbGeoCheckStatus='resolved';fbUpdateLocationHeader();render();return;
}
if(e.target.id==='fbInsightsOptIn'){if(finbridgeInsightsEndpoint&&e.target.checked)localStorage.setItem(fbInsightsConsentKey,'yes');else localStorage.removeItem(fbInsightsConsentKey);return}
if(e.target.matches('[data-golddoc]')){state['gold:'+e.target.dataset.golddoc]=e.target.checked;save()}
if(e.target.id==='goldScenario'){const x={bar:'Investment bars and coins: verify §25c VAT treatment and keep the invoice. EU cash declaration may apply at €10,000 of qualifying cash/gold. India may impose import duty and declaration requirements even when VAT was exempt in Germany.',jewellery:'New jewellery: VAT treatment differs from investment gold. Check Indian jewellery allowance eligibility, weight, proof of purchase, and whether any amount is dutiable.',old:'Existing jewellery: keep proof of prior ownership. For temporary movements and re-imports, Indian customs export/re-import certificates can be relevant, and you should retain proof before returning to Germany.',return:'Bought in India: check Indian departure rules and German import duty/VAT and traveller allowances when re-entering the EU. Keep invoices and any customs declaration evidence.'};const target=document.getElementById('goldScenarioResult');if(target)target.textContent=x[e.target.value]||''}

if(e.target.matches('[data-parentstask]')){state['parents:'+e.target.dataset.parentstask]=e.target.checked;save();const progress=document.getElementById('parentsProgress');if(progress)progress.textContent=parentsTasks.filter(x=>state['parents:'+x[0]]).length+' of '+parentsTasks.length+' steps marked';}
if(e.target.matches('[data-journey]')){state['j:'+e.target.dataset.journey]=e.target.checked;save()}
if(e.target.matches('[data-exit]')){state[e.target.dataset.exit]=e.target.checked;try{save()}catch{e.target.closest('section').querySelector('p').textContent='Storage unavailable. Progress lasts until you reload.'}}
if(e.target.id==='newcomerAudience'){state.newcomerAudience=e.target.value;save();render()}
if(e.target.id==='newcomerCompanions'){state.newcomerCompanions=e.target.value;save();render()}
if(e.target.id==='returnAudience'){state.returnAudience=e.target.value;save();render()}
if(e.target.matches('[data-return-task]')){state['return:'+e.target.dataset.returnTask]=e.target.checked;save();render()}
if(e.target.matches('[data-newcomer-task]')){state['newcomer:'+e.target.dataset.newcomerTask]=e.target.checked;save();render()}
if(e.target.id==='importData'){try{const file=e.target.files?.[0];if(!file)return;if(file.size>MAX_BACKUP_BYTES)throw Error('Backup exceeds the 5 MiB limit.');const next=parseGeneralBackup(await file.text());if(!confirm('Replace local AtlasEveryday data with this backup?'))return;const previous=state;state=next;try{save()}catch(error){state=previous;throw error}render();alert('Backup restored')}catch(err){alert('Could not import backup: '+err.message)}}});
function fbSaveMoneyProgress(statusId){
const status=document.getElementById(statusId);
try{save();if(status)status.textContent='Saved in this browser. Your checklist choices do not establish eligibility.';}
catch{if(status)status.textContent='These choices could not be saved. They will be lost when you leave or reload this page.';}
}
document.addEventListener('change',event=>{
const itemId=event.target.dataset.moneyCheck;
if(itemId&&moneyCheckItems.some(item=>item.id===itemId)&&['','review','done','na'].includes(event.target.value)){
 const old=state.moneyCheck&&typeof state.moneyCheck==='object'&&!Array.isArray(state.moneyCheck)?state.moneyCheck:{};
 state.moneyCheck={...old,[itemId]:event.target.value};
 document.getElementById('moneyCheckProgress').textContent=moneyCheckProgress(state.moneyCheck);
 document.getElementById('moneyCheckNextSteps').innerHTML=moneyNextSteps(state.moneyCheck);
 fbSaveMoneyProgress('moneyCheckSaveStatus');return;
}
const evidence=event.target.dataset.moneyEvidence;
if(evidence){
 const [kind,id]=evidence.split(':');
 const items=kind==='household'?householdEvidence:kind==='departure'?departureEvidence:[];
 if(!items.some(item=>item[0]===id))return;
 const old=state.moneyEvidence&&typeof state.moneyEvidence==='object'&&!Array.isArray(state.moneyEvidence)?state.moneyEvidence:{};
 state.moneyEvidence={...old,[evidence]:event.target.checked};
 const statusId='moneyEvidenceStatus-'+kind;
 fbSaveMoneyProgress(statusId);
 const progress=document.getElementById(statusId);
 if(progress&&!progress.textContent.startsWith('These choices could not'))progress.textContent=items.filter(([key])=>state.moneyEvidence[kind+':'+key]===true).length+' of '+items.length+' evidence groups reviewed. Saved in this browser.';
}
});
const preferred=startPageHash('',fbStartPages).slice(1);
window.addEventListener('storage',e=>{if(e.key===START_PAGE_KEY||e.key===null)fbUpdateStartPage()});
nav();
navigate=installNavigation(catalogue,preferred,fbInitNavigation());
render();setupNoticeRotation();fbUpdateLocationHeader();fbRequestLocationOnLoad();
if(currentPage().route==='ask') atlas.open();
}
