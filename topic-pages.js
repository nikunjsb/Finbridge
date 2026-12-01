export const registrationChecklist = '<h1>Anmeldung in Germany: address registration checklist</h1><p>Start with the registration instructions for the city where you moved. Search its official website for “Wohnsitz anmelden” to find the Bürgeramt, booking options and local document list.</p><h2>Prepare for your appointment</h2><ul><li>Check which passport or identity document to bring for each person registering.</li><li>Ask your housing provider for the Wohnungsgeberbestätigung confirming your move-in.</li><li>Check whether your city asks for a registration form or additional family documents.</li></ul><p><a href="https://verwaltung.bund.de/">Find registration services on the federal portal</a> · <a href="#journey/newcomer">Open the newcomer checklist</a></p>';
import { opportunityGuide, opportunityGuideHTML } from './opportunity-card.js?v=f87653a2d9ba';
import { appsGuide, appsGuideHTML } from './everyday-apps.js?v=32c27cd249e4';

export const topics = [
  ['guides/opportunity-card', 'guide/'+opportunityGuide.id, opportunityGuide.name, opportunityGuide.summary, opportunityGuideHTML],
  ['guides/everyday-apps', 'guide/'+appsGuide.id, appsGuide.name, appsGuide.summary, appsGuideHTML],
  ['guides/german-income-tax','taxguide','German income tax return: deductions and documents','Explore possible deductions and gather the records that apply to your German income tax return.'],
  ['guides/elster-in-english','taxplan/prepare','ELSTER in English: prepare your German income tax return','Follow the German form labels alongside English guidance for the 2023, 2024 and 2025 tax years.'],
  ['guides/german-tax-classes','taxclasses','German tax classes for couples and families','Compare tax class options and explore how payroll withholding affects monthly take-home pay.'],
  ['guides/anmeldung','anmeldung','Anmeldung in Germany: address registration checklist','Prepare your documents and find the registration office for your new address.', registrationChecklist],
  ['guides/healthcare-in-germany','healthaccess','Healthcare in Germany: doctors and appointments','Find a family doctor, arrange a specialist appointment and explore out-of-hours care.'],
  ['guides/german-courses','language/courses','Find German classes online and in person','Browse German courses by city and compare online providers.'],
  ['news','news','German news in English for expats','Read German policy changes, announcements and practical updates with links to official sources.']
];
