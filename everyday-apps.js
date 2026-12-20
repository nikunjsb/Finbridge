import { transportGuide, transportKeywords } from './transport-map.js?v=02c82aca3792';
import { campusGuide } from './student-city-apps.js?v=cfecb1f624d2';

// The same editorial copy serves the interactive guide and its shareable HTML page.
export const appsGuide = {
  id: 'everyday-apps',
  cat: 'Living in Germany',
  name: 'Everyday apps for travel, food and shopping in Germany',
  summary: 'Find local bus and train apps by state or city, explore campus services and compare shopping offers.',
  overview: transportKeywords+' Public transport map ÖPNV buses trains DB Navigator, Deutschlandticket, campus city student university semester ticket Mensa Speiseplan Erlangen Frankfurt Berlin Munich Hamburg Cologne VGN RMVgo VBB myVRN, kaufDA, weekly flyers, Too Good To Go surprise bags, idealo price comparisons and Kleinanzeigen local pickup.'
};

export const appsGuideHTML = `<article aria-labelledby="everydayAppsTitle">
  <h1 class="h1" id="everydayAppsTitle">${appsGuide.name}</h1>
  <p class="lead">${appsGuide.summary}</p>
  <p class="muted">Shopping sources checked <time datetime="2026-11-29">29 November 2026</time>. Prices in the shopping examples are illustrative. Check the seller’s current offer or the operator’s fare for your trip.</p>

  ${transportGuide}

  ${campusGuide}

  <div class="sectionhead"><h2>Groceries and food</h2></div>
  <div class="grid two">
    <section class="card"><h3>kaufDA · Plan a supermarket shop</h3>
      <p>For items on your list, such as coffee, rice or detergent, enter your town and search the local weekly flyers (<i lang="de">Prospekte</i>). Check which branch is advertising the offer, its dates and whether it requires a loyalty app or coupon.</p>
      <p><strong>Compare the pack sizes.</strong> Coffee at €3.49 for 500 g works out to €6.98/kg. A 1 kg pack at €6.49 is cheaper per kilo if you will use it. Check the shelf price and stock before making a special trip.</p>
      <p><a class="biglink" href="https://www.kaufda.de/Mobile">Find local offers with kaufDA</a> · <a href="https://www.verbraucherzentrale.de/wissen/vertraege-reklamation/kundenrechte/pflicht-zur-angabe-des-grundpreises-ermoeglicht-direkten-preisvergleich-10621">How unit prices work</a></p>
    </section>
    <section class="card"><h3>Too Good To Go · Pick up surplus food</h3>
      <p>Choose this when you are flexible about what you take home. For example, reserve and pay for a bakery’s surprise bag, check the collection window, then show the reservation and swipe at the counter.</p>
      <p><strong>Need specific ingredients?</strong> A regular grocery shop gives you control over your list. A bag’s contents vary. For allergies or dietary requirements, ask the shop about that bag before confirming collection.</p>
      <p><a class="biglink" href="https://www.toogoodtogo.com/de/how-to-collect-too-good-to-go">How to collect a bag</a> · <a href="https://www.toogoodtogo.com/de/legal/terms-and-conditions-using-the-app">Collection and ingredient information</a></p>
    </section>
  </div>

  <div class="sectionhead"><h2>Electronics and home purchases</h2></div>
  <div class="grid two">
    <section class="card"><h3>idealo · Compare a particular model</h3>
      <p>For a shared kitchen kettle, headphones or a study monitor, search the exact model number or scan its barcode. Match the size, accessories and condition. Use the price history or set a <i lang="de">Preiswecker</i> (price alert) if you can wait.</p>
      <p><strong>Compare the delivered price.</strong> A €39 kettle with €6 shipping costs €45. The same kettle at €43 with delivery included costs €2 less. At the shop, confirm the seller, final price and delivery date.</p>
      <p><a class="biglink" href="https://www.idealo.de/services/vorteile/idealo-app">Open idealo’s price comparison app guide</a></p>
    </section>
    <section class="card"><h3>Kleinanzeigen · Find used furniture locally</h3>
      <p>For a desk or shelf for a shared flat (<i lang="de">WG</i>), search near your campus and agree on the measurements, condition and collection arrangements. Include van hire or delivery in your comparison with buying new.</p>
      <p><strong>At collection,</strong> inspect the item before paying. If arranging shipping, open any payment service from your Kleinanzeigen account yourself. Treat payment links sent in messages with caution.</p>
      <p><a class="biglink" href="https://www.kleinanzeigen.de/">Browse Kleinanzeigen</a> · <a href="https://themen.kleinanzeigen.de/lasst-uns-sicher-handeln/">Buying safely</a></p>
    </section>
  </div>

  <div class="sectionhead"><h2>Train, tram and bus travel</h2></div>
  <div class="grid two">
    <section class="card"><h3>DB Navigator · Plan a journey across Germany</h3>
      <p>Search from your starting stop to your destination and open the details for each leg. If you already have a Deutschlandticket, select <b lang="de">Nur D-Ticket-Verbindungen</b> under <i lang="de">Optionen</i> to see journeys covered by it. Most ICE, IC and EC services need a separate ticket. DB lists route-specific exceptions.</p>
      <p><strong>Before subscribing,</strong> compare the cost with the trips you expect to make. The standard Deutschlandticket is a recurring subscription, €63 per month in 2026 and €66.80 from 1 January 2027. If you already subscribe, check your seller’s message about continuing in 2027.</p>
      <p><a class="biglink" href="https://www.bahn.de/service/mobile/db-navigator">Get DB Navigator</a> · <a href="https://www.bahn.de/faq/deutschlandticket-filter-im-db-navigator">Find the filter</a> · <a href="https://www.bahn.de/faq/deutschlandticket-verkehrsmittel-deutschland">Covered trains</a> · <a href="https://www.bahn.de/angebot/regio/deutschland-ticket">Current fare and subscription terms</a></p>
    </section>
    <section class="card"><h3>Semester ticket · Check your university’s offer</h3>
      <p>The standard subscription price above is for the general public. Your university or student union publishes the contribution and validity dates for your semester. DB says the January 2027 standard fare change does not change the Deutschlandsemesterticket price for winter 2026/27 or summer 2027.</p>
      <p>If your university offers an optional discounted subscription, compare its terms separately. Use the campus finder above for the Berlin, Frankfurt and Erlangen examples.</p>
      <p><a class="biglink" href="https://www.bahn.de/faq/deutschlandsemesterticket">DB’s semester-ticket update</a></p>
    </section>
  </div>
  <p><a class="biglink" href="#budget">Plan groceries and transport in your monthly budget</a></p>
</article>`;
