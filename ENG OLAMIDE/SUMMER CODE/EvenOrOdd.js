const prompt = require('prompt-sync')();

let number = prompt("Enter number either even or odd: ");
if(number % 2 == 0){
console.log("Even");
}else {
console.log("Odd");
}
