// Display subjects are independent of navigation ownership and tax search categories.
const subjects = {
  Education: ['book','rose','training'],
  Family: ['family','rose','familytax','support'],
  Benefits: ['family','rose','benefits'],
  Insurance: ['shield','sage','insurance-tax','everyday-insurance'],
  'Tax returns': ['receipt','blue','arrival-tax'],
  'Tax status': ['globe','blue','residency','trc'],
  'Tax on gains': ['receipt','blue','capitaltax'],
  'India income': ['bank','blue','indianinterest'],
  Commuting: ['train','blue','commute'],
  'Home office': ['laptop','blue','homeoffice'],
  Equipment: ['monitor','blue','equipment'],
  Housing: ['home','sand','housing','household'],
  Moving: ['suitcase','sage','moving','returnindia'],
  'First steps': ['checklist','sage','newcomer'],
  'Job search': ['suitcase','sage','opportunity-card'],
  Apps: ['apps','sand','everyday-apps'],
  Driving: ['car','sand','driving-licence'],
  Payslips: ['receipt','blue','salary'],
  Work: ['suitcase','blue','selfemployment'],
  'Stock plans': ['chart','blue','rsu','rsu-plans'],
  Investing: ['chart','blue','etf','fees','indianfunds'],
  Savings: ['coins','blue','products'],
  Credit: ['wallet','blue','credit'],
  Banking: ['bank','sage','accounts','nre'],
  Transfers: ['transfer','sage','remittance','incoming'],
  Pensions: ['calendar','sage','retirement','pension','epf'],
  Property: ['building','sand','property'],
  'Gifts': ['file','rose','gift'],
  Wills: ['file','rose','inherit'],
  'Scam alerts': ['shield','sand','scams','fraud']
};
const byGuide = new Map();
for (const [label,[icon,tone,...ids]] of Object.entries(subjects)) {
  for (const id of ids) {
    if (byGuide.has(id)) throw Error('Duplicate guide subject for '+id);
    byGuide.set(id,{label,icon,tone});
  }
}
export const guideSubject = id => byGuide.get(id);
