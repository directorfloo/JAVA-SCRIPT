const prompt = require('prompt-sync')();


let computer = prompt("Pick a favorite pet: ");
if(computer == "Dogs") {
console.log("Woof! Dogs are awesome!");
}else {
	console.log("Cool choice,but i love dogs!");
}