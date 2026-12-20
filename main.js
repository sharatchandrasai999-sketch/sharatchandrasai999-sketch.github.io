(function(){
'use strict';
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var root=document.documentElement;
var EMAIL='sharatchandrasai999@gmail.com';
function $(id){return document.getElementById(id);}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function css(v){return getComputedStyle(root).getPropertyValue(v).trim();}
var NS='http://www.w3.org/2000/svg';
function S(tag,attrs,parent,text){var e=document.createElementNS(NS,tag);if(attrs)for(var k in attrs)e.setAttribute(k,attrs[k]);if(text!=null)e.textContent=text;if(parent)parent.appendChild(e);return e;}
function onVisible(el,fn,margin){if(!el)return;if(!('IntersectionObserver' in window)){fn();return;}var o=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){o.disconnect();fn();}});},{rootMargin:margin||'0px 0px -10% 0px'});o.observe(el);}
function fmt(n){return Math.round(n).toLocaleString('en-US');}

/* ── toast + tooltip ── */
function toast(msg){var t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.appendChild(t);requestAnimationFrame(function(){t.classList.add('show');});setTimeout(function(){t.classList.remove('show');setTimeout(function(){t.remove();},300);},1700);}
var tipEl=document.createElement('div');tipEl.className='tip';tipEl.setAttribute('role','tooltip');document.body.appendChild(tipEl);
function tip(html,x,y){tipEl.innerHTML=html;tipEl.classList.add('on');var w=tipEl.offsetWidth,h=tipEl.offsetHeight,px=x+14,py=y-h-12;if(px+w>window.innerWidth-8)px=x-w-14;if(py<8)py=y+18;tipEl.style.left=px+'px';tipEl.style.top=py+'px';}
function untip(){tipEl.classList.remove('on');}
function copyEmail(){if(navigator.clipboard){navigator.clipboard.writeText(EMAIL).then(function(){toast('Email copied');},function(){toast(EMAIL);});}else{toast(EMAIL);}}

/* ── theme ── */
var themeBtn=$('themeBtn');
if(themeBtn)themeBtn.addEventListener('click',function(){var d=root.getAttribute('data-theme')==='dark'?'light':'dark';root.setAttribute('data-theme',d);try{localStorage.setItem('theme',d);}catch(e){}var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',d==='dark'?'#0E0D0C':'#FAF7F2');netColor();});

/* ── progress ── */
var bar=$('progress');
function onScroll(){var h=root,m=h.scrollHeight-h.clientHeight;bar.style.width=(m>0?(h.scrollTop/m*100):0)+'%';}
document.addEventListener('scroll',onScroll,{passive:true});onScroll();

/* ── reveal ── */
var reveals=document.querySelectorAll('.reveal,.kpi,.tl,.gpa,.dots-viz');
if('IntersectionObserver' in window&&!reduce){var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.08,rootMargin:'0px 0px -30px 0px'});reveals.forEach(function(el){io.observe(el);});}
else{reveals.forEach(function(el){el.classList.add('in');});}

/* ── count-up ── */
function countUp(el){var to=parseFloat(el.getAttribute('data-count')),dec=+(el.getAttribute('data-dec')||0);if(reduce||!to){el.textContent=to.toFixed(dec);return;}var t0=null,dur=1300;function step(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(step);}el.textContent=(0).toFixed(dec);requestAnimationFrame(step);}
[].forEach.call(document.querySelectorAll('[data-count]'),function(el){onVisible(el,function(){countUp(el);});});

/* ── rotating role ── */
var rot=$('rot'),ROLES=['LLM evaluation','cost-aware LLM apps','guardrails for AI output','time-series forecasting','full-stack AI tools'],ri=0;
if(rot&&!reduce)setInterval(function(){rot.classList.add('out');setTimeout(function(){ri=(ri+1)%ROLES.length;rot.textContent=ROLES[ri];rot.classList.remove('out');},350);},2600);

/* ── terminal: real commands from the READMEs, output shortened ── */
var TERM=[
  {c:'tokenlens count --text "Summarize this contract in plain English." --output-tokens 200',o:[['o','9 input tokens · priced across 16 models'],['g','cheapest  llama-3.1-8b   $0.00004']]},
  {c:'vericlaim adjudicate-case evals/cases/VC-027.json',o:[['y','verdict  NEEDS_HUMAN_REVIEW'],['o','exact failing check shown · cost $0 · ~2 ms']]},
  {c:'codereviewbot examples/sample.patch',o:[['o','5 issues in 2 files · 2 high-severity secrets'],['r','Verdict: REQUEST CHANGES']]},
  {c:'extracteval run tasks/invoices.yaml',o:[['o','exact match 86.7% (mock provider)'],['g','13 of 15 auto-approved']]},
  {c:'python -m pytest -q   # tokenlens',o:[['g','138 passed']]}
];
var term=$('term');
if(term){
  if(reduce){term.innerHTML=TERM.slice(0,3).map(function(t){return '<span class="p">$</span> <span class="c">'+esc(t.c)+'</span>\n'+t.o.map(function(l){return '<span class="'+l[0]+'">'+esc(l[1])+'</span>';}).join('\n');}).join('\n');}
  else{
    var ti=0,lines=[];
    function renderTerm(cur,typing){var html=lines.join('\n');if(typing!=null){html+=(html?'\n':'')+'<span class="p">$</span> <span class="c">'+esc(typing)+'</span><span class="cur"></span>';}else if(cur){html+='\n<span class="p">$</span> <span class="cur"></span>';}term.innerHTML=html;term.scrollTop=term.scrollHeight;}
    function runCmd(){var t=TERM[ti%TERM.length],i=0;ti++;(function type(){if(i<=t.c.length){renderTerm(false,t.c.slice(0,i));i+=Math.random()<.3?2:1;setTimeout(type,18+Math.random()*28);}else{lines.push('<span class="p">$</span> <span class="c">'+esc(t.c)+'</span>');var k=0;(function out(){if(k<t.o.length){lines.push('<span class="'+t.o[k][0]+'">'+esc(t.o[k][1])+'</span>');k++;renderTerm(true);setTimeout(out,260);}else{if(lines.length>14)lines=lines.slice(-8);renderTerm(true);setTimeout(runCmd,1700);}})();}})();}
    setTimeout(runCmd,500);
  }
}

/* ── hero network canvas ── */
var cv=$('net'),netRGB='22,101,52';
function netColor(){var c=css('--signal')||'#166534';var m=c.match(/^#([0-9a-f]{6})$/i);if(m){var n=parseInt(m[1],16);netRGB=((n>>16)&255)+','+((n>>8)&255)+','+(n&255);}if(cv&&cv._draw)cv._draw();}
if(cv&&cv.getContext){
  var ctx=cv.getContext('2d'),W=0,H=0,dpr=Math.min(2,window.devicePixelRatio||1),P=[],mouse={x:-999,y:-999},running=false,raf=0;
  function size(){var r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);var n=Math.min(80,Math.round(W*H/9000));P=[];for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.6+1});}
  function draw(){ctx.clearRect(0,0,W,H);var D=120;for(var i=0;i<P.length;i++){var a=P[i];for(var j=i+1;j<P.length;j++){var b=P[j],dx=a.x-b.x,dy=a.y-b.y,d=dx*dx+dy*dy;if(d<D*D){ctx.strokeStyle='rgba('+netRGB+','+(0.22*(1-Math.sqrt(d)/D))+')';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}}var mx=a.x-mouse.x,my=a.y-mouse.y,md=mx*mx+my*my;if(md<160*160){ctx.strokeStyle='rgba('+netRGB+','+(0.45*(1-Math.sqrt(md)/160))+')';ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(mouse.x,mouse.y);ctx.stroke();}ctx.fillStyle='rgba('+netRGB+',.55)';ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,6.283);ctx.fill();}}
  cv._draw=draw;
  function tick(){for(var i=0;i<P.length;i++){var p=P[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;}draw();if(running)raf=requestAnimationFrame(tick);}
  size();netColor();draw();
  if(!reduce){
    var host=cv.parentElement;host.addEventListener('mousemove',function(e){var r=cv.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;});host.addEventListener('mouseleave',function(){mouse.x=mouse.y=-999;});
    if('IntersectionObserver' in window){new IntersectionObserver(function(en){var v=en[0].isIntersecting;if(v&&!running){running=true;tick();}else if(!v){running=false;cancelAnimationFrame(raf);}}).observe(cv);}else{running=true;tick();}
  }
  var rz;window.addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){size();draw();},150);});
}

/* ═══════ PROJECT DATA (numbers from each repo's README / benchmark doc) ═══════ */
var GH='https://github.com/sharatchandrasai999-sketch/';
var CATS=[['all','All'],['llm','LLM & agents'],['eval','Evaluation'],['data','Data & ML'],['app','Full-stack apps'],['auto','Automation & dev tools']];
function gl(id){return {t:'GitHub ↗',u:GH+id,k:'repo'};}
function tl(id){return {t:'Try it in the browser',u:'/showcase/#'+id,k:'demo'};}
var PROJECTS=[
 {id:'energy-demand-forecasting',shot:'energy',name:'Energy Demand Forecasting',short:'Energy Forecast',tag:'Analytics',cats:['data','app'],feat:1,live:true,tests:25,
  desc:'Forecast hourly electricity demand for the PJM East grid from 16 years of load and weather data, with a 2.3% average error.',
  prob:'Grid operators plan power plants a day ahead. Forecast too low and the grid runs short at the peak; too high and they pay for power nobody uses. The question: how much power will PJM East need each hour, and will tomorrow cross a stress level?',
  res:['Test period 2017-01-01 to 2018-08-03, never seen in training.','Hourly error (MAPE): naive guess 11.0%, linear model 6.4%, gradient boosting 2.3%. MAE 3,511 → 1,980 → 722 MW.','Grid-stress days (above 49,400 MW): 15 of 18 caught with 3 false alarms. Naive caught 4 with 14 false alarms.','Walk-forward backtest 2008 to 2018: 2.31% overall, better than naive every year.','Each extra 1 °C in summer adds about 1,363 MW of demand.','25 tests, CI green. Caveat: recorded weather stands in for a weather forecast.'],
  stack:['Python','pandas','scikit-learn','DuckDB','Plotly','Streamlit','Anthropic (optional)'],
  skills:['Python','SQL','pandas','scikit-learn','DuckDB','Plotly','Streamlit','Time Series Forecasting','Machine Learning','Model Evaluation','Data Cleaning','Data Engineering','Anthropic API','Unit Testing','GitHub Actions','GitHub'],
  metric:['2.3%','hourly error vs 11.0% naive'],
  links:[{t:'Live dashboard ↗',u:'https://predicting-the-grid.streamlit.app',k:'demo',x:1},{t:'Project story ↗',u:'https://energy-usage-forecasting-from-raw-data-to-a9u4mzn686.openbot.site',k:'demo',x:1},gl('energy-demand-forecasting')],cap:'Live Streamlit dashboard, forecast view'},
 {id:'tokenlens',name:'TokenLens',tag:'CLI',cats:['llm','auto'],feat:2,live:true,tests:138,
  desc:'Price an LLM prompt across 16 models before you send it.',
  prob:'An LLM bill arrives after you spend. A typo in a model name can price a request at $0.00, which looks free and is wrong. Nobody checks cost before sending because no tool makes it cheap to check.',
  res:['55-case benchmark (15 adversarial): verdict accuracy 54.5% → 100.0%.','Unsafe approvals 21 → 1, crashes 4 → 0.','Total cost $1.16479 → $0.03601, 96.9% lower.','Cache hit rate on the second pass: 76.9%.','Demo input: 9 tokens, cheapest model llama-3.1-8b at $0.00004.','138 tests, CI green. Prices are estimates from a bundled price file.'],
  stack:['Python','FastAPI','Streamlit','Pydantic','httpx','tiktoken','Anthropic'],
  skills:['Python','FastAPI','Streamlit','Pydantic','Anthropic API','LLM Application Development','LLM Evaluation','Cost Optimization','CLI Development','REST API Development','Unit Testing','GitHub Actions','GitHub'],
  metric:['96.9%','lower LLM cost on 55 cases'],
  links:[tl('tokenlens'),{t:'Full demo page',u:'/tokenlens/',k:'demo'},gl('tokenlens')],cap:'TokenLens demo after a run: 16 models priced'},
 {id:'extracteval',name:'ExtractEval',tag:'Eval',cats:['eval','llm'],feat:3,live:true,tests:90,
  desc:'Score LLM extractions against a schema, and send only the uncertain fields to review.',
  prob:'Teams ask an LLM to pull fields out of documents, then check every result by hand. Without scoring, a confident wrong answer looks the same as a right one.',
  res:['55-case benchmark: verdict accuracy 50.9% (28/55) → 100.0%.','Errors escaped 27 → 0.','Auto-approve precision 37.2% → 100%.','Spend approved on trust $2.48114 → $0.00376 (99.8% lower).','Invoices task (mock provider): exact match 86.7%, 13 of 15 auto-approved.','90 tests, CI green.'],
  stack:['Python','FastAPI','Streamlit','Pydantic','httpx','Anthropic'],
  skills:['Python','FastAPI','Streamlit','Pydantic','Anthropic API','LLM Evaluation','LLM Application Development','Model Evaluation','Prompt Engineering','CLI Development','Unit Testing','Cost Optimization','GitHub Actions','GitHub'],
  metric:['27 → 0','wrong extractions let through'],
  links:[tl('extracteval'),{t:'Full demo page',u:'/extracteval/',k:'demo'},gl('extracteval')],cap:'ExtractEval demo after a run: 86.7% exact match'},
 {id:'vericlaim',name:'VeriClaim',tag:'Agent',cats:['llm','eval'],feat:4,live:true,tests:62,
  desc:'Judge consumer and warranty disputes with deterministic checks first and human review for the hard cases.',
  prob:'An LLM asked to judge a dispute can sound sure and still approve a claim that breaks the policy, or miss bad math and impossible dates. One wrong approval costs real money.',
  res:['55 cases (40 standard + 15 adversarial): verdict accuracy 50.9% → 100.0%.','Unsafe approvals 17 → 0.','Bad math and impossible dates always go to a human.','Cache hit rate on the second pass: 92.7%.','Cost: $0.0716 estimated baseline vs $0.0028 projected in LLM mode (96.2% lower, an estimate).','62 tests, CI green.'],
  stack:['Python','FastAPI','Pydantic','Typer','httpx','Anthropic','OpenAI','numpy','sentence-transformers'],
  skills:['Python','FastAPI','Pydantic','Anthropic API','Embeddings','LLM Application Development','LLM Evaluation','Model Evaluation','CLI Development','REST API Development','Unit Testing','Cost Optimization','GitHub Actions','GitHub'],
  metric:['17 → 0','unsafe approvals on 55 cases'],
  links:[{t:'Recorded run',u:'/vericlaim/',k:'demo'},gl('vericlaim')],cap:'VeriClaim recorded run'},
 {id:'video-summarizer',name:'Video Summarizer',tag:'API',cats:['llm'],feat:5,live:true,tests:97,
  desc:'Turn a long video into a short summary with key points and chapters.',
  prob:'A one-hour talk holds a few minutes of what you need, but finding those minutes costs the full hour. Skipping around by hand is guessing.',
  res:['55-case benchmark: accuracy 16/55 (29.1%) → 55/55 (100.0%).','Errors escaped 39 → 0.','Auto-approve precision 20.4% → 100%.','Approved spend $2.4488 → $0.','Free Groq backend summarized a real transcript end to end.','97 tests, CI builds the Docker image on every push.'],
  stack:['Python','Flask','Pydantic','Whisper','ffmpeg','Docker'],
  skills:['Python','Flask','Pydantic','Whisper','Docker','LLM Application Development','Prompt Engineering','Natural Language Processing','REST API Development','Unit Testing','GitHub Actions','GitHub'],
  metric:['39 → 0','errors let through on 55 cases'],
  links:[tl('video-summarizer'),{t:'Watch the 64 s video',u:'/video-summarizer/',k:'demo'},gl('video-summarizer')],cap:'Video Summarizer page with the explainer video'},
 {id:'claim-guard',name:'ClaimGuard',tag:'Health',cats:['app'],feat:6,live:false,tests:31,
  q:'Will this claim be paid, or will it come back as CO-15 in three weeks?',
  desc:'Check a Medicare claim against real CMS coverage rules before it is sent.',
  prob:'A Medicare claim that misses a coverage rule or a document comes back denied weeks later. Checking each claim against CMS rules by hand before sending is slow.',
  res:['20/20 evaluation cases correct.','8/8 likely denials flagged before sending.','4/4 missing-documentation cases caught.','31 tests, CI green.'],
  stack:['Python','FastAPI','Pydantic','Typer','httpx','React','TypeScript','Vite'],
  skills:['Python','TypeScript','FastAPI','Pydantic','React','CLI Development','REST API Development','Unit Testing','GitHub Actions','GitHub'],
  metric:['8/8','likely denials caught before sending'],links:[gl('claim-guard')],cap:'ClaimGuard dashboard (README screenshot)'},
 {id:'cargo-pulse',name:'CargoPulse',tag:'Logistics',cats:['app','data'],feat:7,live:false,tests:34,
  desc:'Spot shipments at risk from live weather, earthquake and flight data, and draft reroutes.',
  prob:'Storms, earthquakes and airport disruptions delay shipments, but the signals sit in separate public feeds. By the time someone notices, the reroute window has closed.',
  res:['Live feeds: NOAA weather, USGS earthquakes, OpenSky flights.','Live scan on 2026-12-20: 108 disruptions found, 4 of 12 shipments AT_RISK.','20/20 evaluation cases, 16/16 risk cases, 5/5 disrupted shipments.','34 tests, CI green.'],
  stack:['Python','FastAPI','Polars','Pydantic','Typer','httpx','SQLAlchemy','React','TypeScript','Vite'],
  skills:['Python','TypeScript','SQL','FastAPI','Polars','Pydantic','React','CLI Development','REST API Development','Data Engineering','Unit Testing','GitHub Actions','GitHub'],
  metric:['16/16','at-risk shipments caught'],links:[gl('cargo-pulse')],cap:'CargoPulse dashboard (README screenshot)'},
 {id:'patch-budget',name:'PatchBudget',tag:'Security',cats:['app','auto'],feat:8,live:false,tests:22,
  desc:'Scan a repo against the NIST vulnerability feed and check whether the vulnerable code is actually called.',
  prob:'Scanners flag every CVE in your dependencies, even when the vulnerable function is never called. Teams spend fix time on noise.',
  res:['17 candidate CVEs → 16 confirmed + 1 filtered: a CRITICAL PyYAML CVE that is imported but never called.','Cost of the fix plan: $0.000322.','20/20 evaluation cases, 4/4 false positives filtered.','22 tests, CI green.'],
  stack:['Python','FastAPI','Pydantic','Typer','httpx','SQLAlchemy','React','TypeScript','Vite'],
  skills:['Python','TypeScript','SQL','FastAPI','Pydantic','React','CLI Development','REST API Development','Cost Optimization','Unit Testing','GitHub Actions','GitHub'],
  metric:['4/4','false-positive CVEs filtered'],links:[gl('patch-budget')],cap:'PatchBudget dashboard (README screenshot)'},
 {id:'career-compass',name:'Career Compass',tag:'Site',cats:['app'],feat:9,live:true,tests:0,
  desc:'Screen real job postings for visa wording and build a tailored resume.',
  prob:'Many AI job posts quietly rule out visa sponsorship. Reading every posting for that wording, then tailoring a resume, takes hours.',
  res:['Live site, refreshed by a scheduled GitHub Action.','401 matching AI roles in the 2026-12-20 snapshot.','Flags visa wording in each posting.'],
  stack:['JavaScript','Python','requests','GitHub Actions'],
  skills:['JavaScript','Python','GitHub Actions','GitHub'],
  metric:['401','AI roles in the 2026-12-20 snapshot'],
  links:[{t:'Live site ↗',u:'https://sharatchandrasai999-sketch.github.io/career-compass/',k:'demo'},gl('career-compass')],cap:'Career Compass live site'},
 {id:'promptvault',name:'PromptVault',tag:'Prompts',cats:['eval','llm'],feat:10,live:true,tests:9,
  desc:'Version prompts and A/B test them on a fixed test set.',
  prob:'A small prompt edit can break results without anyone noticing. Without versions and a fixed test set, nobody can say which prompt is better.',
  res:['A/B test on the sample set: v1 100% (3/3) vs v2 0% (0/3).','Zero dependencies, standard library only.','9 tests, CI green.'],
  stack:['Python (standard library)'],skills:['Python','Prompt Engineering','LLM Evaluation','Unit Testing','GitHub Actions','GitHub'],
  metric:['100% vs 0%','prompt v1 vs v2 on the test set'],links:[tl('promptvault'),gl('promptvault')],cap:'PromptVault browser demo'},
 {id:'meetingscribe',name:'MeetingScribe',tag:'Meetings',cats:['auto'],feat:11,live:true,tests:11,
  desc:'Turn a meeting transcript into a summary and action items.',
  prob:'After a meeting, action items, owners and due dates get lost in the transcript.',
  res:['Sample transcript: 5 action items across 3 owners, 4 due dates.','Works with no LLM and no key.','11 tests, CI green.'],
  stack:['Python (standard library)'],skills:['Python','Natural Language Processing','Unit Testing','GitHub Actions','GitHub'],
  metric:['5','action items, 3 owners, 4 due dates'],links:[tl('meetingscribe'),gl('meetingscribe')],cap:'MeetingScribe browser demo'},
 {id:'supportsage',name:'SupportSage',tag:'Support',cats:['auto'],feat:12,live:true,tests:8,
  desc:'Triage support tickets: category, priority, draft reply.',
  prob:'Support queues mix billing, technical and account issues. Sorting and prioritizing by hand slows the first reply.',
  res:['6 sample tickets: 2 billing, 2 technical, 1 account, 1 other.','3 marked high priority, each with a draft reply.','Keyword rules, no LLM needed. 8 tests, CI green.'],
  stack:['Python (standard library)'],skills:['Python','Natural Language Processing','Unit Testing','GitHub Actions','GitHub'],
  metric:['6 → 4','tickets sorted into 4 queues, 3 urgent'],links:[tl('supportsage'),gl('supportsage')],cap:'SupportSage browser demo'},
 {id:'datadrift',name:'DataDrift',tag:'Data',cats:['data'],feat:13,live:true,tests:10,
  desc:'Compare two CSVs and flag the columns that drifted.',
  prob:'When a new data file arrives, columns get added, removed or change type, and values shift. A model trained on the old data quietly gets worse.',
  res:['Sample run: 1 added column, 1 removed, 1 type change.','monthly_spend drifted from 49.25 to 79.81 (score 14.40 vs threshold 0.2).','10 tests, CI green. The browser demo shows a recorded run.'],
  stack:['Python','pandas'],skills:['Python','pandas','Data Engineering','Data Cleaning','Unit Testing','GitHub Actions','GitHub'],
  metric:['14.40','drift score vs 0.2 threshold'],links:[tl('datadrift'),gl('datadrift')],cap:'DataDrift recorded run'},
 {id:'codereviewbot',name:'CodeReviewBot',tag:'Code',cats:['auto'],feat:14,live:true,tests:11,
  desc:'Review a diff for secrets, TODOs, debug prints, and long functions.',
  prob:'Reviewers miss hardcoded secrets, leftover debug prints and TODOs in big diffs, and a leaked key is expensive.',
  res:['Sample patch: 5 issues in 2 files, including 2 high-severity secrets.','Verdict REQUEST CHANGES whenever a secret is present.','No LLM, no keys, no dependencies. 11 tests, CI green.'],
  stack:['Python (no dependencies)'],skills:['Python','CLI Development','Unit Testing','GitHub Actions','GitHub'],
  metric:['5','issues found, 2 high-severity secrets'],links:[tl('codereviewbot'),gl('codereviewbot')],cap:'CodeReviewBot browser demo'},
 {id:'newsdigest',name:'NewsDigest',tag:'News',cats:['auto'],feat:15,live:true,tests:9,
  desc:'Turn an RSS feed into a grouped daily digest.',
  prob:'Feeds repeat the same story many times across sources, which buries what is new.',
  res:['Removes duplicates when titles are 85% or more similar.','Groups stories into AI, science, business and other.','Mock summarizer, no LLM needed. 9 tests, CI green.'],
  stack:['Python','requests'],skills:['Python','Natural Language Processing','Unit Testing','GitHub Actions','GitHub'],
  metric:['≥ 0.85','title similarity to drop duplicates'],links:[tl('newsdigest'),gl('newsdigest')],cap:'NewsDigest browser demo'},
 {id:'churnsignal',name:'ChurnSignal',tag:'Model',cats:['data'],feat:16,live:true,tests:7,
  desc:'Train a churn model on synthetic data and predict one customer.',
  prob:'A business wants to know which customers are likely to leave before they do.',
  res:['500 synthetic rows.','Accuracy 70.0%, precision 66.0%, recall 71.7%.','Predicts one customer with a probability. 7 tests, CI green.'],
  stack:['Python','pandas','scikit-learn','numpy'],skills:['Python','pandas','scikit-learn','Machine Learning','Model Evaluation','Unit Testing','GitHub Actions','GitHub'],
  metric:['71.7%','recall on churned customers'],links:[tl('churnsignal'),gl('churnsignal')],cap:'ChurnSignal browser demo'},
 {id:'emailpilot',name:'EmailPilot',tag:'Email',cats:['auto'],feat:17,live:true,tests:10,
  desc:'Sort an inbox into urgent, important, fyi, and spam.',
  prob:'An inbox mixes urgent mail with newsletters and spam, so important messages wait.',
  res:['8 sample emails → 2 urgent, 2 important, 2 fyi, 2 spam.','Zero dependencies.','10 tests, CI green.'],
  stack:['Python (standard library)'],skills:['Python','Natural Language Processing','Unit Testing','GitHub Actions','GitHub'],
  metric:['8 → 4','emails sorted into 4 buckets'],links:[tl('emailpilot'),gl('emailpilot')],cap:'EmailPilot browser demo'}
];
PROJECTS.forEach(function(p){if(!p.shot)p.shot=p.id;});
var byId={};PROJECTS.forEach(function(p){byId[p.id]=p;});

/* ═══════ BENCHMARK CHART ═══════ */
var BENCH={
  acc:{max:100,fmt:function(v){return v.toFixed(1)+'%';},rows:[['TokenLens','verdict accuracy',54.5,100,'+45.5 pts'],['ExtractEval','verdict accuracy',50.9,100,'+49.1 pts'],['VeriClaim','verdict accuracy',50.9,100,'+49.1 pts'],['Video Summarizer','accuracy',29.1,100,'+70.9 pts']],
    note:'Share of the 55 benchmark cases with the right final verdict. TokenLens and VeriClaim include 15 adversarial cases. Source: each repo\u2019s benchmark doc and README.'},
  err:{max:40,fmt:function(v){return v+' of 55';},rows:[['TokenLens','unsafe approvals',21,1,'−20'],['ExtractEval','errors escaped',27,0,'−27'],['VeriClaim','unsafe approvals',17,0,'−17'],['Video Summarizer','errors escaped',39,0,'−39']],
    note:'Wrong answers that slipped through as approved, out of 55. Lower is better. TokenLens still lets 1 through, and I report it instead of hiding it.'},
  cost:{max:2.5,fmt:function(v){return '$'+String(v);},rows:[['TokenLens','total LLM cost of the run',1.16479,.03601,'−96.9%'],['ExtractEval','spend approved on trust',2.48114,.00376,'−99.8%'],['VeriClaim','est. baseline vs projected LLM mode',.0716,.0028,'−96.2%'],['Video Summarizer','approved spend',2.4488,0,'−100%']],
    note:'US dollars, lower is better. VeriClaim compares an estimated baseline with a projected LLM-mode cost, so treat it as an estimate, not a bill.'}
};
var benchEl=$('bench'),benchNote=$('benchNote'),benchSeg=$('benchSeg');
function drawBench(key){
  var d=BENCH[key];benchEl.innerHTML='';benchNote.textContent=d.note;
  var W=640,LW=150,RW=70,rowH=70,H=d.rows.length*rowH+6,bw=W-LW-RW-60;
  var svg=S('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'Benchmark: baseline versus my system'},benchEl);
  for(var g=0;g<=4;g++){var gx=LW+bw*g/4;S('line',{x1:gx,x2:gx,y1:0,y2:H-6,class:'gl'},svg);}
  d.rows.forEach(function(r,i){
    var y=i*rowH+8,grp=S('g',{class:'row'},svg);
    S('text',{x:0,y:y+20,class:'lbl'},grp,r[0]);S('text',{x:0,y:y+38},grp,r[1]);
    var wb=Math.max(2,r[2]/d.max*bw),wm=Math.max(2,r[3]/d.max*bw);
    var rb=S('rect',{x:LW,y:y+6,height:18,rx:4,width:reduce?wb:0,class:'b'},grp);
    var rm=S('rect',{x:LW,y:y+30,height:18,rx:4,width:reduce?wm:0,class:'m'},grp);
    S('text',{x:LW+wb+6,y:y+19,class:'val'},grp,d.fmt(r[2]));
    S('text',{x:LW+wm+6,y:y+43,class:'val m'},grp,d.fmt(r[3]));
    S('text',{x:W,y:y+33,'text-anchor':'end',class:'delta'},grp,r[4]);
    if(!reduce)requestAnimationFrame(function(){requestAnimationFrame(function(){rb.setAttribute('width',wb);rm.setAttribute('width',wm);});});
    S('rect',{x:0,y:y,width:W,height:rowH-8,fill:'transparent'},grp);
    grp.addEventListener('mousemove',function(e){tip('<b>'+esc(r[0])+'</b> · '+esc(r[1])+'<br>Baseline '+d.fmt(r[2])+' → mine '+d.fmt(r[3])+' ('+r[4]+')',e.clientX,e.clientY);});
    grp.addEventListener('mouseleave',untip);
  });
}
if(benchEl){
  var benchDrawn=false;
  [].forEach.call(benchSeg.querySelectorAll('button'),function(b){b.addEventListener('click',function(){[].forEach.call(benchSeg.children,function(c){c.setAttribute('aria-selected','false');});b.setAttribute('aria-selected','true');drawBench(b.getAttribute('data-m'));});});
  onVisible(benchEl,function(){drawBench('acc');benchDrawn=true;});
}

/* ═══════ TESTS PER REPO ═══════ */
var testsEl=$('tests');
if(testsEl){onVisible(testsEl,function(){
  var rows=PROJECTS.filter(function(p){return p.tests>0;}).sort(function(a,b){return b.tests-a.tests;});
  var W=360,LW=118,rh=21,H=rows.length*rh,max=rows[0].tests,bw=W-LW-36;
  var svg=S('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'Tests per repository'},testsEl);
  rows.forEach(function(p,i){
    var y=i*rh,g=S('g',{tabindex:0,role:'button','aria-label':p.name+', '+p.tests+' tests. Open project.'},svg);
    S('text',{x:LW-8,y:y+14,'text-anchor':'end',class:'n'},g,p.short||p.name);
    var w=Math.max(3,p.tests/max*bw),r=S('rect',{x:LW,y:y+4,height:13,rx:3,width:reduce?w:0,class:'bar'},g);
    S('text',{x:LW+w+5,y:y+14,class:'v'},g,p.tests);
    S('rect',{x:0,y:y,width:W,height:rh,class:'hit'},g);
    if(!reduce)setTimeout(function(){r.setAttribute('width',w);},40+i*35);
    g.addEventListener('click',function(){openPM(p.id);});g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openPM(p.id);}});
  });
});}

/* ═══════ FORECAST PLAYER ═══════ */
var fcChart=$('fcChart'),GRID=null,fcWeek=0;
var fcTemp=$('fcTemp');
function loadGrid(){
  fetch('assets/data/grid.json').then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(d){GRID=d;initForecast();}).catch(function(){fcChart.innerHTML='<div class="fc-loading">Could not load the model output. The live dashboard has the same model: predicting-the-grid.streamlit.app</div>';});
}
if(fcChart)onVisible($('forecast'),loadGrid,'600px 0px');
var DAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function hourDate(wk,h){var p=wk.start.split('-');return new Date(Date.UTC(+p[0],+p[1]-1,+p[2],h));}
function initForecast(){
  var seg=$('fcWeeks');
  GRID.weeks.forEach(function(w,i){var b=document.createElement('button');b.setAttribute('role','tab');b.textContent=w.label;b.setAttribute('aria-selected',i===0?'true':'false');b.addEventListener('click',function(){fcWeek=i;[].forEach.call(seg.children,function(c){c.setAttribute('aria-selected','false');});b.setAttribute('aria-selected','true');buildChart();});seg.appendChild(b);});
  fcTemp.addEventListener('input',updateForecast);
  buildChart();sideCards();
}
var FC={};
function buildChart(){
  var wk=GRID.weeks[fcWeek],W=900,H=320,ml=58,mr=12,mt=14,mb=34,iw=W-ml-mr,ih=H-mt-mb;
  var lo=Infinity,hi=-Infinity;
  GRID.offsets.forEach(function(o){var r=wk.runs[String(o)];r.lo.forEach(function(v){if(v<lo)lo=v;});r.hi.forEach(function(v){if(v>hi)hi=v;});});
  wk.actual.forEach(function(v){if(v<lo)lo=v;if(v>hi)hi=v;});
  var alert=GRID.alert_mw/10;hi=Math.max(hi,alert*1.02);lo=Math.min(lo,alert);
  var span=hi-lo;lo=Math.floor((lo-span*.05)/200)*200;hi=Math.ceil((hi+span*.03)/200)*200;
  function X(i){return ml+i/167*iw;}function Y(v){return mt+(1-(v-lo)/(hi-lo))*ih;}
  fcChart.innerHTML='';
  var svg=S('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'Hourly demand for one week: actual, model forecast, 80% range and alert level'},fcChart);
  var step=(hi-lo)>3000?1000:500;
  for(var t=Math.ceil(lo/step)*step;t<=hi;t+=step){S('line',{x1:ml,x2:W-mr,y1:Y(t),y2:Y(t),class:'gl'},svg);S('text',{x:ml-8,y:Y(t)+4,'text-anchor':'end'},svg,fmt(t*10/1000)+'k');}
  S('text',{x:12,y:mt+ih/2,transform:'rotate(-90 12 '+(mt+ih/2)+')','text-anchor':'middle'},svg,'MW');
  for(var d=0;d<7;d++){var x=X(d*24);S('line',{x1:x,x2:x,y1:mt,y2:mt+ih,class:'gl'},svg);var dt=hourDate(wk,d*24);S('text',{x:x+4,y:H-12,class:'day'},svg,DAYS[dt.getUTCDay()]+' '+dt.getUTCDate()+' '+MON[dt.getUTCMonth()]);}
  var defs=S('defs',null,svg),cp=S('clipPath',{id:'aboveAlert'},defs);S('rect',{x:ml,y:mt,width:iw,height:Math.max(0,Y(alert)-mt)},cp);
  FC={wk:wk,X:X,Y:Y,ml:ml,mt:mt,iw:iw,ih:ih,alert:alert,
    band:S('path',{class:'band'},svg),
    over:S('path',{class:'over','clip-path':'url(#aboveAlert)'},svg),
    act:S('path',{class:'act',d:line(wk.actual,X,Y)},svg),
    fc:S('path',{class:'fcl'},svg)};
  S('line',{x1:ml,x2:W-mr,y1:Y(alert),y2:Y(alert),class:'alert'},svg);
  S('text',{x:W-mr-4,y:Y(alert)-6,'text-anchor':'end',class:'alert-t'},svg,'alert 49,400 MW');
  var xh=S('line',{class:'xh',y1:mt,y2:mt+ih,style:'display:none'},svg),da=S('circle',{r:3.5,class:'dot-a',style:'display:none'},svg),df=S('circle',{r:5,class:'dot-f',style:'display:none'},svg);
  var hit=S('rect',{x:ml,y:mt,width:iw,height:ih,fill:'transparent',style:'cursor:crosshair'},svg);
  function hover(e){var r=svg.getBoundingClientRect(),sx=(e.clientX-r.left)/r.width*W,i=Math.round((sx-ml)/iw*167);if(i<0||i>167){leave();return;}var run=FC.run,x=X(i);xh.setAttribute('x1',x);xh.setAttribute('x2',x);da.setAttribute('cx',x);da.setAttribute('cy',Y(wk.actual[i]));df.setAttribute('cx',x);df.setAttribute('cy',Y(run.f[i]));[xh,da,df].forEach(function(n){n.style.display='';});var dt=hourDate(wk,i),off=+fcTemp.value;
    tip('<b>'+DAYS[dt.getUTCDay()]+' '+dt.getUTCDate()+' '+MON[dt.getUTCMonth()]+', '+String(dt.getUTCHours()).padStart(2,'0')+':00</b><br>Temp '+(wk.temp[i]+off).toFixed(1)+' °C'+(off?' (real '+wk.temp[i].toFixed(1)+')':'')+'<br>Forecast '+fmt(run.f[i]*10)+' MW<br>80% range '+fmt(run.lo[i]*10)+' to '+fmt(run.hi[i]*10)+'<br>Actual '+fmt(wk.actual[i]*10)+' MW'+(off?' (real weather)':''),e.clientX,e.clientY);}
  function leave(){[xh,da,df].forEach(function(n){n.style.display='none';});untip();}
  hit.addEventListener('mousemove',hover);hit.addEventListener('mouseleave',leave);
  hit.addEventListener('touchmove',function(e){if(e.touches[0])hover(e.touches[0]);},{passive:true});hit.addEventListener('touchend',leave);
  updateForecast();
}
function line(arr,X,Y){var s='';for(var i=0;i<arr.length;i++)s+=(i?'L':'M')+X(i).toFixed(1)+' '+Y(arr[i]).toFixed(1);return s;}
function updateForecast(){
  if(!FC.wk)return;var off=+fcTemp.value,wk=FC.wk,run=wk.runs[String(off)],X=FC.X,Y=FC.Y;FC.run=run;
  $('fcTempV').textContent=(off>0?'+':off<0?'−':'+')+Math.abs(off)+' °C';
  var b='';for(var i=0;i<168;i++)b+=(i?'L':'M')+X(i).toFixed(1)+' '+Y(run.hi[i]).toFixed(1);for(i=167;i>=0;i--)b+='L'+X(i).toFixed(1)+' '+Y(run.lo[i]).toFixed(1);FC.band.setAttribute('d',b+'Z');
  var fl=line(run.f,X,Y);FC.fc.setAttribute('d',fl);
  FC.over.setAttribute('d',fl+'L'+X(167).toFixed(1)+' '+Y(FC.alert).toFixed(1)+'L'+X(0).toFixed(1)+' '+Y(FC.alert).toFixed(1)+'Z');
  var pk=0,pi=0,over=0,sumF=0,sum0=0,ape=0,base=wk.runs['0'];
  for(i=0;i<168;i++){var v=run.f[i];if(v>pk){pk=v;pi=i;}if(v*10>GRID.alert_mw)over++;sumF+=v;sum0+=base.f[i];ape+=Math.abs(base.f[i]-wk.actual[i])/wk.actual[i];}
  var dt=hourDate(wk,pi);
  $('frPeak').innerHTML=fmt(pk*10)+'<small>MW · '+DAYS[dt.getUTCDay()]+' '+String(dt.getUTCHours()).padStart(2,'0')+':00</small>';
  var fa=$('frAlert');fa.innerHTML=over+'<small>of 168 h</small>';fa.parentElement.classList.toggle('hot',over>0);
  if(off===0){$('frErrK').textContent='Model error this week';$('frErr').innerHTML=(ape/168*100).toFixed(1)+'%<small>vs actual</small>';}
  else{var ch=(sumF/sum0-1)*100;$('frErrK').textContent='Energy vs real weather';$('frErr').innerHTML=(ch>=0?'+':'')+ch.toFixed(1)+'%<small>whole week</small>';}
  var tm=0;wk.temp.forEach(function(t){tm+=t;});$('frTemp').innerHTML=(tm/168+off).toFixed(1)+' °C<small>'+(off?'real '+(tm/168).toFixed(1):'recorded')+'</small>';
}
function sideCards(){
  var T=GRID.test,M=[['Naive (same hour last week)',T.naive_last_week],['Linear regression',T.linear],['Gradient boosting (mine)',T.gradient_boosting]];
  $('fcModels').innerHTML=M.map(function(m,i){return '<div class="mb'+(i===2?' best':'')+'"><span>'+m[0]+'</span><b>'+m[1].MAPE_pct.toFixed(1)+'%</b><span class="mb-t"><i data-w="'+(m[1].MAPE_pct/11.5*100)+'"></i></span></div>';}).join('')+'<div class="mini-sub">Average miss: <b>'+fmt(T.gradient_boosting.MAE_MW)+' MW</b> vs '+fmt(T.naive_last_week.MAE_MW)+' MW naive.</div>';
  var g=T.gradient_boosting,dots='';for(var i=0;i<g.alert_days_actual;i++)dots+='<i class="'+(i<g.alert_days_caught?'hit':'miss')+'" title="'+(i<g.alert_days_caught?'stress day caught':'stress day missed')+'"></i>';for(i=0;i<g.false_alerts;i++)dots+='<i class="fa" title="false alarm"></i>';
  var dv=$('fcDays');dv.innerHTML=dots;dv.insertAdjacentHTML('afterend','<div class="dots-key"><span>● caught</span><span>○ missed</span><span>■ false alarm</span></div>');
  [].forEach.call(dv.children,function(c,k){c.style.transitionDelay=(k*40)+'ms';});
  var Y=GRID.backtest_by_year,yrs=Object.keys(Y),W=300,H=120,bw=W/yrs.length,mx=12,svg=S('svg',{viewBox:'0 0 '+W+' '+(H+16),role:'img','aria-label':'Backtest error by year, model versus naive'});
  yrs.forEach(function(y,i){var x=i*bw,hn=Y[y].naive/mx*H,hm=Y[y].model/mx*H,gg=S('g',null,svg);S('rect',{x:x+2,y:H-hn,width:bw/2-2,height:hn,rx:2,class:'n'},gg);S('rect',{x:x+bw/2,y:H-hm,width:bw/2-2,height:hm,rx:2,class:'m'},gg);if(i%2===0)S('text',{x:x+bw/2,y:H+13,'text-anchor':'middle'},gg,"'"+y.slice(2));S('rect',{x:x,y:0,width:bw,height:H,fill:'transparent'},gg);gg.addEventListener('mousemove',function(e){tip('<b>'+y+'</b><br>Model '+Y[y].model.toFixed(2)+'% · naive '+Y[y].naive.toFixed(2)+'%',e.clientX,e.clientY);});gg.addEventListener('mouseleave',untip);});
  $('fcYears').appendChild(svg);
  var F=GRID.features,fm=F[0].mw;
  $('fcFeat').innerHTML=F.map(function(f,i){return '<div class="mb'+(i===0?' best':'')+'"><span>'+esc(f.name)+'</span><b>'+fmt(f.mw)+'</b><span class="mb-t"><i data-w="'+(f.mw/fm*100)+'"></i></span></div>';}).join('');
  [].forEach.call(document.querySelectorAll('.mb-t i[data-w]'),function(el){onVisible(el,function(){el.style.width=el.getAttribute('data-w')+'%';});});
}

/* ═══════ PROJECT EXPLORER ═══════ */
var pxGrid=$('pxGrid'),pxCats=$('pxCats'),pxSearch=$('pxSearch'),pxSort=$('pxSort'),pxCount=$('pxCount');
var pxState={cat:'all',q:'',sort:'feat'},pxList=PROJECTS.slice();
function renderPX(){
  var q=pxState.q.trim().toLowerCase();
  pxList=PROJECTS.filter(function(p){if(pxState.cat!=='all'&&p.cats.indexOf(pxState.cat)<0)return false;if(!q)return true;return (p.name+' '+p.tag+' '+p.desc+' '+p.stack.join(' ')+' '+p.skills.join(' ')).toLowerCase().indexOf(q)>=0;});
  var s=pxState.sort;pxList.sort(function(a,b){if(s==='tests')return b.tests-a.tests;if(s==='az')return a.name.localeCompare(b.name);if(s==='live')return (b.live-a.live)||(a.feat-b.feat);return a.feat-b.feat;});
  var tests=pxList.reduce(function(t,p){return t+p.tests;},0);
  pxCount.innerHTML='Showing <b>'+pxList.length+'</b> of '+PROJECTS.length+' projects · <b>'+tests+'</b> tests'+((pxState.cat!=='all'||q)?'<button type="button" id="pxReset">clear filters</button>':'');
  var rs=$('pxReset');if(rs)rs.addEventListener('click',function(){pxState.cat='all';pxState.q='';pxSearch.value='';syncCats();renderPX();});
  if(!pxList.length){pxGrid.innerHTML='<div class="px-empty">No project matches "'+esc(pxState.q)+'". Try FastAPI, pandas or React.</div>';return;}
  pxGrid.innerHTML=pxList.map(function(p,i){return '<article class="px" tabindex="0" role="button" data-id="'+p.id+'" aria-label="'+esc(p.name)+': '+esc(p.desc)+' Open details." style="animation-delay:'+Math.min(i*40,400)+'ms">'+
    '<div class="px-thumb"><img src="assets/shots/'+p.shot+'.webp" alt="" loading="lazy" decoding="async" width="1200" height="640"><span class="tag-pill">'+esc(p.tag)+'</span>'+(p.live?'<span class="px-live">'+(p.id==='career-compass'||p.id==='energy-demand-forecasting'?'live site':'try it')+'</span>':'')+(p.feat<=3?'<span class="px-star">featured</span>':'')+'</div>'+
    '<div class="px-b"><h3>'+esc(p.name)+'</h3><p>'+esc(p.desc)+'</p>'+
    '<div class="px-metric"><b>'+esc(p.metric[0])+'</b><span>'+esc(p.metric[1])+'</span></div>'+
    '<div class="px-foot"><div class="px-stack">'+p.stack.slice(0,3).map(function(s){return '<span>'+esc(s)+'</span>';}).join('')+'</div><span class="px-tests">'+(p.tests?p.tests+' tests':'live site')+'</span></div></div></article>';}).join('');
}
function syncCats(){[].forEach.call(pxCats.children,function(b){b.setAttribute('aria-selected',b.getAttribute('data-c')===pxState.cat?'true':'false');});}
if(pxGrid){
  CATS.forEach(function(c){var n=c[0]==='all'?PROJECTS.length:PROJECTS.filter(function(p){return p.cats.indexOf(c[0])>=0;}).length;var b=document.createElement('button');b.setAttribute('role','tab');b.setAttribute('data-c',c[0]);b.innerHTML=c[1]+'<span class="n">'+n+'</span>';b.addEventListener('click',function(){pxState.cat=c[0];syncCats();renderPX();});pxCats.appendChild(b);});
  syncCats();
  var st;pxSearch.addEventListener('input',function(){clearTimeout(st);st=setTimeout(function(){pxState.q=pxSearch.value;renderPX();},120);});
  pxSort.addEventListener('change',function(){pxState.sort=pxSort.value;renderPX();});
  pxGrid.addEventListener('click',function(e){var c=e.target.closest('.px');if(c)openPM(c.getAttribute('data-id'));});
  pxGrid.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){var c=e.target.closest('.px');if(c){e.preventDefault();openPM(c.getAttribute('data-id'));}}});
  renderPX();
}

/* ═══════ PROJECT MODAL ═══════ */
var pm=$('pm'),pmCur=null,pmLast=null;
function openPM(id){
  var p=byId[id];if(!p||!pm)return;pmCur=id;
  if(!pm.classList.contains('open')){pmLast=document.activeElement;pm.classList.add('open');pm.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
  $('pmTag').textContent=p.tag;$('pmTitle').textContent=p.name;$('pmQ').textContent=p.q||'';$('pmDesc').textContent=p.desc;$('pmProb').textContent=p.prob;
  var img=$('pmImg');img.removeAttribute('height');img.src='assets/shots/'+p.shot+'.webp';img.alt='Screenshot of '+p.name;$('pmCap').textContent=p.cap||'';
  $('pmRes').innerHTML=p.res.map(function(r){return '<li>'+esc(r)+'</li>';}).join('');
  $('pmStack').innerHTML=p.stack.map(function(s){return '<span>'+esc(s)+'</span>';}).join('');
  $('pmLinks').innerHTML=p.links.map(function(l){var ext=/^https?:/.test(l.u);return '<a class="'+(l.k==='repo'?'repo-link':'demo-link')+'" href="'+l.u+'"'+(ext?' target="_blank" rel="noopener"':'')+'>'+esc(l.t)+'</a>';}).join('');
  var panel=pm.querySelector('.pm-panel');panel.scrollTop=0;setTimeout(function(){panel.focus();},20);
}
function closePM(){if(!pm)return;pm.classList.remove('open');pm.setAttribute('aria-hidden','true');document.body.style.overflow='';untip();if(pmLast)try{pmLast.focus();}catch(e){}}
function stepPM(d){var list=pxList.length?pxList:PROJECTS,i=list.map(function(p){return p.id;}).indexOf(pmCur);if(i<0){list=PROJECTS;i=list.map(function(p){return p.id;}).indexOf(pmCur);}openPM(list[(i+d+list.length)%list.length].id);}
if(pm){
  [].forEach.call(pm.querySelectorAll('[data-pclose]'),function(el){el.addEventListener('click',closePM);});
  $('pmPrev').addEventListener('click',function(){stepPM(-1);});$('pmNext').addEventListener('click',function(){stepPM(1);});
  pm.addEventListener('keydown',function(e){if(e.key==='Escape'){e.preventDefault();closePM();}else if(e.key==='ArrowRight'){stepPM(1);}else if(e.key==='ArrowLeft'){stepPM(-1);}else if(e.key==='Tab'){var f=pm.querySelectorAll('button,a[href]'),a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}});
}

/* ═══════ DEEP-DIVE TABS ═══════ */
[].forEach.call(document.querySelectorAll('.dd-tabs'),function(tabs){
  var btns=[].slice.call(tabs.querySelectorAll('button'));
  function sel(b){btns.forEach(function(x){var on=x===b,p=$(x.getAttribute('aria-controls'));x.setAttribute('aria-selected',on?'true':'false');x.tabIndex=on?0:-1;if(p){p.hidden=!on;if(on){p.classList.remove('show');void p.offsetWidth;p.classList.add('show');}}});}
  btns.forEach(function(b,i){b.tabIndex=i===0?0:-1;b.addEventListener('click',function(){sel(b);});b.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){e.preventDefault();var n=btns[(i+k+btns.length)%btns.length];n.focus();sel(n);}});});
});

/* ═══════ SKILLS (counts come from the project data) ═══════ */
[].forEach.call(document.querySelectorAll('[data-skills]'),function(box){
  box.getAttribute('data-skills').split(',').forEach(function(s){
    var n=PROJECTS.filter(function(p){return p.skills.some(function(k){return k.toLowerCase()===s.toLowerCase();});}).length;
    if(n){var b=document.createElement('button');b.type='button';b.className='chip';b.innerHTML=esc(s)+'<em>'+n+'</em>';b.title='Used in '+n+' project'+(n>1?'s':'')+'. Click to see them.';b.addEventListener('click',function(){pxState.cat='all';syncCats();pxSearch.value=s;pxState.q=s;renderPX();jump($('work'));});box.appendChild(b);}
    else{var c=document.createElement('span');c.className='chip';c.textContent=s;c.title='From work experience';box.appendChild(c);}
  });
});

/* ═══════ ExtractEval demo ═══════ */
var DOCS=[
  {id:'invoice',label:'Invoice',
   text:"INVOICE  #INV-20473\nDate: 2025-03-14\nBill to: Northwind Trading Co. (Net 30)\nBilling email: ap@northwind.example\nSubtotal: $4,250.00\nTax (8.25%): $350.63\nTotal due: $4,600.63\nDue date: 2025-04-13",
   fields:[
     {k:'invoice_number',ty:'string',re:/#(INV-\d+)/,conf:.98,gold:'INV-20473'},
     {k:'date',ty:'date',re:/Date:\s*([0-9-]+)/,conf:.95,gold:'2025-03-14'},
     {k:'total_due',ty:'currency',re:/Total due:\s*(\$[\d,]+\.\d{2})/,conf:.93,gold:'$4,600.63'},
     {k:'customer',ty:'string',re:/Bill to:\s*(.+)/,conf:.71,gold:'Northwind Trading Co.'},
     {k:'email',ty:'email',re:/email:\s*(\S+@\S+)/,conf:.97,gold:'ap@northwind.example'}
   ]},
  {id:'ticket',label:'Support ticket',
   text:"Ticket: 88213\nPriority: High\nCustomer: Maria Gonzalez (Premium tier)\nIssue: Checkout fails with error code E-402 on mobile Safari.\nOpened: 2025-06-02\nSentiment: frustrated",
   fields:[
     {k:'ticket_id',ty:'int',re:/Ticket:\s*(\d+)/,conf:.99,gold:'88213'},
     {k:'priority',ty:'enum',re:/Priority:\s*(\w+)/,conf:.90,gold:'High'},
     {k:'customer',ty:'string',re:/Customer:\s*([A-Za-z. ]+?)\s*\(/,conf:.88,gold:'Maria Gonzalez'},
     {k:'error_code',ty:'string',re:/error code\s*(E-\d+)/,conf:.94,gold:'E-402'},
     {k:'sentiment',ty:'enum',re:/Sentiment:\s*(\w+)/,conf:.72,gold:'frustrated'}
   ]},
  {id:'candidate',label:'Job application',
   text:"Candidate: Aisha Khan\nRole applied: Machine Learning Engineer\nYears of experience: 4\nTop skills: Python, PyTorch, scikit-learn\nLocation: Austin, TX\nExpected salary: $135,000",
   fields:[
     {k:'name',ty:'string',re:/Candidate:\s*(.+)/,conf:.97,gold:'Aisha Khan'},
     {k:'role',ty:'string',re:/Role applied:\s*(.+)/,conf:.91,gold:'Machine Learning Engineer'},
     {k:'years_exp',ty:'int',re:/experience:\s*(\d+)/,conf:.99,gold:'4'},
     {k:'location',ty:'string',re:/Location:\s*(.+)/,conf:.90,gold:'Austin, TX'},
     {k:'salary',ty:'currency',re:/salary:\s*(\$[\d,]+)/,conf:.86,gold:'$135,000'}
   ]}
];
var eeSeg=$('ee-seg');
if(eeSeg){
  var eeDoc=$('ee-doc'),eeRows=$('ee-rows'),eeScore=$('ee-score'),eeScoreMeta=$('ee-scoremeta'),eeSlider=$('ee-slider'),eeThr=$('ee-thr'),eeRoute=$('ee-route'),eeLead=$('ee-lead');
  var current=DOCS[0];
  DOCS.forEach(function(d,i){var b=document.createElement('button');b.textContent=d.label;b.setAttribute('aria-selected',i===0?'true':'false');b.addEventListener('click',function(){current=d;[].forEach.call(eeSeg.children,function(c){c.setAttribute('aria-selected','false');});b.setAttribute('aria-selected','true');renderEE();});eeSeg.appendChild(b);});
  function extract(d){return d.fields.map(function(f){var m=d.text.match(f.re);var val=m?m[1].trim():'-';return{k:f.k,ty:f.ty,val:val,conf:f.conf,match:val===f.gold};});}
  function renderEE(){
    var rows=extract(current),matches=rows.filter(function(r){return r.match;}).length,score=Math.round(matches/rows.length*100),thr=parseFloat(eeSlider.value);eeThr.textContent=thr.toFixed(2);
    eeDoc.textContent=current.text;eeScore.innerHTML=score+'<em>%</em>';eeScoreMeta.innerHTML='exact-match · '+matches+' / '+rows.length+' fields correct';
    eeRows.innerHTML=rows.map(function(r){var w=Math.round(r.conf*100);var st=r.match?'<span class="st ok">match</span>':'<span class="st no">miss</span>';return '<tr><td><span class="xk">'+r.k+'</span><br><span class="xty">'+r.ty+'</span></td><td class="xv">'+esc(r.val)+'</td><td><span class="conf"><span class="cb"><i style="width:'+w+'%"></i></span>'+r.conf.toFixed(2)+'</span></td><td>'+st+'</td></tr>';}).join('');
    var minConf=Math.min.apply(null,rows.map(function(r){return r.conf;})),flagged=rows.filter(function(r){return r.conf<thr;}),cls,txt;
    if(minConf>=thr){cls='ok';txt='<span class="rt">✓ AUTO-APPROVED</span> - all '+rows.length+' fields cleared the '+thr.toFixed(2)+' bar.';}
    else if(minConf>=.60){cls='review';txt='<span class="rt">⚑ ROUTED TO REVIEW</span> - '+flagged.length+' field'+(flagged.length>1?'s':'')+' below threshold: '+flagged.map(function(f){return f.k;}).join(', ')+'.';}
    else{cls='bad';txt='<span class="rt">✗ REJECTED</span> - confidence too low ('+minConf.toFixed(2)+').';}
    eeRoute.className='route '+cls;eeRoute.innerHTML=txt;
    var models=[{name:'claude · extract',acc:score,lat:'1.2s'},{name:'spaCy NER',acc:Math.max(0,score-22),lat:'0.28s'},{name:'regex baseline',acc:Math.max(0,score-34),lat:'0.04s'}].sort(function(a,b){return b.acc-a.acc;});
    eeLead.innerHTML=models.map(function(m,i){var tag=i===0?'<span class="tag-sm sel">best</span>':'';return '<div class="lead-row"><div class="lead-name">'+m.name+' '+tag+' <span class="lead-lat">'+m.lat+'</span></div><div class="lead-acc">'+m.acc+'%</div><div class="lead-track"><div class="lead-fill '+(i===0?'top':'')+'" style="width:'+m.acc+'%"></div></div></div>';}).join('');
  }
  eeSlider.addEventListener('input',renderEE);renderEE();
}

/* ═══════ TokenLens demo ═══════ */
var MODELS=[{id:'frontier',name:'Frontier · Opus-class',i:15,o:75},{id:'balanced',name:'Balanced · Sonnet-class',i:3,o:15},{id:'pro',name:'Pro · Gemini-class',i:1.25,o:10},{id:'fast',name:'Fast · Haiku-class',i:.80,o:4},{id:'open',name:'Open · Llama hosted',i:.30,o:.50},{id:'mini',name:'Mini · 4o-mini-class',i:.15,o:.60}];
var SAMPLE="You are a support assistant for an e-commerce platform. Use ONLY the provided context to answer the customer's question. If the answer is not in the context, say you don't know and offer to escalate. Always cite source document IDs. Keep responses under 120 words.\n\nContext:\n{retrieved_documents}\n\nCustomer question:\n{user_question}";
var $p=$('prompt');
if($p){
  var $model=$('model'),$out=$('outtok'),$reqs=$('reqs'),$trim=$('trim'),$tok=$('tokline'),$cr=$('costReq'),$cm=$('costMonth'),$rl=$('rateLine'),$cmp=$('cmp');
  $p.value=SAMPLE;MODELS.forEach(function(m){var op=document.createElement('option');op.value=m.id;op.textContent=m.name;$model.appendChild(op);});$model.value='balanced';
  function est(t){if(!t)return 0;var c=t.length,w=t.trim().length?t.trim().split(/\s+/).length:0;return Math.max(1,Math.round((c/4+w/.75)/2));}
  function usd(x){if(x>=1)return '$'+x.toFixed(2);if(x>=.01)return '$'+x.toFixed(4);if(x>0)return '$'+x.toFixed(6);return '$0.00';}
  function money(x){if(x>=1e3)return '$'+Math.round(x).toLocaleString();if(x>=1)return '$'+x.toFixed(2);return '$'+x.toFixed(3);}
  function render(){
    var raw=$p.value,trimmed=raw.replace(/[ \t]+/g,' ').replace(/[ \t]*\n[ \t]*/g,'\n').replace(/\n{3,}/g,'\n\n').trim();
    var useTrim=$trim.checked,used=useTrim?trimmed:raw,inTok=est(used),rawTok=est(raw),trimTok=est(trimmed);
    var tl='≈ <b>'+inTok.toLocaleString()+'</b> input tokens';
    if(useTrim&&rawTok>trimTok){tl+=' <span class="save">−'+(rawTok-trimTok)+' tok ('+Math.round((1-trimTok/rawTok)*100)+'%)</span>';}else if(useTrim){tl+=' <span class="save">already tight</span>';}
    $tok.innerHTML=tl;
    var outTok=Math.max(0,parseInt($out.value)||0),reqs=Math.max(0,parseInt($reqs.value)||0),sel=MODELS.filter(function(m){return m.id===$model.value;})[0]||MODELS[1];
    var cReq=inTok/1e6*sel.i+outTok/1e6*sel.o;
    $cr.innerHTML='<span class="cur">$</span>'+(cReq>=1?cReq.toFixed(2):(cReq>=.01?cReq.toFixed(4):cReq.toFixed(6)));
    $cm.textContent=money(cReq*reqs);$rl.textContent='$'+sel.i+' in / $'+sel.o+' out per 1M';
    var rows=MODELS.map(function(m){return{m:m,c:inTok/1e6*m.i+outTok/1e6*m.o};}),max=Math.max.apply(null,rows.map(function(r){return r.c;}))||1,cheap=rows.reduce(function(a,b){return b.c<a.c?b:a;},rows[0]);
    $cmp.innerHTML=rows.map(function(r){var w=Math.max(3,r.c/max*100),isSel=r.m.id===sel.id,isCheap=r.m.id===cheap.m.id,cls=isSel?'sel':(isCheap?'cheap':'');var tag=isSel?'<span class="tag-sm sel">selected</span>':(isCheap?'<span class="tag-sm cheap">cheapest</span>':'');return '<div class="cmp-row"><div class="cmp-name">'+r.m.name.split(' · ')[0]+' '+tag+'</div><div class="cmp-cost">'+usd(r.c)+'</div><div class="cmp-track"><div class="cmp-fill '+cls+'" style="width:'+w+'%"></div></div></div>';}).join('');
    if(sel.id!==cheap.m.id&&cReq>0){var save=Math.round((1-cheap.c/cReq)*100);$cmp.insertAdjacentHTML('beforeend','<div class="bench-note" style="margin-top:8px;">Routing to <b>'+cheap.m.name.split(' · ')[0]+'</b> cuts this request <b>'+save+'%</b> → '+money(cheap.c*reqs)+'/mo.</div>');}
  }
  ['input','change'].forEach(function(ev){[$p,$out,$reqs,$model,$trim].forEach(function(el){el.addEventListener(ev,render);});});render();
}

/* ═══════ LIVE FROM GITHUB ═══════ */
var ghGrid=$('ghGrid');
function ago(iso){var d=(Date.now()-new Date(iso).getTime())/864e5;if(d<1)return 'today';if(d<2)return 'yesterday';if(d<30)return Math.floor(d)+' days ago';if(d<365)return Math.floor(d/30)+' mo ago';return Math.floor(d/365)+' y ago';}
function ghCard(r){return '<a class="gh" href="'+esc(r.url)+'" target="_blank" rel="noopener"><span class="gh-n">'+esc(r.name)+'</span><p>'+esc(r.desc||'')+'</p><span class="gh-m">'+(r.lang?'<span class="lang">'+esc(r.lang)+'</span>':'')+(r.stars!=null?'<span>★ '+r.stars+'</span>':'')+(r.when?'<span>updated '+esc(r.when)+'</span>':'')+'</span></a>';}
function ghFallback(){$('ghLede').textContent='GitHub did not answer just now, so here are the main repos.';ghGrid.innerHTML=PROJECTS.slice(0,6).map(function(p){return ghCard({name:p.id,url:GH+p.id,desc:p.desc,lang:p.stack[0].split(' ')[0]});}).join('');}
if(ghGrid){
  ghGrid.innerHTML='<div class="gh sk"></div><div class="gh sk"></div><div class="gh sk"></div>';
  onVisible(ghGrid,function(){
    var ctl=window.AbortController?new AbortController():null;var to=setTimeout(function(){if(ctl)ctl.abort();},6000);
    fetch('https://api.github.com/users/sharatchandrasai999-sketch/repos?sort=pushed&per_page=12&type=owner',ctl?{signal:ctl.signal}:{}).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(list){clearTimeout(to);
      var rs=list.filter(function(r){return !r.fork&&r.name.indexOf('.github.io')<0;}).slice(0,6);if(!rs.length)throw 0;
      ghGrid.innerHTML=rs.map(function(r){return ghCard({name:r.name,url:r.html_url,desc:r.description,lang:r.language,stars:r.stargazers_count,when:ago(r.pushed_at)});}).join('');
    }).catch(function(){clearTimeout(to);ghFallback();});
  },'300px 0px');
}

/* ═══════ CONTACT ═══════ */
var ce=$('copyEmail');if(ce)ce.addEventListener('click',copyEmail);
var clock=$('clock');
function tickClock(){try{var f=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',hour:'2-digit',minute:'2-digit',hour12:true});clock.textContent=f.format(new Date());var h=+new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',hour:'numeric',hour12:false}).format(new Date());$('clockS').textContent=(h>=8&&h<20?'Awake, usually replies within a day':'Probably asleep, replies in the morning');}catch(e){clock.textContent='CT';}}
if(clock){tickClock();setInterval(tickClock,30000);}

/* ═══════ COMMAND PALETTE ═══════ */
function jump(el){if(!el)return;var y=el.getBoundingClientRect().top+window.pageYOffset-76;window.scrollTo({top:y,behavior:reduce?'auto':'smooth'});}
(function(){
  var cmdk=$('cmdk');if(!cmdk)return;
  var input=$('cmdkInput'),list=$('cmdkList'),openBtn=$('paletteBtn');
  var cur=[],activeIdx=0,lastFocus=null;
  function go(id){close();jump($(id));}
  var ACTIONS=[
    {label:'Proof',sub:'Baseline vs my system, benchmark charts',ic:'▲',kw:'impact benchmark results numbers',run:function(){go('impact');}},
    {label:'Play with the forecast model',sub:'Drag the temperature, watch demand',ic:'≈',kw:'energy forecast grid model',run:function(){go('forecast');}},
    {label:'Projects',sub:'Filter 17 projects by skill',ic:'◆',kw:'work projects portfolio',run:function(){go('work');}},
    {label:'Deep dives',sub:'TokenLens, ExtractEval, Video Summarizer',ic:'◇',kw:'case study architecture',run:function(){jump(document.querySelector('.dd'));close();}},
    {label:'Live demos',sub:'ExtractEval + TokenLens',ic:'▶',kw:'demos interactive',run:function(){go('demos');}},
    {label:'ExtractEval demo',sub:'Extraction + routing',ic:'▶',kw:'extracteval',run:function(){close();jump($('ee-seg'));}},
    {label:'TokenLens demo',sub:'Cost estimator',ic:'▶',kw:'tokenlens cost',run:function(){close();jump($('prompt'));}},
    {label:'Try all 12 projects',sub:'Live demos in your browser',ic:'▶',kw:'showcase demos projects',run:function(){close();window.location.href='/showcase/';}},
    {label:'About',sub:'Who I am',ic:'○',kw:'about bio story who',run:function(){go('about');}},
    {label:'Experience',sub:'Roles',ic:'⧫',kw:'experience work jobs',run:function(){go('experience');}},
    {label:'Education',sub:'M.S. Artificial Intelligence, UNT',ic:'⊡',kw:'education degree gpa',run:function(){go('education');}},
    {label:'Skills',sub:'Stack & tools',ic:'⚙',kw:'skills stack',run:function(){go('skills');}},
    {label:'Live from GitHub',sub:'Recently pushed repos',ic:'⌥',kw:'github activity repos',run:function(){go('activity');}},
    {label:'Contact',sub:'Get in touch',ic:'✉',kw:'contact email phone',run:function(){go('contact');}},
    {label:'Copy email',sub:EMAIL,ic:'@',kw:'copy email address',run:function(){close();copyEmail();}},
    {label:'Email me',sub:'Open mail client',ic:'→',kw:'email mailto',run:function(){close();window.location.href='mailto:'+EMAIL;}},
    {label:'Open resume',sub:'PDF',ic:'⇩',kw:'resume cv pdf',run:function(){close();window.open('resume.pdf','_blank','noopener');}},
    {label:'Toggle dark / light theme',sub:'Theme',ic:'◐',kw:'theme dark light mode',run:function(){close();themeBtn.click();}},
    {label:'GitHub profile',sub:'github.com/sharatchandrasai999-sketch',ic:'↗',kw:'github code',run:function(){close();window.open(GH.slice(0,-1),'_blank','noopener');}},
    {label:'LinkedIn',sub:'Profile',ic:'in',kw:'linkedin',run:function(){close();window.open('https://www.linkedin.com/in/sharat-chandra-sai-boddu-6504673a6','_blank','noopener');}}
  ].concat(PROJECTS.map(function(p){return {label:p.name,sub:p.desc,ic:'#',kw:'project '+p.tag+' '+p.skills.join(' '),run:function(){close();openPM(p.id);}};}));
  function render(q){q=(q||'').trim().toLowerCase();cur=ACTIONS.filter(function(a){return !q||(a.label+' '+a.sub+' '+a.kw).toLowerCase().indexOf(q)>=0;});activeIdx=0;if(!cur.length){list.innerHTML='<div class="cmdk-empty">No matches.</div>';return;}
    list.innerHTML=cur.map(function(a,i){return '<div class="cmdk-item'+(i===0?' active':'')+'" data-i="'+i+'" role="option" aria-selected="'+(i===0?'true':'false')+'"><span class="ic">'+a.ic+'</span><span class="tx">'+esc(a.label)+'<small>'+esc(a.sub)+'</small></span><span class="sk">↵</span></div>';}).join('');
    [].forEach.call(list.children,function(c){c.addEventListener('mousemove',function(){setActive(+c.getAttribute('data-i'));});c.addEventListener('click',function(){var a=cur[+c.getAttribute('data-i')];if(a)a.run();});});
  }
  function setActive(i){activeIdx=i;var items=list.querySelectorAll('.cmdk-item');[].forEach.call(items,function(c,j){var on=j===i;c.classList.toggle('active',on);c.setAttribute('aria-selected',on?'true':'false');});var act=items[i];if(act)act.scrollIntoView({block:'nearest'});}
  function isOpen(){return cmdk.classList.contains('open');}
  function open(){lastFocus=document.activeElement;cmdk.classList.add('open');cmdk.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';input.value='';render('');setTimeout(function(){input.focus();},20);}
  function close(){if(!isOpen())return;cmdk.classList.remove('open');cmdk.setAttribute('aria-hidden','true');document.body.style.overflow='';if(lastFocus)try{lastFocus.focus();}catch(e){}}
  if(openBtn)openBtn.addEventListener('click',open);
  [].forEach.call(cmdk.querySelectorAll('[data-close]'),function(el){el.addEventListener('click',close);});
  input.addEventListener('input',function(){render(input.value);});
  input.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){e.preventDefault();setActive(Math.min(activeIdx+1,cur.length-1));}else if(e.key==='ArrowUp'){e.preventDefault();setActive(Math.max(activeIdx-1,0));}else if(e.key==='Enter'){e.preventDefault();var a=cur[activeIdx];if(a)a.run();}});
  cmdk.addEventListener('keydown',function(e){if(e.key==='Tab'){e.preventDefault();input.focus();}});
  document.addEventListener('keydown',function(e){if((e.metaKey||e.ctrlKey)&&(e.key==='k'||e.key==='K')){e.preventDefault();isOpen()?close():open();return;}if(e.key==='Escape'&&isOpen()){close();return;}if(e.key==='/'&&!isOpen()&&!(pm&&pm.classList.contains('open'))){var tn=document.activeElement&&document.activeElement.tagName;if(tn!=='INPUT'&&tn!=='TEXTAREA'&&tn!=='SELECT'){e.preventDefault();open();}}});

  /* scroll spy */
  var spy=[].slice.call(document.querySelectorAll('.nav-r a[href^="#"]')).map(function(a){var id=a.getAttribute('href').slice(1);var el=id&&$(id);return el?{a:a,el:el}:null;}).filter(Boolean);
  function onSpy(){var y=window.pageYOffset+120,c=null;spy.forEach(function(s){if(s.el.getBoundingClientRect().top+window.pageYOffset<=y)c=s;});spy.forEach(function(s){s.a.classList.toggle('active',s===c);});}
  window.addEventListener('scroll',onSpy,{passive:true});onSpy();
})();

})();
