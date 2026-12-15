// Render the original comparison tool in the same shell as its parent planner.
export const comparisonHTML = `<article class="investment-comparison"><div class="eyebrow page-kicker">FINANCE / INVESTMENTS</div><h1>Investments and income tax</h1><p class="lead">Explore a year of monthly saving in Germany. Start with a guided split or edit the amounts yourself. All figures below are illustrative until you replace them.</p>
<form id="planner" class="card"><fieldset><legend>Your 2026 scenario</legend>
<label>Monthly take-home salary (€) <input name="salary" type="number" min="0" value="3000" required></label>
<label>Monthly saving budget (€) <input name="budget" type="number" min="0" value="500" required></label>
<label>Monthly amount to keep in easy-access savings (€) <input name="reserve" type="number" min="0" value="100" required></label>
<label>Annual taxable income before new pension contributions (€) <input name="income" type="number" min="0" value="36000" required></label>
<label>Assessment <select name="filing"><option value="1">Individual</option><option value="2">Joint (enter combined taxable income)</option></select></label>
<label>Remaining eligible annual basic-pension contribution room (€) <input name="room" type="number" min="0" value="9600" required></label>
<p>Use estimated taxable income from your tax calculation and remaining pension room after existing contributions. Gross salary, take-home pay and tax class alone cannot supply either value. This models federal income tax only.</p></fieldset>
<fieldset><legend>Monthly allocations</legend><p>Enter workplace pension as the drop in take-home pay quoted by payroll. Enter the other allocations as amounts paid from your account.</p>
<div id="choices"></div>
<label>Transfer purpose <select name="purpose"><option value="own">Own account or investment</option><option value="gift">Gift</option><option value="support">Support for a dependent parent in India or another eligible dependent</option></select></label>
<label>Annual maintenance deduction already assessed as eligible (€) <input name="eligible" type="number" value="0" min="0" step=".01" required></label>
<p>Buying physical gold gives no upfront income-tax deduction. For privately held physical gold bars and coins, gains on sale are generally free of German income tax after a holding period of more than one year. Each monthly purchase has its own holding period. Keep dated receipts. Transfers to yourself and ordinary gifts give no German income-tax deduction. For family maintenance, check the legal support obligation, recipient income and assets, country limit, supported months and payment evidence. For monetary support from 2025, generally transfer to the recipient’s account. Enter only the eligible portion after these checks. <a href="../../#guide/support">Supporting parents in India</a> · <a href="https://www.gesetze-im-internet.de/estg/__33a.html">§33a EStG</a> · <a href="https://www.gesetze-im-internet.de/estg/__23.html">Private sales</a></p>
<label>Annual workplace wage-tax saving from payroll illustration for this exact allocation (€) <input name="payroll" type="number" min="0" value="0" required></label>
<label>Annual reduction in taxable income from that workplace allocation (€) <input name="reduction" type="number" min="0" value="0" required></label>
<label>ETF annual growth assumption (%) <input name="growth" type="number" step="any" min="-99" max="100" value="4" required></label>
</fieldset><label>Monthly living costs to protect before optimizing (€) <input name="living" type="number" min="0" step=".01" placeholder="Enter your monthly expenses"></label><button class="button" type="button" id="auto">Optimize automatically</button> <button class="button" type="button" id="guide">Guide me: allocate my budget</button> <button class="button" type="button" id="target">Find my tax-benefit target</button>
<output aria-live="polite"></output></form>
<p>The guided split keeps your liquid reserve first, then uses eligible Rürup room and puts the balance in easy-access savings. The target explores additional Rürup contributions with other allocations fixed. Pension money is generally locked until retirement. The illustration assumes twelve month-end payments, a fixed deposit maturing after year-end, zero deposit interest and no fees. ETF values can fall. Future pension taxation, investment income tax, church tax and solidarity surcharge are excluded.</p>
<p><a href="https://www.gesetze-im-internet.de/estg/__10.html">Pension deductions · §10 EStG</a> · <a href="https://www.gesetze-im-internet.de/estg/__32a.html">2026 income tax · §32a EStG</a></p>
<p><a class="biglink" href="#invest">Back to Investment Planner →</a></p></article>`;

export function mountComparison() {
  const form=document.getElementById('planner'), out=form.querySelector('output');
  const products=['Easy-access savings','Fixed-term deposit','ETF savings plan','Workplace pension','Certified Rürup pension','Physical gold purchases','Transfers to India'];
  form.querySelector('#choices').innerHTML=products.map((name,i)=>'<label>'+name+' (€) <input required min="0" step=".01" type="number" name="p'+i+'" value="'+(i===0?500:0)+'"></label>').join('');
  const value=name=>Number(form.elements[name].value);
  const euro=n=>n.toLocaleString('en-DE',{style:'currency',currency:'EUR'});
  function tax(income,people){
   const x=Math.floor(Math.max(0,income)/people), y=(x-12348)/10000,z=(x-17799)/10000;
   const charge=x<=12348?0:x<=17799?(914.51*y+1400)*y:x<=69878?(173.10*z+2397)*z+1034.87:x<=277825?.42*x-11135.63:.45*x-19470.38;
   return people*Math.floor(charge);
  }
  function show(mode){
   if(!form.checkValidity()){out.textContent='Complete the inputs using the allowed ranges.';return;}
   const budget=value('budget'), salary=value('salary'), reserve=value('reserve'),people=value('filing');
   if(budget>salary||reserve>budget){out.textContent='Keep the budget within take-home pay and the reserve within the budget.';return;}
   const income=value('income'), room=value('room');
   const dedicated=value('p5')+value('p6');
   if(mode==='guide' && dedicated+reserve>budget){out.textContent='The reserve, gold purchases and transfers together exceed your budget.';return;}
   const support=form.elements.purpose.value==='support'?Math.min(value('eligible'),12*value('p6')):0;
   if(mode==='guide'){
   const pension=Math.floor(100*Math.min(budget-dedicated-reserve,room/12,Math.max(0,income-support-12348*people)/12))/100;
   [budget-dedicated-pension,0,0,0,pension].forEach((v,i)=>form.elements['p'+i].value=v.toFixed(2));
   form.elements.payroll.value=form.elements.reduction.value=0;
   }
   const [cash,deposit,etf,work,pension,gold,transfer]=products.map((_,i)=>value('p'+i));
   const cost=cash+deposit+etf+work+pension+gold+transfer, base=Math.max(0,income-support-(work?value('reduction'):0));
   if(cost>budget+.001){out.textContent='Allocations exceed the budget by '+euro(cost-budget)+' per month.';return;}
   const supportSaving=tax(Math.max(0,income-(work?value('reduction'):0)),people)-tax(base,people);
   const relief=p=>tax(base,people)-tax(base-Math.min(room,12*p),people);
   const rate=(1+value('growth')/100)**(1/12)-1;
   const gain=etf*(rate?Math.expm1(12*Math.log1p(rate))/rate-12:0);
   out.textContent='Monthly take-home pay after allocations: '+euro(salary-cost)+'\nUnallocated monthly budget: '+euro(budget-cost)+'\nEstimated annual income-tax saving: '+euro(supportSaving+relief(pension)+(work?value('payroll'):0))+' (including payroll estimate)\nIllustrative ETF gain or loss: '+euro(gain)+'\nAccessible year-end balance from these payments: '+euro(12*(cash+etf)+gain);
   out.textContent+='\nPhysical gold at purchase cost (resale value varies): '+euro(12*gold)+'\nTransferred to India: '+euro(12*transfer)+'\nEstimated income-tax saving from assessed maintenance: '+euro(supportSaving);
   if(mode==='auto'){
     if(!form.elements.living.value){out.textContent+='\nEnter your monthly living costs to calculate an affordable scenario.';return;}
     const fixed=reserve+deposit+etf+work+gold+transfer;
     const available=salary-value('living')-fixed;
     if(available<0){out.textContent+='\nLiving costs and protected allocations exceed take-home pay. Review these amounts first.';return;}
     const limit=Math.max(0,Math.min(Math.floor(available*100),Math.ceil(room*100/12)));
     const best=relief(limit/100);
     let low=0, high=limit;
     while(low<high){
       const mid=Math.floor((low+high)/2);
       if(relief(mid/100)>=best) high=mid; else low=mid+1;
     }
     const total=fixed+low/100;
     out.textContent+='\nAutomatic scenario for your '+euro(salary)+' monthly take-home pay: allocate '+euro(total)+'/month, including '+euro(low/100)+' to a certified Rürup pension and '+euro(reserve)+' in easy-access savings. Other entered commitments are preserved. Monthly pay left: '+euro(salary-total)+'. Estimated annual federal income-tax saving: '+euro(best+supportSaving+(work?value('payroll'):0))+'. Compared with your working budget: '+euro(total-budget)+'/month. This is the lowest pension contribution reaching the highest modeled saving within your available cash and deduction room. It assumes the entered taxable income, filing status and eligible amounts; the actual refund also depends on tax already paid.';
   }
   if(mode==='target'){
   const target=Math.ceil(100*Math.min(room,Math.max(0,base-12348*people))/12)/100;
   const extra=Math.max(0,target-pension), total=cost+extra;
   out.textContent+='\nRürup target under these assumptions: '+euro(target)+'/month. Additional monthly contribution: '+euro(extra)+'. Total monthly allocation: '+euro(total)+'. Extra annual income-tax saving: '+euro(relief(pension+extra)-relief(pension))+'. Monthly pay left before any annual tax settlement: '+euro(salary-total)+'. Your working budget stays at '+euro(budget)+'.';
   }
  }
  form.onsubmit=e=>e.preventDefault();
  form.oninput=()=>show('manual');
  form.querySelector('#guide').onclick=()=>show('guide');
  form.querySelector('#auto').onclick=()=>show('auto');
  form.querySelector('#target').onclick=()=>show('target');
  show('manual');
}
