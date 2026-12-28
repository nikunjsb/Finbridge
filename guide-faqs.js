// One primary page per question. Shared by pre-rendering and interactive navigation.
const payroll = 'https://www.gesetze-im-internet.de/estg/__39b.html';
const opportunity = 'https://www.make-it-in-germany.com/en/visa-recognition/opportunity-card';
export const guideFaqs = {
  'guide/retirement': [
    ['Can expats and freelancers get the German AV-Depot allowance in 2027?', 'Employees and eligible self-employed people, including freelancers, can qualify. Check your German income and insurance status and the certification of the contract. Living in Germany alone does not establish eligibility.'],
    ['Do I have to repay my Altersvorsorgedepot subsidy when leaving Germany?', 'Separate the move from the payout. Check whether you can continue receiving subsidies while saving. At payout, residence outside the EU or EEA can trigger repayment. Ask for a written assessment before closing or withdrawing.'],
    ['Will my Riester contract automatically become an AV-Depot?', 'No. Existing Riester contracts can continue. Ask for a comparison of guaranteed benefits, fees and transfer costs before you switch.'],
    ['Is the AV-Depot the same as a German statutory pension refund?', 'No. A private retirement contract has its own investment and payout rules. A contribution refund from Deutsche Rentenversicherung is a separate application with different eligibility conditions.']
  ],
  'term/Einspruch': [
    ["How long do I have to challenge a German tax assessment (Steuerbescheid)?", "The usual deadline for an Einspruch is one month after legal notification (Bekanntgabe). Check the Rechtsbehelfsbelehrung on the assessment and keep proof of submission. One month is not always 30 days.", "https://www.gesetze-im-internet.de/ao_1977/__355.html", "Tax Code § 355"],
    ["Do I still have to pay the Finanzamt while my Einspruch is pending?", "An objection alone generally leaves the payment deadline in place. If you dispute the amount, ask the Finanzamt about a separate application for Aussetzung der Vollziehung. Check whether a suspension has actually been granted before relying on it.", "https://www.gesetze-im-internet.de/ao_1977/__361.html", "Tax Code § 361"]
  ],
  'term/Arbeitslosengeld': [
    ["When do I register as a jobseeker if my German work contract ends?", "Register as arbeitsuchend at least three months before employment ends. If you learn about the end date with less notice, register within three days of finding out. The separate Arbeitslosmeldung is still needed if you become unemployed.", "https://www.arbeitsagentur.de/arbeitslos-arbeit-finden/arbeitslosengeld/ihre-schritte-wenn-sie-arbeitslos-werden/wie-sie-sich-arbeitsuchend-melden", "Federal Employment Agency registration"]
  ],
  'term/Abmeldung': [
    ["When should I do my Abmeldung before leaving Germany?", "If you move out and do not take another home in Germany, deregister no earlier than one week before moving out and no later than two weeks afterwards. For a move between German homes, register at the new address. Keep the confirmation for your records.", "https://www.gesetze-im-internet.de/bmg/__17.html", "Federal Registration Act § 17"]
  ],
  'term/SCHUFA': [
    ["How do I get a free SCHUFA report and should I send it to a landlord?", "Request the free Datenkopie under Article 15 GDPR to check your own records. It contains sensitive personal information. Ask the landlord which proof they need before sharing anything and keep the full personal copy private.", "https://www.meineschufa.de/service/datenkopie", "SCHUFA personal data copy"]
  ],
  'journey/newcomer': [
    ['Can I register a temporary room or sublet in Germany?', 'Ask the person providing the room for a Wohnungsgeberbestätigung with your actual move-in date. A short stay, hotel or serviced apartment can follow different rules. Tell the local registration office your stay length and whether you already have a registered home in Germany.', 'https://www.gesetze-im-internet.de/bmg/__27.html', 'Registration exceptions'],
    ['What if my landlord delays the Wohnungsgeberbestätigung?', 'If confirmation is refused or cannot be obtained on time, notify the registration office immediately. Keep your request and the response. A lease alone does not replace the required confirmation.', 'https://www.gesetze-im-internet.de/bmg/__19.html', 'Housing provider confirmation']
  ],
  'journey/return': [
    ['When can I deregister before moving abroad from Germany?', 'If you move out without taking another home in Germany, you can deregister from one week before moving out. The deadline is two weeks after moving out. Save the Abmeldebestätigung.', 'https://www.gesetze-im-internet.de/bmg/__17.html', 'Registration Act §17']
  ],
  'guide/newcomer': [
    ["Can I get a German bank account without a permanent address?", "Ask about a Basiskonto, a basic payment account. People legally resident in the EU who lack a usable German payment account can generally apply, including people without a fixed home. Ask the bank what identity documents and contact address it accepts.", "https://kontenvergleich.bafin.de/de/glossar/basiskonto-nach-dem-zkg", "BaFin basic account guide"]
  ],
  'guide/housing': [
    ["Can I backdate a German electricity contract after moving into a flat?", "No. Arrange your Stromvertrag before you first use electricity. If you move in without a supply contract, local default supply (Grundversorgung) usually starts with first use. A supplier you choose later can only supply you going forward. Record the meter reading at handover.", "https://www.bundesnetzagentur.de/DE/Vportal/Energie/KuendigungLieferantenwechsel/Lieferantenwechsel/artikel.html", "Federal Network Agency guidance"],
    ["Why is my Heizkostenabrechnung higher even though I used less heating?", "Compare consumption, the energy price and your share of building costs separately. Then check the billing period and whether every monthly advance was credited. A higher price or lower advances can leave you with a Nachzahlung even when consumption fell.", "https://www.verbraucherzentrale.de/wissen/energie/heizen-und-warmwasser/heizkostenabrechnungen-pruefen-so-erkennen-sie-teure-fehler-29217", "Consumer centre heating bill checklist"],
    ['How much Kaution can a landlord ask for in Germany?', 'For a standard residential tenancy, the deposit is capped at three months of rent excluding separately listed operating costs. If your Kaltmiete is €850 and your Nebenkosten are €200, the maximum deposit is €2,550.', 'https://www.gesetze-im-internet.de/bgb/__551.html', 'German Civil Code § 551'],
    ['Can I pay my rental deposit in instalments?', 'Yes. For a cash deposit, you can pay in three equal monthly instalments. The first is due when the tenancy starts and the others with the next two rent payments. For a €2,550 deposit, that means €850 each time.', 'https://www.gesetze-im-internet.de/bgb/__551.html', 'Deposit payment rules']
  ],
  'everyday': [
    ['Which Beitragsnummer should I use if my flatmate already pays the Rundfunkbeitrag?', 'A shared flat generally pays one broadcasting contribution. Ask the person paying for their nine-digit Beitragsnummer. Reply to the letter using your own Aktenzeichen and their contribution number so the service can match you to the household.', 'https://www.rundfunkbeitrag.de/antworten', 'Reply to the Beitragsservice']
  ],
  'guide/everyday-apps': [
    ["Where can I check free street parking and paid parking hours in Berlin?", "Search the street on Berlin’s parking map (Parkraumbewirtschaftung). Tap a coloured zone to see its fees and hours. Outside a marked zone, check the signs for permit restrictions, loading times and temporary bans. The map cannot confirm a vacant space or permission to park for several days.", "https://www.berlin.de/sen/uvk/mobilitaet-und-verkehr/verkehrsplanung/strassen-und-kfz-verkehr/parkraumbewirtschaftung/", "Berlin parking map"],
    ["Can I claim compensation for a delayed train with a Deutschlandticket?", "For a qualifying local rail journey, arriving at least 60 minutes late can earn €1.50 per case. Payments below €4 are not made, so keep the journey details and submit several cases together. Three qualifying delays add up to €4.50 before any applicable cap.", "https://www.bahn.de/faq/deutschlandticket-verspaetung-erstattung", "DB rules for Deutschlandticket delays"],
    ["How much compensation can I claim for a delayed ICE or IC train in Germany?", "For an eligible single journey, the usual compensation is 25% of the one-way fare for arrival 60 to 119 minutes late and 50% from 120 minutes. For an €80 ticket that means €20 or €40 respectively. Check the exclusions and file a Fahrgastrechte claim for the affected journey.", "https://www.bahn.de/service/informationen-buchung/fahrgastrechte/rechtliche-regelungen", "Deutsche Bahn passenger rights"],
    ['Can I use the Deutschlandticket on an ICE if part of the trip is regional?', 'Normally you need a separate ticket for the ICE, IC or EC leg. For example, you can use the Deutschlandticket for the S-Bahn to the station and buy a ticket for the ICE from there. Check the exact service for any route-specific exceptions.', 'https://www.bahn.de/faq/deutschlandticket-verkehrsmittel-deutschland', 'Deutsche Bahn validity guide'],
    ['Can I lend my Deutschlandticket to a friend for the weekend?', 'No. The ticket is personal, even on days you do not travel. The passenger named on it must carry official photo ID. Your friend needs their own valid ticket.', 'https://www.bahn.de/faq/deutschlandticket-uebertragbar', 'Deutsche Bahn ticket rules']
  ],
  'guide/driving-licence': [
    ['When does the six-month period for driving with an Indian licence start?', 'For a valid Indian driving licence, the usual six months start when you establish normal residence in Germany. The date you apply for a German licence does not restart the clock. Ask the local driving licence authority if your residence date is unclear.', 'https://www.bmv.de/SharedDocs/EN/Articles/StV/Roadtraffic/validity-foreign-driving-licences-in-germany.html', 'Federal transport ministry guidance'],
    ['Can I extend the six months if my German work assignment lasts ten months?', 'You can ask the driving licence authority for an extension of up to six additional months if you can show that your normal residence in Germany will last no more than twelve months in total. Apply before the initial period ends. An application alone does not extend permission to drive.', 'https://www.bmv.de/SharedDocs/EN/Articles/StV/Roadtraffic/validity-foreign-driving-licences-in-germany.html', 'Temporary stays and foreign licences']
  ],
  'language/courses': [
    ['How do I find a BAMF integration course near my postcode?', 'Open BAMF-NAvI, choose integration courses and enter your postcode. Contact a nearby provider to check the start date, available places and which admission documents to bring.', 'https://bamf-navi.bamf.de/en/', 'Search BAMF-NAvI'],
    ['Do I have to start an integration course at A1 if I already speak some German?', 'The course provider uses a placement test (Einstufungstest) to identify a suitable course and starting module. Ask for the placement appointment before booking a beginner class.', 'https://www.bamf.de/SharedDocs/Anlagen/EN/Integration/Integrationskurse/Kursteilnehmer/Merkblaetter/630-122_merkblatt-verpflichtung-Integrationskurse.pdf?__blob=publicationFile&v=6', 'BAMF course information (PDF)']
  ],
  'language/exams': [
    ['Where can I register for telc B1 and how much does it cost?', 'Choose a telc examination centre and ask for the next telc Deutsch B1 date, local registration deadline and total fee. Centres set their own prices, so two centres in the same city may quote different amounts.', 'https://www.telc.net/en/language-examinations/language-examinations-support-faq/', 'telc exam registration and fees'],
    ['How many correct answers do I need to pass the Einbürgerungstest?', 'You need at least 17 correct answers out of 33 in 60 minutes. For a practice run, set a one-hour timer and mark the topics you missed before trying another paper.', 'https://www.gesetze-im-internet.de/einbtestv/__1.html', 'Federal citizenship test rules']
  ],
  'healthcare': [
    ['Is a general B2 German certificate enough to work as a doctor?', 'Usually you also need to demonstrate medical German at C1 level, often through the Fachsprachprüfung. Before paying for an exam, check which language certificates and tests the licensing authority in your federal state accepts.', 'https://www.make-it-in-germany.com/en/working-in-germany/job-search-application/professions-in-demand/physicians', 'Official physician licensing guide'],
    ['If my nursing qualification has gaps, do I have to take the Kenntnisprüfung?', 'For a qualification from outside the EU, an adaptation period (Anpassungslehrgang) may be an alternative to the knowledge test. Check the differences listed in your recognition notice and ask the authority which approved programmes address them.', 'https://www.make-it-in-germany.com/en/working-in-germany/professions-in-demand/nursing', 'Official nursing recognition guide']
  ],
  'immigration': [
    ['Can I change employers in my first year on an EU Blue Card?', 'Yes. If you change jobs during the first year of employment, notify your local Ausländerbehörde. It checks whether the new job still meets the Blue Card conditions. Have the new contract, salary and job description ready.', 'https://www.make-it-in-germany.com/en/visa-recognition/visa-types/eu-blue-card', 'EU Blue Card job changes']
  ],
  'topic/family': [
    ['Does uni-assist send my VPD application to the university for me?', 'For the VPD procedure, you apply to the university yourself. Request the preliminary review documentation (Vorprüfungsdokumentation) from uni-assist, then follow the university’s application instructions and deadline.', 'https://www.uni-assist.de/en/how-to-apply/apply-online/select-your-chosen-course', 'uni-assist application steps'],
    ['How long is a uni-assist VPD valid if I apply next semester?', 'A VPD is valid for one year from its issue date. Check the date on the document and make sure it was issued for the university you are applying to. The university’s application deadline still applies.', 'https://www.uni-assist.de/en/how-to-apply/apply-online/select-your-chosen-course', 'uni-assist VPD validity']
  ],
  'guide/benefits': [
    ['Can I receive Kindergeld for months before I applied?', 'If you qualified during that period, the Familienkasse can generally pay up to six months retroactively. Apply promptly and keep the submission confirmation so you can document when the application arrived.', 'https://www.arbeitsagentur.de/familie-und-kinder/anspruch-hoehe-dauer', 'Federal Employment Agency guidance'],
    ['How far back can I claim Elterngeld after my baby is born?', 'Elterngeld can be paid retroactively for up to three months of the child’s life. These run from the birth date. For a baby born on 12 May, the first month runs from 12 May through 11 June. Apply within the first three months to avoid losing payments.', 'https://familienportal.de/familienportal/familienleistungen/elterngeld/faq/wie-kann-ich-elterngeld-beantragen--124762', 'Federal family portal application guide']
  ],
  'guide/everyday-insurance': [
    ['Does Hausratversicherung cover water damage to my furniture if a pipe bursts?', 'Household contents insurance typically covers your belongings when water escapes from an insured pipe. Photograph damaged furniture and keep receipts. Report damage to the building to your landlord separately.', 'https://www.verbraucherzentrale.de/wissen/geld-versicherungen/weitere-versicherungen/hausratversicherung-auf-den-wert-der-einrichtung-kommts-an-13889', 'Consumer advice on contents insurance'],
    ['Does household contents insurance cover flooding after heavy rain?', 'Check for Elementarschadenversicherung in your policy. Flooding from outside and sewer backflow generally need additional natural hazard cover. Look for Überschwemmung and Rückstau in the terms and check your deductible.', 'https://www.verbraucherzentrale.de/wissen/geld-versicherungen/weitere-versicherungen/versicherungsschutz-gegen-elementarschaeden-11440', 'Consumer advice on flood cover']
  ],
  salary: [
    ["What is the minimum Ausbildung salary for apprentices starting in 2027?", "For covered dual apprenticeships starting in 2027, the standard first-year minimum is €764 gross per month. Check the applicable collective agreement for exceptions. To estimate take-home pay, choose Ausbildung and enter the actual gross allowance in your contract.", "https://www.bibb.de/de/pressemitteilung_229684.php", "Federal Institute for Vocational Education and Training"],
    ['How can I compare my net salary in Germany for 2026 vs 2027?', 'Enter your gross pay once and select “Compare 2026 and 2027” under Calculation year. Leave the raise at zero to compare the same salary. Then add a proposed raise to see how much extra you might take home.'],
    ['Which German tax changes does the 2027 calculator include?', 'The calculator uses provisional 2027 payroll assumptions. Open Advanced to enter your insurer’s new additional rate. A difference in net pay can come from social insurance as well as wage tax. Check the breakdown before attributing it to a tax change.'],
    ['How do I calculate my Werkstudent net salary in Germany?', 'Choose Werkstudent under Employment type if your employer uses that payroll status. Enter gross monthly earnings. If you pay your health insurer directly, subtract that bill from the estimated bank payment when planning your budget.'],
    ['How do I calculate net pay during an Ausbildung?', 'Choose Ausbildung under Employment type and enter your monthly gross training allowance (Ausbildungsvergütung). Use the allowance for your current training year. A low allowance alone does not make an apprenticeship a Minijob.'],
    ['How do I check a Minijob pension exemption for 2027?', 'Select 2027 and enter monthly pay. If the Minijob controls appear, choose the employer type and compare the pension options. Use the exempt result for budgeting only once payroll confirms the exemption for that job. Selecting it here does not apply for one.'],
    ['How is a Christmas bonus taxed in Germany?', 'Payroll generally treats a one-off Weihnachtsgeld as a special payment. It compares annual wage tax with and without the bonus. Enter it once under Christmas pay. The calculator shows gross extras separately and estimates net pay for regular months only.', payroll, 'Wage tax on special payments'],
    ['Can I calculate my IG Metall T-ZUG net payout here?', 'You can include the gross T-ZUG amount under Other annual bonus if it is paid in cash and excluded from your other entries. This tool does not calculate the separate net payout. Ask payroll for a sample calculation for the payment month.'],
    ['How do I enter a 13th-month salary and estimate German tax?', 'For €52,000 paid in 13 equal instalments, choose Annual and 13 payments. That gives €4,000 gross per instalment. Do not enter the same €4,000 again as Christmas pay. The net estimate covers 12 regular months and excludes tax on the extra payment.']
  ],
  healthcompare: [
    ['Where is the 2027 Zusatzbeitrag list for German health insurers?', 'Find your Krankenkasse in the table above. Compare its December and January rates, then open the insurer link to confirm the effective date. A pending entry means we have not verified the new rate. It does not mean zero.'],
    ['What is the 2027 income threshold for public vs private health insurance in Germany?', 'The general employee threshold (Jahresarbeitsentgeltgrenze) is €84,150 a year in 2027. The €76,500 ceiling limits the income used to calculate contributions. It does not decide eligibility. Ask payroll when a change would take effect for you.', 'https://www.bundesregierung.de/breg-de/aktuelles/beitragsbemessungsgrenzen-2027-2454638', 'Federal government income limits']
  ],
  taxclasses: [
    ['How do German tax classes III/V compare with IV/IV with factor?', 'III/V divides wage tax withholding unevenly between partners. IV/IV with factor uses both expected incomes to bring withholding closer to the couple’s estimated joint tax. Compare both partners’ combined monthly pay. A larger payment to one partner alone does not show a household tax saving.']
  ],
  'guide/salary': [
    ['What do the German payslip abbreviations KV, RV, AV and PV mean?', 'KV is health insurance, RV pension insurance, AV unemployment insurance and PV long-term care insurance. Look for AN (employee) and AG (employer) before adding up deductions. Only the employee share comes out of your pay.'],
    ['What does Vorsorgepauschale mean on a German payslip?', 'It is an allowance payroll uses to account for certain insurance expenses when estimating wage tax. If you see it in a calculation, do not subtract it again from your net pay.', payroll, 'German wage tax calculation'],
    ['When does the childless care insurance surcharge start at age 23?', 'For most childless members of statutory long-term care insurance, the surcharge starts the month after their 23rd birthday. For a birthday in May, check the June PV entry. If you are a parent and see a surcharge, ask payroll to check your parental status.', 'https://www.bundesgesundheitsministerium.de/themen/pflege/online-ratgeber-pflege/die-pflegeversicherung/finanzierung', 'Federal health ministry guidance']
  ],
  'taxplan/prepare': [
    ["How do I upload missing receipts to ELSTER after filing my tax return?", "In Mein ELSTER, open Belegnachreichung zur Steuererklärung. Select the relevant return, attach the requested PDFs or electronic invoices and keep the transmission receipt. Use this form to supply evidence. To change the figures themselves, check the procedure for your filing stage.", "https://portal.elster.de/eportal/formulare-leistungen/alleformulare/belegnachreichung", "ELSTER document submission"],
    ['How can I file a German tax return in English with ELSTER step by step?', 'Choose the filing year in this English walkthrough. Match each German field label to Mein ELSTER, enter the figures from your documents there, run Prüfen, then use Versenden and save the submission receipt. AtlasEveryday does not submit your return.'],
    ['How long is the ELSTER activation code wait time?', 'Allow up to two weeks if you choose postal activation. The activation ID arrives by email and the code by letter. If only the email arrives, check your registered postal address and the instructions in the email before restarting.', 'https://www.elster.de/eportal/registrierung-auswahl', 'Mein ELSTER registration']
  ],
  'guide/homeoffice': [
    ['How do I estimate the German home-office lump sum for 2026 or 2027?', 'For 2026, count qualifying days at €6 each, up to €1,260. For example, 80 qualifying days give a €480 deduction, not a €480 refund. Keep a separate calendar for 2027 and check the rule for that filing year.', 'https://www.gesetze-im-internet.de/estg/__4.html', 'Home-office daily allowance']
  ],
  'guide/commute': [
    ['What distance goes into a German commuting allowance calculator?', 'For the Entfernungspauschale, use the one-way distance to your first workplace and the days you actually travelled there. For 18 km each way on 100 days, enter 18 km and 100 days. Record employer reimbursements separately.']
  ],
  'guide/training': [
    ['Can I deduct a German language course on my taxes?', 'General German lessons for daily life are usually private expenses. For a specialist course such as medical German, keep the syllabus, invoice and employer’s explanation of the job requirement so the professional connection can be assessed.']
  ],
  'guide/moving': [
    ['Which relocation expenses can I claim as a German tax deduction?', 'Start by documenting why the move was work-related. Separate movers’ invoices and travel costs from incidental expenses that may fall under the Umzugskostenpauschale. Record employer reimbursements and avoid claiming the same cost twice.']
  ],
  anmeldung: [
    ['Which documents belong on my Anmeldung checklist in Germany?', 'Start with your passport or accepted ID, the housing provider’s confirmation (Wohnungsgeberbestätigung) and any registration form your municipality requires. Check the local appointment page for family documents or authorisation if someone is registering for you.'],
    ['What should a Wohnungsgeberbestätigung template include?', 'Use the municipality’s form. Check the housing provider’s name and address, the owner’s name if different, the property address, actual move-in date and everyone moving in. Have the provider confirm the details. A rental agreement alone does not replace this confirmation.', 'https://www.gesetze-im-internet.de/bmg/__19.html', 'Housing provider requirements']
  ],
  'term/Steuer-ID': [
    ['How can I get a Steuer-ID without Anmeldung?', 'If you already had a German tax ID, look on an old wage tax certificate (Lohnsteuerbescheinigung). If you are not required to register in Germany but need an ID for payroll, ask your employer’s Finanzamt about the application for nicht meldepflichtige Personen. This route does not waive a registration obligation.']
  ],
  'guide/opportunity-card': [
    ['Can I use my entire blocked account to pay a rental deposit?', 'Budget using the monthly release your provider confirms. Keep separate accessible funds for the deposit, temporary housing and costs before your first payout. Ask your provider when the first transfer will arrive.', opportunity, 'Proof of funds'],
    ['Where can I search for jobs while on the Chancenkarte?', 'Use the Federal Employment Agency job search. Try the German job title and city, then filter by working hours. Check the hours across all jobs against your permit before accepting a shift.', 'https://www.arbeitsagentur.de/jobsuche/', 'Search vacancies'],
    ['Can I cancel incoming insurance when I sign an employment contract?', 'Ask payroll whether the job triggers compulsory coverage. Get written confirmation of your next policy’s start date and check the cancellation terms of your existing cover before ending it.', 'https://www.make-it-in-germany.com/en/arriving-living/getting-started/health-insurance', 'Health insurance in Germany'],
    ['What health insurance do I need for the German Opportunity Card without a job?', 'Most non-EU and non-EEA applicants without employment need incoming private cover for the visa period. Check your mission’s requirements, particularly outpatient and inpatient cover. Confirm the start date before travelling.'],
    ['Do I need Anmeldung or a German bank account before Chancenkarte insurance?', 'Arrange visa-compliant health cover first. Ask the insurer how to pay from abroad. Address registration and bank account activation can then proceed after arrival according to local and provider requirements.'],
    ['How do I access my blocked account after arriving in Germany?', 'Complete the provider’s activation and identity checks. Confirm the receiving IBAN and first transfer date. Check whether a payment account is already included before opening a second one.'],
    ['Does a Minijob give me health insurance on an Opportunity Card?', 'No. The Minijob itself does not insure you. Confirm your existing policy permits the work or arrange other valid cover. Ask payroll to reassess insurance if the job changes.'],
    ['What blocked account amount do I need for a German Opportunity Card in 2027?', 'The 2026 figure above is not a confirmed 2027 amount. Check the monthly requirement with your German mission before transferring funds. Multiply the confirmed monthly shortfall after accepted income by the number of months you must cover.', opportunity, 'Official Opportunity Card guidance'],
    ['What are the Opportunity Card part-time work rules in Germany?', 'During the job search, count all your part-time jobs together. The limit is an average of 20 hours per week. If one job averages 15 hours, that leaves five for a second job. Trial work has separate conditions.', 'https://www.gesetze-im-internet.de/aufenthg_2004/__20a.html', 'Chancenkarte employment rules']
  ],
  healthaccess: [
    ["How much does a hospital stay cost with German public health insurance in 2027?", "From 1 January 2027, the usual adult co-payment for covered inpatient treatment rises from €10 to €15 per day. Four chargeable days cost €60. The limit is 28 days per calendar year. Exemptions apply and optional extras are separate.", "https://www.vdek.com/politik/was-aendert-sich/gesundheitswesen-2027.html", "vdek guide to 2027 health changes"],
    ["What is the German prescription co-payment (Zuzahlung) in 2027?", "For a covered medicine subject to the standard co-payment, adults normally pay 10% from 1 January 2027, with a €7.50 minimum and €15 maximum. You never pay more than the medicine costs. A €40 medicine therefore has a standard €7.50 co-payment.", "https://www.vdek.com/politik/was-aendert-sich/gesundheitswesen-2027.html", "vdek prescription rules"],
    ['How do I book a specialist doctor appointment in Germany through 116117?', 'If you have statutory insurance, ask your referring practice whether you need a Vermittlungscode for the specialty. Call 116117 or use the appointment service with your postcode and the code if required. Check the practice address and what to bring before confirming.', 'https://www.116117.de/de/terminservice.php', '116117 appointment service']
  ],
  'guide/residency': [
    ['How does the India–Germany double taxation agreement work?', 'First establish treaty residence for the relevant period. Then check the article for each income type, such as salary or interest. The treaty determines which country may tax it and how to relieve double taxation. Keep proof of foreign tax paid even if you expect relief.']
  ],
  gold: [
    ['What is the customs duty limit when bringing gold from Germany to India?', 'There is no single duty-free limit for every traveller and every form of gold. Check jewellery separately from bars and coins. Before flying, verify the current passenger rules for your time abroad, weight and type of gold. Keep the invoice and declare dutiable items on arrival.']
  ],
  'guide/remittance': [
    ['What tax rules apply when sending money from Germany to India?', 'Distinguish a transfer between your own accounts from a gift, loan or payment for work. Record the source, recipient, relationship and purpose. A bank transfer receipt shows the money moved but does not establish how the underlying income or gift is taxed.']
  ],
  'guide/pension': [
    ['Can I get a German pension refund when leaving Germany?', 'Leaving Germany does not automatically qualify you for a Rentenversicherung contribution refund. Ask Deutsche Rentenversicherung to check your insurance record, nationality, destination and right to contribute voluntarily. Compare any refund with the pension rights you would give up before applying.']
  ]
};

export function renderGuideFaqs(route, escape) {
  const rows = Object.hasOwn(guideFaqs, route) && guideFaqs[route];
  if (!rows) return '';
  return '<section class="card guide-faqs" aria-labelledby="faq-heading"><h2 id="faq-heading">Frequently asked questions</h2>' +
    rows.map(([question, answer, url, label]) =>
      '<details><summary>' + escape(question) + '</summary><p>' + escape(answer) +
      (url ? ' <a href="' + escape(url) + '">' + escape(label) + '</a>' : '') + '</p></details>'
    ).join('') + '</section>';
}
