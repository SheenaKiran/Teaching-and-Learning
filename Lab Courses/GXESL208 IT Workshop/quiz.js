function randomVivaSet(x){
 var order=x.vivaMcq.map(function(_,i){return i});
 for(var i=order.length-1;i>0;i--){
  var j=Math.floor(Math.random()*(i+1)),temp=order[i];
  order[i]=order[j];order[j]=temp;
 }
 return order.slice(0,5)
}
