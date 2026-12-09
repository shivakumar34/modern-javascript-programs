// variables.js: let, const and the old var
let score = 10;          // can be reassigned
score = score + 5;
console.log("score:", score);
const PI = 3.14159;      // cannot be reassigned
try {
  PI = 3;
} catch (e) {
  console.log("Error:", e.message);
}
const student = { name: "Ravi" };
student.name = "Ravi Kumar";      // the object itself can change
console.log("student:", student);
{
  let inside = "block";           // exists only inside the braces
  var old = "function or global"; // var ignores blocks
}
console.log(typeof inside, "|", old);
let notSet;
console.log("declared but not assigned:", notSet);
