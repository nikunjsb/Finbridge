import { payrollYears } from './financial-core.js?v=344147587f91';

// §18g uses the general pension contribution ceiling, not the health insurance limit.
export function blueCardThresholds(year) {
  const {pension} = payrollYears[year];
  return {standard: pension / 2, reduced: Math.round(pension * 453 / 10) / 100};
}

export function contributionBases(gross, year) {
  if (!Number.isFinite(gross) || gross < 0) throw RangeError('Enter non-negative monthly pay.');
  const {health, pension} = payrollYears[year];
  return {health: Math.min(gross, health / 12), pension: Math.min(gross, pension / 12)};
}

const euros = new Intl.NumberFormat('en-IE', {style:'currency', currency:'EUR'});
const blueCard = year => {
  const {standard, reduced} = blueCardThresholds(year);
  return '<li><strong>' + year + '</strong> · ' + euros.format(standard) + ' standard or ' + euros.format(reduced) + ' at the lower threshold.</li>';
};


export const filingReminder = `<aside class="note"><strong>Voluntary 2022 return · 31 December 2026</strong>
If you had no obligation to file, the tax office generally needs to receive your 2022 return by this date. Select 2022 directly in Mein ELSTER. If filing was mandatory, check your own deadline with the tax office.
<a href="https://service.berlin.de/dienstleistung/325685/">Berlin tax office guidance</a></aside>`;

export const yearLink = '<a href="guides/germany-2027/">Germany 2027 · Compare pay, insurance and travel costs →</a>';

export const yearGuide = `<article>
<h1>Germany 2027 · What changes on 1 January?</h1>
<p class="muted">Checked 20 December 2026 · Annual amounts unless indicated</p>
<p>Check your January payslip, commuting costs and family budget. The proposed changes to income tax and Kindergeld still need parliamentary approval.</p>
<h2>Pay and working hours</h2>
<p>The general minimum wage rises from <strong>€13.90 to €14.60 per hour</strong>. At 40 paid hours a week that adds €28 gross per week. Check your first January payslip against your hours.</p>
<p>The regular monthly Minijob earnings limit rises from €603 to €633. At minimum wage, 43 hours in a month earns €627.80 in 2027. Include predictable extra payments when checking your regular earnings.</p>
<p>If you regularly earn €620 a month and your pay stays the same, you may move from a Midijob into a Minijob in January. Check how you will stay covered for health insurance before the change.</p>
<a href="https://magazin.minijob-zentrale.de/minijob-2027-alle-aenderungen/">Minijob-Zentrale guidance for 2027</a>
<h2>Compare your salary in 2026 and 2027</h2>
<p>Enter regular monthly gross pay to see how much is subject to contributions for a standard employee in statutory insurance. The ceilings limit the earnings used in the calculation. Your actual deductions depend on your rates.</p>
<label class="field">Monthly gross pay (€)<input id="yearGross" type="number" min="0" step="0.01" value="6500"></label>
<p id="yearResult" aria-live="polite"></p>
<ul><li>Health and care insurance ceiling rises from €69,750 to €76,500.</li>
<li>General pension and unemployment insurance ceiling rises from €101,400 to €106,200.</li>
<li>The general private health insurance eligibility threshold rises from €77,400 to €84,150. If your regular annual pay falls between these amounts, ask payroll how your insurance status changes. Check your insurer’s January letter for its own additional contribution rate.</li></ul>
<a href="https://www.bundesregierung.de/breg-de/aktuelles/beitragsbemessungsgrenzen-2027-2454638">Federal government limits</a> · <a href="tools/german-net-salary-calculator/">Compare 2026 and provisional 2027 take-home pay</a>
<p>The childless care insurance surcharge rises from 0.6 to 0.9 percentage points for those who owe it. At €4,000 of monthly earnings subject to contributions, the surcharge alone increases by €12 a month.</p>
<a href="https://www.bundesgesundheitsministerium.de/service/gesetze-und-verordnungen/guv-21-lp/pnog">Health Ministry guidance</a> · <a href="guides/health-insurance-rates/">Compare health insurers</a>
<h2>Why your January pay may change again</h2>
<p>The Finance Ministry has instructed employers to use the 2026 wage tax calculation temporarily from January 2027. Employers generally need to correct withholding later. Save your January payslip and compare the wage tax line with the first corrected payslip.</p>
<p><strong>Still a proposal.</strong> The government wants to raise the basic income tax allowance from €12,348 to €12,564 for 2027 and monthly Kindergeld from €259 to €267 per child. Do not rely on the increase in your budget yet.</p>
<a href="https://www.bundesfinanzministerium.de/Content/DE/Downloads/Steuern/Steuerarten/Lohnsteuer/Programmablaufplan/2026-12-04-berechnung-ermittlung-LSt-ab-Januar-2027.pdf?__blob=publicationFile&amp;v=3">Finance Ministry instruction (PDF)</a> · <a href="https://www.bundesregierung.de/breg-de/aktuelles/einkommensteuerreform-2027-2451192">Government proposal</a>
<h2>January Kindergeld payment dates</h2>
<p>Check the last digit of your Kindergeld number. The family benefits office schedules January 2027 transfers from 8 January (digit 0) through 26 January (digit 9). These dates apply independently of any change to the amount.</p>
<a href="news/kindergeld-january-2027/">Find your payment date by final digit</a> · <a href="https://www.arbeitsagentur.de/familie-und-kinder/auszahlungstermine">Official payment calendar</a>
<h2>Immigration and study</h2>
<h3>EU Blue Card gross annual salary thresholds</h3>
<p>Section 18g sets the standard threshold at 50% of the general pension contribution ceiling and the lower threshold at 45.3%. Applying those percentages gives the following amounts.</p>
<ul>${blueCard(2027)}${blueCard(2026)}</ul>
<p>An offer of €52,000 clears the 2026 standard threshold but falls €1,100 short of the 2027 standard threshold. The lower threshold can apply to eligible shortage occupations, graduates who earned their degree within the last three years and qualifying IT specialists. It requires Federal Employment Agency approval. Check qualifications, the job match and the minimum six-month employment period with the immigration authority.</p>
<a href="https://service.berlin.de/dienstleistung/324659/">Berlin immigration authority</a> · <a href="news/bluecard2026/">Blue Card salary update</a>
<p>Students and Opportunity Card applicants should check the funding requirement for their own visa and application year before transferring blocked-account funds. The two routes have different requirements.</p>
<a href="https://www.gesetze-im-internet.de/aufenthg_2004/__18g.html">Residence Act §18g</a> · <a href="guides/opportunity-card/">Opportunity Card checklist</a> · <a href="https://www.make-it-in-germany.com/en/visa-residence/types/studying">Student visa</a>
<h2>Travel and tax preparation</h2>
<p>The Deutschlandticket rises from €63 to €66.80 a month. Budget €45.60 more for twelve months and check your provider’s renewal instructions.</p>
<a href="https://www.bundesregierung.de/breg-de/service/fragen-und-anworten/deutschlandticket-2134074">Federal ticket guidance</a>
<p>Under current law, the commuting allowance is €0.38 from the first full kilometre for qualifying trips to your first workplace. Count the one-way distance once per qualifying day. For 100 office days and 20 km, that gives a €760 deduction. The tax saving depends on your circumstances. An annual €4,500 limit generally applies, with exceptions including use of your own car.</p>
<a href="https://www.gesetze-im-internet.de/estg/__9.html">Income Tax Act §9</a> · <a href="news/commute2026/">2026 commuting allowance</a>
<h3>Keep tax years separate</h3>
<p>31 December 2026 was the usual receipt deadline for a <a href="https://service.berlin.de/dienstleistung/325685/">voluntary 2022 return</a>. Other deadlines apply if you had to file.</p>
<p>For your 2026 return, collect your annual wage tax statement, commuting and home-office days, work receipts and donation certificates. Keep 2026 expenses separate from 2027. The <a href="elster-help/">ELSTER walkthrough</a> covers 2023–2025.</p>
</article>`;

export function mountYearGuide() {
  const input = document.getElementById('yearGross');
  const result = document.getElementById('yearResult');
  function update() {
    const gross = input.valueAsNumber;
    if (!Number.isFinite(gross) || !input.validity.valid) {
      result.textContent = 'Enter a non-negative amount with up to two decimal places.';
      return;
    }
    const before = contributionBases(gross, 2026);
    const after = contributionBases(gross, 2027);
    result.textContent = 'Monthly contribution bases, 2026 → 2027. Health and care: ' +
      euros.format(before.health) + ' → ' + euros.format(after.health) + '. Pension and unemployment: ' +
      euros.format(before.pension) + ' → ' + euros.format(after.pension) + '.';
  }
  input.addEventListener('input', update);
  update();
}
