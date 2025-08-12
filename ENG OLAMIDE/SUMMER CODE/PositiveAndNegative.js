function numberdetective() {
const prompt = require('prompt-sync')();
let number = prompt("Enter a number: ");
if( number > 0) {
console.log("Positive!");
} else if(number < 0) {
console.log("Negative!");
}else{
	console.log("Invalid input!");
}
}
numberdetective()