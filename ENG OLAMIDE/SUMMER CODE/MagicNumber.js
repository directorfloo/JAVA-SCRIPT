function magicNumber(){
const prompt = require('prompt-sync')();


let number = prompt("Enter a number: ");
if(number == "42") {
console.log("“You found the magic number!");
}else if(number != "42") {
console.log("“Keep looking!!")
}else {
	console.log("“invalid input!!");
}
}
magicNumber()