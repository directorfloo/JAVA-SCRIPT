function trafficlight() {

const prompt = require('prompt-sync')();

let light = prompt("Enter a colour Like , Red, Yellow and Green: ");
if(light == "Red") {
console.log("STOP!");
} else if(light == "Yellow") {
console.log("READY!");
}else if(light == "Green") {
console.log("GO!");
}else{
	console.log("Invalid input!");
}
}
trafficlight()