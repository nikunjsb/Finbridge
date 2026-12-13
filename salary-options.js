function amount(p,num,key,label,max=300000,initial=0) {
  return `<label class="field">${label}<input type="number" step=".01" min="0" max="${max}" name="${key}" value="${num(p[key],initial)}"></label>`;
}
export function salaryControls(p,options,num) {
  return `<label class="field">Calculation year<select name="year">${options([
    [2025,'2025'],[2026,'2026'],[2027,'2027 · provisional'],['compare','Compare 2026 and 2027']
  ],p.year||2026)}</select></label>
  <label class="field">Gross pay basis<select name="basis">${options([['month','Monthly base'],['annual','Annual including extra months, excluding bonuses']],p.basis||'month')}</select></label>
  ${amount(p,num,'gross','Gross pay (€)',960000,4000)}`;
}
export function salaryExtras(p,options,num) {
  return `<details style="grid-column:1/-1"><summary>Advanced · extra pay, raise and insurance</summary>
  <label class="field">Salary payments per year<select name="payments">${options([12,13,13.5,13.8].map(n=>[n,n]),p.payments||12)}</select></label>
  <p>Include a payment either in the salary multiplier or below, once.</p>
  ${amount(p,num,'holiday','Holiday pay (€)')}
  ${amount(p,num,'christmas','Christmas pay (€)')}
  ${amount(p,num,'bonus','Other annual bonus (€)')}
  ${amount(p,num,'raise','Simulated base pay increase (%)',100)}
  <p>In comparison mode the raise applies to 2027 only. Enter a different insurer rate below if needed.</p>
  <label class="field">2027 additional rate (%) · blank uses main rate<input type="number" name="nextRate" min="0" max="10" step=".01" value="${p.nextRate ? num(p.nextRate,0):''}"></label>
  ${amount(p,num,'privateCost','Optional private health + care, monthly after employer subsidy (€)',10000)}
  <p>Compare costs using a personal quote. Eligibility and private insurance tax treatment require a separate check.</p></details>`;
}
export function salaryReport(p,calculate,money) {
  const compare=p.year==='compare';
  const years=compare?[2026,2027]:[Number(p.year)];
  const payments=Number(p.payments);
  const base=Number(p.gross)/(p.basis==='annual'?payments:1);
  const bonuses=Number(p.holiday)+Number(p.christmas)+Number(p.bonus);
  const results=years.map(year=>{
    const rate=Number(year===2027 && p.nextRate!==''?p.nextRate:p.rate);
    const monthly=base*(compare && year===2026?1:1+Number(p.raise)/100);
    if(!Number.isFinite(monthly)||monthly<=2000||monthly>80000)
      throw Error('Use regular monthly gross above €2,000 and up to €80,000. Reduced-contribution and mini-job rules are outside this model');
    const annual=monthly*12;
    const {tax,social}=calculate(year,annual,rate);
    const net=(annual-tax.all-social.total)/12;
    if(!Number.isFinite(net))throw Error('Check the payroll inputs');
    return {monthly,net,annualNet:net*12,package:monthly*payments+bonuses,
      wage:tax.wage/12,solidarity:tax.solz/12,church:tax.church/12,
      pension:social.pension/12,unemployment:social.unemployment/12,
      health:social.health/12,care:social.care/12,
      difference:(social.health+social.care)/12-Number(p.privateCost)};
  });
  const primary=results.at(-1);
  const labels={monthly:'Monthly gross',wage:'Wage tax',solidarity:'Solidarity surcharge',church:'Church tax',
    pension:'Pension',unemployment:'Unemployment',health:'Health',care:'Care',net:'Monthly net',annualNet:'Regular annual net',package:'Annual gross incl. extras'};
  if(Number(p.privateCost)>0)labels.difference='Public minus private monthly cost';
  const rows=Object.entries(labels).map(([key,label])=>{
    const values=results.map(r=>r[key]);
    if(compare)values.push(values[1]-values[0]);
    return `<tr><th scope="row">${label}</th>${values.map(v=>'<td>'+money(v)+'</td>').join('')}</tr>`;
  }).join('');
  return {net:primary.net,html:`<p>${years.at(-1)} monthly net${years.includes(2027)?' · provisional':''}</p>
    <div class="stat">${money(primary.net)}</div>
    <div style="overflow:auto;max-width:100%" tabindex="0" role="region" aria-label="Salary breakdown">
    <table style="font-size:14px;text-align:right;width:100%"><thead><tr><th>Pay and deductions</th>${years.map(y=>'<th>'+y+'</th>').join('')}${compare?'<th>Change</th>':''}</tr></thead><tbody>${rows}</tbody></table></div>
    <p>Regular net excludes extra months and bonuses. Annual gross includes them. Insurance rates and contribution ceilings affect your deductions. Child settings adjust care contributions only.</p>
    ${compare?'<p>Monthly net change: '+money(primary.net-results[0].net)+'. Includes any simulated raise and insurer rate change.</p>':''}
    <button type="button" class="button secondary" id="salaryToBudget">Use ${years.at(-1)} monthly net in budget →</button>`};
}
