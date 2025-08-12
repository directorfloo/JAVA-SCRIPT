function testscore() {
const prompt = require('prompt-sync')();

let GradeScore = prompt("Enter a test score: ");
if(GradeScore >= 90 && GradeScore <= 100 ) {
console.log("Your Score is A!");
} else if(GradeScore >= 80 && GradeScore <= 90 ) {
console.log("Your Score is B!");
} else if(GradeScore >= 70 && GradeScore <= 79 ) {
console.log("Your Score is C!");
} else{
	console.log("Your Score is F!");
}
}
testscore()