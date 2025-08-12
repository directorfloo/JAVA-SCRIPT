function guessNumber(){
const prompt = require('prompt-sync')();


let secret = prompt("Guess a number: ");
if(secret == "8") {
console.log("Correct! and stop");
}else {
	console.log("Try again!");
}
}
 guessNumber()
