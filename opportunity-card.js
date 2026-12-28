export const opportunityGuide = {
  id: 'opportunity-card',
  cat: 'Immigration',
  name: 'Germany’s Opportunity Card (Chancenkarte)',
  summary: 'Come to Germany to look for qualified work. Check which route fits you, how to fund your stay, what work you can do and what to do when you get an offer.',
  overview: 'Opportunity Card Chancenkarte job seeker jobseeker visa job search points §20a AufenthG recognised qualifications proof of funds blocked account part-time work trial jobs incoming health insurance Anmeldung Girokonto Sperrkonto Minijob'
};

export const opportunityGuideHTML = `<article aria-labelledby="opportunityCardTitle">
  <h1 class="h1" id="opportunityCardTitle">${opportunityGuide.name}</h1>
  <p class="lead">${opportunityGuide.summary}</p>
  <p class="muted">Official sources checked <time datetime="2026-12-01">1 December 2026</time>.</p>
  <p>The Opportunity Card lets people from outside the EU and EFTA come to Germany before they have a job offer. The initial card is valid for up to one year. Check the end date on yours when planning your search.</p>

  <div class="sectionhead"><h2>Which route fits your qualifications?</h2></div>
  <div class="grid two">
    <section class="card"><h3>I have a German or fully recognised qualification</h3>
      <p>A German vocational qualification or university degree, or a foreign equivalent fully recognised in Germany, can qualify you as a skilled worker. You can apply directly without counting points or submitting a language certificate for the card. Regulated professions, such as nursing, have separate licensing requirements.</p>
    </section>
    <section class="card"><h3>I want to qualify through points</h3>
      <p>You need at least six points and evidence of German at A1 or English at B2. The usual starting qualification is a degree recognised where you earned it, or a state-recognised vocational qualification requiring at least two years of training. If you have a partial recognition decision or trained at a German Chamber of Commerce Abroad, check the evidence for your case.</p>
      <p><strong>Six-point example.</strong> A 29-year-old gets two points for age, two for German at B1 and two for at least two years of related work in the past five years after qualifying.</p>
    </section>
  </div>
  <p><a class="biglink" href="https://www.make-it-in-germany.com/en/visa-recognition/opportunity-card/self-check">Try the official Opportunity Card self-check</a> · <a href="https://www.make-it-in-germany.com/en/visa-recognition/opportunity-card/job-search">Check qualifications and points evidence</a></p>

  <div class="sectionhead"><h2>Before you apply</h2></div>
  <div class="card guidebody"><h3>Budget for the months you will be looking for work</h3>
    <p>Both routes require proof you can support yourself. The federal benchmark for <strong>2026 is €1,091 net per month</strong>, or €13,092 for twelve months. Check the figure for your application year before moving money. You can show a blocked account (<i lang="de">Sperrkonto</i>) or a formal declaration of commitment from a sponsor. Income from an eligible part-time contract can count, with a blocked account covering any shortfall.</p>
    <p><a href="https://www.make-it-in-germany.com/en/visa-recognition/opportunity-card/questions-answers">Federal guidance on funds, insurance and supporting documents</a></p>
    <h3>Use the application checklist for your place of residence</h3>
    <p>Applying from abroad? Start with the German mission responsible for where you live. Prepare your passport, qualification and recognition evidence, proof of funds and health insurance, plus language and points evidence if applicable. The online portal lets the mission check documents before the in-person appointment.</p>
    <p>Already living in Germany? Ask your local immigration office (<i lang="de">Ausländerbehörde</i>) whether your current study, training or employment residence title allows you to apply from inside Germany.</p>
    <p><a class="biglink" href="https://digital.diplo.de/chancenkarte">Start an application in the Consular Services Portal</a></p>
  </div>

  <div class="sectionhead"><h2>Health insurance, Anmeldung and your bank account</h2></div>
  <section class="card guidebody" aria-label="Opportunity Card arrival checklist">
    <p><strong>Arrange health cover before you travel.</strong> If you are coming from outside the EU or EEA to look for work without an insured job, you will generally need private incoming health insurance for the visa period. Your insurance must cover you from entry. Do not wait for a German bank account, a tax ID or an Anmeldung appointment.</p>
    <details><summary><strong>1. Before applying · choose a policy for job search</strong></summary>
      <p>Start with your German mission’s current national visa checklist. If you have existing German cover or an insured job lined up, ask which proof the mission accepts and how to cover any gap before the job begins. Emergency-only tourist insurance may fall short.</p>
      <p>Ask for a certificate showing your name, Germany as a covered country and the full dates. Check outpatient visits, hospital care, prescriptions, deductibles, pre-existing conditions, waiting periods and whether you pay bills upfront. Get written answers about part-time or trial work, extensions and cancelling after a switch.</p>
      <p>Two examples to compare are <a href="https://www.care-concept.de/auslaendische_gaeste.php">Care Economy</a> and <a href="https://faq.feather-insurance.com/en/articles/176059-opportunity-card-chancenkarte-visa-in-germany-and-which-health-insurance-to-choose">Feather Expat</a>. These are provider descriptions. Neither name guarantees approval or coverage for your circumstances.</p>
      <p><a href="https://www.make-it-in-germany.com/en/visa-recognition/opportunity-card/questions-answers">Federal Opportunity Card guidance</a> · <a href="https://www.make-it-in-germany.com/en/arriving-living/getting-started/health-insurance">Insurance without an employer</a></p>
    </details>
    <details><summary><strong>2. When you move in · register your address</strong></summary>
      <p>Ask your housing provider for the Wohnungsgeberbestätigung. For a home subject to registration, register with the Bürgeramt or Meldebehörde within two weeks of moving in. Take your passport, housing confirmation and local forms. Keep the Meldebestätigung issued after registration.</p>
      <p>Staying temporarily? If you normally live abroad and are not registered in Germany, a short-stay exception may apply. Ask the local office how your accommodation and length of stay are treated. Do not assume every new arrival has three months.</p>
      <p><a href="guides/anmeldung/">Anmeldung checklist</a> · <a href="https://www.gesetze-im-internet.de/bmg/__17.html">Registration deadline</a> · <a href="https://www.gesetze-im-internet.de/bmg/__27.html">Exceptions</a></p>
    </details>
    <details><summary><strong>3. On arrival · arrange payments and release blocked funds</strong></summary>
      <p>A Girokonto is for rent, bills and wages. A Sperrkonto holds funds released in monthly amounts. Before travelling, ask the blocked-account provider which identification, address evidence and receiving account it needs for activation. Some providers include a payment account. Keep accessible funds for the first few days.</p>
      <p>For a current account, prepare your passport, visa or residence document and registration certificate if requested. If you are waiting for Anmeldung, ask which alternative evidence the bank accepts. If lawfully resident in the EU without a usable German payment account, ask about a Basiskonto. People without a fixed address can qualify, but identity checks still apply.</p>
      <p><a href="https://kontenvergleich.bafin.de/en/glossary/basic-payment-account-under-the-payment-accounts-act-zkg">BaFin basic account rules</a> · <a href="https://www.auswaertiges-amt.de/de/sperrkonto-375488">Foreign Office blocked accounts</a></p>
    </details>
    <details><summary><strong>4. Before working · confirm who covers you</strong></summary>
      <p><strong>Minijob or trial work:</strong> a Minijob alone does not provide health insurance. Ask your insurer whether the specific work is covered before starting. Arrange a replacement if necessary. A trial shift is not evidence that you have joined a Krankenkasse.</p>
      <p><strong>Regular part-time job:</strong> check with payroll and a Krankenkasse whether your job triggers compulsory statutory insurance. If so, choose a fund and tell payroll. Membership normally begins on the employment start date. If exempt or otherwise ineligible, confirm the applicable alternative. Keep your old policy until the new start date is confirmed in writing, then follow its cancellation terms.</p>
      <p><strong>Example.</strong> You arrive on 5 January, register on 12 January and start a job with compulsory health insurance on 1 March. Keep uninterrupted cover from 5 January through the end of February. Registration on 12 January does not start statutory insurance.</p>
      <p><a href="https://www.tk.de/techniker/versicherung/gut-versichert-in-jeder-lebenslage/versichert-als-arbeitnehmer/besondere-beschaeftigungsarten/wie-bin-ich-krankenversichert-wenn-ich-einen-minijob-habe-2005518">Minijob insurance</a> · <a href="https://www.gesetze-im-internet.de/sgb_5/__186.html">Membership start date</a> · <a href="guides/health-insurance-rates/">Compare statutory funds</a></p>
    </details>
    <p><strong>Other cover to consider.</strong> Personal liability insurance (Privathaftpflicht) is optional and can help if you accidentally damage someone else’s property. Check rented property and lost-key cover. Contents insurance (Hausrat) depends on the value of your belongings. Neither replaces health insurance.</p>
    <p><a href="guides/insurance-for-renters-and-families-germany/">Insurance for renters</a> · Arrival guidance checked 28 December 2026</p>
  </section>

  <div class="sectionhead"><h2>Once you arrive in Germany</h2></div>
  <div class="grid two">
    <section class="card"><h3>Settle in and start applying</h3>
      <p>Keep copies of your visa, insurance certificate and funding documents together. Save applications and interview invitations as you go.</p>
      <p><a href="guides/anmeldung/">Address registration checklist</a> · <a href="#journey/newcomer">First 90 days checklist</a> · <a href="#budget">Plan your job-search budget</a> · <a href="https://www.make-it-in-germany.com/en/working-in-germany/job-search-application">Job search and applications</a></p>
    </section>
    <section class="card"><h3>Check the hours before accepting work</h3>
      <p>During the search, your part-time jobs together can average up to <strong>20 hours a week</strong>. For example, 12 hours in a café and eight in a shop use the full allowance.</p>
      <p>The card also allows a job trial of up to <strong>two weeks per employer</strong> when the aim is qualified employment, an apprenticeship or a measure leading to professional recognition. Agree on the purpose and dates before you start.</p>
    </section>
  </div>

  <div class="sectionhead"><h2>When you receive a job offer</h2></div>
  <section class="card guidebody"><p>Take the contract or binding offer to your local immigration office and apply for the appropriate residence permit before your card expires. Depending on the job and your qualifications, this could be a skilled-worker permit or an EU Blue Card. Confirm the date you can start full-time work with the office before agreeing on a start date.</p>
    <p>If no other employment permit under Part 4 of the Residence Act fits, a follow-up Opportunity Card may be possible for up to two years. It requires a qualified job offer or contract in Germany and approval from the Federal Employment Agency. Continuing to look for work alone does not qualify you for this extension.</p>
    <p><a href="#immigration">Explore German residence permits</a> · <a href="https://www.gesetze-im-internet.de/aufenthg_2004/__20a.html">Residence Act §20a</a> · <a href="https://www.gesetze-im-internet.de/aufenthg_2004/__20b.html">Points criteria in §20b</a></p>
  </section>
</article>`;
