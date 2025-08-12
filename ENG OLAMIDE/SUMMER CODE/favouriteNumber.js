function favouriteNumber(){
const prompt = require('prompt-sync')();


let favouriteNumber = prompt("Guess a number: ");
if(favouriteNumber == "7") {
console.log("That’s my favorite number!");
}else {
	console.log("Nice try, guess again!");
}
}
favouriteNumber()

