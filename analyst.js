function customerName(saisfactionScore){
let newScore = []
for(let index = 0; index < satisfactionScore; index++){
for(let collectedResult in SatisfactionScore [index]){
if(collectedResult === "score"){
if(collectedResul.score < 100){
newScore.push(satisfactionScore[index]);
}
}
}
Array.prototype.sort(newScore)



}
return newScore
}
let selectScore = [{name: "Samuel" , score:80} {name: "David" , score:20}{name: "Michael" , score:50}{name: "Deborah" , score:10}{ name: "Stephen" , score:70}]
result = customerName(selectScore)
console.log(result);