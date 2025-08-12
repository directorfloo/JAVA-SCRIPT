const prompt = require('prompt-sync')();


let secret = prompt("Enter a password: ");
if(secret == "Secret123") {
console.log(" Access granted! Welcome!");
}else {
	console.log("Access denied!");
}