// lazy.js: iterator helpers process items one at a time
function* naturals() { let n = 1; while (true) yield n++; }
const result = naturals()
  .filter((n) => n % 7 === 0)            // multiples of 7
  .map((n) => n * n)                     // squared
  .take(5)                               // only the first five
  .toArray();
console.log(result);
let produced = 0;
function* counted() { while (true) { produced++; yield produced; } }
const firstBig = counted().find((n) => n * n > 500);
console.log("first n with n*n > 500:", firstBig, "| values produced:",
            produced);
