// G and F for the German Übergangsbereich. 2027 remains a provisional comparison.
const bands = {2025:[556,.6683],2026:[603,.6619],2027:[633,.7683]};
const cents = v => Math.round((v+1e-9)*100)/100;
function scenarios(p){
  const years=p.year==='compare'?[2026,2027]:[Number(p.year)];
  const base=Number(p.gross)/(p.basis==='annual'?Number(p.payments):1);
  return years.map(year=>{
    const monthly=cents(base*(p.year==='compare'&&year===2026?1:1+Number(p.raise||0)/100));
    const [limit,factor]=bands[year];
    const kind=p.jobType==='apprentice'?'Apprenticeship':monthly<=limit?'Minijob':monthly<=2000?'Midijob':'Regular pay';
    const student=p.jobType==='student'&&kind!=='Minijob';
    return {year,monthly,kind,student,limit,factor,label:(student?'Werkstudent · ':'')+kind};
  });
}
export function needsWageTax(p){
  return p.miniTax==='class'||scenarios(p).some(c=>c.kind!=='Minijob');
}
export function updateSalaryOptions(form){
  const p=Object.fromEntries(new FormData(form)), cases=scenarios(p);
  const valid=cases.every(x=>Number.isFinite(x.monthly)&&x.monthly>0);
  const mini=valid&&cases.some(x=>x.kind==='Minijob');
  form.querySelector('#miniSettings').hidden=!mini;
  form.querySelector('#payBand').textContent=valid?
    (cases.some(x=>x.kind==='Midijob')?'Reduced employee contributions applied automatically.':'')+
    (mini?' Check pension and tax under Job & insurance.':''):'';
}
// Annual units match the payroll callback. Round each contribution per payslip.
function payDeductions(p,scenario,rate,regular){
  const {monthly:m,kind,student,limit,factor,year}=scenario;
  const empty={health:0,care:0,pension:0,unemployment:0};
  if(kind==='Apprenticeship')return m<=325?empty:regular;
  if(kind==='Minijob'){
    const employer=p.miniEmployer==='home' ? .05 : .15;
    const pension=p.miniPension==='exempt'?0:cents(cents(Math.max(m,175)*.186)-cents(m*employer));
    return {...empty,pension:pension*12};
  }
  if(kind==='Regular pay')return student?{...empty,pension:regular.pension}:regular;
  // DRV formulas: employee base for ordinary shares, combined base for childless surcharge.
  const share=(m-limit)/(2000-limit);
  const employee=cents(2000*share);
  const combined=cents(factor*limit+(2000-factor*limit)*share);
  const pension=cents(employee*.093)*12;
  if(student)return {...empty,pension};
  const careRate=(p.state==='Saxony (Sachsen)' ? .023 : .018)-({two:1,three:2,four:3,five:4}[p.care]||0)*.0025;
  const surcharge=p.care==='none'?cents(combined*(year===2027 ? .009 : .006)):0;
  return {pension,unemployment:cents(employee*.013)*12,
    health:(cents(employee*.073)+cents(employee*rate/200))*12,
    care:(cents(employee*careRate)+surcharge)*12};
}
function amount(p,num,key,label,max=300000,initial=0) {
  return `<label class="field">${label}<input type="number" step=".01" min="0" max="${max}" name="${key}" value="${num(p[key],initial)}"></label>`;
}
export function salaryControls(p,options,num) {
  return `${amount(p,num,'gross','Gross pay (€)',960000,4000)}
  <label class="field">Pay period<select name="basis">${options([['month','Monthly'],['annual','Annual']],p.basis||'month')}</select></label>
  <label class="field">Calculation year<select name="year">${options([
    [2025,'2025'],[2026,'2026'],[2027,'2027 · provisional'],['compare','Compare 2026 and 2027']
  ],p.year||2026)}</select></label>`;
}
export function employmentControls(p,options) {
  return `
  <label class="field">Employment type<select name="jobType">${options([['regular','Employee · automatic'],['student','Werkstudent'],['apprentice','Ausbildung · apprentice']],p.jobType||'regular')}</select></label>
  <div style="grid-column:1/-1">

    <p>For one regular job, enter your gross pay. Select Werkstudent only if payroll applies student status. Apprentices should select Ausbildung even on low pay.</p>
    <div id="miniSettings" hidden>
      <label class="field">Minijob employer<select name="miniEmployer">${options([['business','Business or organisation'],['home','Private household']],p.miniEmployer)}</select></label>
      <label class="field">Minijob pension<select name="miniPension">${options([['pay','Pay my pension share'],['exempt','Exemption confirmed by payroll']],p.miniPension)}</select></label>
      <label class="field">Minijob tax<select name="miniTax">${options([['employer','Employer covers flat tax'],['employee','2% deducted from my pay'],['class','Individual tax class']],p.miniTax)}</select></label>
      <p>Check your payslip. Only select the exemption if it applies to this job. Tax class and church tax are used only for individual taxation.</p>
    </div>
  </div>
  `;
}
export function salaryExtras(p,options,num) {
  return `<details style="grid-column:1/-1"><summary>Advanced · extra pay, raise and insurance</summary>
  <label class="field">Salary payments per year<select name="payments">${options([12,13,13.5,13.8].map(n=>[n,n]),p.payments||12)}</select></label>
  <p>Annual pay includes extra months. Enter separate bonuses only once, below.</p>
  ${amount(p,num,'holiday','Holiday pay (€)')}
  ${amount(p,num,'christmas','Christmas pay (€)')}
  ${amount(p,num,'bonus','Other annual bonus (€)')}
  ${amount(p,num,'raise','Simulated base pay increase (%)',100)}
  <p>In comparison mode the raise applies to 2027 only. Enter a different insurer rate below if needed.</p>
  <label class="field">2027 additional rate (%) · blank uses main rate<input type="number" name="nextRate" min="0" max="10" step=".01" value="${p.nextRate ? num(p.nextRate,0):''}"></label>
  ${amount(p,num,'privateCost','Optional private health + care, monthly after employer subsidy (€)',10000)}
  <p>Compare costs using a personal quote. Eligibility and private insurance tax treatment require a separate check.</p></details>`;
}
// Use the same monthly components as the payslip table, including flat Minijob tax.
function paySummary(r,money) {
  const parts=[
    ['take','Take-home pay',r.net],
    ['tax','Taxes',r.wage+r.solidarity+r.church+r.flatTax],
    ['cover','Health & care',r.health+r.care],
    ['retire','Pension & unemployment',r.pension+r.unemployment]
  ];
  const bar=parts.map(([key,,value])=>`<span class="pay-${key}" style="width:${100*Math.max(0,value)/r.monthly}%"></span>`).join('');
  const key=parts.map(([key,label,value])=>`<div><dt><i class="pay-${key}"></i>${label}</dt><dd>${money(value)}</dd></div>`).join('');
  return `    <p class="pay-caption">Annual net covers 12 regular months. Extra payments and bonuses are excluded.</p>
    <div class="pay-gross">Monthly gross <strong>${money(r.monthly)}</strong></div>
    ${r.net>=0?`<div class="pay-bar" aria-hidden="true">${bar}</div>`:''}
    <dl class="pay-key">${key}</dl>`;
}
export function salaryReport(p,calculate,money) {
  const compare=p.year==='compare';
  const years=compare?[2026,2027]:[Number(p.year)];
  const payments=Number(p.payments);
  const bonuses=Number(p.holiday||0)+Number(p.christmas||0)+Number(p.bonus||0);
  const cases=scenarios(p);
  const results=cases.map(scenario=>{
    const {year,monthly,kind,limit}=scenario;
    const rate=Number(year===2027 && p.nextRate!=null && p.nextRate!==''?p.nextRate:p.rate);
    if(!Number.isFinite(monthly)||monthly<=0||monthly>80000)
      throw Error('Enter positive monthly gross pay up to €80,000');
    const average=cents((monthly*payments+bonuses)/12);
    if((kind==='Minijob'&&average>limit)||(kind==='Midijob'&&average>2000))
      throw Error('Regular extras may change your insurance category. Check your average monthly earnings with payroll and use that amount with 12 payments and no extras for an average estimate');
    const annual=monthly*12;
    const flat=kind==='Minijob'&&p.miniTax!=='class';
    const payroll=flat?{tax:{all:0,wage:0,solz:0,church:0}}:calculate(year,annual,rate,scenario);
    const tax=payroll.tax;
    const flatTax=flat&&p.miniTax==='employee'?cents(monthly*.02):0;
    const social=payDeductions(p,scenario,rate,payroll.social);
    if(social.pension+flatTax*12>annual)throw Error('The minimum pension contribution exceeds pay. Ask payroll to check your pension status');
    const contributions=social.health+social.care+social.pension+social.unemployment;
    const net=(annual-tax.all-contributions)/12-flatTax;
    if(!Number.isFinite(net))throw Error('Check the payroll inputs');
    return {monthly,flatTax,net,annualNet:net*12,package:monthly*payments+bonuses,
      wage:tax.wage/12,solidarity:tax.solz/12,church:tax.church/12,
      pension:social.pension/12,unemployment:social.unemployment/12,
      health:social.health/12,care:social.care/12,
      difference:(social.health+social.care)/12-Number(p.privateCost)};
  });
  const primary=results.at(-1);
  const labels={monthly:'Monthly gross',wage:'Wage tax',solidarity:'Solidarity surcharge',church:'Church tax',
    pension:'Pension',unemployment:'Unemployment',health:'Health',care:'Care',net:'Monthly net',annualNet:'Regular annual net',package:'Annual gross incl. extras'};
  if(results.some(r=>r.flatTax))labels.flatTax='Minijob flat tax';
  if(Number(p.privateCost)>0 && !cases.some(c=>c.student||c.kind==='Minijob'))labels.difference='Public minus private monthly cost';
  const rows=Object.entries(labels).map(([key,label])=>{
    const values=results.map(r=>r[key]);
    if(compare)values.push(values[1]-values[0]);
    return `<tr><th scope="row">${label}</th>${values.map(v=>'<td>'+money(v)+'</td>').join('')}</tr>`;
  }).join('');
  const totals=`<div class="pay-year">${cases.map(c=>c.year+" · "+c.label).join(" / ")}${years.at(-1)===2027?' · provisional':''}</div>
    <div class="pay-totals">
      <div>${compare?'2027 ':''}Monthly net<strong>${money(primary.net)}</strong></div>
      <div>${compare?'2027 ':''}Regular annual net<strong>${money(primary.annualNet)}</strong></div>
    </div> `;
  return {net:primary.net,totals,html:`<div class="pay-desktop">${totals}</div>${paySummary(primary,money)}
    ${compare?`<p>Monthly net change from 2026 to 2027: <strong>${money(primary.net-results[0].net)}</strong> including any simulated raise or insurer change.</p>`:''}
    ${cases.some(c=>c.student||c.kind==='Minijob')?'<p>Separate health and care insurance payments are outside this payslip. A Minijob alone does not give you health cover.</p>':''}
    ${cases.some(c=>c.kind==='Minijob'&&c.monthly<175)&&p.miniPension!=='exempt'?'<p>Includes the €175 minimum pension base for a full month with no other compulsory coverage.</p>':''}
    ${cases.some(c=>c.kind==='Midijob')?'<p>Midijob employee contributions rise gradually to the full rate at €2,000. <a href="https://www.deutsche-rentenversicherung.de/DRV/DE/Experten/Arbeitgeber-und-Steuerberater/summa-summarum/Lexikon/U/uebergangsbereich.html">Calculation rules ↗</a></p>':''}
    <details class="pay-table" ${compare?'open':''}><summary>${compare?'Compare 2026 and 2027':'Full breakdown & annual gross'}</summary>
    <div style="overflow:auto;max-width:100%" tabindex="0" role="region" aria-label="Salary breakdown">
    <table style="font-size:14px;text-align:right;width:100%"><thead><tr><th>Pay and deductions</th>${years.map(y=>'<th>'+y+'</th>').join('')}${compare?'<th>Change</th>':''}</tr></thead><tbody>${rows}</tbody></table></div></details>
    ${cases.some(c=>c.kind==='Minijob')?'<p>Minijob pension and tax follow the settings above. <a href="https://www.minijob-zentrale.de/">Minijob-Zentrale ↗</a></p>':''}
    ${cases.some(c=>c.kind==='Minijob'&&c.year===2027)&&p.miniTax==='employee'?'<p>This estimate uses a 2% flat tax. The proposed increase to 5% still needs approval. Check your employer’s actual deduction. <a href="https://magazin.minijob-zentrale.de/minijob-2027-alle-aenderungen/">Minijob changes for 2027</a></p>':''}
    <p>Annual gross includes extra payments and bonuses. Child settings adjust care contributions only.</p>
    <button type="button" class="button secondary" id="salaryToBudget">Use ${years.at(-1)} monthly net in budget →</button>`};
}
