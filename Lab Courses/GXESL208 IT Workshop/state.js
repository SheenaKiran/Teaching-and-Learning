var S={done:{},notes:{},marks:{},vivaSets:{},vivaAnswers:{},vivaChecked:{},vivaScores:{}};
try{var r=localStorage.getItem("itlab");if(r)S=Object.assign(S,JSON.parse(r))}catch(e){}
if(!S.vivaSets||typeof S.vivaSets!=="object")S.vivaSets={};
if(!S.vivaAnswers||typeof S.vivaAnswers!=="object")S.vivaAnswers={};
if(!S.vivaChecked||typeof S.vivaChecked!=="object")S.vivaChecked={};
if(!S.vivaScores||typeof S.vivaScores!=="object")S.vivaScores={};
delete S.quiz;
if(S.experimentOrderVersion!==2){
 var oldToNew=[12,13,14,0,1,2,3,4,5,6,7,8,9,10,11];
 function migrateIndexes(source){
  var target={};
  Object.keys(source||{}).forEach(function(key){
   var oldIndex=+key;
   if(oldIndex>=0&&oldIndex<oldToNew.length)target[oldToNew[oldIndex]]=source[key];
  });
  return target;
 }
 S.done=migrateIndexes(S.done);
 S.notes=migrateIndexes(S.notes);
 S.vivaSets=migrateIndexes(S.vivaSets);
 S.vivaAnswers=migrateIndexes(S.vivaAnswers);
 S.vivaChecked=migrateIndexes(S.vivaChecked);
 S.vivaScores=migrateIndexes(S.vivaScores);
 S.experimentOrderVersion=2;
 try{localStorage.setItem("itlab",JSON.stringify(S))}catch(e){}
}
function save(){try{localStorage.setItem("itlab",JSON.stringify(S))}catch(e){}}
