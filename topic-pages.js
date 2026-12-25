import { rateDirectory } from './gkv-rates.js?v=8d039ebcad6d';
import { examGuide } from './german-exams.js?v=8181f63140bd';
import { publicCountryPages } from './country-guides.js?v=a565976df899';
import { comparisonHTML } from './investment-comparison.js?v=1bde7c75ac41';
import { yearGuide } from './year-change.js?v=c6a792161e44';
export const registrationChecklist = '<h1>Anmeldung in Germany: address registration checklist</h1><p class="lead">Normally, register within <strong>two weeks of moving in</strong> under <a href="https://www.gesetze-im-internet.de/bmg/__17.html">§17 BMG</a>. Start with the registration instructions for the city where you moved. Search its official website for “Wohnsitz anmelden” to find the Bürgeramt, booking options and local document list.</p><h2>Prepare for your appointment</h2><ul><li>Check which passport or identity document to bring for each person registering.</li><li>Ask your housing provider for the Wohnungsgeberbestätigung confirming your move-in.</li><li>Check whether your city asks for a registration form or additional family documents.</li></ul><p><a href="https://verwaltung.bund.de/">Find registration services on the federal portal</a> · <a href="#journey/newcomer">Open the newcomer checklist</a></p>';
import { opportunityGuide, opportunityGuideHTML } from './opportunity-card.js?v=f87653a2d9ba';
import { appsGuide, appsGuideHTML } from './everyday-apps.js?v=ef0e91816472';

export const topics = [
  ...publicCountryPages,
  ['guides/germany-2027','year2027','Germany 2027 · What changes in January?', 'Compare salary contribution ceilings, minimum wage, Minijobs, insurance, Blue Card thresholds and ticket costs.',yearGuide],
  ['guides/opportunity-card', 'guide/'+opportunityGuide.id, opportunityGuide.name, opportunityGuide.summary, opportunityGuideHTML],
  ['guides/everyday-apps', 'guide/'+appsGuide.id, appsGuide.name, appsGuide.summary, appsGuideHTML],
  ['guides/investments-income-tax','invest/compare','Investments and Income Tax in Germany','Compare a year of monthly saving in Germany with a guided split or your own allocations.',comparisonHTML],
  ['guides/german-income-tax','taxguide','German income tax return: deductions and documents','Explore possible deductions and gather the records that apply to your German income tax return.'],
  ['elster-help','taxplan/prepare','ELSTER Help | File a German Tax Return in English','Follow the German form labels alongside English guidance for the 2023, 2024 and 2025 tax years.'],
  ['guides/german-tax-classes','taxclasses','German tax classes for couples and families','Compare tax class options and explore how payroll withholding affects monthly take-home pay.'],
  ['guides/anmeldung','anmeldung','Anmeldung in Germany: address registration checklist','Prepare your documents and find the registration office for your new address.', registrationChecklist],
  ['guides/health-insurance-rates','healthcompare','German health insurance rates for 2027',
    'Compare statutory insurer rates for December 2026 and January 2027. Check the source and your region before switching.',
    '<h1>German health insurance rates for 2027</h1>'+rateDirectory()+'<p><a href="guides/germany-2027/">See how contribution ceilings change in 2027</a></p>'],
  ['guides/healthcare-in-germany','healthaccess','Healthcare in Germany: doctors and appointments','Find a family doctor, arrange a specialist appointment and explore out-of-hours care.'],
  ['guides/german-exams','language/exams','German Language Exams and Test Centres in Germany','Find German language exams, citizenship testing centres by state and healthcare recognition guidance.','<h1>German exams and test centres</h1>'+examGuide],
  ['guides/german-courses','language/courses','German Courses in Germany | Local and Online Classes','Browse German courses by city and compare online providers.'],
  ['news','news','German news in English for expats','Read German policy changes, announcements and practical updates with links to official sources.']
];
