import { retirementLink } from './retirement-depot.js?v=7d20c7b0c963';
import { countries, countryHref, countrySections, references, india, maintenanceFactor, groupTables } from './country-data.js?v=d99b1afd0346';

// Related guides keep the route and sidebar they were opened from.
export const detailTopics = {
  'guide/driving-licence':0, gold:0, 'guide/incoming':1, 'guide/remittance':1,
  'guide/nre':2, 'guide/indianfunds':2, 'guide/support':3, 'journey/support':3,
  'guide/gift':4, 'guide/inherit':4, 'guide/property':4, 'guide/indianinterest':4,
  'guide/trc':4, 'guide/residency':4, 'guide/epf':5, 'guide/pension':5, 'guide/returnindia':5,
  'taxplan/cross':4
};
const mixed = {
  journeys:5, 'journey/newcomer':2, 'guide/newcomer':2, 'guide/moving':5,
  'guide/arrival-tax':4, 'guide/retirement':5, 'guide/capitaltax':4,
  'guide/etf':2, 'guide/credit':2, 'guide/familytax':3, 'guide/household':5,
  'guide/products':2, 'guide/insurance-tax':4, 'guide/rsu':4,
  taxguide:4, tax:4, moneycheck:2, budget:1, invest:2, 'invest/compare':3,
  doublehousehold:5, propertyplan:4, everyday:0, insights:0, location:0,
  sources:0, 'taxplan/prepare':4, 'taxplan/cases':4, 'taxplan/checks':4,
  'taxplan/export':4, healthcompare:5, ask:0
};
const customs = {"uk":"https://www.gov.uk/bringing-goods-into-uk-personal-use","turkiye":"https://www.trade.gov.tr/customs-formalities/frequently-asked-questions/import-regime","brazil":"https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior/viagens-internacionais/guia-do-viajante/entrada-no-brasil/bagagem-quadro-sintetico","pakistan":"https://fbr.gov.pk/categ/travel-guide/51149/80881/131180","nepal":"https://www.customs.gov.np/content/140/information-of-private-use-goods-that-passengers/"};
const terms = {
  uk:['ISA','Keep annual interest and investment statements for your German tax review. Check contribution rules with your UK provider.','Statutory Residence Test','Keep a UK tax-year calendar alongside the German calendar year.'],
  turkiye:['IBAN','Check the currency of the Turkish account behind the IBAN before you send money.','SGK','Compare your Turkish insurance periods with your German Versicherungsverlauf.'],
  brazil:['CPF','Use your Brazilian registration details when checking bank records. Keep your German Steuer-ID separately.','Saída Definitiva','Check both the departure notice and the departure tax return with Receita Federal.'],
  pakistan:['Roshan Digital Account','Ask which credits your account accepts while you live abroad and what changes when you return.','FBR','Keep German tax records and your travel calendar for the Federal Board of Revenue residence review.'],
  nepal:['Nepal Rastra Bank','Check the licensed payout partner for a Nepalese remittance.','PAN','Keep your Nepalese Permanent Account Number separate from your German Steuer-ID.']
};
const ext = (label,url) => '<a class="biglink" target="_blank" rel="noopener noreferrer" href="'+url.replaceAll('&','&amp;')+'">'+label+' ↗</a>';
const link = (c,i,label=countrySections[i][1]) => '<a href="'+countryHref(c,i)+'">'+label+' →</a>';
const ref = id => ext(...references[id]);
const card = (heading,body) => '<section class="card world-note"><h2>'+heading+'</h2>'+body+'</section>';
const fev = 'https://www.gesetze-im-internet.de/fev_2010/';
const duty = 'https://www.gesetze-im-internet.de/erbstg_1974/';
const topics = {
  'guide/gift':['Gifts and inheritance','Separate a gift, an inheritance and a transfer of your own savings. Record who gave what, the relationship, the date you learned of the acquisition and the value on that date. Keep the gift agreement or probate papers, bank trail and any foreign tax notice.',
    'If German notification rules apply, the usual period is three months from learning of the acquisition. Exceptions exist. Ask the inheritance tax office promptly, particularly for foreign estates or property. Check local obligations separately.'],
  'guide/property':['Property abroad','Keep purchase and sale contracts, your share of ownership, acquisition costs, dates of personal use and a rental ledger. Separate rent, mortgage interest, principal payments and repairs.',
    'For example, selling a rented flat and wiring the proceeds to Germany are separate events. Ask how the sale and rental periods should be reported in each country. Keep foreign notices and proof of tax paid.'],
  'guide/incoming':['Bringing money to Germany','Identify the source before transferring. For savings, match the original deposits with the outgoing statement. For a sale, gift or estate, retain the underlying contract or probate records.',
    'Ask the sending bank about documents and outbound restrictions. Compare the final euro credit after conversion and intermediary charges. The outbound EUR calculator works in the opposite direction.'],
  'guide/indianfunds':['Funds and investments abroad','Ask whether you may keep, buy or redeem the investment from Germany. Download purchase dates, units, fund identifiers, distributions, reinvestments, sales and tax certificates.',
    'A fund that reinvests income can still need review in Germany. Ask about fund classification and annual tax records before relying on a statement from the country of origin.'],
  'guide/indianinterest':['Foreign bank interest','Download annual statements for each account and term deposit. Record gross interest, credit dates, currency and foreign tax withheld, including amounts credited back into a deposit.',
    'For example, if 100 was credited before 10 of tax, keep records for both 100 and 10. Ask which euro conversion and foreign tax relief apply.'],
  'guide/trc':['Proof of tax residence','Ask the payer which period, certificate and signature it accepts. Contact your German Finanzamt about a residence certificate for the relevant year and keep the original request.',
    'Confirm that the relief you want exists for that income and year before applying. A registration confirmation alone does not determine treaty residence.'],
  'guide/pension':['Pension records across borders','Request your German Versicherungsverlauf. Check employment dates against payslips and pension statements. Ask Deutsche Rentenversicherung to clarify gaps and confirm what happens if you move.',
    'Before deciding on a contribution refund, request a written comparison of eligibility, future benefits and any rights you would give up. Keep your insurance number, payment details and forwarding address.']
};
topics['guide/inherit']=topics['guide/gift'];
topics['guide/epf']=topics['guide/pension'];
export function detailHTML(route,c){
  const name=c.slug==='uk'?'the UK':c.name;
  const title=(h,p)=>'<div class="eyebrow page-kicker">Germany ↔ '+c.name+'</div><h1 class="h1">'+h+'</h1><p class="lead">'+p+'</p>';
  if(route==='guide/driving-licence')return title('Driving in Germany with a licence from '+name,'Choose the country that issued your private car licence. Your citizenship can be different.')+
    card('When can I drive?', '<p>For a valid, recognised non-EU/EEA licence, the usual period is six months from establishing normal residence in Germany. A pending exchange does not extend it. Check validity, translations and any restrictions with your local Führerscheinstelle before driving.</p>')+
    card('Exchanging a licence from '+name,'<p>'+(c.slug==='uk'?'The United Kingdom is listed in Annex 11. An eligible UK car licence normally exchanges without theory or practical tests. The authority may request an eye test. Tell it if your licence was exchanged from another country.':'For an ordinary car licence from '+name+', normally plan for both theory and practical tests. Ask the office what evidence, eye test, first aid certificate and translation it requires before booking.')+'</p><p>Bring your original licence, identity document, biometric photo and evidence of residence. If your card was renewed or replaced, obtain the date the category was first granted and proof of continuous validity. Check any gap or new category with the office.</p>')+
    card('Check your case',[ext('Recognition · §29',fev+'__29.html'),ext('Exchange · §31',fev+'__31.html'),ext('Tests by issuing country · Annex 11',fev+'anlage_11.html')].join(' · '));
  if(route==='gold')return title('Taking gold to '+name,'Check your route, what you are carrying and who owns it before travelling.')+
    card('Before you travel','<p>List jewellery, coins and bullion separately with weight, purity, value and proof of purchase. Identify personal items you will bring back, gifts and goods for sale. Ask German customs about proof of prior ownership, cash declaration rules and re-entry.</p><p>Ask the destination authority which declarations, import restrictions and duties apply to your items and travel date. Check transit countries separately.</p>'+ext('Customs guidance for '+name,customs[c.slug])+' · '+ext('German customs','https://www.zoll.de/EN/Home/home_node.html'));
  const item=topics[route];
  if(!item)return '';
  const [heading,lead,example]=item;
  const pension=item===topics['guide/pension'],gift=item===topics['guide/gift'];
  const notes=pension?c.returning:c.tax;
  const refs=pension?c.returnSources:c.taxSources;
  return title(heading+' · '+c.name,lead)+card('What to document','<p>'+example+'</p>')+(route==='guide/pension'?retirementLink:'')+
    card('Checks for '+name, notes.map(([label,copy])=>'<p><b>'+label+'</b><br>'+copy+'</p>').join(''))+
    card('Official references',(gift?ext('German tax scope',duty+'__2.html')+' · '+ext('Notification · §30',duty+'__30.html'):pension?ext('German Pension Insurance','https://www.deutsche-rentenversicherung.de/'):ext('German foreign tax relief · §34c','https://www.gesetze-im-internet.de/estg/__34c.html'))+' · '+refs.map(ref).join(' · '));
}
export function guideAddress(route,c){
  return '#'+route+(c.slug==='india'?'':'?country='+c.slug);
}
export function extraSteps(c,key){
  const name=c.slug==='uk'?'the UK':c.name;
  const more=(route,label)=>'<a href="'+guideAddress(route,c)+'">'+label+' →</a>';
  const links={
    overview:[['guide/driving-licence','Driving licence'],['guide/property','Property abroad'],['guide/gift','Gifts and inheritance'],['guide/pension','Pension records'],['gold','Travel with gold']],
    transfers:[['guide/incoming','Bringing money to Germany'],['guide/gift','Gifts and inheritance'],['gold','Gold and customs']],
    accounts:[['guide/indianinterest','Bank interest'],['guide/indianfunds','Funds and investments']],
    tax:[['guide/trc','Proof of residence'],['guide/property','Property abroad'],['guide/gift','Gifts and inheritance']],
    return:[['guide/pension','Pension records'],['guide/property','Property abroad']]
  };
  if(key==='support')return card('Prepare your German tax return','<p>For a parent living in '+name+', the 2025 and 2026 country factor is <strong>'+100*maintenanceFactor(2026,c.slug)+'%</strong>. This adjusts the ceiling and relevant income allowance. Eligibility, months supported, income and other contributors can reduce the result.</p><p>Collect a separate Unterhaltserklärung for each parent. Match bank payments to the months of support and separate gifts and transfer fees. In Mein ELSTER, open <b>Anlage Unterhalt</b> for the correct year. Check household members, dates, support and the recipient’s own income against your records.</p><div class="world-links"><a href="#taxplan/parents?country='+c.slug+'">Open parent-support worksheet →</a>'+ext('ELSTER filing help','https://www.elster.de/eportal/helpGlobal?themaGlobal=help_est_ufa_10_2025')+' '+ext('BMF 2025',groupTables[2025])+' '+ext('BMF 2026',groupTables[2026])+'</div>');
  return '<div class="world-links world-more">'+(links[key]||[]).map(pair=>more(...pair)).join('')+'</div>';
}

export function selectedContext(raw){
  const [base,suffix]=raw.split('?country=');
  const route=base.replace(/^topic\/[^/]+\//,'');
  const country=countries.find(c=>c.slug===suffix);
  if(!country || !(Object.hasOwn(detailTopics,route)||route==='taxplan/parents'||countrySections.some(x=>x[2]===route)))return {base:raw};
  return {base,country};
}

export function countryOptions(selected='',prompt='Choose country'){
  return (prompt?'<option value="">'+prompt+'</option>':'')+countries.map(c=>'<option value="'+c.slug+'"'+(selected===c.slug?' selected':'')+'>'+c.name+'</option>').join('');
}
function preview(c,i){
  if(c.slug==='india')return i===1?india.transfer:india.intro;
  return [c.intro,c.transfer,c.accounts[0][1],c.support,c.tax[0][1],c.returning[0][1]][i];
}
function bridge(root){
  const h=root.querySelector('#languageConcepts');
  if(!h)return;
  const section=h.parentElement, grid=section.nextElementSibling, original=grid.innerHTML;
  section.insertAdjacentHTML('afterend','<label class="world-choice">Compare terms with Germany<select>'+countryOptions('india','')+'</select></label>');
  const picker=section.nextElementSibling.querySelector('select');
  picker.onchange=()=>{
    const c=countries.find(c=>c.slug===picker.value);
    if(c.slug==='india'){grid.innerHTML=original;return;}
    const [a,b,d,e]=terms[c.slug];
    grid.innerHTML=card(a,'<p>'+b+'</p>'+link(c,2))+card(d,'<p>'+e+'</p>'+link(c,['uk','pakistan','brazil'].includes(c.slug)?4:5));
  };
}
export function mountContext(root,route,country,navigate){
  if(route.startsWith('language'))return bridge(root);
  if(route==='taxplan/parents'){
    const field=root.querySelector('#twForm [name=country]');
    if(field && country && field.value!==country.slug){
      if(!field.value){field.value=country.slug;field.dispatchEvent(new Event('change',{bubbles:true}));}
      else field.closest('form').insertAdjacentHTML('beforebegin','<p class="note">You opened the guide for '+country.name+'. The saved worksheet has a different residence. Check the recipients and payments before changing it.</p>');
    }
    return;
  }
  const header=root.querySelector('#atlasTopicNav');
  const detail=Object.hasOwn(detailTopics,route);
  const native=countrySections.findIndex(([, ,key])=>key===route && !key.startsWith('topic/'));
  const cross=header?.dataset.section==='crossborder';
  const base=(document.body.dataset.page||route).split('?country=')[0];
  if(cross && (detail||native>=0)){
    if(detail)for(const select of document.querySelectorAll('.abroad-picker')){
      for(const [i,c] of countries.entries())select.options[i].value=guideAddress(base,c);
    }
    return;
  }
  const single=detail||native>=0;
  if(!single&&!Object.hasOwn(mixed,route))return;
  const anchor=(route==='taxplan/cross'&&root.querySelector('.fb-tax-plan-nav'))||root.querySelector('.lead')||root.querySelector('h1');
  if(!anchor)return;
  const box=document.createElement('section');
  box.className='world-context';
  const label=route==='guide/driving-licence'?'Licence issued in':route==='gold'?'Destination':single?'Country for this guide':'Country guides';
  box.innerHTML='<label class="world-choice">'+label+'<select>'+countryOptions(country?.slug||(single?'india':''),single?'':'Choose country')+'</select></label><div class="world-result" aria-live="polite"></div>';
  if(route==='journey/newcomer')root.querySelector('#newcomerAudience').closest('.card').after(box);
  else anchor.after(box);
  const select=box.querySelector('select'),out=box.lastElementChild;
  const destinations=[...root.querySelectorAll('a[href^="#"]')].map(a=>[a,a.getAttribute('href')]);
  select.onchange=()=>{
    const c=countries.find(item=>item.slug===select.value);
    if(single){navigate(guideAddress(base,c).slice(1));return;}
    history.replaceState({...history.state,atlasGuideChoice:select.value},'');
    const index=mixed[route];
    const indices=[...new Set([index,0,...(route==='journeys'?[3]:route==='moneycheck'?[3,4,5]:route==='invest'?[4]:[])])];
    out.innerHTML=c?'<p>'+preview(c,index)+'</p><div class="world-links">'+indices.map(i=>link(c,i,i===0?'Germany ↔ '+c.name:undefined)).join('')+
      (route==='propertyplan'?'<a href="'+guideAddress('guide/property',c)+'">Property in '+c.name+' →</a>':'')+
      (['everyday','journey/newcomer'].includes(route)?'<a href="'+guideAddress('guide/driving-licence',c)+'">Driving licence →</a>':'')+'</div>':'';
    if(['insights','sources'].includes(route))return;
    for(const [a,href] of destinations){
      const path=href.slice(1),key=path.replace(/^topic\/[^/]+\//,'');
      if(!Object.hasOwn(detailTopics,key)&&!countrySections.some(([, ,r])=>key===r))continue;
      if(/\bindia(n)?\b/i.test(a.textContent))continue;
      a.setAttribute('href',!c?href:key==='topic/crossborder'?countryHref(c):guideAddress(path,c));
    }
  };
  if(!single && countries.some(c=>c.slug===history.state?.atlasGuideChoice)){
    select.value=history.state.atlasGuideChoice;
    select.onchange();
  }
}
