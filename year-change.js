export const filingReminder = `<aside class="note"><strong>Voluntary 2022 return · 31 December 2026</strong>
If you had no obligation to file, the tax office generally needs to receive your 2022 return by this date. Select 2022 directly in Mein ELSTER. If filing was mandatory, check your own deadline with the tax office.
<a href="https://service.berlin.de/dienstleistung/325685/">Berlin tax office guidance</a></aside>`;

export const yearLink = '<a href="guides/germany-2027/">Germany 2027 · Compare pay, insurance and travel costs →</a>';

export const yearGuide = `<article>
<h1>Germany 2027 · What changes on 1 January?</h1>
<p class="muted">Figures checked 13 December 2026 · Annual amounts unless indicated</p>
${filingReminder}
<h2>Pay and working hours</h2>
<p>The general minimum wage rises from <strong>€13.90 to €14.60 per hour</strong>. At 40 paid hours a week that adds €28 gross per week. Check your first January payslip against your hours.</p>
<p>The regular monthly Minijob earnings limit rises from €603 to €633. At minimum wage, 43 hours in a month earns €627.80 in 2027. Include predictable extra payments when checking your regular earnings.</p>
<a href="https://www.minijob-zentrale.de/SharedDocs/Downloads/DE/Rundschreiben/Geringfuegigkeitsrichtlinien-2026.pdf?__blob=publicationFile">Minijob-Zentrale guidance</a>
<h2>Compare your salary in 2026 and 2027</h2>
<p>Enter regular monthly gross pay to see how much is subject to contributions for a standard employee in statutory insurance. The ceilings limit the earnings used in the calculation. Your actual deductions depend on your rates.</p>
<label class="field">Monthly gross pay (€)<input id="yearGross" type="number" min="0" step="0.01" value="6500"></label>
<p id="yearResult" aria-live="polite"></p>
<ul><li>Health and care insurance ceiling rises from €69,750 to €76,500.</li>
<li>General pension and unemployment insurance ceiling rises from €101,400 to €106,200.</li>
<li>The general private health insurance eligibility threshold rises from €77,400 to €84,150. If your regular annual pay falls between these amounts, ask payroll how your insurance status changes. Check your insurer’s January letter for its own additional contribution rate.</li></ul>
<a href="https://www.bundesregierung.de/breg-de/aktuelles/beitragsbemessungsgrenzen-2027-2454638">Federal government limits</a> · <a href="tools/german-net-salary-calculator/">Compare 2026 and provisional 2027 take-home pay</a>
<h2>Immigration and study</h2>
<p>For a 2027 EU Blue Card, the statutory formula gives €53,100 gross for the standard threshold and €48,108.60 for eligible lower-threshold cases, up from €50,700 and €45,934.20. These are 50% and 45.3% of the general pension ceiling. Confirm which route and approvals apply before accepting an offer.</p>
<p>Students and Opportunity Card applicants should check the funding requirement for their own visa and application year before transferring blocked-account funds. The two routes have different requirements.</p>
<a href="https://www.gesetze-im-internet.de/aufenthg_2004/__18g.html">Residence Act §18g</a> · <a href="guides/opportunity-card/">Opportunity Card checklist</a> · <a href="https://www.make-it-in-germany.com/en/visa-residence/types/studying">Student visa</a>
<h2>Travel and tax preparation</h2>
<p>The Deutschlandticket rises from €63 to €66.80 a month. Budget €45.60 more for twelve months and check your provider’s renewal instructions.</p>
<a href="https://www.bundesregierung.de/breg-de/bundeskanzleramt/deutschlandticket-2134074">Federal ticket guidance</a>
<p>For your 2026 return, collect your annual wage tax statement, commuting and home-office days, work receipts and donation certificates. Keep 2026 expenses separate from 2027. The <a href="elster-help/">ELSTER walkthrough</a> covers 2023–2025.</p>
</article>`;

export function mountYearGuide() {
  const input = document.getElementById('yearGross');
  const result = document.getElementById('yearResult');
  const euros = new Intl.NumberFormat('en-DE', {style:'currency', currency:'EUR'});
  function update() {
    const gross = input.valueAsNumber;
    if (!Number.isFinite(gross) || !input.validity.valid) {
      result.textContent = 'Enter a non-negative amount with up to two decimal places.';
      return;
    }
    const base = ceiling => euros.format(Math.min(gross, ceiling / 12));
    result.textContent = 'Monthly contribution bases, 2026 → 2027. Health and care: ' +
      base(69750) + ' → ' + base(76500) + '. Pension and unemployment: ' +
      base(101400) + ' → ' + base(106200) + '.';
  }
  input.addEventListener('input', update);
  update();
}
