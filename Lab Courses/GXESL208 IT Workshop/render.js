function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function githubCode(s){
 return s.split("\n").map(function(line){
  if(/^\s*#/.test(line))return'<span class="code-comment">'+esc(line)+'</span>';
  var re=/"[^"]*"|https?:\/\/\S+|--?[A-Za-z][\w-]*|\b(?:git|init|branch|add|commit|remote|push|status|config)\b/g;
  var out="",last=0,m;
  while((m=re.exec(line))!==null){
   out+=esc(line.slice(last,m.index));
   var value=m[0],cls=value.charAt(0)==='"'?"code-string":value.indexOf("https://")===0?"code-url":value.charAt(0)==="-"?"code-flag":value==="git"?"code-command":"code-action";
   out+='<span class="'+cls+'">'+esc(value)+'</span>';
   last=re.lastIndex;
  }
  return out+esc(line.slice(last));
 }).join("\n")
}
var $=function(i){return document.getElementById(i)};
function count(){return Object.keys(S.done).filter(function(k){return S.done[k]}).length}
function isExperimentUnlocked(i){
 if(i<0||i>=E.length)return false;
 for(var j=0;j<i;j++)if(!S.done[j])return false;
 return true
}
function nextExperimentIndex(){
 for(var i=0;i<E.length;i++)if(!S.done[i])return i;
 return -1
}
function randomVivaSet(x){
 var order=x.vivaMcq.map(function(_,i){return i});
 for(var i=order.length-1;i>0;i--){
  var j=Math.floor(Math.random()*(i+1)),temp=order[i];
  order[i]=order[j];order[j]=temp;
 }
 return order.slice(0,5)
}
function filterExperiments(){
 var q=$("expSearch").value.trim().toLowerCase(),visible=0;
 document.querySelectorAll(".module-menu").forEach(function(group){
  var matches=0;
  group.querySelectorAll(".experiment-link").forEach(function(link){
   var show=link.textContent.toLowerCase().indexOf(q)!==-1;
   link.hidden=!show;if(show)matches++
  });
  group.hidden=matches===0;
  if(q&&matches&&!group.classList.contains("locked"))group.open=true;
  visible+=matches
 });
 $("searchEmpty").hidden=visible>0||!q
}
function nav(){
 var h="",cur=(location.hash||"#home").slice(1),active=cur.indexOf("exp-")===0?+cur.slice(4)-1:-1;
 MODS.forEach(function(name,m){
  var ids=[];E.forEach(function(x,i){if(x.m===m)ids.push(i)});
  if(!ids.length)return;
  var complete=ids.filter(function(i){return S.done[i]}).length;
  var locked=!isExperimentUnlocked(ids[0]);
  h+='<details class="module-menu'+(locked?' locked':'')+'"'+(ids.indexOf(active)!==-1?' open':'')+'><summary'+(locked?' aria-disabled="true" tabindex="-1"':'')+'><span class="module-index">'+(m+1<10?'0':'')+(m+1)+'</span><span class="module-name">'+esc(name)+'<small>'+ids.length+' experiments</small></span><span class="module-count">'+complete+'/'+ids.length+'</span></summary><div class="module-items">';
  ids.forEach(function(i){var x=E[i],n=i+1;
   h+='<button class="nl experiment-link" data-go="exp-'+n+'"'+(isExperimentUnlocked(i)?'':' disabled title="Complete previous experiments to unlock"')+'><span class="experiment-number">'+(n<10?'0':'')+n+'</span><span class="experiment-title">'+esc(x.t)+'</span><span class="dot'+(S.done[i]?' d':'')+'">'+(S.done[i]?'✓':'')+'</span></button>'
  });
  h+='</div></details>'
 });
 $("list").innerHTML=h;
 var c=count();$("pb").style.width=(c/E.length*100)+"%";
 $("pt").textContent=c+" / "+E.length;
 document.querySelectorAll(".nl").forEach(function(b){
  var selected=b.dataset.go===cur;b.classList.toggle("on",selected);
  if(selected)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")
 });
 filterExperiments()
}
function home(){
 var c=count();
 var nxt=E.findIndex(function(_,i){return !S.done[i]});
 var h='<section class="hero"><div class="hero-copy"><p class="eyebrow">SEMESTER 2 · PRACTICAL</p><h2>IT Workshop</h2><p>Get hands-on with hardware, Linux, networking, web development and the tools behind modern computing.</p><div class="hero-actions">';
 h+=nxt>=0?'<button class="btn" data-go="exp-'+(nxt+1)+'">'+(c?"Continue learning":"Start the workshop")+'</button>':'<button class="btn" data-go="marks">View assessment</button>';
 h+='<button class="btn secondary" data-go="marks">Marks &amp; assessment</button></div></div><div class="hero-art" aria-hidden="true"><div class="hero-emblem"><span>&lt;/&gt;</span></div><small>MAKE · TEST · UNDERSTAND</small></div></section>';
 h+='<section class="stats-grid" aria-label="Course progress"><div class="stat-card"><div><b>'+c+'/'+E.length+'</b><span>Experiments complete</span></div></div><div class="stat-card"><div><b>'+MODS.length+'</b><span>Workshop modules</span></div></div></section>';
 h+='<section class="content-section"><div class="section-heading"><div><h3>Your workshop path</h3><p>Choose a module to jump to its first experiment.</p></div></div><div class="grid">';
 MODS.forEach(function(name,m){var ids=[];E.forEach(function(x,i){if(x.m===m)ids.push(i)});var done=ids.filter(function(i){return S.done[i]}).length;
  h+='<button class="module-card" data-go="exp-'+(ids[0]+1)+'"'+(isExperimentUnlocked(ids[0])?'':' disabled title="Complete previous experiments to unlock"')+'><span class="module-card-top"><span>MODULE '+(m+1<10?'0':'')+(m+1)+'</span><span>'+done+' / '+ids.length+'</span></span><h4>'+esc(name)+'</h4><p>'+ids.length+' hands-on '+(ids.length===1?'experiment':'experiments')+'</p><div class="mini-bar"><i style="width:'+(done/ids.length*100)+'%"></i></div></button>'
 });
 h+='</div></section><section class="content-section"><div class="section-heading"><div><h3>Course outcomes</h3><p>Track progress against the skills covered in the workshop.</p></div></div><div class="grid">';
 for(var k=1;k<5;k++){var tot=0,dn=0;E.forEach(function(x,i){if(x.co===k){tot++;if(S.done[i])dn++}});
  h+='<div class="card"><div class="row" style="justify-content:space-between"><b>CO'+k+'</b><span class="mute">'+dn+'/'+tot+'</span></div><p class="mute">'+esc(CO[k])+'</p><div class="bar"><i style="width:'+(dn/tot*100)+'%"></i></div></div>'}
 h+='</div></section><section class="content-section"><div class="section-heading"><div><h3>Quick resources</h3><p>Keep the official course guide and assessment details close by.</p></div></div><div class="resource-grid">';
 h+='<a class="card resource-card" href="IT-Workshop-Syllabus-2024.pdf" target="_blank" rel="noopener"><span class="stat-icon">PDF</span><span><b>Official course syllabus</b><small>View or download the syllabus</small></span></a>';
 h+='<button class="card resource-card" data-go="marks"><span class="stat-icon">50</span><span><b>Marks &amp; assessment</b><small>Review CIE and ESE requirements</small></span></button></div></section>';
 return h}
function exp(n){
 var i=n-1,x=E[i];if(!x)return home();
 var vivaSet=S.vivaSets[i];
 if(!Array.isArray(vivaSet)||vivaSet.length!==5||vivaSet.some(function(q){return typeof q!=="number"||q<0||q>=x.vivaMcq.length})){
  vivaSet=randomVivaSet(x);S.vivaSets[i]=vivaSet;save()
 }
 var vivaMcq=vivaSet.map(function(q){return x.vivaMcq[q]});
 var answers=S.vivaAnswers[i]||{},checked=S.vivaChecked[i]===true;
 var h='<div class="chips"><span>Experiment '+n+'</span><span>'+MODS[x.m]+'</span><span>CO'+x.co+'</span></div><h2>'+esc(x.t)+'</h2>';
 h+='<h3>Aim</h3><p>'+esc(x.aim)+'</p>';
 if(n===1){
  h+='<h3>LaTeX</h3>';
  h+='<p>LaTeX is a document-preparation system for producing well-structured reports, articles, equations, figures, tables and references.</p>';
 }
 h+='<h3>Algorithm</h3><ol>'+x.steps.map(function(s){return'<li>'+esc(s)+'</li>'}).join("")+'</ol>';
 h+='<h3>Program</h3><pre><code>'+(n===15?githubCode(x.code):esc(x.code))+'</code></pre>';
 if(n===13)h+='<p><a class="btn o" href="references.bib" download>Download sample references.bib</a></p>';
 h+='<h3>Output</h3><pre>'+esc(x.output)+'</pre>';
  if(n===1){
   h+='<h3>Resources</h3>';
   h+='<div class="resource-grid">';
   h+='<a class="card resource-card" href="https://www.overleaf.com/learn/latex/Learn_LaTeX_in_30_minutes" target="_blank" rel="noopener"><span class="stat-icon">30</span><span><b>Learn LaTeX in 30 minutes</b><small>Overleaf quick-start guide</small></span></a>';
   h+='<a class="card resource-card" href="https://www.overleaf.com/learn" target="_blank" rel="noopener"><span class="stat-icon">OL</span><span><b>Learn LaTeX</b><small>Overleaf documentation and guides</small></span></a>';
   h+='</div>';
  }
 h+='<h3>Viva questions</h3>';
 h+='<p class="mute">Five random MCQs are shown. Select “New random set” to generate another set.</p>';
 h+='<div class="row viva-heading"><h4>Objective (MCQs)</h4><button class="btn o" data-new-viva="1">New random set</button></div><ol class="viva mcq">'+vivaMcq.map(function(item,j){
  var questionIndex=vivaSet[j],selected=answers[questionIndex];
  var options=item[1].map(function(option,k){
   var cls="",choice=String.fromCharCode(65+k)+') '+option;
   if(checked&&k===item[2])cls=" is-correct";
   else if(checked&&k===selected)cls=" is-incorrect";
   return'<label class="mcq-option'+cls+'"><input type="radio" name="viva-'+i+'-'+questionIndex+'" value="'+k+'" data-viva-question="'+questionIndex+'"'+(selected===k?' checked':'')+(checked?' disabled':'')+'><span>'+esc(choice)+'</span></label>'
  }).join("");
  var feedback="";
  if(checked){
   if(selected===undefined)feedback='<span class="viva-feedback is-incorrect">Not answered. Correct answer: '+esc(item[1][item[2]])+'</span>';
   else if(selected===item[2])feedback='<span class="viva-feedback is-correct">Correct</span>';
   else feedback='<span class="viva-feedback is-incorrect">Incorrect. Correct answer: '+esc(item[1][item[2]])+'</span>';
  }
  return'<li><fieldset class="mcq-question"><legend>'+esc(item[0])+'</legend><div class="mcq-options">'+options+'</div>'+feedback+'</fieldset></li>'
 }).join("")+'</ol>';
 if(checked)h+='<p class="quiz-score" role="status">Score: '+S.vivaScores[i]+' / 5. Unanswered questions count as incorrect.</p>';
 else h+='<p><button class="btn" data-check-viva="1">Check answers</button></p>';
 h+='<h4>Short-answer questions</h4><ol class="viva short">'+x.vivaShort.map(function(item){return'<li><b>'+esc(item[0])+'</b><span class="answer">Answer: '+esc(item[1])+'</span></li>'}).join("")+'</ol>';
 h+='<h3>Record notes</h3><textarea id="nt" placeholder="Observations, output, results and conclusion for your lab record">'+esc(S.notes[i]||"")+'</textarea>';
 h+='<p class="row"><button class="btn" id="dn">'+(S.done[i]?"Mark as not complete":"Mark experiment complete")+'</button>'+
 (n>1?'<button class="btn o" data-go="exp-'+(n-1)+'">Previous</button>':'')+(n<E.length?'<button class="btn o" data-go="exp-'+(n+1)+'"'+(isExperimentUnlocked(i+1)?'':' disabled title="Complete this experiment to unlock the next one"')+'>Next</button>':'')+'</p>';
 return h}
function marks(){
 var h='<h2>Marks and assessment</h2><p class="mute">Continuous internal evaluation (CIE) and the end semester examination (ESE) are each out of 50 marks. The ESE requires a duly certified record.</p>';
 h+='<div class="grid"><div class="card"><div class="big">50</div><div class="mute">CIE marks</div></div><div class="card"><div class="big">50</div><div class="mute">ESE marks</div></div><div class="card"><div class="big">100</div><div class="mute">Total marks</div></div></div>';
 h+='<h3>CIE split-up</h3><div class="card"><table><tr><th>Component</th><th>Marks</th></tr>';
 h+='<tr><td>Attendance</td><td>5</td></tr>';
 h+='<tr><td><b>Continuous assessment</b></td><td><b>25</b></td></tr>';
 h+='<tr><td style="padding-left:26px">Preparation and pre-lab work</td><td>7</td></tr>';
 h+='<tr><td style="padding-left:26px">Conduct of experiments</td><td>7</td></tr>';
 h+='<tr><td style="padding-left:26px">Lab reports and record keeping</td><td>6</td></tr>';
 h+='<tr><td style="padding-left:26px">Viva voce</td><td>5</td></tr>';
 h+='<tr><td>Internal exam</td><td>20</td></tr>';
 h+='<tr><td><b>Total</b></td><td><b>50</b></td></tr></table></div>';
 h+='<p class="mute">Continuous assessment marks are averaged over all specified experiments in the syllabus.</p>';
 h+='<h3>ESE split-up</h3><div class="card"><table><tr><th>Component</th><th>Marks</th></tr>';
 MK.forEach(function(r){if(r[2]==="e")h+='<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>'});
 h+='<tr><td><b>Total</b></td><td><b>50</b></td></tr></table></div>';
 h+='<h3>Exam readiness</h3><ul><li>Know the procedure and be able to explain each step.</li><li>Practise running every command and script without notes.</li><li>Keep your record certified and up to date.</li></ul>';
 return h}
function render(){
 var k=(location.hash||"#home").slice(1),m=$("main");
 if(k.indexOf("exp-")===0){
  var route=/^exp-(\d+)$/.exec(k),index=route?+route[1]-1:-1;
  if(!route||!isExperimentUnlocked(index)){
   var next=nextExperimentIndex();
   k=next<0?"home":"exp-"+(next+1);
   location.hash="#"+k
  }
 }
 if(k==="marks")m.innerHTML=marks();else if(k.indexOf("exp-")===0)m.innerHTML=exp(+k.slice(4));else m.innerHTML=home();
 nav();window.scrollTo(0,0)}
