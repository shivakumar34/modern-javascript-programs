// syntax_tour.js: the building blocks of JavaScript syntax
/* A block comment
   can span several lines. */
const courseName = "Web Technologies";   // an identifier in camelCase
const CourseName = "different variable"; // names are case-sensitive
console.log(courseName, "|", CourseName);
const total = 40 + 35 +                  // a statement may span lines
              25;
console.log("total:", total);
if (total > 90) {                        // a block groups statements
  console.log("excellent");
  console.log("keep it up");
}
const greeting = 'single' + " double " + `backtick`;
console.log(greeting);
console.log(typeof 42, typeof "42", typeof true);
let a = 1
let b = 2                                // semicolons inserted here
console.log(a + b)
const answer = 6 *
  7;
console.log("answer:", answer);
