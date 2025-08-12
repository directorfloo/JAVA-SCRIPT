function temperature(){
const prompt = require('prompt-sync')();
let temperatureCheck = prompt("Enter a temperature Check: ");


if(temperatureCheck > 30 ) {
console.log("Hot!");
}else if(temperatureCheck  <= 15 && temperatureCheck  >= 30){
	console.log("Nice!");
}else{ 
      console.log("Cold!")
}
}


temperature();
