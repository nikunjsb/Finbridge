import { countries, countrySections, countryHref, references, india, tabsForCountry } from './country-data.js?v=d99b1afd0346';
import { extraSteps, guideAddress } from './country-context.js?v=ab9847c98c4e';
import { destinationQuote } from './tax-rules.js?v=c72c1257fa80';

const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const destination = country => country.slug === 'uk' ? 'the UK' : country.name;

export function countryLinks(active) {
  return '<nav class="abroad-links" aria-label="Country guides">' +
    countries.map(c => {
      const href = active ? countryHref(c) : 'guides/germany-' + c.slug + '/';
      const current = active?.slug === c.slug ? ' aria-current="page"' : '';
      return '<a href="' + href + '"' + current + '>' + esc(c.name) + '</a>';
    }).join('') + '</nav>';
}

function sources(ids) {
  return '<section class="atlas-official-sources abroad-sources"><div><span class="eyebrow">Official sources</span>' +
    '<p>Reviewed 15 December 2026. Check the rules for the year and circumstances that apply to you.</p></div><ul>' +
    [...new Set(ids)].map(id => {
      const [label, url] = references[id];
      return '<li><a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + ' ↗</a></li>';
    }).join('') + '</ul></section>';
}

export function countryIntro(country) {
  return '<div class="atlas-topic-intro">' +
    '<div class="eyebrow">AtlasEveryday / Country guide</div><h1>Germany ↔ ' + esc(country.name) +
    '</h1><p>' + esc(country.intro) + '</p>' + countryLinks(country) + '</div>' +
    '<section class="atlas-topic-start atlas-tone-sage"><div><span class="eyebrow">EUR → ' + country.currency +
    '</span><h2>How much will arrive?</h2><p>Compare two quotes for the same euro amount, including fees at both ends.</p></div>' +
    '<a class="button" href="' + countryHref(country,1) + '">Compare transfers →</a></section>';
}

export function countryOverview(country) {
  const tabs = tabsForCountry(country);
  const items = country.slug === india.slug ? [
    'Check your Indian accounts and what to ask the bank about a change of residence.',
    'Prepare evidence of financial support and your parents’ circumstances.',
    'Review Indian residence tests and check the German side separately.',
    'Plan the move, from German contracts to banking and pension records.'
  ] : [country.accounts[0][1], country.support, country.tax[0][1], country.returning[0][1]];
  return '<div class="atlas-portal atlas-topic-page abroad-overview">' + countryIntro(country) +
    '<div class="atlas-tool-grid abroad-topics">' + items.map((copy,i) =>
      '<a class="atlas-link-card" href="' + countryHref(country,i+2) + '"><div><h3>' + tabs[i+2][1] + ' →</h3><p>' + esc(copy) + '</p></div></a>'
    ).join('') + '</div>' + (country.slug === 'india' ? '' : extraSteps(country,'overview')) + sources([...country.bankSources, ...(country.taxSources || [])]) + '</div>';
}

// Each landing page has real, crawlable links and the same route as the app.
// The interactive India overview retains its additional bank and tax tools.
export const publicCountryPages = countries.map(country => [
  'guides/germany-' + country.slug, countryHref(country).slice(1),
  'Germany and ' + destination(country) + ' · Banking, transfers and moving back',
  country.intro, countryOverview(country)
]);

// The caller passes the same normalised terms used by site search.
export function countrySearchMatches(query) {
  query = query.replace(/\bsaida definitiva\b/g, 'brasil saida definitiva');
  const terms = new Set(query.replace(/\b(united kingdom|northern ireland|u k)\b/g, 'uk').split(' '));
  const country = countries.find(c => c.aliases.split(' ').some(word => terms.has(word)));
  if (!country) return [];
  const specific = [
    [/licen[cs]e|fuhrerschein|driving/, 'driving-licence','Driving licence'],
    [/inherit|gift/, 'gift','Gifts and inheritance'],
    [/property|rent(al)? income/, 'property','Property abroad'],
    [/gold|jewellery/,'gold','Gold and customs'],
    [/bank interest/,'indianinterest','Bank interest'],
    [/invest|funds/,'indianfunds','Investments'],
    [/pension/,'pension','Pension records']
  ].find(([re])=>re.test(query));
  const kinds = [
    ['support', /parent|unterhalt|family support|maintenance/],
    ['return', /moving back|move back|leaving germany|returning|return home|pension|\b(inss|cnis)\b/],
    ['tax', /tax|residen|dba|treaty|hmrc|fbr|saida definitiva|\b(csdp|dsdp)\b/],
    ['transfers', /transfer|send|quote|remit|exchange|money|\bpix\b/],
    ['accounts', /bank|account|iban|roshan|\b(cpf|isa|rda|nr[eo]|fcnr)\b/],
    ['return', /return/]
  ];
  const kind = kinds.find(([,pattern]) => pattern.test(query))?.[0] || 'overview';
  const result = key => {
    const index = countrySections.findIndex(([id]) => id === key);
    const label = countrySections[index][1];
    return {id:countryHref(country,index).slice(1),title:'Germany ↔ ' + country.name + ' · ' + label,
      summary:index ? label + ' between Germany and ' + destination(country) + '.' : country.intro,
      country:country.slug};
  };
  if(specific){
    const [,id,label]=specific;
    return [{id:guideAddress(id==='gold'?id:'guide/'+id,country).slice(1),title:country.name+' · '+label,summary:'Germany ↔ '+country.name,country:country.slug},result('overview')];
  }
  return kind === 'overview' ? [result(kind)] : [result(kind), result('overview')];
}

export function comparePayments(country, input) {
  if (!countries.some(c => c.slug === country?.slug && c.currency === country.currency)) throw Error('Choose a supported country.');
  const debit = Number(input.debit);
  if (!Number.isFinite(debit) || debit <= 0) throw Error('Enter a positive euro amount.');
  const quote = letter => {
    const value = key => input[key + letter];
    if (Number(value('fee')) >= debit) throw Error('Quote ' + letter + ' must leave some euros to convert.');
    return destinationQuote(debit, {
      feeEUR: value('fee'), rate: value('rate'), recipientFee: value('deduction')
    }, country.currency);
  };
  const a = quote('A').received, b = quote('B').received;
  return {a, b, difference: Math.round(Math.abs(a-b)*100)/100, winner: a === b ? '' : a > b ? 'A' : 'B'};
}

export function quoteForm(country) {
  const cur = country.currency;
  const field = (name,label,rate=false) => '<label class="field">' + label +
    '<input type="number" inputmode="decimal" name="' + name + '" required ' +
    (rate ? 'min="0.000001" step="any"' : name === 'debit' ? 'min="0.01" step="0.01"' : 'min="0" step="0.01" value="0"') + '></label>';
  return '<form id="abroad-quotes" class="card" autocomplete="off"><h2>Compare EUR → ' + cur + ' transfers</h2>' +
    '<p>Use two quotes from the same time. Enter the total you will pay, including the euro fee. Rates come from your providers.</p>' +
    field('debit','Total paid in Germany (EUR)') + '<div class="abroad-quotes">' +
    ['A','B'].map(q => '<fieldset><legend>Quote ' + q + '</legend>' + field('fee'+q,'Sending fee (EUR)') +
      field('rate'+q,cur + ' per euro',true) + field('deduction'+q,'Receiving fees (' + cur + ')') + '</fieldset>').join('') +
    '</div><p>Enter only fees that are separate from the quoted rate. The receiving fee is deducted after conversion.</p>' +
    '<button class="button" type="submit">Compare payouts</button> <button class="button secondary" type="reset">Clear</button>' +
    '<output aria-live="polite"></output><p class="muted">Estimates only. The figures stay on this page. No payment is made.</p></form>';
}

function mountQuotes(form, country) {
  const out = form.querySelector('output');
  const clear = () => { out.textContent = ''; };
  form.addEventListener('input',clear);
  form.addEventListener('reset',clear);
  form.addEventListener('submit',event => {
    event.preventDefault();
    try {
      const result = comparePayments(country, Object.fromEntries(new FormData(form)));
      const money = n => new Intl.NumberFormat('en-GB',{style:'currency',currency:country.currency,currencyDisplay:'code'}).format(n);
      out.textContent = 'Quote A · ' + money(result.a) + '\nQuote B · ' + money(result.b) + '\n' +
        (result.winner ? 'Quote ' + result.winner + ' delivers ' + money(result.difference) + ' more.' : 'Both quotes deliver the same amount.');
    } catch (error) {
      out.textContent = error.message;
    }
  });
}

function checklist(items) {
  return '<section class="card abroad-checks"><div class="abroad-progress"><h2>Preparation checklist</h2>' +
    '<span role="status"></span></div>' + items.map(([name,detail]) =>
    '<label class="fb-step"><input type="checkbox"><span class="fb-step-copy"><b>' + esc(name) +
    '</b><small>' + esc(detail) + '</small></span></label>').join('') +
    '<p class="muted">Checks last for this browser tab when session storage is available.</p>' +
    '<button type="button" class="button secondary">Reset checklist</button></section>';
}

export function mountCountryTools(root, page) {
  const form = root.querySelector('#abroad-quotes');
  if (form) mountQuotes(form, page?.country || india);
  const list = root.querySelector('.abroad-checks');
  if (!list || !page) return;
  const boxes = [...list.querySelectorAll('input')];
  const key = 'atlas-country-check-v1:' + page.route;
  try {
    const saved = sessionStorage.getItem(key) || '';
    boxes.forEach((box,i) => { box.checked = saved[i] === '1'; });
  } catch {}
  const count = () => {
    const done = boxes.filter(box=>box.checked).length;
    list.querySelector('[role=status]').textContent = done + ' of ' + boxes.length + ' done';
  };
  count();
  list.addEventListener('change', () => {
    count();
    try { sessionStorage.setItem(key,boxes.map(box=>box.checked?'1':'0').join('')); } catch {}
  });
  list.querySelector('button').onclick = () => {
    boxes.forEach(box=>{box.checked=false;});
    count();
    try { sessionStorage.removeItem(key); } catch {}
  };
}

export function renderCountryPage(page) {
  return countryBody(page) + (page.key==='overview'?'':extraSteps(page.country,page.key));
}
function countryBody({country,key}) {
  if (key === 'overview') return countryOverview(country);
  const place = destination(country);
  const section = (heading,lead) => '<div class="eyebrow page-kicker">Germany ↔ ' + esc(country.name) +
    '</div><h1 class="h1">' + esc(heading) + '</h1><p class="lead">' + esc(lead) + '</p>';
  const note = '<p class="muted">Use this checklist to prepare for a conversation with a qualified adviser. It cannot determine eligibility, residence or tax due.</p>';
  switch (key) {
    case 'transfers':
      return section('Sending money to ' + place, country.transfer) + quoteForm(country) + sources(['transfer', ...country.bankSources]);
    case 'accounts':
      return section('Bank accounts in ' + place, 'Check access from Germany before you need to make a payment or update your details.') +
        checklist(country.accounts) + sources(country.bankSources);
    case 'support':
      return section('Supporting parents in ' + place, country.support) + checklist([
        ['Document the need for support','Record each parent’s income, assets, household members and other contributors. Keep evidence for the months you supported them.'],
        ['Choose a traceable payment','For German maintenance claims from 2025, monetary support generally has to be transferred to the supported person’s account. Ask about special cases before using a third party.'],
        ['Match the two payment records','Keep the EUR debit, transfer receipt, recipient name and ' + country.currency + ' credit. Record the date and keep fees separate from support.'],
        ['Prepare for the German tax office','Check the correct country adjustment for the tax year. Ask about the Unterhaltserklärung, supporting certificates and any German translations required.']
      ]) + note + sources(['family','support']);
    case 'tax':
      return section('Tax residence in Germany and ' + place,'Start with a dated record of homes, work and travel in both countries.') +
        checklist([['Check the German side','A home or habitual abode in Germany can create unlimited German income tax liability. Record when your accommodation was available and when you were actually present.'], ...country.tax]) +
        note + sources(['germanTax', ...country.taxSources]);
    case 'return':
      return section('Moving back to ' + place,'Prepare your German departure and the first few weeks after you arrive.') + checklist([
        ['Confirm your last day in the home','Arrange the handover, meter readings, contract end dates and a forwarding address. Download your payslips and insurance history.'],
        ['Plan your Abmeldung','If you move out without taking another home in Germany, deregister within two weeks after moving out. You can do this from one week before the move. Keep the confirmation.'],
        ...country.returning
      ]) + sources(['move', ...country.returnSources]);
  }
}
