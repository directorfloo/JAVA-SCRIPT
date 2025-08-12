function frontEngineer(trackingApp){
let priorityNumbers = [];
for(let count = 0; count <= trackingApp.length; count++){

if(trackingApp[count]>= 1 && trackingApp[count] <= 5 ){
priorityNumbers.push(trackingApp[count]);
}
}
return priorityNumbers ;
}
let priority = [1,2,3,4,5,6,7];
result = frontEngineer(priority)
console.log(result);