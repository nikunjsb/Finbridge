export const opportunityGuide = {
  id: 'opportunity-card',
  cat: 'Immigration',
  name: 'Germany’s Opportunity Card (Chancenkarte)',
  summary: 'Come to Germany to look for qualified work. Check which route fits you, how to fund your stay, what work you can do and what to do when you get an offer.',
  overview: 'Opportunity Card Chancenkarte job seeker jobseeker visa job search points §20a AufenthG recognised qualifications proof of funds blocked account part-time work trial jobs'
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

  <div class="sectionhead"><h2>Once you arrive in Germany</h2></div>
  <div class="grid two">
    <section class="card"><h3>Settle in and start applying</h3>
      <p>When you move into a home that requires registration, ask your housing provider for a <i lang="de">Wohnungsgeberbestätigung</i> and register your address within two weeks of moving in. Keep your insurance and permit details together. Prepare a CV and have your qualification evidence ready for employers.</p>
      <p><a href="guides/anmeldung/">Address registration checklist</a> · <a href="#journey/newcomer">Newcomer checklist</a> · <a href="https://www.make-it-in-germany.com/en/working-in-germany/job-search-application">Job search and applications</a></p>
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
