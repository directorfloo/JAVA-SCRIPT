function guessAnimal(){
const prompt = require('prompt-sync')();


let favouriteNumber = prompt("Guess a animal: ");
if(favouriteNumber == "Dog") {
console.log("Correct! It’s a dog!");
}else {
	console.log("Nope, it’s a dog!");


}
}
guessAnimal()