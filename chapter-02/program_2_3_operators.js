// operators.js: arithmetic, assignment, comparison, logical
const a = 17, b = 5;
console.log("a + b =", a + b, "| a - b =", a - b, "| a * b =", a * b);
console.log("a / b =", a / b, "| a % b =", a % b, "| a ** 2 =", a ** 2);
console.log("integer division:", Math.trunc(a / b));
let n = 10;
n += 5; console.log("after n += 5 :", n);
n *= 2; console.log("after n *= 2 :", n);
n++;    console.log("after n++    :", n);
let x = 5;
console.log("x++ gives", x++, "then x is", x);
console.log("++x gives", ++x);
console.log("7 > 3:", 7 > 3, "| 7 <= 3:", 7 <= 3,
            "| 7 !== 3:", 7 !== 3);
const age = 20, hasId = true;
console.log("can vote:", age >= 18 && hasId);
console.log("weekend or holiday:", false || true);
console.log("not true:", !true);
