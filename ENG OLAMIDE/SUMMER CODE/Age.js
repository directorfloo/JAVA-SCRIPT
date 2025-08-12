function minimumAge(){
const prompt = require('prompt-sync')();


let minimumAge = prompt("Enter your age: ");
if(minimumAge == "10") {
console.log("Welcome to the show!");
}else {
	console.log("Sorry, you’re too young!");
}
}
minimumAge()
