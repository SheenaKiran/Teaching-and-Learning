document.addEventListener("click",function(e){
 var b=e.target.closest("button");if(!b)return;
 if(b.dataset.go){
  var route=/^exp-(\d+)$/.exec(b.dataset.go);
  if(route&&!isExperimentUnlocked(+route[1]-1))return;
  location.hash=b.dataset.go;return
 }
 var k=(location.hash||"").slice(1);
 if(k.indexOf("exp-")!==0&&b.id!=="th")return;
 var i=+k.slice(4)-1;
 if(b.dataset.newViva!==undefined){
  S.vivaSets[i]=randomVivaSet(E[i]);delete S.vivaAnswers[i];delete S.vivaChecked[i];delete S.vivaScores[i];save();render()
 }
 else if(b.dataset.checkViva!==undefined){
  var score=0,answers=S.vivaAnswers[i]||{};
  S.vivaSets[i].forEach(function(q){if(answers[q]===E[i].vivaMcq[q][2])score++});
  S.vivaScores[i]=score;S.vivaChecked[i]=true;save();render()
 }
 else if(b.id==="dn"){S.done[i]=!S.done[i];save();render()}});
document.addEventListener("change",function(e){
 var t=e.target;
 if(t.dataset.vivaQuestion===undefined)return;
 var i=+(location.hash||"").slice(5)-1,q=+t.dataset.vivaQuestion;
 if(!S.vivaAnswers[i])S.vivaAnswers[i]={};
 S.vivaAnswers[i][q]=+t.value;save()
});
document.addEventListener("input",function(e){
 var t=e.target;
 if(t.id==="nt"){var i=+(location.hash||"").slice(5)-1;S.notes[i]=t.value;save()}});
$("th").onclick=function(){var d=document.documentElement,cur=d.dataset.theme||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");d.dataset.theme=cur==="dark"?"light":"dark"};
 $("expSearch").addEventListener("input",filterExperiments);
document.addEventListener("keydown",function(e){
 if(e.key==="/"&&!/INPUT|TEXTAREA/.test(e.target.tagName)){e.preventDefault();$("expSearch").focus()}
 else if(e.key==="Escape"&&document.activeElement===$("expSearch")){$("expSearch").value="";filterExperiments()}
});
window.addEventListener("hashchange",render);render();
