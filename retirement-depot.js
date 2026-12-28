// Annual amounts in whole euros for the full-year examples shown below.
export function basicAllowance(annual) {
  if (!Number.isInteger(annual) || annual < 0) throw RangeError('Expected whole euros');
  if (annual < 120) return 0;
  return Math.min(annual,360)*0.5 + Math.max(0,Math.min(annual,1800)-360)*0.25;
}

const examples = [25,30,50,100,150].map(monthly=>{
  const own=monthly*12, aid=basicAllowance(own);
  return '<tr><th scope="row">€'+monthly+'</th><td>€'+own.toLocaleString('en-GB')+'</td><td>€'+aid+'</td><td>€'+(own+aid).toLocaleString('en-GB')+'</td></tr>';
}).join('');

export const retirementLink = '<p><a class="biglink" href="/guides/german-pension-and-retirement-planning/">Leaving Germany with an AV-Depot? Check your pension options →</a></p>';

export const retirementDepot = `<section class="card guidebody av-guide" aria-labelledby="av-title">
<h2 id="av-title">Altersvorsorgedepot in 2027</h2>
<p>An AV-Depot is a subsidised private retirement account. From January 2027, eligible savers can invest through a qualifying contract, including in ETFs without a capital guarantee. Your investments can lose value. A regular brokerage account does not qualify automatically.</p>
<h3>What would €50 a month add up to?</h3>
<p>Over a full year you pay €600. The basic allowance adds €180 on the first €360 and €60 on the remaining €240. That brings the total to <strong>€840 before fees and investment returns</strong>.</p>
<table><caption>2027 examples for an eligible saver, excluding child allowances and tax effects</caption>
<thead><tr><th scope="col">You pay<br>monthly</th><th scope="col">You pay<br>yearly</th><th scope="col">State adds<br>yearly</th><th scope="col">Yearly<br>total</th></tr></thead>
<tbody>${examples}</tbody></table>
<p>The basic allowance requires €120 in annual contributions. The state adds 50% on the first €360 and 25% on the next €1,440. Paying more than €1,800 does not increase the €540 basic allowance.</p>
<p><strong>One eligible child</strong> can add up to €300 a year for the parent entitled to the child allowance. With €25 a month in contributions, that parent could receive €150 basic plus €300 child allowance, bringing €300 of personal savings to €750 before costs and returns. Confirm which parent qualifies.</p>
<h3>Leaving Germany before retirement</h3>
<ol>
<li><strong>While saving</strong> ask whether the provider serves residents of your destination, whether contributions can pause, and what fees continue. Check eligibility for future German subsidies separately.</li>
<li><strong>Before collecting payments</strong> check your residence and any tax treaty. Living outside the EU or EEA during payout can trigger repayment of subsidies and additional German tax relief under § 95 EStG. Treaty residence in a third country can matter even with an EU address. Within the EU or EEA, check local taxation and provider restrictions too.</li>
<li><strong>Before closing the account</strong> request a written comparison of pausing, transferring and cashing out. An unauthorised early withdrawal can trigger repayment under § 93 EStG. Keep your contract, annual statements and subsidy records.</li>
</ol>
<p>For example, someone moving to India at 35 and retiring in Germany faces a different residence check from someone who stays in Germany while saving and retires in India. A move alone does not tell you the final tax or repayment amount.</p>
<details><summary>Questions to send a provider before signing</summary>
<ul><li>How much would I pay in account, fund and transfer fees at my planned contribution?</li>
<li>What happens to my investments if I stop paying for five years? Which guarantees, if any, would I lose?</li>
<li>Can I keep the account after moving to my destination and receive payments there? Which documents will you require?</li>
<li>Can I choose income for life or a fixed payout period? What happens when that period ends?</li></ul></details>
<p>Checked 28 December 2026 · <a href="https://www.bundesregierung.de/breg-de/aktuelles/reform-private-altersvorsorge-2400072">Federal reform overview</a> · <a href="https://www.bundesfinanzministerium.de/neue-altersvorsorge/private-altersvorsorge/pav-rechner.html">Finance Ministry allowance calculator</a> · <a href="https://www.gesetze-im-internet.de/estg/__93.html">Early withdrawal</a> · <a href="https://www.gesetze-im-internet.de/estg/__95.html">Residence at payout</a></p>
</section>`;
