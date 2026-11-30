// All content is illustrative and based on public positioning and assumptions.
const $=s=>document.querySelector(s);
const research={
"Market":["How large and fast-growing is the category?","Order frequency, basket size, city coverage trends.","Public industry reports, news, company statements."],
"Expectations":["What do customers expect beyond speed?","Reliability, freshness, easy returns, fair price.","App reviews, surveys, social listening."],
"Assortment":["Does the catalogue match daily needs?","Search misses, out-of-stock rates, regional gaps.","Search logs, catalogue audits."],
"Delivery promise":["Is the promised time met consistently?","On-time rate, delay causes, rider capacity.","Order data, customer feedback."],
"Pricing":["How do prices compare with local alternatives?","Price index vs kirana and rivals, fee tolerance.","Price checks, promo tracking."],
"Convenience":["How easy is it to order and get help?","Checkout friction, substitutions, support contact.","Funnel analysis, usability tests."],
"Geography":["Where can the model work next?","Density, income, rent, rider supply.","Census data, city benchmarks."],
"Competition":["How do rivals differ and respond?","Offers, pace of expansion, loyalty programs.","Competitor app audits, public news."]};
const rt=$('#rtabs'),rp=$('#rpanel');
function showR(k){[...rt.children].forEach(b=>b.setAttribute('aria-selected',b.textContent===k));const d=research[k];rp.innerHTML=`<div><h3>Key question</h3><p>${d[0]}</p></div><div><h3>What to look for</h3><p>${d[1]}</p></div><div><h3>Likely sources</h3><p>${d[2]}</p></div>`}
Object.keys(research).forEach(k=>{const b=document.createElement('button');b.textContent=k;b.setAttribute('role','tab');b.onclick=()=>showR(k);rt.appendChild(b)});showR('Market');
// Competition: relative 1-5 illustrative ratings
const dim=["Speed","Assortment","Reach","Price / promos","Convenience"];
const players=[
["Blinkit",[5,4,4,3,5],"Strong speed and brand recall","Premium perception on price"],
["Zepto",[5,4,3,4,4],"Quick-first focus, strong promotions","Smaller footprint outside core cities"],
["Swiggy Instamart",[4,4,4,3,4],"Ties into a wider food-delivery ecosystem","Quality of experience can vary by area"],
["Marketplace entrants (e.g. e-commerce arms)",[3,5,4,4,3],"Large catalogue and customer base","Newer to dark-store fulfilment"]];
const dots=n=>'●'.repeat(n)+'<s>'+'●'.repeat(5-n)+'</s>';
$('#ctable').innerHTML='<tr><th>Player</th>'+dim.map(d=>`<th>${d}</th>`).join('')+'</tr>'+players.map(p=>`<tr><td><b>${p[0]}</b></td>${p[1].map(n=>`<td class="dots" aria-label="${n} of 5">${dots(n)}</td>`).join('')}</tr>`).join('');
$('#swot').innerHTML=players.map(p=>`<div class="card"><h3>${p[0]}</h3><p><b>Potential strength:</b> ${p[2]}.</p><p><b>Potential weakness:</b> ${p[3]}.</p></div>`).join('');
// Segments
const seg={
"Metro users":["Dense stores, high expectations for speed and range.","Competition and promo fatigue.","Premium assortment, subscription."],
"Tier 2 users":["Growing smartphone use, value-driven buying.","Price sensitivity and thinner supply.","Local assortment and fair pricing."],
"Tier 3 users":["Lower density, strong local shops.","Trust and delivery economics.","Hybrid local-store partnerships."],
"Students":["Late-night snacks, small baskets, tight budgets.","Low order value.","Value bundles, student offers."],
"Working professionals":["Time-poor, high order frequency.","Expect zero friction.","Reorder shortcuts, predictable slots."],
"Families":["Bigger baskets and planned top-ups.","Care about freshness and substitutions.","Smart baskets, substitution control."],
"High-frequency users":["Order many times a week.","Notice every availability gap.","Loyalty perks, personalised home page."],
"Occasional users":["Order for emergencies or promotions.","May churn after one bad experience.","Habit-forming prompts, first-order reliability."]};
const st=$('#stabs'),sp=$('#spanel');
function showS(k){[...st.children].forEach(b=>b.setAttribute('aria-selected',b.textContent===k));const d=seg[k];sp.innerHTML=`<div><h3>Needs</h3><p>${d[0]}</p></div><div><h3>Risks</h3><p>${d[1]}</p></div><div><h3>Product angle</h3><p>${d[2]}</p></div>`}
Object.keys(seg).forEach(k=>{const b=document.createElement('button');b.textContent=k;b.onclick=()=>showS(k);st.appendChild(b)});showS('Metro users');
// Tier readiness model (assumed weights)
const f=[["Demand potential",25],["Weak local competition",10],["Assortment fit",20],["Delivery infrastructure",20],["Acquisition cost",10],["Trust",5],["Price tolerance",10]];
const sl=$('#sliders');
sl.innerHTML=f.map((x,i)=>`<div class="sl"><label for="s${i}">${x[0]} <span>weight ${x[1]}%</span></label><input id="s${i}" type="range" min="1" max="5" value="3"></div>`).join('');
function calc(){let t=0;f.forEach((x,i)=>t+=(+$('#s'+i).value/5)*x[1]);t=Math.round(t);$('#sc').textContent=t;
$('#verdict').textContent=t>=70?'Strong candidate for a pilot.':t>=50?'Promising but needs risk reduction first.':'Not ready. Consider hybrid or partner models.'}
sl.addEventListener('input',calc);calc();
// Metrics definitions
const m=[["🛒","Conversion rate","Orders ÷ sessions","Shows if discovery and availability turn intent into orders."],
["🔁","Repeat rate","Customers with 2+ orders in a period ÷ new customers","Signals habit and trust."],
["🧺","Average order value","Order revenue ÷ orders","Balances basket size against delivery cost."],
["❌","Cancellation rate","Cancelled orders ÷ placed orders","Often points to stock-outs and delays."],
["⏱️","Delivery success rate","Orders delivered on promise ÷ orders","Measures the core promise."],
["📦","Product availability","Items fulfilled ÷ items ordered","Key to trust in each city."],
["❤️","Customer retention","Active customers in period N ÷ cohort size","Shows long-term value."]];
$('#mcards').innerHTML=m.map(x=>`<div class="card mc"><div class="ic">${x[0]}</div><h3>${x[1]}</h3><p class="f">${x[2]}</p><p>${x[3]}</p></div>`).join('');
// Countdown ring loop
const ring=$('#ring'),clock=$('#clock'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let t=600;function tick(){t=t<=0?600:t-1;clock.textContent=String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');ring.style.strokeDashoffset=213.6*(1-t/600)}
if(!reduce)setInterval(tick,100);
// Mobile nav
const bg=$('.burger'),nv=$('.nav nav');
bg.onclick=()=>{const o=nv.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
nv.onclick=e=>{if(e.target.tagName==='A'){nv.classList.remove('open');bg.setAttribute('aria-expanded',false)}};
