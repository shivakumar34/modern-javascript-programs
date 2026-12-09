// this_demo.js: what "this" refers to
"use strict";
const student = {
  name: "Asha",
  greet() { return `Hi, I am ${this.name}`; },
};
console.log(student.greet());              // this = student
const loose = student.greet;               // method taken out
try {
  loose();                                 // this = undefined
} catch (e) {
  console.log("lost this:", e.message);
}
const other = { name: "Ravi" };
console.log(student.greet.call(other));    // this set explicitly
const bound = student.greet.bind(student); // permanently bound
console.log("bound:", bound());
const timer = {
  seconds: 0,
  startArrow() {
    [1, 2, 3].forEach(() => this.seconds++);    // arrow: outer this
    return this.seconds;
  },
  startRegular() {
    try {
      [1, 2, 3].forEach(function () { this.seconds++; });
    } catch (e) {
      return "regular function: " + e.message;
    }
  },
};
console.log("arrow:", timer.startArrow());
console.log(timer.startRegular());
