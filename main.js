(function(){
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── theme ── */
var root=document.documentElement,tBtn=document.getElementById('themeBtn');
function setTheme(t){root.setAttribute('data-theme',t);tBtn.textContent=t==='dark'?'☀':'◑';try{localStorage.setItem('sharat-theme',t);}catch(e){}}
tBtn.addEventListener('click',function(){setTheme(root.getAttribute('data-theme')==='dark'?'light':'dark');});

/* ── progress ── */
var bar=document.getElementById('progress');
function onScroll(){var h=document.documentElement,m=h.scrollHeight-h.clientHeight;bar.style.width=(m>0?(h.scrollTop/m*100):0)+'%';}
document.addEventListener('scroll',onScroll,{passive:true}); onScroll();

/* ── reveal ── */
  var reveals=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window&&!reduce){var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.1,rootMargin:'0px 0px -30px 0px'});reveals.forEach(function(el){io.observe(el);});}
else{reveals.forEach(function(el){el.classList.add('in');});}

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
var eeSeg=document.getElementById('ee-seg');
if(eeSeg){
  var eeDoc=document.getElementById('ee-doc'),eeRows=document.getElementById('ee-rows'),eeScore=document.getElementById('ee-score'),eeScoreMeta=document.getElementById('ee-scoremeta'),eeSlider=document.getElementById('ee-slider'),eeThr=document.getElementById('ee-thr'),eeRoute=document.getElementById('ee-route'),eeLead=document.getElementById('ee-lead');
  var current=DOCS[0];
  DOCS.forEach(function(d,i){var b=document.createElement('button');b.textContent=d.label;b.setAttribute('aria-selected',i===0?'true':'false');b.addEventListener('click',function(){current=d;[].forEach.call(eeSeg.children,function(c){c.setAttribute('aria-selected','false');});b.setAttribute('aria-selected','true');renderEE();});eeSeg.appendChild(b);});
  function extract(d){return d.fields.map(function(f){var m=d.text.match(f.re);var val=m?m[1].trim():'-';return{k:f.k,ty:f.ty,val:val,conf:f.conf,match:val===f.gold};});}
  function renderEE(){
    var rows=extract(current),matches=rows.filter(function(r){return r.match;}).length,score=Math.round(matches/rows.length*100),thr=parseFloat(eeSlider.value);eeThr.textContent=thr.toFixed(2);
    eeDoc.textContent=current.text;eeScore.innerHTML=score+'<em>%</em>';eeScoreMeta.innerHTML='exact-match · '+matches+' / '+rows.length+' fields correct';
    eeRows.innerHTML=rows.map(function(r){var w=Math.round(r.conf*100);var st=r.match?'<span class="st ok">match</span>':'<span class="st no">miss</span>';return '<tr><td><span class="xk">'+r.k+'</span><br><span class="xty">'+r.ty+'</span></td><td class="xv">'+r.val+'</td><td><span class="conf"><span class="cb"><i style="width:'+w+'%"></i></span>'+r.conf.toFixed(2)+'</span></td><td>'+st+'</td></tr>';}).join('');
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
var $p=document.getElementById('prompt');
if($p){
  var $model=document.getElementById('model'),$out=document.getElementById('outtok'),$reqs=document.getElementById('reqs'),$trim=document.getElementById('trim'),$tok=document.getElementById('tokline'),$cr=document.getElementById('costReq'),$cm=document.getElementById('costMonth'),$rl=document.getElementById('rateLine'),$cmp=document.getElementById('cmp');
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

/* ═══════ command palette ═══════ */
(function(){
  var cmdk=document.getElementById('cmdk');if(!cmdk)return;
  var input=document.getElementById('cmdkInput'),list=document.getElementById('cmdkList'),openBtn=document.getElementById('paletteBtn');
  var cur=[],activeIdx=0,lastFocus=null,EMAIL='sharatchandrasai999@gmail.com';
  function jump(el){if(!el)return;close();var y=el.getBoundingClientRect().top+window.pageYOffset-80;window.scrollTo({top:y,behavior:reduce?'auto':'smooth'});}
  function go(id){jump(document.getElementById(id));}
  function toast(msg){var t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.appendChild(t);requestAnimationFrame(function(){t.classList.add('show');});setTimeout(function(){t.classList.remove('show');setTimeout(function(){t.remove();},300);},1600);}
  function copyEmail(){close();if(navigator.clipboard){navigator.clipboard.writeText(EMAIL).then(function(){toast('Email copied');},function(){toast(EMAIL);});}else{toast(EMAIL);}}
  var ACTIONS=[
    {label:'Work',sub:'Case studies',ic:'◆',kw:'work projects',run:function(){go('work');}},
    {label:'Live demos',sub:'ExtractEval + TokenLens',ic:'▶',kw:'demos interactive',run:function(){go('demos');}},
    {label:'ExtractEval demo',sub:'Extraction + routing',ic:'▶',kw:'extracteval',run:function(){jump(document.getElementById('ee-seg'));}},
    {label:'TokenLens demo',sub:'Cost estimator',ic:'▶',kw:'tokenlens cost',run:function(){jump(document.getElementById('prompt'));}},
    {label:'Try all 12 projects',sub:'Live demos in your browser',ic:'▶',kw:'showcase demos projects',run:function(){close();window.location.href='/showcase/';}},
    {label:'About',sub:'Who I am',ic:'◇',kw:'about bio story who',run:function(){go('about');}},
    {label:'Skills',sub:'Stack & tools',ic:'⚙',kw:'skills stack',run:function(){go('skills');}},
    {label:'Experience',sub:'Roles',ic:'⧫',kw:'experience work',run:function(){go('experience');}},
    {label:'Education',sub:'Degrees',ic:'⊡',kw:'education degree',run:function(){go('education');}},
    {label:'Contact',sub:'Get in touch',ic:'✉',kw:'contact email',run:function(){go('contact');}},
    {label:'Toggle theme',sub:'Light / dark',ic:'◑',kw:'theme dark light',run:function(){setTheme(root.getAttribute('data-theme')==='dark'?'light':'dark');close();}},
    {label:'Copy email',sub:EMAIL,ic:'@',kw:'copy email address',run:copyEmail},
    {label:'Email me',sub:'Open mail client',ic:'→',kw:'email mailto',run:function(){close();window.location.href='mailto:'+EMAIL;}}
  ];
  function render(q){q=(q||'').trim().toLowerCase();cur=ACTIONS.filter(function(a){return !q||(a.label+' '+a.sub+' '+a.kw).toLowerCase().indexOf(q)>=0;});activeIdx=0;if(!cur.length){list.innerHTML='<div class="cmdk-empty">No matches.</div>';return;}
    list.innerHTML=cur.map(function(a,i){return '<div class="cmdk-item'+(i===0?' active':'')+'" data-i="'+i+'" role="option" aria-selected="'+(i===0?'true':'false')+'"><span class="ic">'+a.ic+'</span><span class="tx">'+a.label+'<small>'+a.sub+'</small></span><span class="sk">↵</span></div>';}).join('');
    [].forEach.call(list.children,function(c){c.addEventListener('mousemove',function(){setActive(+c.getAttribute('data-i'));});c.addEventListener('click',function(){var a=cur[+c.getAttribute('data-i')];if(a)a.run();});});
  }
  function setActive(i){activeIdx=i;var items=list.querySelectorAll('.cmdk-item');[].forEach.call(items,function(c,j){var on=j===i;c.classList.toggle('active',on);c.setAttribute('aria-selected',on?'true':'false');});var act=items[i];if(act)act.scrollIntoView({block:'nearest'});}
  function isOpen(){return cmdk.classList.contains('open');}
  function open(){lastFocus=document.activeElement;cmdk.classList.add('open');cmdk.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';input.value='';render('');setTimeout(function(){input.focus();},20);}
  function close(){cmdk.classList.remove('open');cmdk.setAttribute('aria-hidden','true');document.body.style.overflow='';if(lastFocus)try{lastFocus.focus();}catch(e){}}
  if(openBtn)openBtn.addEventListener('click',open);
  [].forEach.call(cmdk.querySelectorAll('[data-close]'),function(el){el.addEventListener('click',close);});
  input.addEventListener('input',function(){render(input.value);});
  input.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){e.preventDefault();setActive(Math.min(activeIdx+1,cur.length-1));}else if(e.key==='ArrowUp'){e.preventDefault();setActive(Math.max(activeIdx-1,0));}else if(e.key==='Enter'){e.preventDefault();var a=cur[activeIdx];if(a)a.run();}});
  cmdk.addEventListener('keydown',function(e){if(e.key==='Tab'){e.preventDefault();input.focus();}});
  document.addEventListener('keydown',function(e){if((e.metaKey||e.ctrlKey)&&(e.key==='k'||e.key==='K')){e.preventDefault();isOpen()?close():open();return;}if(e.key==='Escape'&&isOpen()){close();return;}if(e.key==='/'&&!isOpen()){var tn=document.activeElement&&document.activeElement.tagName;if(tn!=='INPUT'&&tn!=='TEXTAREA'&&tn!=='SELECT'){e.preventDefault();open();}}});

  /* scroll spy */
  var spy=[].slice.call(document.querySelectorAll('.nav-r a[href^="#"]')).map(function(a){if(a.classList.contains('btn-sm'))return null;var id=a.getAttribute('href').slice(1);var el=id&&document.getElementById(id);return el?{a:a,el:el}:null;}).filter(Boolean);
  function onSpy(){var y=window.pageYOffset+100,c=null;spy.forEach(function(s){if(s.el.offsetTop<=y)c=s;});spy.forEach(function(s){s.a.classList.toggle('active',s===c);});}
  window.addEventListener('scroll',onSpy,{passive:true});onSpy();
})();

})();
