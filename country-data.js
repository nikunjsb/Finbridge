// One ordered set of page types. India retains its published routes.
export const countrySections = [
  ['overview', 'Overview', 'topic/crossborder'],
  ['transfers', 'Money transfers', 'cross'],
  ['accounts', 'Bank accounts', 'guide/accounts'],
  ['support', 'Parent support', 'parentsguide'],
  ['tax', 'Tax residence', 'residency'],
  ['return', 'Moving back', 'journey/return']
];

export const references = {
  ukEntry: ['GOV.UK · Check UK entry requirements', 'https://www.gov.uk/check-uk-visa'],
  transfer: ["World Bank · Comparing transfer costs","https://remittanceprices.worldbank.org/methodology"],
  support: ["German Finance Ministry · Supporting relatives abroad","https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Einkommensteuer/2025-10-15-ausland-hinweise-unterhaltsaufw.pdf?__blob=publicationFile&v=4"],
  family: ["German Income Tax Act · § 33a","https://www.gesetze-im-internet.de/estg/__33a.html"],
  germanTax: ["German Income Tax Act · § 1","https://www.gesetze-im-internet.de/estg/__1.html"],
  move: ["German Registration Act · § 17","https://www.gesetze-im-internet.de/bmg/__17.html"],
  treaties: ["German Finance Ministry · Tax agreements, January 2026","https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Internationales_Steuerrecht/Allgemeine_Informationen/2026-01-07-stand-DBA-1-januar-2026.pdf?__blob=publicationFile&v=3"],
  trBank: ["Central Bank of Türkiye · IBAN format","https://tcmb.gov.tr/wps/wcm/connect/864e0313-07a4-4c06-ab3b-938574089c2c/COMMUNIQUE_2021_5.pdf?CACHEID=ROOTWORKSPACE-864e0313-07a4-4c06-ab3b-938574089c2c-nJPlR5q&MOD=AJPERES#page=1"],
  trPension: ["German Pension Insurance · Germany and Türkiye","https://www.deutsche-rentenversicherung.de/DRV/DE/Rente/Ausland/Ansprechpartner-und-Verbindungsstellen/Tuerkei/Tuerkei-deutsch"],
  trTax: ["German Finance Ministry · Germany–Türkiye tax agreement","https://www.bundesfinanzministerium.de/Content/DE/Standardartikel/Themen/Steuern/Internationales_Steuerrecht/Staatenbezogene_Informationen/Laender_A_Z/Tuerkei/2012-05-30-Tuerkei-Abkommen-DBA.html"],
  ukBank: ["GOV.UK · ISAs when you move abroad","https://www.gov.uk/individual-savings-accounts/if-you-move-abroad"],
  ukTax: ["HMRC · UK residence tests","https://www.gov.uk/tax-foreign-income/residence"],
  ukTreaty: ["GOV.UK · UK–Germany tax agreement","https://www.gov.uk/government/publications/germany-tax-treaties/2010-uk-germany-double-taxation-convention-as-amended-by-the-2021-protocol-in-force"],
  ukMove: ["GOV.UK · Returning to the UK","https://www.gov.uk/tax-return-uk"],
  ukHealth: ["GOV.UK · Returning to the NHS","https://www.gov.uk/guidance/using-the-nhs-when-you-return-to-live-in-the-uk"],
  pkBank: ["Pakistan Consulate in Frankfurt · Roshan Digital Account","https://www.pakmissionfrankfurt.de/wp-content/uploads/2020/10/Roshan-Digital-Account.pdf#page=1"],
  pkTax: ["Federal Board of Revenue · Income Tax Ordinance","https://fbr.gov.pk/Categ/Income-Tax-Ordinance/326"],
  pkLaw: ["FBR · Section 82, June 2026 edition","https://download1.fbr.gov.pk/Docs/2026724177725705IncomeTaxOrdinanace2001.pdf#page=170"],
  pkTreaty: ["German Finance Ministry · Germany–Pakistan tax agreement","https://www.bundesfinanzministerium.de/Content/DE/Standardartikel/Themen/Steuern/Internationales_Steuerrecht/Staatenbezogene_Informationen/Laender_A_Z/Pakistan/1995-09-30-Pakistan-Abkommen-DBA.html"],
  npBank: ["Nepal Rastra Bank · Licensed foreign exchange providers","https://www.nrb.org.np/fxm/"],
  npTax: ["Inland Revenue Department · Income Tax Act","https://www.ird.gov.np/category/incometaxact/"],
  npPan: ["Nepal Inland Revenue Department · Taxpayer services","https://www.ird.gov.np/"],
  brPix: ["Banco Central do Brasil · Pix and international payments","https://www.bcb.gov.br/content/estabilidadefinanceira/pix/relatorio_de_gestao_pix/relatorio_gestao_pix_2026.pdf#page=14"],
  brCpf: ["Receita Federal · CPF registration and status","https://www.gov.br/receitafederal/pt-br/assuntos/meu-cpf"],
  brResidence: ["Receita Federal · Resident and non-resident status","https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/preenchimento/dsdp/nao-residente"],
  brExit: ["Receita Federal · Leaving Brazil","https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/preenchimento/dsdp/saida"],
  brCnis: ["Meu INSS · Contribution record (CNIS)","https://www.gov.br/pt-br/servicos/emitir-extrato-de-contribuicao-cnis"],
  brPension: ["German Pension Insurance · Working in Germany and Brazil","https://www.deutsche-rentenversicherung.de/SharedDocs/Downloads/DE/Broschueren/international/weitere_abkommen/01_arbeiten_deutschland_brasilien.pdf?__blob=publicationFile&v=12#page=19"],
  inBank: ["Reserve Bank of India · Accounts for non-residents","https://www.rbi.org.in/commonman/english/scripts/FAQs.aspx?Id=3"],
};

export const india = {
  slug:'india', name:'India', currency:'INR', aliases:'india indian inr nre nro fcnr',
  intro:'Review Indian bank accounts, family support, transfers, tax residence and the steps to take before moving back.',
  transfer:'Confirm which account will receive the payment and whether the bank accepts this type of credit. Ask for the amount that will arrive in INR.',
  bankSources:['inBank']
};

export const countries = [india, {
  slug:'turkiye', name:'Türkiye', currency:'TRY', aliases:'turkiye turkey turkish lira istanbul turkei',
  intro:'Check a Turkish IBAN, compare the lira your family would receive and prepare your German and Turkish pension records.',
  transfer:'A Turkish IBAN starts with TR and has 26 characters. Ask whether the receiving account is in lira or euros before comparing a TRY payout.',
  bankSources:['trBank'], taxSources:['trTax'], returnSources:['trPension'],
  accounts:[
    ['Check the currency behind the IBAN', 'If you have both EUR and TRY accounts, copy the IBAN from the intended account in your bank app. Check the recipient name independently.'],
    ['Confirm the conversion point', 'Ask if the sender or the Turkish bank will exchange the money and what fee the bank will deduct on arrival.'],
    ['Keep access from Germany', 'Check the address and phone number on file. Test how you will approve a payment or replace a lost SIM from abroad.']
  ],
  support:'For regular support in lira, match the EUR debit with the TRY credit on your parent’s statement. Keep any exchange and service charges separate.',
  tax:[
    ['Map your homes in Germany and Türkiye', 'Record when each home was available to you. Note where you worked and where your family lived, including the dates of any move.'],
    ['Review both countries’ residence rules', 'If both countries consider you resident, Article 4 of the agreement starts with an available permanent home. If you have one in both, your closer personal and economic ties matter. Ask about the following tests if this is inconclusive.'],
    ['List Turkish income separately', 'Keep rent statements, bank interest certificates and pension notices, together with evidence of tax withheld. Check the treaty article for each type of income.']
  ],
  returning:[
    ['Request your pension histories', 'Ask Deutsche Rentenversicherung and the Turkish social security institution, SGK, how to check the periods on each record. Keep your insurance numbers and employment dates.'],
    ['Arrange health cover in Türkiye', 'Ask both insurers which documents to take and when the new cover will start. Confirm the plan before ending the current cover.'],
    ['Review your Turkish accounts', 'Update your address and phone number. Confirm which account should receive any remaining German payments.']
  ]
}, {
  slug:'uk', name:'United Kingdom', short:'UK', currency:'GBP', aliases:'uk britain british england scotland wales gbp sterling isa hmrc',
  intro:'Compare payments in pounds, check what to do with a UK ISA and organise your records across the German and UK tax years.',
  transfer:'Check whether the payment will arrive as a UK domestic transfer or an international bank payment. Get the correct receiving details from the bank for that route and confirm the GBP payout.',
  bankSources:['ukBank'], taxSources:['ukTax','ukTreaty'], returnSources:['ukEntry','ukMove','ukHealth'],
  accounts:[
    ['Check how the money will arrive', 'Ask the bank whether the service needs a sort code and account number or international receiving instructions. Confirm whether the destination account accepts GBP.'],
    ['Tell your ISA provider if you leave UK tax residence', 'You can generally retain an existing ISA. Check the restrictions on new contributions and any exception with the provider before paying in.'],
    ['Keep statements for your German return', 'Download annual interest, dividend and sale statements. Ask how Germany treats the holdings even if the UK gives them tax relief.']
  ],
  support:'Keep the payment reference on both statements. If your parent receives a UK State Pension or private pension, retain the award notice and evidence of payments for the period you supported them.',
  tax:[
    ['Build a UK tax-year calendar', 'The UK tax year runs from 6 April to the following 5 April. Mark your UK days and workdays and keep a separate January to December record for Germany.'],
    ['Work through the Statutory Residence Test', 'Check the automatic overseas tests, automatic UK tests and sufficient ties. Record your homes, work and family connections.'],
    ['Check the year of the move', 'Ask whether split-year treatment applies. If both countries treat you as resident, review the residence article in the UK–Germany agreement before deciding what to report.']
  ],
  returning:[
    ['Confirm your right to live and work in the UK', 'Check the status and documents relevant to you and each family member before finalising travel or a work start date.'],
    ['Prepare for HMRC', 'Save the date you came back, your German payslips and tax documents. Check the return-year rules, including any UK income or gains while away.'],
    ['Arrange local healthcare', 'Check NHS guidance for the part of the UK you are moving to. Find a GP practice and bring a medication list and treatment records.']
  ]
}, {
  slug:'pakistan', name:'Pakistan', currency:'PKR', aliases:'pakistan pakistani pkr roshan rda fbr karachi lahore',
  intro:'Compare rupee payouts, check Roshan Digital Account arrangements and organise your travel and income records before returning.',
  transfer:'Confirm whether the recipient will get a bank credit, wallet payment or cash pickup. Compare the same payout method and check the amount available to the recipient in PKR.',
  bankSources:['pkBank'], taxSources:['pkTax','pkLaw','pkTreaty'], returnSources:['pkBank','pkTax'],
  accounts:[
    ['Identify who owns the account', 'Separate money going to your own account from money paid to a relative. Confirm the account title, receiving details and currency with the bank.'],
    ['Review Roshan Digital Account options', 'If you live abroad, ask a participating bank about remote opening, proof of status and the differences between rupee and foreign currency accounts.'],
    ['Check permitted payments', 'Before sending money, ask which deposits the particular account accepts, how withdrawals work and what evidence you need to transfer funds abroad later.']
  ],
  support:'For a family remittance, keep the receipt showing your parent as beneficiary and the matching account credit. If a relative collects funds for several people, ask how to document each person’s share before paying.',
  tax:[
    ['Count days for the relevant Pakistan tax year', 'Section 82 includes a 183-day presence test. Keep travel records and check the other tests even if you were in Pakistan for fewer days.'],
    ['Check whether the additional tests apply', 'Pakistani citizens should record days spent in other countries and evidence of tax residence elsewhere. Section 82 also addresses certain government postings abroad.'],
    ['Separate each income source', 'Gather German salary records, Pakistani interest or rental income and withholding certificates. If residence overlaps, review Article 4 of the Germany–Pakistan agreement.']
  ],
  returning:[
    ['Talk to your bank before changing residence', 'Tell your bank when you intend to move. Ask in writing how any Roshan Digital Account, other deposits and standing instructions should be handled.'],
    ['Keep evidence of residence abroad', 'Save prior tax returns, residence certificates and travel dates. Ask whether the returning expatriate provisions in Section 51 are relevant to your income.'],
    ['Prepare for payments after the move', 'Confirm where your final German salary, deposit refund and any tax refund can be received. Test access to German bank statements from abroad.']
  ]
}, {
  slug:'nepal', name:'Nepal', currency:'NPR', aliases:'nepal nepali nepalese npr kathmandu rastra nrb',
  intro:'Check a remittance provider with Nepal Rastra Bank, compare rupee payouts and organise the records you will need when moving back.',
  transfer:'Check the local payout partner against Nepal Rastra Bank’s current list. Compare bank credit and cash pickup separately, including any collection fees. Check that the quote is in NPR.',
  bankSources:['npBank'], taxSources:['npTax','treaties'], returnSources:['npPan','npBank'],
  accounts:[
    ['Check the local payout partner', 'Look up the institution’s full legal name in the latest Nepal Rastra Bank list. Confirm who will credit the account or pay the recipient.'],
    ['Verify the receiving details', 'Confirm the account name, bank, branch and account number using the recipient’s own bank instructions. For pickup, ask which ID and spelling the counter requires.'],
    ['Plan for a change of phone or address', 'Ask your bank how to update your customer details and regain access from Germany. Save the reference for each remittance.']
  ],
  support:'If you are preparing a German support claim, plan the payout method before sending. A cash pickup receipt alone does not document a transfer into your parent’s account.',
  tax:[
    ['Record your usual home', 'Note where you normally lived, when your German home became available and when you moved. Nepal’s residence definition includes a usual home test.'],
    ['Count days across the year boundary', 'Nepal’s rules include a stay of at least 183 days in a continuous 365-day period. Keep entry and exit dates across adjacent years. Other conditions can apply.'],
    ['Check relief for taxes paid abroad', 'Gather Nepalese income records and tax receipts. Ask an adviser to check the applicable relief for your year and income type before claiming a credit or exemption.']
  ],
  returning:[
    ['Check your tax registration', 'Find your Permanent Account Number (PAN) if you have one. Check with the Inland Revenue Department before registering again or starting a new job.'],
    ['Update your bank and payment details', 'Confirm which account will receive foreign payments after the move. Ask your bank about updated identification and phone verification.'],
    ['Match your records to the move date', 'Keep the travel timeline, last German payslip, tax notices and NPR receipts. Note which payments will arrive after you return.']
  ]
}, {
  slug:'brazil', name:'Brazil', currency:'BRL', aliases:'brazil brasil brazilian brazilians brasileiro brasileira brasileiros brasileiras brl reais pix cpf inss cnis dsdp csdp',
  intro:'Compare how many reais will arrive, check your Brazilian accounts from Germany and organise tax and pension records for a move in either direction.',
  transfer:'Ask the provider how many reais the recipient will get after conversion, taxes and fees. If it offers Pix for the Brazilian payout, confirm the Pix key and recipient name. Compare the same euro debit and avoid counting charges already included in the rate.',
  bankSources:['brPix','brCpf','brResidence'], taxSources:['brResidence','brExit'], returnSources:['brCnis','brPension','brResidence'],
  accounts:[
    ['Update your bank from Germany', 'Tell your bank where you live and ask which account terms apply to non-residents. Get written confirmation of any changes to fees, Pix access or investments.'],
    ['Check your CPF details', 'Use Receita Federal’s Meu CPF service to check your registration. Compare your name and identification details with the bank’s records. Check tax residence separately.'],
    ['Test access before changing phones', 'Confirm which Pix keys point to your account. Ask how to approve a new device from Germany before giving up a Brazilian phone number.']
  ],
  support:'For a transfer paid out by Pix, keep the German payment receipt and the matching Brazilian account entry. If the provider’s name appears as sender, save the reference linking the two amounts and your parent’s name.',
  tax:[
    ['Establish the departure date for tax purposes', 'Record your last day in Brazil, any return trips and whether you left temporarily or permanently. Check when Receita Federal considers you a non-resident.'],
    ['Check both Saída Definitiva steps', 'The Comunicação de Saída Definitiva do País (CSDP) is the departure notice. The Declaração de Saída Definitiva do País (DSDP) is a separate tax return. Verify the deadline for each and save both receipts.'],
    ['Identify income still paid in Brazil', 'List rent, interest and pensions. Check which payers need notice of your non-resident status and keep withholding statements for your German tax review.']
  ],
  returning:[
    ['Compare your two pension records', 'Download the Extrato de Contribuição (CNIS) from Meu INSS and request your German Versicherungsverlauf. Check employment dates and flag missing periods.'],
    ['Ask about the social security agreement', 'The Germany–Brazil agreement can allow periods in both countries to count towards pension eligibility. Ask INSS and Deutsche Rentenversicherung which periods apply to you.'],
    ['Document the date of your return', 'Check when Brazilian tax residence resumes. Update your bank and income payers and retain records of any German payments received after your return.']
  ]
}];

export function tabsForCountry(country) {
  return countrySections.map(([key, label, original], index) => [
    country.slug === india.slug ? original : country.slug + (index ? '/' + key : ''), label
  ]);
}

const guides = new Map();
for (const country of countries.slice(1)) {
  tabsForCountry(country).forEach(([route,label], index) => {
    guides.set(route, { country, route, label, index, key:countrySections[index][0] });
  });
}
export const countryPage = route => guides.get(route);
export const countryPages = [...guides.values()];
export const countryHref = (country, index = 0) => {
  const route = tabsForCountry(country)[index][0];
  return '#' + (route === 'topic/crossborder' ? route : 'topic/crossborder/' + route);
};

// Relocation previously stored India as "in". Keep existing backups readable.
export const homeCountries = countries.map(c => [c.slug === 'india' ? 'in' : c.slug, c.name]);
export const countryCurrencies = countries.map(c => [c.currency, c.currency + ' · ' + c.name]);

// BMF annexes of 2 Dec 2025 and 23 Nov 2026. Limited to the worksheet years.
export const groupTables = {
  2025:'https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Einkommensteuer/2025-12-02-beruecks-auslaendischer-verhaeltnisse.pdf?__blob=publicationFile&v=4',
  2026:'https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Einkommensteuer/2026-11-23-beruecks-auslaendischer-verhaeltnisse.pdf?__blob=publicationFile&v=4'
};
const groups = {germany:1, uk:1, brazil:.5, turkiye:.5, pakistan:.25, nepal:.25, india:.25};
export function maintenanceFactor(year, country) {
  if (Object.hasOwn(groupTables, year) && Object.hasOwn(groups, country)) return groups[country];
}
