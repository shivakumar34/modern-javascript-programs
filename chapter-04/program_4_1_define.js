// define.js: three ways to write a function
function area(length, width) {           // declaration
  return length * width;
}
const perimeter = function (length, width) {   // expression
  return 2 * (length + width);
};
const square = (x) => x * x;            // arrow, one expression
const describe = (l, w) => {            // arrow with a block body
  const a = area(l, w);
  return `${l} x ${w} room: area ${a}, perimeter ${perimeter(l, w)}`;
};
console.log(describe(12, 10));
console.log("square(9) =", square(9));
function greet(name = "student", greeting = "Hello") {   // defaults
  return `${greeting}, ${name}!`;
}
console.log(greet("Asha"), "|", greet(), "|", greet("Ravi", "Hi"));
function noReturn() {}
console.log("a function without return gives:", noReturn());
console.log("area(5) =", area(5), "(width is undefined)");
