// scope.js: global, function and block scope; hoisting
const college = "CBIT";                  // global scope
function showScope() {
  const dept = "IT";                     // function scope
  if (true) {
    const lab = "Lab 3";                 // block scope
    console.log("inside block:", college, dept, lab);
  }
  console.log("inside function:", college, dept, typeof lab);
}
showScope();
console.log("outside:", college, typeof dept);
console.log("hoisted call:", hoisted());      // works: declaration
function hoisted() { return "function declarations are hoisted"; }
console.log("var before declaration:", early); // undefined, no error
var early = 1;
try {
  console.log(late);                       // temporal dead zone
  let late = 2;
} catch (e) {
  console.log("let before declaration:", e.name, "-", e.message);
}
const x = "outer";
function shadow() {
  const x = "inner";                       // hides the outer x
  return x;
}
console.log(shadow(), x);
