// Shared by on-device search, the site build and finbridge-ai. No DOM or network.
export const COURSE = '/guides/german-courses/';
export const EXAM = '/guides/german-exams/';
const RESIDENCE = '/guides/german-residence-permits-and-citizenship/';
const MEDICAL = '/guides/healthcare-professional-recognition-germany/';
const PAY = '/tools/german-net-salary-calculator/';
const BUDGET = '/tools/monthly-budget-calculator-germany/';
const COUNTRIES = ['india','turkiye','uk','pakistan','nepal','brazil'];
const SKIP = new Set(('a an the it its i me my mine you your we our should could would can have do does did how to why what who when where which is are am was be being been at of for from with without about in on or and if any this that these those as so into by out up more all need want find help please tell explain know show get give looking much some also use take make here there near really good best just will may required available work germany german english deutsch deutschland und wie wo wann ich suche im den das der die ein eine zu fur von mir kosten kostet mein ich kann man oder ist bitte दे के का है में क्या की और मुझे कहाँ लिए').split(' '));
const SYN = new Map();
for (const set of [
  'course courses class classes lesson lessons kurs kurse deutschkurs deutschkurse sprachkurs languageclasses कोर्स कक्षा क्लास',
  'exam exams examination examinations test tests prufung pruefung sprachprufung sprachpruefung परीक्षा',
  'learn learning lernen studieren सीखना सीखने', 'language languages sprache sprachkursen भाषा',
  'tax taxes steuer steuern टैक्स', 'salary salaries gehalt lohn payroll वेतन सैलरी',
  'gross brutto', 'net netto', 'insurance krankenkasse krankenversicherung versicherung बीमा',
  'doctor doctors arzt arztin', 'nurse nurses nursing pflege', 'apartment flat wohnung accommodation',
  'rent rental renting mieten miete किराया', 'housing homes wohnen', 'mortgage mortgages hypothek',
  'residence residency aufenthalt aufenthaltstitel', 'citizenship naturalisation naturalization einburgerung einbuergerung',
  'registration register registering anmelden anmeldung पंजीकरण', 'visa visas visum वीजा',
  'car cars auto', 'licence license fuhrerschein fuehrerschein', 'driving drive',
  'pension pensions rente', 'budget budgeting बजट', 'deduction deductions deduct deductible absetzen',
  'transfer transfers transferring send sending schicken uberweisen', 'parents parent eltern',
  'buy buying purchase purchasing kaufen', 'investment investments invest investing', 'calculator calculate calculations rechner berechnen',
  'opportunity chancenkarte', 'india indian indien भारत', 'uk britain british england', 'turkiye turkey turkei tuerkiye',
  'pakistan pakistani', 'nepal nepali nepalese', 'brazil brazilian brasil', 'student students studium',
  'family families familie', 'job jobs employment stellenangebote', 'apps app', 'move moving moved relocation umzug',
  'child children kinder kids kid', 'benefit benefits', 'fee fees price prices cost costs', 'deadline deadlines frist',
  'documents document unterlagen', 'news updates update nachrichten', 'savings saving', 'applying apply application',
  'commuting commute commuter pendlerpauschale', 'receipt receipts belege', 'dividend dividends dividenden',
  'dental dentist zahnarzt', 'payslip payslips abrechnung lohnabrechnung gehaltsabrechnung', 'etf etfs',
  'unemployment unemployed arbeitslos', 'freelancing freelancer freelance', 'letter letters brief schreiben',
  'drivinglicence fahrerlaubnis', 'marriage married marrying heirat', 'property immobilie immobilien',
  'bank banks banking', 'account accounts konto', 'return returning returns',
  'tool tools', 'checklist checklists', 'guide guides', 'health healthcare gesundheit', 'germanlanguage जर्मन'
]) {
  const words=set.split(' ');
  for(const word of words) SYN.set(word,words[0]);
}

export function plain(value) {
  return String(value || '').toLowerCase().replace(/ß/g,'ss').normalize('NFD')
    .replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{M}\d]+/gu,' ').trim();
}

export function tokens(value) {
  const unique=new Set();
  for(const word of plain(value).split(' ')) {
    if(word.length<2 || word.length>48 || SKIP.has(word) || /^\d+$/.test(word)) continue;
    unique.add(SYN.get(word) || word);
  }
  return [...unique];
}

// Public content is plain text throughout. Never execute a fetched script or render HTML.
export function clean(value) {
  return value.replace(/<[^>]*>/g,' ').replace(/&(amp|quot|apos|nbsp|lt|gt|#39|#x27|#8211|#8217);/gi,(_,k)=>
    ({amp:'&',quot:'"',apos:"'",nbsp:' ',lt:'<',gt:'>','#39':"'",'#x27':"'",'#8211':'–','#8217':'’'})[k.toLowerCase()])
    .replace(/\s+/g,' ').trim();
}

export function passages(html) {
  return html.replace(/<(script|style|select|button|textarea|svg|noscript|nav|template)\b[^>]*>[\s\S]*?<\/\1>/gi,' ')
    .replace(/<\/?(?:article|div|section|h[1-6]|p|li|dt|dd|tr|br|summary|details|ul|ol)\b[^>]*>/gi,'\n')
    .split('\n').map(clean).filter(Boolean);
}

function locations(text,schools) {
  const q=' '+plain(text)+' ';
  return schools.filter(s=>s.city && s.aliases.some(alias=>q.includes(' '+alias+' ')));
}
function followUp(q,schools) {
  // A new explicit subject must never inherit the last page or the selected profile.
  if(/^(?:and |also )?(?:what (?:does (?:it|that|this) cost|is the (?:fee|price|cost))|what about (?:the )?(?:fees?|price|costs?|documents?|deadlines?)|how (?:do|can) i (?:change|update|book|pay for|get|do|use|check) (?:it|that|this)|how long (?:does|will) (?:this|it|that) take|is there a deadline|can i do (?:it|this|that) online|what are the steps|which one|the second one|can you explain (?:that|this|more)|how about online|do i need an appointment)$/.test(q))return true;
  const place=q.replace(/^(?:(?:and|what about|how about|und|और) )?(?:(?:in|for|to|from) )?(?:the )?/,'');
  if(COUNTRIES.includes(place) || schools.some(s=>s.aliases.includes(place)))return true;
  return /^(?:(?:ok|and|also|then|what about|how about|und|और) )?(?:(?:in |for )?(?:a1|a2|b1|b2|c1|c2|online|offline|india|uk|pakistan|nepal|brazil|turkey|turkiye|202[0-9])|how much(?: is it| does (?:it|that|this) cost)?|what (?:is|are) the (?:fees?|costs?|documents|requirements|next steps)|what documents do i need|what else|how (?:long|do i apply|to apply|to register|do i register|can i apply|can i register)|where (?:do i|can i|to) (?:apply|register|book)|explain(?: more)?|tell me more|more(?: details)?|fees?|costs?|prices?|documents|requirements|deadlines?|why|is (?:that|it) (?:enough|accepted|free)|wie viel kostet (?:es|das)|kosten|कितना खर्च आएगा)$/.test(q);
}

export function contextFor(question,history,schools) {
  const questions=history.filter(m=>m.role==='user').map(m=>m.content).slice(-3);
  const related=[];
  let current=question;
  while(questions.length && followUp(plain(current),schools)){
    current=questions.pop();
    related.unshift(current);
  }
  return related;
}

function targets(q,words) {
  const paths=new Map();
  const pin=(path,score=100)=>paths.set(path,Math.max(score,paths.get(path)||0));
  const has=(...keys)=>keys.some(k=>words.includes(k));
  if(/\b(basiskonto|basic bank account|bank account without (?:an? )?(?:permanent )?address)\b/.test(q))pin('/guides/first-90-days-in-germany/',125);
  if(/\b(arbeitsuchend|arbeitssuchend|arbeitslosmeldung|jobseeker registration)\b/.test(q))pin('/glossary/arbeitslosengeld/',130);
  if(/\b(einspruch|tax assessment appeal|appeal a tax assessment)\b/.test(q))pin('/glossary/einspruch/',132);
  if(/\bschufa\b/.test(q) && /\b(free|kostenlos|datenkopie)\b/.test(q))pin('/glossary/schufa/',135);
  if(/\b(heizkostenabrechnung|stromvertrag|heating bill)\b/.test(q))pin('/guides/renting-an-apartment-in-germany/',115);
  if(/\b(parkraumbewirtschaftung|street parking|parking zones|free parking|fahrgastrechte|train delay compensation)\b/.test(q))pin('/guides/everyday-apps/',125);
  if(/\b(zuzahlung|hospital costs|hospital co payment|prescription co payment)\b/.test(q))pin('/guides/healthcare-in-germany/',135);
  const taxClass=/\b(steuerklass\w*|tax class(?:es)?|tax bracket\w*)\b|टैक्स क्लास/.test(q);
  const professional=/\b(approbation|berufserlaubnis|anerkennung|recognition|fsp|fachsprach\w*|kenntnispr\w*|medical licensing|medical german|foreign doctor|nursing qualification|(?:as|become) (?:a )?(?:doctor|nurse|physician)|nursing jobs?)\b|मान्यता/.test(q);
  const civic=/\b(einbue?rgerungstest|citizenship (?:test|exam)|naturalisation test|leben in deutschland|lid test)\b/.test(q);
  const permit=/\b(pr|blue card|blaue karte|settlement permit|niederlassungserlaubnis|permanent residence|permanent residency|aufenthalt\w*|residence permit|immigration)\b/.test(q)||has('citizenship');
  const level=/\b[abc][12]\b/.test(q);
  const explicitExam=/\b(telc|goethe zertifikat|dtz|dsh|testdaf|testcenter|prue?fung\w*|zertifikat|certificate|fsp|fachsprach\w*)\b/.test(q)||civic;
  const classes=/\b(vhs|volkshochschul\w*|integration[sk ]*kurs\w*|integration course|language school\w*|lingoda|abendakademie|sprachkurs\w*|deutschkurs\w*|speak german|learn german|german lessons|german school|deutsch lernen)\b/.test(q) ||
    has('course') && !taxClass && !/\b(driving|degree|university degree|deduct|deductible|tax deduction)\b/.test(q);
  const language=/^(german|deutsch|german language|language|german studies|germanlanguage|जर्मन|जर्मन भाषा)$/.test(q) ||
    /\b(german language|german learning|learn deutsch|language learning|goethe|deutsch als fremdsprache)\b|जर्मन (?:भाषा|सीख)/.test(q);
  const exams=explicitExam || (has('exam') && !/\b(driv\w*|fuhrerschein|theory|university exam|tax deduction)\b/.test(q));
  const trainingTax=has('course','exam') && has('deduction','tax') && !taxClass;
  if(trainingTax)pin('/guides/training-and-study-expenses-german-tax/',121);
  if(!trainingTax && (classes || language || level || exams)) {
    if(classes || (!exams && !permit && !professional))pin(COURSE,classes?121:110);
    if(exams || level || language)pin(EXAM,exams?126:level&&!classes?111:85);
  }
  if(permit && !civic)pin(RESIDENCE,123);
  if(civic)pin(RESIDENCE,80);
  if(professional || (has('doctor','nurse') && (exams || level || language)))pin(MEDICAL,125);
  else if(has('doctor') || /\b(hausarzt|hospital|appointment with|find a gp)\b/.test(q))pin('/guides/healthcare-in-germany/');
  if(taxClass)pin('/guides/german-tax-classes/',120);
  if(/\belster\b/.test(q))pin('/elster-help/',122);
  if(/\b(anmeldung|wohnsitz|wohnungsgeber\w*|burgeramt|buergeramt|meldebescheinigung|address registration|register (?:my |an |our )?(?:address|residence|flat|apartment|in germany))\b|पता .*दर्ज/.test(q))pin('/guides/anmeldung/',125);
  if(/\b(chancenkarte|opportunity card)\b/.test(q))pin('/guides/opportunity-card/',126);
  if(/\b(gkv|pkv|krankenkass\w*|krankenversicherung|health insurance|health cover)\b/.test(q))pin('/guides/health-insurance-rates/',120);
  if((has('salary','gross','net') || /\b(take home pay|paycheck|pay cheque)\b/.test(q)) && !/\b(threshold|blue card|net worth|net rent|rental income|internet|gross rent)\b/.test(q))pin(PAY,taxClass?74:112);
  if(has('payslip') || /\bpay slip\b/.test(q))pin('/guides/german-payslip-explained/',117);
  if(/\b(kindergeld|elterngeld|parental (?:leave|benefit)|child benefits?)\b/.test(q) || (has('child')&&has('benefit','entitled')))pin('/guides/child-benefit-and-parental-benefits-germany/',118);
  if(/\b(2027 changes|changes in 2027|what changes (?:in )?2027)\b/.test(q))pin('/guides/germany-2027/');
  if(has('commuting'))pin('/guides/commuting-and-home-office-tax-deductions-germany/',114);
  if(/\b(home ?office|work(?:ing)? from home|remote work)\b/.test(q))pin('/guides/home-office-tax-deduction-germany/',112);
  if(has('receipt') && !has('news') && (has('tax') || /\b(keep|save)\b/.test(q)))pin('/tools/german-tax-return-expense-tracker/');
  if(has('pension') && !has(...COUNTRIES))pin('/guides/german-pension-and-retirement-planning/');
  if(/^(invest|investing|investment|investments|how do i (?:start )?investing|how to invest)( in germany)?$/.test(q))pin('/guides/start-investing-in-germany/');
  if(/^(healthcare|health care|medical care|gesundheit)$/.test(q))pin('/guides/healthcare-in-germany/');
  if(/^(insurance|versicherung)$/.test(q)){pin('/guides/insurance-for-renters-and-families-germany/');pin('/guides/health-insurance-rates/',91)}
  if(has('visa') && !has('exam','course'))pin(RESIDENCE,83);
  if(has('gold') && !has('uk','turkiye','pakistan','nepal','brazil'))pin('/guides/buying-gold-in-germany/',117);
  if(has('budget'))pin(BUDGET,107);
  if(!has('budget','tax','buy') && /\b(rent|renting|rental|landlord|tenant|kaution|wohnung|miete|apartment|housing|flat|mietvertrag)\b|किराया/.test(q))pin('/guides/renting-an-apartment-in-germany/');
  if(/\b(double household|doppelte haushalt\w*|second home|relocation (?:costs?|expenses?))\b/.test(q)) {
    pin('/tools/double-household-relocation-costs-germany/',117);
    pin('/guides/relocation-and-double-household-tax-deductions-germany/',104);
  }
  if(has('mortgage') || (has('property','house','apartment')&&has('buy')&&!has(...COUNTRIES)))pin('/tools/germany-property-purchase-calculator/',116);
  if(/\b(moving to germany|new (?:arrival|in germany)|just (?:moved|arrived)|newcomer|first 90 days)\b/.test(q))pin('/guides/moving-to-germany-checklist/',104);
  if(/^(?:(?:what is|what s|show me) (?:the )?)?(?:(?:new|latest|recent|current|german|germany|todays) )?(?:news|updates|new|nachrichten)(?: today| in germany)?$/.test(q))pin('/news/',125);
  if(/^(german )?(tax|taxes|tax return|income tax|steuererklarung|steuererklaerung|tax deductions|tax filing)$/.test(q))pin('/guides/german-income-tax/',108);
  if(/^(all )?(calculators?|tools?)$/.test(q))pin('/tools/');
  if(/^(all )?(guides?|pages|everything|sitemap|what can you do)$/.test(q))pin('/sitemap/');
  if(/^(german )?(dictionary|glossary|financial terms)$/.test(q))pin('/guides/german-english-financial-glossary/');
  const country=words.filter(w=>COUNTRIES.includes(w)).at(-1);
  if(country){
    const root='/guides/germany-'+country+'/';
    const india=country==='india';
    const incoming=/\b(bring|bringing|into germany|to germany|nach deutschland)\b/.test(q);
    if(has('transfer') || (has('money')&&incoming)){
      if(incoming)pin(india?'/guides/bringing-money-from-india-to-germany/':root+'bringing-money-to-germany/',120);
      else {
        pin(india?'/guides/how-to-send-money-from-germany-to-india/':root+'sending-money/',120);
        if(india)pin('/tools/send-money-germany-to-india/',111);
      }
    }
    if(has('parents'))pin(india?'/guides/supporting-parents-in-india-german-tax/':root+'supporting-parents/',117);
    if(has('bank','account') && !has('interest','transfer'))pin(india?'/guides/indian-bank-accounts-after-moving-to-germany/':root+'bank-accounts/',110);
    if(has('licence'))pin(india?'/guides/indian-driving-licence-in-germany/':root+'driving-licence-in-germany/',117);
    if(!india && has('gold'))pin(root+'gold-and-customs/',117);
  }
  return paths;
}

// Generic action words should not give a new topic a false positive, e.g.
// "buy a guitar" should not return the gold and property purchase guides.
const MODIFIERS=new Set('apply applying buy learn fee news latest current recent required requirements guide tool calculator meaning definition mean does available documents use using pay find steps today now bring register book process options start need like interested provide good where different can could please need live living want keep does my much price what possible help cost local places'.split(' '));
export function searchAtlas(index,question,history=[]) {
  const {pages,terms,schools}=index;
  const previous=contextFor(question,history,schools);
  const query=[...previous,question].join(' ');
  const q=plain(query), words=tokens(query).slice(0,32);
  const pins=targets(q,words);
  // Older downloaded indexes omit questions. Keep topic matching as fallback.
  if(index.questions && Object.hasOwn(index.questions,q)){
    const page=pages[index.questions[q]];
    if(page)pins.set(page.path,250);
  }
  const cityMatches=locations(question,schools);
  const local=cityMatches.length?cityMatches:/\bonline\b/.test(plain(question))?[]:locations(query,schools);
  const matched=new Map();
  const focus=words.filter(w=>!MODIFIERS.has(w));
  const otherFocus=focus.filter(w=>!COUNTRIES.includes(w));
  for(const word of words){
    if(!Object.hasOwn(terms,word)) continue;
    const entries=terms[word];
    const rarity=Math.max(1,Math.log2((pages.length+1)/(entries.length+1)));
    for(const entry of entries){
      const id=entry>>3, weight=entry&7;
      const hit=matched.get(id)||{points:0,title:0,count:0,focus:0,subject:0};
      hit.points+=weight*rarity*(MODIFIERS.has(word)?0.35:1);
      if(!MODIFIERS.has(word))hit.focus++;
      if(otherFocus.includes(word))hit.subject++;
      if(weight>=5)hit.title++;
      hit.count++;
      matched.set(id,hit);
    }
  }
  const countries=words.filter(w=>COUNTRIES.includes(w));
  const country=countries.at(-1);
  const news=words.includes('news') || /\b(latest|current developments|breaking|recent)\b/.test(q);
  const glossary=/\b(meaning|means|definition|translation|translate|what does|auf englisch)\b/.test(q);
  const results=[];
  for(const [id,p] of pages.entries()){
    const hit=matched.get(id);
    const pin=pins.get(p.path)||0;
    const exact=plain(p.title)===q;
    if(pins.has('/news/') && /^\/news\/[^/]+\/$/.test(p.path)){
      results.push({...p,score:95-id/pages.length,pinned:false});
      continue;
    }
    if(!exact && !pin && (!hit || (focus.length && !hit.focus)))continue;
    if(!exact && !pin && country && otherFocus.length && !hit.subject)continue;
    if(!exact && !pin && !focus.length && !words.includes('news'))continue;
    const story=p.path.startsWith('/news/')&&p.path!=='/news/';
    const term=p.path.startsWith('/glossary/');
    const region=p.path.match(/^\/guides\/germany-(uk|turkiye|pakistan|nepal|brazil|india)\//)?.[1] ||
      (p.path.includes('india')?'india':'');
    if(!exact && region && country && region!==country)continue;
    if(!exact && region && !country && !pin && region!=='india')continue;
    if(exact){results.push({...p,score:400,pinned:true});continue}
    let score=pin;
    if(hit){
      if(!pin && !hit.title && hit.points<4.2)continue;
      if(!pin && country && words.length>1 && region===country && hit.count===1 && !p.path.endsWith('germany-'+country+'/'))continue;
      score+=Math.min(82,hit.points+3*hit.count);
      if(!hit.title && !pin)score*=0.82;
      if(term && hit.title)score+=glossary?32:-4;
      if(term && plain(p.title.split(' in English')[0])===q)score+=48;
      if(term && !hit.title && !glossary)score*=0.6;
      if(story && !news)score*=0.62;
      if(story && news && hit.title)score+=36;
      if(region && country===region)score+=12;
    }
    if(!pin && pins.size && hit.title<2 && score<33)continue;
    results.push({...p,score,pinned:!!pin});
  }
  results.sort((a,b)=>b.score-a.score);
  const best=results[0]?.score||0;
  const pagesFound=results.filter(p=>best===400?p.score===400:p.pinned || p.score>=Math.max(6,best*(pins.size?0.27:0.44)));
  const course=pagesFound.some(p=>p.path===COURSE);
  const providers=course?schools.filter(s=>(!s.city && /\bonline\b/.test(q))||local.includes(s)):[];
  return {pages:pagesFound,providers,previous,query,words};
}
