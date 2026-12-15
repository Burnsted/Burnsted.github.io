(function(){
  var screens=[].slice.call(document.querySelectorAll('.screen'));
  var links=[].slice.call(document.querySelectorAll('.nav a'));
  function show(name,noScrollTop){
    var found=false;
    screens.forEach(function(s){var on=s.dataset.screen===name; s.classList.toggle('on',on); if(on){found=true; if(!noScrollTop) s.scrollTop=0;}});
    if(!found){show('home');return;}
    var tab=({park:'mountain',catpass:'home','park-tt':'mountain','park-rr':'mountain',parkbadges:'mountain',smartstyle:'mountain',passport:'mountain',nextvisit:'home',keepsake:'home'})[name]||name; links.forEach(function(a){a.classList.toggle('on',a.dataset.go===tab);});
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest('[data-go]'); if(!a) return;
    e.preventDefault(); var n=a.dataset.go; show(n); if(history.replaceState) history.replaceState(null,'','#'+n); if(a.dataset.to){var tg=document.getElementById(a.dataset.to), sc=document.getElementById(n); if(tg&&sc) sc.scrollTop=tg.offsetTop-8;}
  });
  window.addEventListener('hashchange',function(){show((location.hash||'#home').slice(1));});
  show((location.hash||'#home').slice(1),true);
  // Sample kids (from the November Cat Tracks kit progress-card data). All sample.
  var KIDS=[
    {id:'maya',name:'Maya R.',sport:'Ski',level:'Level 2 · Easy Way',badge:'badges/level-2-easy-way.png',pct:14,ms:'1 of 7 milestones',lessons:4,days:3,
     badges:[['badges/level-1-beginners-luck.png','Beginner’s Luck'],['badges/level-2-easy-way.png','Easy Way'],['badges/first-tracks.png','First Tracks']],
     group:[['Coach Cameron','Instructor'],['Maya R.','Ski'],['Leo P.','Ride'],['Ava K.','Ski']],
     today:'Wedge turns · first chairlift',next:'Level 3 Turkey Trot: wedge christie, linked turns',note:'Calm wedge stops on Beginner’s Luck.',unlock:'Easy Way',park:'Smart Style check next, then First Box.'},
    {id:'leo',name:'Leo P.',sport:'Ride',level:'Level 4 · Rock Island Run',badge:'badges/level-4-rock-island-run.png',pct:43,ms:'3 of 7 milestones',lessons:9,days:7,
     badges:[['badges/level-3-turkey-trot.png','Turkey Trot'],['badges/level-4-rock-island-run.png','Rock Island Run'],['badges/park-first-box.png','First Box']],
     group:[['Coach Cameron','Instructor'],['Leo P.','Ride'],['Noah T.','Ski']],
     today:'Carving · confident blue',next:'Level 5 Omigosh: confident on black',note:'Solid falling leaf and lift load.',unlock:'Rock Island Run',park:'First Box earned · next: First Rail.'},
    {id:'ava',name:'Ava K.',sport:'Ski',level:'Level 1 · Beginner’s Luck',badge:'badges/level-1-beginners-luck.png',pct:0,ms:'0 of 7 milestones',lessons:1,days:1,
     badges:[],
     group:[['Coach Cameron','Instructor'],['Ava K.','Ski'],['Maya R.','Ski']],
     today:'Wedge stop · balance in wedge',next:'Level 2 Easy Way: wedge turns, first chairlift',note:'Great first day on the conveyor.',unlock:null,park:null}
  ];
  function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');}
  function renderKids(sel){
    document.getElementById('kids').innerHTML=KIDS.map(function(k){
      return '<button type="button" class="kid'+(k.id===sel?' on':'')+'" data-kid="'+k.id+'"><img src="'+k.badge+'" alt=""><span><span class="kn">'+esc(k.name)+'</span><span class="kd" style="display:block">'+k.level+' · '+k.sport+'</span></span><span class="kc">›</span></button>';
    }).join('');
  }
  function drawQR(){
    var qr=qrcode(0,'M'); qr.addData('https://cataloochee.com'); qr.make();
    document.getElementById('qr').innerHTML=qr.createSvgTag({cellSize:4,margin:0,scalable:true});
    var svg=document.querySelector('#qr svg'); if(svg){svg.setAttribute('shape-rendering','crispEdges'); svg.setAttribute('role','img'); svg.setAttribute('aria-label','QR code linking to cataloochee.com (sample)'); [].forEach.call(svg.querySelectorAll('rect'),function(r){ if(r.getAttribute('fill')==='#000000') r.setAttribute('fill','#10271d'); });}
  }
  function renderCard(id){
    var k=KIDS.filter(function(x){return x.id===id;})[0]||KIDS[0];
    var badges=k.badges.length? '<div class="cbadges">'+k.badges.map(function(b){return '<div><img src="'+b[0]+'" alt="">'+b[1]+'</div>';}).join('')+'</div>'
      : '<div class="cbadges"><div style="text-align:left;font-size:17px;padding:4px 0">No badges yet. First one: Beginner’s Luck.</div></div>';
    var grp=k.group.map(function(g,i){return '<div class="g"'+(i===k.group.length-1?' style="border-bottom:0"':'')+'>'+esc(g[0])+'<span>'+g[1]+'</span></div>';}).join('');
    document.getElementById('card-slot').innerHTML=
      '<div class="card"><div class="lvbar"><b>'+k.level+'</b><b style="color:var(--gold)">'+k.sport+'</b></div>'+
      '<div class="body"><div><h3>'+esc(k.name)+'</h3><div class="sub">Achievement path '+k.pct+'%<br>'+k.ms+'</div><div class="bar"><i style="width:'+Math.max(k.pct,2)+'%"></i></div></div>'+
      '<div><div class="qr" id="qr"></div><div class="qrcap">Scan · sample link</div></div></div>'+
      '<div class="cstats"><div><b>'+k.lessons+'</b><span>Lessons</span></div><div style="padding-left:14px"><b>'+k.days+'</b><span>Days on snow</span></div></div>'+
      badges+
      '<div class="group"><div class="eyebrow">Lesson group</div>'+grp+'</div>'+
      '<div class="recap"><div class="rh"><b>After-lesson recap</b><span>Sample</span></div>'+
      '<div class="rr"><div class="rk">Skills worked on today</div><div class="rv">'+k.today+'</div></div>'+
      '<div class="rr"><div class="rk">Practice next</div><div class="rv">'+k.next+'</div></div>'+
      (k.park?'<div class="rr"><div class="rk">Park skills</div><div class="rv">'+k.park+'</div></div>':'')+'<div class="rr"><div class="rk">Coach note · Coach Cameron</div><div class="rv">“'+k.note+'”</div></div>'+
      (k.unlock?'<div class="unlock">New level unlocked: '+k.unlock+'</div>':'')+
      '</div></div>';
    drawQR();
  }
  var current='maya';
  renderKids(current); renderCard(current);
  document.getElementById('kids').addEventListener('click',function(e){
    var b=e.target.closest('[data-kid]'); if(!b) return;
    current=b.dataset.kid; renderKids(current); renderCard(current);
    var s=document.querySelector('#lessons'), c=document.getElementById('card');
    s.scrollTop=c.offsetTop-8;
  });
  document.getElementById('consent-card').addEventListener('click',function(e){
    var b=e.target.closest('[data-consent]'); if(!b) return;
    [].forEach.call(document.querySelectorAll('[data-consent]'),function(x){x.classList.toggle('picked',x===b);});
    var r=document.getElementById('consent-result'); r.hidden=false;
    var yes=b.dataset.consent==='yes';
    r.textContent=yes?'Sample answer: Yes. Photos and video go to your private family gallery.':'Sample answer: Opted out. No photos or video will be shared.';
    document.getElementById('gal').classList.toggle('optout',!yes); document.getElementById('addons').classList.toggle('optout',!yes);
  });
  // lesson check-in (mock)
  var ck=document.getElementById('ck-btn');
  if(ck) ck.addEventListener('click',function(){
    var done=ck.classList.toggle('done');
    ck.textContent=done?'Checked in (sample) · tap to undo':'Check in for the lesson';
    document.getElementById('ck-state').textContent=done?'Checked in · Sample':'Not checked in';
  });
  // badge moment
  var mo=document.getElementById('moment');
  function moment(on){ mo.hidden=!on; }
  document.getElementById('mom-open').addEventListener('click',function(){moment(true);});
  document.getElementById('mom-close').addEventListener('click',function(){moment(false);});
  document.getElementById('mom-recap').addEventListener('click',function(){
    moment(false); var s=document.querySelector('#lessons'), c=document.getElementById('card'); s.scrollTop=c.offsetTop-8;
  });
  document.addEventListener('click',function(e){ if(e.target.closest('.nav a')) moment(false); });
  // rentals form (mock)
  var rf=document.getElementById('rform');
  function rfSum(){
    var v=function(k){var b=rf.querySelector('[data-seg="'+k+'"] .on');return b?b.dataset.v:'';};
    document.getElementById('rf-sum').innerHTML='<b>Your pick (mock):</b> '+v('gear')+' · '+v('who')+' · '+v('level');
  }
  rf.addEventListener('click',function(e){
    var b=e.target.closest('.seg button'); if(!b) return;
    [].forEach.call(b.parentNode.children,function(x){x.classList.toggle('on',x===b);});
    rfSum();
  });

  (function(){
    var el=document.getElementById('passqr'); if(!el) return;
    var qr=qrcode(0,'M'); qr.addData('SAMPLE CAT PASS - NOT A REAL PASS'); qr.make();
    el.innerHTML=qr.createSvgTag({cellSize:4,margin:0,scalable:true});
    var svg=el.querySelector('svg'); if(svg){svg.setAttribute('shape-rendering','crispEdges'); [].forEach.call(svg.querySelectorAll('rect'),function(r){ if(r.getAttribute('fill')==='#000000') r.setAttribute('fill','#0c2340'); });}
  })();

  // ---- deepen: add-on picker, goal picker, timeline, Smart Style, park badges
  (function(){
    var $=function(id){return document.getElementById(id);};
    var AO={none:'Lesson only',priv:'Lesson + Private lesson photos · Price set by Cataloochee',grp:'Lesson + Group lesson video and photos · Price set by Cataloochee'};
    $('addopt').addEventListener('click',function(e){var b=e.target.closest('.ao'); if(!b) return;
      [].forEach.call($('addopt').children,function(x){x.classList.toggle('on',x===b);});
      $('ao-sum').innerHTML='<b>Your pick (mock):</b> '+AO[b.dataset.ao];});
    $('goals').addEventListener('click',function(e){var b=e.target.closest('button'); if(!b) return;
      [].forEach.call($('goals').children,function(x){x.classList.toggle('on',x===b);});
      $('goal-sum').innerHTML='<b>Goal sent to Coach Cameron (sample):</b> '+b.dataset.g;});
    var tl=$('tl'), step=2;
    function drawTl(){[].forEach.call(tl.children,function(li,i){li.className=i<step?'done':(i===step?'cur':'');});}
    $('tl-next').addEventListener('click',function(){step=Math.min(step+1,5); if(step===5){[].forEach.call(tl.children,function(li){li.className='done';});} else drawTl();});
    $('tl-reset').addEventListener('click',function(){step=0;drawTl();});
    drawTl();
    // Smart Style
    var cur=1, total=5, steps=[].slice.call(document.querySelectorAll('.ss-step')), nx=$('ss-next'), bk=$('ss-back'), passed=false;
    function ssDraw(){
      steps.forEach(function(s){s.hidden=(+s.dataset.step!==cur);});
      bk.disabled=(cur===1);
      nx.hidden=(cur===total);
      nx.disabled=(cur===4&&!passed);
      var nav=document.querySelector('.ss-nav'); nav.style.display=(cur===total)?'none':'grid';
      document.getElementById('smartstyle').scrollTop=0;
      if(cur===total){document.body.classList.add('ss-done'); ssStatus();}
    }
    function ssStatus(){
      var done=document.body.classList.contains('ss-done');
      $('ss-stat').innerHTML=done?'<b>Unlocked (sample).</b> Smart Style check done. You can earn park badges with a coach.':'<b>Locked.</b> Finish the short Smart Style park check to start earning park badges.';
      $('ss-go').textContent=done?'Retake the Smart Style check':'Start the Smart Style check';
      [].forEach.call(document.querySelectorAll('[data-st]'),function(el){el.textContent=done?'Ready to earn with a coach':'Locked · finish the Smart Style check';});
    }
    nx.addEventListener('click',function(){ if(cur<total){cur++; ssDraw();} });
    bk.addEventListener('click',function(){ if(cur>1){cur--; ssDraw();} });
    $('ss-o').addEventListener('click',function(e){var b=e.target.closest('button'); if(!b) return;
      var ok=b.dataset.ok==='1'; [].forEach.call($('ss-o').children,function(x){x.classList.remove('right','wrong');}); b.classList.add(ok?'right':'wrong');
      var f=$('ss-f'); f.hidden=false; f.textContent=ok?'Right. Scope around the jumps first, not over them, then make a plan.':'Not quite. Look first: scope around the jump, then make a plan.';
      if(ok){passed=true; nx.disabled=false;}});
    document.addEventListener('click',function(e){var a=e.target.closest('[data-go="smartstyle"]'); if(a){cur=1; passed=false; steps.forEach(function(s){s.hidden=(+s.dataset.step!==1);}); [].forEach.call($('ss-o').children,function(x){x.classList.remove('right','wrong');}); $('ss-f').hidden=true; bk.disabled=true; nx.hidden=false; nx.disabled=false; document.querySelector('.ss-nav').style.display='grid';}});
    ssStatus();
  })();

  // ---- ideas pass
  (function(){
    var $=function(id){return document.getElementById(id);};
    // countdown to sample next visit
    var d=Math.max(0,Math.ceil((new Date(2027,0,23)-new Date())/86400000));
    [].forEach.call(document.querySelectorAll('.nv-days'),function(e){e.textContent='in '+d+' days';});
    [].forEach.call(document.querySelectorAll('.nv-days2'),function(e){e.textContent=d;});
    // generic pick lists
    document.addEventListener('click',function(e){
      var b=e.target.closest('.pick .ao'); if(b){var p=b.parentNode;[].forEach.call(p.children,function(x){x.classList.toggle('on',x===b);});
        var s=$(p.dataset.sum); if(s) s.innerHTML='<b>Your pick (mock):</b> '+b.dataset.label;}
      var t=e.target.closest('[data-toggle]'); if(t){ if(!t.dataset.off) t.dataset.off=t.textContent; var on=t.classList.toggle('done'); t.textContent=on?t.dataset.toggle:t.dataset.off; }
      var g=e.target.closest('.seg.st button'); if(g){[].forEach.call(g.parentNode.children,function(x){x.classList.toggle('on',x===g);});}
    });
    // passport
    var ppl=$('ppl');
    function ppCount(){var n=ppl.querySelectorAll('.pp.on').length, tot=ppl.querySelectorAll('.pp').length;
      $('pp-count').textContent=n+' of '+tot+' trails'; $('pp-bar').style.width=Math.round(n/tot*100)+'%';
      var t=n+' of '+tot+' trails stamped · Sample'; $('pp-row-d').textContent=t; $('pp-row-d2').textContent=t;}
    ppl.addEventListener('click',function(e){var b=e.target.closest('.pp'); if(!b) return; var on=b.classList.toggle('on'); b.querySelector('b').textContent=on?'Stamped':'Tap to stamp'; ppCount();});
    ppCount();
    // share with family
    $('share-open').addEventListener('click',function(){$('share-sheet').hidden=false; $('share-res').hidden=true;});
    $('share-cancel').addEventListener('click',function(){$('share-sheet').hidden=true;});
    $('share-confirm').addEventListener('click',function(){$('share-sheet').hidden=true; var r=$('share-res'); r.hidden=false; r.innerHTML='<b>Sample:</b> shared with Grandma. Nothing was really sent.';});
    // family QR
    var fq=$('famqr-code'); if(fq){var q=qrcode(0,'M'); q.addData('SAMPLE CAT TRACKS FAMILY INVITE - NOT REAL'); q.make(); fq.innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true});
      var sv=fq.querySelector('svg'); if(sv){sv.setAttribute('shape-rendering','crispEdges'); [].forEach.call(sv.querySelectorAll('rect'),function(r){ if(r.getAttribute('fill')==='#000000') r.setAttribute('fill','#0c2340'); });}}
    // keepsake download (SVG)
    $('ks-dl').addEventListener('click',function(){
      var svg='<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="#0c2340"/><rect width="600" height="12" fill="#cf4a33"/>'+
        '<text x="30" y="70" fill="#fff" font-family="Arial" font-size="34" font-weight="bold">CAT TRACKS · 2026-27</text>'+
        '<text x="30" y="110" fill="#d6e4f2" font-family="Arial" font-size="20">Maya R. · Cataloochee Ski Area · SAMPLE</text>'+
        '<text x="30" y="200" fill="#fff" font-family="Arial" font-size="44" font-weight="bold">6 days · 24 runs</text>'+
        '<text x="30" y="260" fill="#fff" font-family="Arial" font-size="30">7 of 18 trails · 4 lessons</text>'+
        '<text x="30" y="360" fill="#d6e4f2" font-family="Arial" font-size="16">Private concept preview. Not an official Cataloochee app.</text></svg>';
      var a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'})); a.download='cat-tracks-season-summary-sample.svg'; document.body.appendChild(a); a.click(); a.remove();
      var r=$('ks-res'); r.hidden=false; r.innerHTML='<b>Saved (sample):</b> season summary picture downloaded.';
    });
  })();
})();
