// first_program.js: a small but complete program
const marks = [72, 85, 64, 91, 58];
let total = 0;
for (const m of marks) {
  total += m;
}
const average = total / marks.length;
const highest = Math.max(...marks);
console.log("Marks:", marks.join(", "));
console.log("Average:", average.toFixed(2));
console.log("Highest:", highest);
console.log(average >= 70 ? "Good class!" : "Needs improvement");
