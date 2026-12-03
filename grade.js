// grade.js
const score = 75; // try testing e.g. 75, 62, 45

let grade;

// Standard WAEC scale example (adjust thresholds if your lab specifies different cutoffs)
if (score >= 75) {
  grade = "A1";
} else if (score >= 70) {
  grade = "B2";
} else if (score >= 65) {
  grade = "B3";
} else if (score >= 60) {
  grade = "C4";
} else if (score >= 55) {
  grade = "C5";
} else if (score >= 50) {
  grade = "C6";
} else if (score >= 45) {
  grade = "D7";
} else if (score >= 40) {
  grade = "E8";
} else {
  grade = "F9";
}

console.log(`Score: ${score} | WAEC Grade: ${grade}`);