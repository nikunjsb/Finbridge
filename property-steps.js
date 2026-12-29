const law=(act,section)=>'https://www.gesetze-im-internet.de/'+act+'/__'+section+'.html';
const notary=page=>'https://www.notar.de/themen/immobilien/'+page;
const chamber=['Notary checklist (PDF)','https://www.notar.de/fileadmin/user_upload_notarde/dokumente/Info_Kauf-eines-gebrauchten-Hauses.pdf'];
const finance=['Consumer finance guide','https://www.verbraucherzentrale.de/wissen/geld-versicherungen/bau-und-immobilienfinanzierung/immobilienfinanzierung-diese-modelle-gibt-es-und-das-sollten-sie-beachten-5801'];
const steps=[
 ['budget','Set your price limit','Bank or mortgage adviser',
 'Ask for an initial financing range. Bring proof of income, available savings and existing debts. If relevant, ask what residence documents the lender needs.',
 'Add transfer tax, notary and registry costs, any broker fee and immediate repairs. Keep an emergency reserve outside the deposit.',
 'A maximum purchase price and a monthly payment you can sustain.',[finance,chamber]],
 ['view','View the property','Seller or estate agent',
 'Ask for the listing (Exposé), floor plan, living-area calculation, energy certificate, recent land register extract and repair history. Inspect the roof, heating, damp and windows with an independent expert if needed.',
 'For an apartment, request the Teilungserklärung, owners’ meeting minutes, current Wirtschaftsplan, last Jahresabrechnung and reserve balance. Look for special contributions (Sonderumlagen) and planned work.',
 'A list of defects, missing documents and likely repair costs.',[chamber,['Owners’ finances',law('woeigg',28)],['Energy certificate',law('geg',80)]]],
 ['income','Check the rental income','Seller and property manager',
 'Ask for the signed lease, latest rent statement, deposit records and breakdown of Hausgeld. Check which expenses stay with the owner. An existing residential lease generally continues when ownership changes.',
 'Use the actual cold rent (Kaltmiete). Allow for vacancy, repairs, owner costs and mortgage payments. Check the local Mietspiegel and applicable rent rules before assuming any increase.',
 'A monthly cash-flow estimate, including a bad year.',[['Existing lease',law('bgb',566)],['Tenant deposit',law('bgb','566a')]]],
 ['loan','Secure financing','Lender and seller',
 'Agree the proposed price subject to financing and contract review. Give the bank the property documents. Ask what conditions still apply before it releases the money.',
 'Compare the effective annual rate, fixed period, remaining debt and special repayment rights. Get a binding financing commitment before signing the purchase. Ask the bank to send any Grundschuld papers to the notary. Cash buyers should confirm funds and payment timing.',
 'Written financing terms or funds ready, with no unresolved funding gap.',[finance,['Loan security',notary('kreditsicherheiten')]]],
 ['sign','Review and sign the contract','Notary · Notar',
 'Request the Kaufvertragsentwurf before the appointment. Check the exact unit, parking, price, defects, outstanding charges, tenancy, handover conditions and promised work. Put agreed terms in the deed.',
 'For a consumer buying from a business, the draft should normally arrive two weeks before signing. Private sales do not automatically have that period. Arrange translation early if needed. Bring valid ID. The notary reads the deed and explains it before signatures.',
 'A notarised contract. Treat it as binding even if the lender later refuses to pay.',[['Notarisation',law('bgb','311b')],['Review time',law('beurkg',17)],['Interpreting',law('beurkg',16)],['Find a notary','https://www.notar.de/']]],
 ['pay','Wait for the payment notice','Notary, bank and tax office',
 'The notary usually arranges a priority notice (Auflassungsvormerkung) to protect your claim. Wait for the Fälligkeitsmitteilung and check all contract conditions before transferring the purchase price. Follow the exact amounts, recipients and due date. Verify changed bank details by calling a known number.',
 'Send the notice to the lender and keep transfer evidence for the notary. Do not pay cash. The Finanzamt sends a separate Grunderwerbsteuer bill. Follow its deadline even if it arrives first. Tax is normally due one month after notification unless the office allows longer.',
 'Bank records for the purchase and a separate tax receipt.',[['Payment conditions',notary('kaufpreisfaelligkeit')],['Payment proof',law('gwg_2017','16a')],['Tax deadline',law('grestg_1983',15)]]],
 ['keys','Record the handover','Seller and property manager',
 'Check the contract date for Besitz, Nutzen und Lasten, when possession, income and expenses pass. This is often tied to payment. Arrange insurance and utilities in time.',
 'Sign an Übergabeprotokoll with the date, readings, photos, defects and key count. For a rented unit, arrange transfer of leases, deposit records and rent accounts with the seller. Respect the tenant’s possession.',
 'A signed handover record and the documents you need to manage the property.',[['Possession and ownership',notary('eigentumsuebergang')],['Tenant deposit',law('bgb','566a')]]],
 ['title','Confirm legal ownership','Notary and land registry',
 'The tax office normally provides the clearance certificate (Unbedenklichkeitsbescheinigung) needed for registration. Ask the notary whether proof of payment, approvals or releases are outstanding.',
 'Check the final Grundbuch entry, particularly the name, ownership shares and any remaining charges. Legal ownership requires agreement and registration. Having the keys or a priority notice alone is not enough.',
 'Confirmation of your entry as owner. File it with the deed and invoices.',[['Ownership transfer',law('bgb',873)],['Tax clearance',law('grestg_1983',22)],['Land register',notary('eigentumsuebergang')]]]
];
const own=['home','Check move-in conditions','Seller and property manager',
 'Confirm whether the property is vacant. A sale generally leaves an existing residential tenancy in place. Get legal advice before relying on a move-in date for an occupied home.',
 'Add renovation, moving expenses, owner costs and any overlap with your current rent to the plan. Agree vacant possession terms with the notary.',
 'A realistic move-in date and cost estimate.',[['Existing tenancy',law('bgb',566)],chamber]];
const example='<aside><b>Example · €200,000 flat</b><p>€900 cold rent − €150 owner costs and reserves − €800 loan payment = <strong>€50 short each month</strong> before tax. One vacant month adds €900 to the annual shortfall, bringing it to €1,500. These are sample amounts.</p></aside>';
const inquiry='<aside lang="de"><b>Message to the agent</b><p>Guten Tag, ich interessiere mich für die Wohnung. Könnten Sie mir bitte das Exposé, den Grundriss, den Energieausweis und die letzten Eigentümerversammlungsprotokolle zusenden? Wann wäre eine Besichtigung möglich?</p></aside>';
function row([key,title,who,a,b,result,links],i){
 return `<details data-buy="${key}"><summary><span>${i+1}</span><b>${title}</b></summary><div>
 <strong>${who}</strong><p>${a}</p><p>${b}</p>${key==='income'?example:key==='view'?inquiry:''}
 <p><b>Keep</b> · ${result}</p><div class="buy-sources">${links.map(([label,url])=>`<a href="${url}" rel="noopener noreferrer" target="_blank">${label} ↗</a>`).join('')}</div>
 <label><input type="checkbox"> Mark complete</label></div></details>`;
}
export function buyingSteps(){
 return `<div class="buy-switch"><button type="button" aria-controls="buySteps" aria-pressed="true">Buying steps</button><button type="button" aria-controls="buyCalc" aria-pressed="false">Calculator</button></div>
 <section id="buySteps"><div class="buy-progress"><label>Buying to <select aria-label="Purchase purpose"><option value="rental">Rent out</option><option value="own">Live in</option><option value="mixed">Do both</option></select></label><span role="status">0 of 8 done</span></div>
 <progress max="8" value="0" aria-label="Buying progress"></progress>
 ${steps.map(row).join('')}
 <p class="muted buy-foot">Existing homes in Germany · The order can vary. New builds and auctions need separate checks. Open a step for documents and sources. Progress stays on this device.</p></section>`;
}
export function mountBuying(root){
 const guide=root.querySelector('#buySteps'),calc=root.querySelector('#buyCalc'),use=root.querySelector('#propertyForm [name=use]'),select=guide.querySelector('select');
 const key='atlas.buy.v1';
 let data={},saved=true;
 try{const parsed=JSON.parse(localStorage.getItem(key));if(parsed&&typeof parsed==='object'&&!Array.isArray(parsed))data=parsed}catch{saved=false}
 function progress(){
   const count=guide.querySelectorAll('input:checked').length;
   guide.querySelector('progress').value=count;
   guide.querySelector('[role=status]').textContent=count+' of 8 done';
   if(!saved)guide.querySelector('.buy-foot').textContent='Existing homes in Germany · Storage unavailable. Progress lasts until you close this page.';
 }
 function refresh(){
   select.value=use.value;
   guide.querySelectorAll('details')[2].outerHTML=row(use.value==='own'?own:steps[2],2);
   for(const el of guide.querySelectorAll('details')){
     const done=data[use.value+':'+el.dataset.buy]===true;
     el.querySelector('input').checked=done;el.classList.toggle('done',done);
   }
   progress();
 }
 select.onchange=()=>{use.value=select.value;refresh();use.dispatchEvent(new Event('change',{bubbles:true}))};
 guide.addEventListener('change',e=>{
   if(e.target.type!=='checkbox')return;
   const el=e.target.closest('details');
   data[use.value+':'+el.dataset.buy]=e.target.checked;
   el.classList.toggle('done',e.target.checked);
   try{localStorage.setItem(key,JSON.stringify(data))}catch{saved=false}
   progress();
 });
 for(const button of root.querySelectorAll('.buy-switch button'))button.onclick=()=>{
   const calculator=button.getAttribute('aria-controls')==='buyCalc';
   guide.hidden=calculator;calc.hidden=!calculator;
   for(const b of root.querySelectorAll('.buy-switch button'))b.setAttribute('aria-pressed',String(b===button));
 };
 calc.hidden=true;refresh();
 return refresh;
}
