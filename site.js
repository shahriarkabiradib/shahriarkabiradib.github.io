/* Data for the page. Every figure comes from the project files and READMEs. */

/* More projects: c group, k date, h title, f main finding, p what I did, t tags,
   img [file, alt, caption, "top" to crop from the top] or num [[figure, label]...],
   link [url, text], more [[file, label, alt]...] */
const P=[
 {c:"Data and BI",k:"December 2026",top:1,h:"What was The Warehouse Group's $3m sales gain worth?",f:"About $0.97m in gross margin, before project costs.",p:"I reviewed how the retailer joined up customer data from its websites, apps and email lists. The $3m was published in 2019, so I tested it against the 32.2% margin from FY25. I recommended a customer ID the retailer owns, matched on email and phone first, and a holdout group for every campaign.",t:["Case study","Big data","Retail"],img:["warehouse-architecture.webp","Diagram of The Warehouse Group's data flow from sources through ingestion and unification to activation and analytics","The Warehouse Group's data architecture, drawn from published case studies"]},
 {c:"Data and BI",k:"October 2026",top:1,h:"Who buys when they visit an online store?",f:"Visits that reached a page with a recorded value bought 56.3% of the time. The rest bought 3.9%.",p:"I analysed 12,205 shop visits in Google Colab after removing 125 duplicates, compared three models and grouped visits by behaviour. Targeting the top 20% of scored visits reached 77% of all buyers in the test data. Page value partly reflects past buying, so I would test it live before trusting it.",t:["Python","scikit‑learn","Ecommerce"],img:["shoppers.webp","Bar chart: 3.9% of visits without a value page bought, against 56.3% of visits that reached one","Buy rate by page value"],link:["https://github.com/shahriarkabiradib/online-shoppers-purchase-intent","Code and README on GitHub"]},
 {c:"Data and BI",k:"October 2026",h:"What drives medical insurance costs?",f:"Smokers average $32,050 in charges, against $8,434 for everyone else.",p:"Age alone explained 12% of the variation in charges. Adding BMI, children and smoking took that to 78% on test data. I also questioned whether the target column was a medical bill or an insurance premium, because the answer changes what the model means.",t:["Python","Linear regression","Colab"],img:["insurance.webp","Scatter chart of age against charges, with smokers in two higher bands","Age against insurance charges, by smoking status"]},
 {c:"Databases",k:"August 2026",top:1,h:"Fixing a college database that let bad records in",f:"Three of its seven tables had no primary key, and nothing had a foreign key.",p:"I redesigned it as nine tables. Departments became its own table, and a new Course_Schedule table links each course to a room, day and time. Composite and foreign keys, CHECK and UNIQUE rules now reject the bad records.",t:["SQL","Database design","Chen ER diagram"],img:["college-er.webp","Chen ER diagram of the college database with students, courses, instructors, departments, schedules and classrooms","The redesigned college database in Chen notation"],link:["https://github.com/shahriarkabiradib/college-database-redesign","Code and README on GitHub"]},
 {c:"Databases",k:"August 2026",h:"A sports league and a property firm, modelled for real use",f:"One flat sales record became four clean tables in third normal form.",p:"I designed an EER model for an NFL style league covering sponsors, players, teams, matches, referees and medical records, and an ER model for a property agency. Then I normalised the agency's sales data and weighed up speed, storage and who should see personal details.",t:["EER","Normalisation","draw.io"],img:["league-eer.webp","EER diagram of a sports league with sponsors, players, teams, matches, referees and medical staff","Sports league EER diagram"],more:[["property-er.webp","Property agency ER diagram","ER diagram of a property agency with buildings, apartments, facilities and customers"]]},
 {c:"Systems and BA",k:"Group work, 2026",top:1,h:"ParkEasy, a smart parking system",f:"The biggest risk we found: two drivers getting a confirmed QR code for the same space.",p:"We took a parking app from requirements to design, with 6 actors, 14 use cases, a domain model, a booking sequence, screen designs and a risk register. The fix for that risk is to lock the space while payment is pending.",t:["Use cases","Domain model","Risk","Group work"],img:["parkeasy.webp","Two phone screens: a finished booking, and the same space available to another driver seconds later","ParkEasy screens: a space is freed as soon as a booking ends"],more:[["parkeasy-use-cases.webp","Use case diagram","ParkEasy use case diagram with 6 actors and 14 use cases"],["parkeasy-sequence.webp","Booking sequence diagram","ParkEasy sequence diagram from choosing a location to getting a QR code"]]},
 {c:"Systems and BA",k:"Team of 3, October 2026",top:1,h:"A medical centre's missed appointments dashboard",f:"456 of 5,780 booked appointments were missed, and allied health referrals were worst at 16.2%.",p:"We designed a dashboard in Figma Make so a practice manager could see where missed visits pile up. Patients sent a text reminder missed fewer, but the groups differ, so we suggested a trial first. The practice and its figures come from a supplied case.",t:["Dashboard design","Figma Make","Team of 3"],img:["harbourview.webp","Dashboard showing a 7.9% missed appointment rate, monthly trend and the groups to focus on","Missed appointments dashboard, made in Figma Make","top"],link:["https://limb-touch-63933634.figma.site/","Open the prototype"]},
 {c:"Systems and BA",k:"Team projects, October to November 2026",h:"Running two student project teams",f:"I kept the scope and schedule for two teams, chaired our meetings and tracked who owned what.",p:"I was project manager for both. One team planned an online booking system for a physio clinic in 12 weeks on $25,000. The other studied how the Novopay school payroll was bought and staffed. It went live with 147 known defects, and its budget grew from $182.5m to $206.4m.",t:["Project management","Procurement","Team work"],num:[["12 weeks, $25,000","planned for the physio booking system"],["6 people","on the Novopay team, one clear owner per task"]]},
 {c:"Systems and BA",k:"October 2026",h:"Choosing a delivery method for a health records rollout",f:"Agile for the build, predictive for moving patient data.",p:"A methodology case for a $25m health records project across four hospitals. I set out a 24 month plan with two week sprints and four board checkpoints. One hospital and ten clinics go first as a pilot.",t:["Project planning","Health IT","Gantt chart"],img:["health-gantt.webp","Gantt chart of a 24 month health records project with phases, releases, data migration, training and rollout","24 month plan for the health records rollout"]},
 {c:"Strategy and research",k:"November 2026",top:1,h:"Why Comvita's 2025 plan missed",f:"The plan aimed for $50m EBITDA in FY25. The year ended in a $104.8m net loss, a different measure but a long way from the plan.",p:"I tested the honey company's plan against its own targets. The market was not the whole story: NZ honey exports grew over the same two years. The plan leaned on China with no fallback, so I recommended measures the board could publish at every result.",t:["Strategy","Balanced scorecard","NZ business"],num:[["17.8% down","Comvita revenue, FY23 to FY25"],["12.4% up","NZ honey export earnings, same period"]]},
 {c:"Strategy and research",k:"July 2026",h:"An IT strategy plan for Yoobee Colleges",f:"The student and learning systems did not talk to each other, so staff entered data twice.",p:"I wrote an information systems plan for my own college. I used SWOT and PESTEL for the setting, and OCTAVE, COBIT and the NIST risk framework for the risks. Māori data sovereignty shaped how student data should be governed.",t:["IS strategy","Risk","Governance"],num:[["18 months","in three phases, from joining systems to retention dashboards"],["Every 6 months","the plan is checked against student outcomes"]]},
 {c:"Strategy and research",k:"August 2026",h:"Do young Māori and Pacific people get a say in their healthcare?",f:"Only four studies in the review let children speak for themselves.",p:"The other 12 documents in the review gave adult views. I proposed a qualitative study with 13 to 18 year olds in Auckland, using hui and talanoa methods in place of a standard one on one interview.",t:["Research design","Qualitative","Health"],num:[["4 studies","in the review let children report their own experience"],["12 documents","in the same review gave adult views"]]},
 {c:"Strategy and research",k:"Team projects, 2026",h:"The NZ streaming market and Netflix",f:"NZ television ad spend fell from $599m in 2022 to $490m in 2024.",p:"I wrote the PESTEL section of our team's analysis of TVNZ+ and the NZ streaming market. In our Netflix business model canvas I presented the value propositions and the cost structure.",t:["PESTEL","Business model canvas","Team work"],num:[["44%","of New Zealanders watch YouTube daily"],["26%","watch TVNZ+ daily"]]}
];
/* Jobs: dates, role, employer, what I did */
const E=[
 ["Sep 2026 to now","Retail sales assistant","Big Pots and More, Auckland","Hold the keys, run the store alone, order stock across 1,000+ product variations, barcode deliveries and keep the CRM current."],
 ["Aug to Sep 2026, Dec 2026 to now","Face to face fundraiser","Legacy Endeavours and Surge Direct, Auckland","Sign up regular donors for Oxfam, Surf Life Saving NZ and World Vision on full day street shifts, 2 to 3 a shift against a daily target."],
 ["Aug to Oct 2026","Brand ambassador","Oppizi, Auckland","Promoted DoorDash and Uber on the street. In a three hour shift I approached 800+ people to hand out 500 leaflets, and I booked and ran my own shifts."],
 ["Sep to Dec 2025","General banking intern","NRB Bank, Dhaka","Helped prepare credit appraisals, checked loan files against policy and cross checked card deliveries in end of day reports."],
 ["2022 to 2024","Maths and business tutor","self employed, Dhaka","Taught secondary students one on one, four evenings a week."],
 ["2022 to 2023","Retail sales assistant","Swapno Supermarket, Dhaka","Served 150+ shoppers a day, restocked and built campaign displays."],
 ["2021","Customer service and ecommerce","Qcoom, Dhaka","Answered 100+ calls and emails a day with a 95% positive feedback rating."]
];

/* Pizza shop orders and revenue by hour of the day, 2015. Worked out from orders.csv,
   order_details.csv and pizzas.csv in the pizza-sales-bi-pipeline repository. */
const HOURS=[[9,1,83],[10,8,304],[11,1231,44936],[12,2520,111878],[13,2455,106066],[14,1472,59201],[15,1468,52992],[16,1920,70055],[17,2336,86237],[18,2399,89297],[19,2009,72629],[20,1642,58215],[21,1198,42030],[22,663,22815],[23,28,1121]];

/* Promotion lift by product family, in percent: raw, then matched within the same store, month and weekday.
   From sql/results.txt (03_promotion_lift.sql) in the grocery-demand-stockout repository. */
const PROMO=[["Meats",54.1,4.0],["Beverages",48.3,3.5],["Dairy",45.7,1.8],["Grocery",44.1,1.8],["Poultry",38.3,1.9],["Cleaning",24.4,0.7],["Personal Care",19.9,2.3],["Bread and bakery",17.5,1.4],["Produce",14.5,2.3],["Deli",12.0,-0.8]];

const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
const nz=n=>Math.round(n).toLocaleString("en-NZ");

/* ---------- demo 1: roster the pizza shop ---------- */
{
 const box=$("hours"),out=$("rosterOut");
 const allOrders=HOURS.reduce((a,h)=>a+h[1],0),allRev=817860,top=Math.max(...HOURS.map(h=>h[1]));
 const label=h=>(h>12?h-12:h)+(h<12?"am":"pm");
 let on=new Set([12,13,17,18,19]);
 box.innerHTML=HOURS.map(([h,o])=>`<button type="button" data-h="${h}" aria-pressed="false" aria-label="The hour from ${label(h)}, ${nz(o)} orders"><i></i><span>${h>12?h-12:h}<em>${h<12?"am":"pm"}</em></span></button>`).join("");
 /* heights are set here, because the page blocks inline styles */
 box.querySelectorAll("i").forEach((el,k)=>{el.style.height=Math.max(1.5,HOURS[k][1]/top*100)+"%"});
 function show(){
  let o=0,r=0;
  box.querySelectorAll("button").forEach(b=>{const h=+b.dataset.h,yes=on.has(h);b.setAttribute("aria-pressed",yes);if(yes){const row=HOURS.find(x=>x[0]===h);o+=row[1];r+=row[2]}});
  const n=on.size;
  out.innerHTML=n?`${n} of 15 trading hours cover ${(o/allOrders*100).toFixed(o/allOrders<.01?1:0)}% of orders.<small>${nz(o)} of ${nz(allOrders)} orders and $${nz(r)} of $${nz(allRev)} in sales for the year.</small>`:`No hours picked yet.<small>Tap a bar to add that hour.</small>`;
 }
 box.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const h=+b.dataset.h;on.has(h)?on.delete(h):on.add(h);show()});
 $("roster").querySelector(".presets").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;on=new Set(b.dataset.set?b.dataset.set.split(",").map(Number):[]);show()});
 show();
}

/* ---------- demo 2: promotions, raw against like for like ---------- */
{
 const box=$("bars"),out=$("promoOut"),btns=[...$("promo").querySelectorAll("[data-view]")];
 const SCALE=56; /* both views share one scale, so the bars can be compared */
 box.innerHTML=PROMO.map(p=>`<div class="row"><span>${esc(p[0])}</span><span class="track"><i></i></span><b></b></div>`).join("");
 const rows=[...box.children];
 function show(view){
  const i=view==="raw"?1:2;
  box.classList.toggle("fair",i===2);
  rows.forEach((r,k)=>{const v=PROMO[k][i];r.querySelector("i").style.width=Math.max(0,v)/SCALE*100+"%";r.querySelector("b").textContent=v.toFixed(1)+"%"});
  btns.forEach(b=>b.setAttribute("aria-pressed",b.dataset.view===view));
  out.innerHTML=i===1?`Promotion days sell 12% to 54% more than other days.<small>Meats look best at 54.1%. But promotions tend to run on busy days and in busy stores.</small>`:`Like for like, the best family gains 4.0%.<small>That is Meats, which looked like 54.1%. Dairy drops from 45.7% to 1.8%, and Deli shows no gain at all.</small>`;
 }
 $("promo").querySelector(".presets").addEventListener("click",e=>{const b=e.target.closest("button");if(b)show(b.dataset.view)});
 show("raw");
}

/* ---------- demo 3: the affordability check ----------
   The same sums as src/affordability.py in the loan-affordability-redesign repository. */
{
 const RATE=0.1495,UNEVEN=0.80,BUFFER=0.10,LARGE=0.30;
 const form=$("loanForm"),out=$("loanOut");
 const val=id=>Math.max(0,parseFloat($(id).value)||0);
 const money=n=>(n<0?"-$":"$")+Math.abs(n).toLocaleString("en-NZ",{minimumFractionDigits:2,maximumFractionDigits:2});
 function show(){
  const steady=val("f-steady"),uneven=val("f-uneven"),costs=val("f-costs"),debts=val("f-debts"),amount=val("f-amount"),months=Math.max(1,Math.round(val("f-months")));
  const term=parseFloat($("f-months").value);
  if(!(amount>=2000&&amount<=30000)||!(term>=1)||!(steady+uneven>0)){out.innerHTML=`<p class="flags">Enter an income, a loan between $2,000 and $30,000 and a term of at least one month to see a result.</p>`;return}
  const r=RATE/12,repay=amount*r/(1-Math.pow(1+r,-months));
  const counted=steady+uneven*UNEVEN,commit=costs+debts,buffer=commit*BUFFER,before=counted-commit-repay,left=before-buffer;
  const flags=[];let cls="",word="Clear",why="Money left after the buffer and no open flags. The loan officer reviews the summary.";
  if(before<0){cls="short";word="Not enough left";why="Income does not cover the commitments and the new repayment."}
  else{
   if(left<0)flags.push("what is left sits inside the buffer");
   if(counted>0&&repay/counted>LARGE)flags.push("the repayment is large for the income");
   if(flags.length){cls="ask";word="Ask more";why="There is money left, but a flag is open, so the loan officer asks about it."}
  }
  out.innerHTML=`<div class="verdict ${cls}">${word}<small>${why}</small></div>
  <dl class="sums"><dt>Counted income</dt><dd>${money(counted)}</dd><dt>Living costs and debts</dt><dd>${money(-commit)}</dd><dt>New repayment</dt><dd>${money(-repay)}</dd><dt>Buffer</dt><dd>${money(-buffer)}</dd><dt class="tot">Left each month</dt><dd class="tot">${money(left)}</dd></dl>
  ${flags.length?`<p class="flags">Open flags: ${flags.join(", and ")}.</p>`:""}`;
 }
 form.addEventListener("input",show);form.addEventListener("submit",e=>e.preventDefault());
 show();
}

/* ---------- more projects, with a filter that is remembered ---------- */
{
 const chips=$("chips"),grid=$("grid");
 const cats=["All",...new Set(P.map(x=>x.c))];
 let cur="All",all=false;try{cur=localStorage.getItem("pf-cat")||"All"}catch(e){}
 if(!cats.includes(cur))cur="All";
 const more=$("showMore");
 const fig=x=>x.img?`<button class="zoom ${x.img[3]||""}" type="button" data-cap="${esc(x.img[2])}"><img loading="lazy" src="img/${x.img[0]}" alt="${esc(x.img[1])}"></button>`:`<div class="num">${x.num.map(n=>`<div><b>${esc(n[0])}</b>${esc(n[1])}</div>`).join("")}</div>`;
 chips.innerHTML=cats.map(c=>`<button type="button" data-c="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join("");
 function draw(){
  chips.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.c===cur));
  const small=matchMedia("(max-width:700px)").matches;let seen=0;
  const list=P.filter(x=>cur==="All"?(all||(x.top&&++seen<=(small?3:6))):x.c===cur),rest=P.length-list.length;
  more.hidden=cur!=="All"||rest===0;more.textContent=`Show ${rest} more projects`;
  /* every card stays in the page, and the ones not showing are hidden, so search engines can read them all */
  grid.innerHTML=P.map(x=>`<article class="card glass"${list.includes(x)?"":" hidden"}><div class="fig">${fig(x)}</div><div class="body"><p class="k">${esc(x.k)}</p><h3>${esc(x.h)}</h3><p class="f">${esc(x.f)}</p><p class="p">${esc(x.p)}</p>${x.link?`<a class="go" href="${esc(x.link[0])}">${esc(x.link[1])} <span aria-hidden="true">→</span></a>`:""}${(x.more||[]).map(m=>`<button class="go zoom-link" type="button" data-src="img/${m[0]}" data-cap="${esc(m[1])}" data-alt="${esc(m[2])}">${esc(m[1])} <span aria-hidden="true">→</span></button>`).join("")}<div class="t">${x.t.map(t=>`<span>${esc(t)}</span>`).join("")}</div></div></article>`).join("");
 }
 chips.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;cur=b.dataset.c;try{localStorage.setItem("pf-cat",cur)}catch(err){}draw();b.scrollIntoView({block:"nearest",inline:"center",behavior:calm?"auto":"smooth"})});
 more.addEventListener("click",()=>{const n=[...grid.children].findIndex(c=>c.hidden);all=true;draw();const c=grid.children[n];if(c){const f=c.querySelector("button,a");if(f)f.focus({preventScroll:true})}});
 draw();
 const job=r=>`<div class="r"><span class="d">${esc(r[0])}</span><div><h4>${esc(r[1])}<span>, ${esc(r[2])}</span></h4><p>${esc(r[3])}</p></div></div>`;
 /* on phones the three oldest jobs fold away, and they are in My story too */
 $("tl").innerHTML=E.slice(0,4).map(job).join("")+`<details class="older"${matchMedia("(max-width:700px)").matches?"":" open"}><summary>Earlier jobs in Dhaka, 2021 to 2024</summary>${E.slice(4).map(job).join("")}</details>`;
}

/* ---------- picture viewers: a caption, arrows and dots for each strip of screenshots ---------- */
document.querySelectorAll(".reel").forEach(reel=>{
 const pics=[...reel.children],bar=document.createElement("div");let at=0;
 bar.className="reel-bar";
 bar.innerHTML=`<p aria-live="polite"></p><span class="dots" aria-hidden="true">${pics.map(()=>"<i></i>").join("")}</span><button type="button" aria-label="Previous picture"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6l-6 6 6 6"/></svg></button><button type="button" aria-label="Next picture"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6"/></svg></button>`;
 reel.after(bar);
 const cap=bar.querySelector("p"),dots=[...bar.querySelectorAll("i")],btn=bar.querySelectorAll("button");
 const mark=()=>{cap.textContent=pics[at].dataset.cap;dots.forEach((d,k)=>d.classList.toggle("on",k===at))};
 const go=k=>reel.scrollTo({left:pics[(k+pics.length)%pics.length].offsetLeft-pics[0].offsetLeft,behavior:calm?"auto":"smooth"});
 btn[0].addEventListener("click",()=>go(at-1));btn[1].addEventListener("click",()=>go(at+1));
 reel.addEventListener("keydown",e=>{if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();go(at+(e.key==="ArrowRight"?1:-1))}});
 reel.addEventListener("scroll",()=>{const k=Math.min(pics.length-1,Math.round(reel.scrollLeft/reel.clientWidth));if(k!==at){at=k;mark()}},{passive:true});
 mark();
});

/* ---------- a glass thumb that slides to the chosen button ---------- */
function glide(box,chosen){
 const thumb=document.createElement("span");thumb.className="thumb";thumb.setAttribute("aria-hidden","true");box.prepend(thumb);
 const move=()=>{const b=box.querySelector(chosen);thumb.style.opacity=b&&b.offsetWidth?1:0;if(b&&b.offsetWidth){thumb.style.width=b.offsetWidth+"px";thumb.style.height=b.offsetHeight+"px";thumb.style.transform=`translate(${b.offsetLeft}px,${b.offsetTop}px)`}};
 new MutationObserver(move).observe(box,{subtree:true,attributes:true,attributeFilter:["aria-pressed","aria-current"]});
 new ResizeObserver(move).observe(box);
 if(document.fonts)document.fonts.ready.then(move);
 move();
}
document.querySelectorAll(".seg").forEach(s=>glide(s,"[aria-pressed=true]"));

/* ---------- the menu marks the part of the page you are reading ---------- */
{
 const links=[...document.querySelectorAll("nav .links a")],parts=links.map(a=>document.querySelector(a.getAttribute("href")));
 glide(document.querySelector("nav .links"),"[aria-current]");
 let busy=false;
 const mark=()=>{busy=false;let k=-1;parts.forEach((p,i)=>{if(p.getBoundingClientRect().top<innerHeight*.4)k=i});
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)k=links.length-1;
  links.forEach((a,i)=>{if(i===k){if(!a.hasAttribute("aria-current"))a.setAttribute("aria-current","true")}else if(a.hasAttribute("aria-current"))a.removeAttribute("aria-current")})};
 addEventListener("scroll",()=>{if(!busy){busy=true;requestAnimationFrame(mark)}},{passive:true});
 mark();
}

/* ---------- glass that bends what is behind its edge ----------
   Only Chromium browsers on a computer can draw this. Everyone else gets the plain frosted glass in site.css. */
if(matchMedia("(hover:hover) and (pointer:fine)").matches&&!matchMedia("(prefers-reduced-transparency:reduce)").matches&&navigator.userAgentData&&navigator.userAgentData.brands.some(b=>b.brand==="Chromium")){
 const NS="http://www.w3.org/2000/svg",svg=document.createElementNS(NS,"svg");
 svg.setAttribute("aria-hidden","true");svg.style.cssText="position:absolute;width:0;height:0";document.body.append(svg);
 const bend=(el,id,edge,power,blur)=>{
  let last="";
  const make=()=>{
   const w=el.offsetWidth,h=el.offsetHeight;if(!w||!h||last===w+"x"+h)return;last=w+"x"+h;
   const r=Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius)||0,h/2,w/2);
   const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d"),im=x.createImageData(w,h),d=im.data;
   for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    /* distance to the edge of a rounded box, and the way out from here */
    const px=i+.5-w/2,py=j+.5-h/2,qx=Math.abs(px)-(w/2-r),qy=Math.abs(py)-(h/2-r);
    let nx=0,ny=0,dist;
    if(qx>0&&qy>0){const l=Math.hypot(qx,qy);dist=r-l;nx=qx/l;ny=qy/l}else if(qx>qy){dist=r-qx;nx=1}else{dist=r-qy;ny=1}
    const k=Math.max(0,1-Math.max(0,dist)/edge),f=k*k,o=(j*w+i)*4;
    d[o]=128-127*f*nx*Math.sign(px);d[o+1]=128-127*f*ny*Math.sign(py);d[o+2]=128;d[o+3]=255;
   }
   x.putImageData(im,0,0);
   svg.querySelector("#"+id)?.remove();
   const f=document.createElementNS(NS,"filter");f.id=id;
   for(const [a,b] of Object.entries({x:0,y:0,width:w,height:h,filterUnits:"userSpaceOnUse",primitiveUnits:"userSpaceOnUse","color-interpolation-filters":"sRGB"}))f.setAttribute(a,b);
   f.innerHTML=`<feImage href="${c.toDataURL()}" x="0" y="0" width="${w}" height="${h}" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="${power}" xChannelSelector="R" yChannelSelector="G"/>`;
   svg.append(f);
   el.style.backdropFilter=`blur(${blur}px) url(#${id}) saturate(1.7) brightness(1.06)`;
  };
  new ResizeObserver(make).observe(el);make();
 };
 bend(document.querySelector("nav .bar"),"bend-nav",20,46,5);
 bend(document.querySelector(".dock"),"bend-dock",34,80,9);
}

/* ---------- a soft light that follows the pointer across the cards ---------- */
if(!calm&&matchMedia("(hover:hover) and (pointer:fine)").matches)document.addEventListener("pointermove",e=>{
 const g=e.target.closest&&e.target.closest(".card,.c-card,.chapters li");if(!g)return;
 const b=g.getBoundingClientRect();g.style.setProperty("--x",e.clientX-b.left+"px");g.style.setProperty("--y",e.clientY-b.top+"px");
},{passive:true});

/* ---------- any picture opens larger ---------- */
{
 const big=$("big");
 document.addEventListener("click",e=>{
  const b=e.target.closest(".zoom,.zoom-link");
  if(b){const i=b.querySelector("img");$("bigimg").src=b.dataset.src||i.getAttribute("src");$("bigimg").alt=i?i.alt:b.dataset.alt;$("bigcap").textContent=b.dataset.cap;big.showModal()}
  else if(e.target===big||e.target.id==="shut")big.close();
 });
}

/* ---------- copy my email, with a tick that draws itself ---------- */
{
 const b=$("copy"),t=$("copyTxt");let timer;
 b.addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText($("addr").textContent.trim());b.classList.add("done");t.textContent="Copied"}
  catch(err){const r=document.createRange();r.selectNodeContents($("addr"));const s=getSelection();s.removeAllRanges();s.addRange(r);t.textContent="Selected, now copy"}
  clearTimeout(timer);timer=setTimeout(()=>{b.classList.remove("done");t.textContent="Copy"},2600);
 });
}

/* ---------- motion: highlighter and number pop-in, only as each part scrolls into view ----------
   Everything is readable without this. People who ask for less motion get none of it. */
if(!calm&&"IntersectionObserver" in window){
 const below=el=>el.getBoundingClientRect().top>innerHeight*.9;
 const marks=[...document.querySelectorAll(".find")].filter(below);
 marks.forEach(m=>m.classList.add("wait"));
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove("wait");io.unobserve(e.target)}}),{rootMargin:"0px 0px -18% 0px"});
 marks.forEach(m=>io.observe(m));

 const nums=[...document.querySelectorAll(".proof b")];
 const io2=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;io2.unobserve(e.target);
  const el=e.target,end=+el.dataset.n,suf=el.dataset.s||"",t0=performance.now(),dur=900;
  el.classList.add("pop");
  (function step(now){const k=Math.min(1,(now-t0)/dur),v=end*(1-Math.pow(1-k,3));el.textContent=nz(v)+suf;if(k<1)requestAnimationFrame(step)})(t0);
 }),{threshold:.6});
 nums.forEach(n=>io2.observe(n));
}
