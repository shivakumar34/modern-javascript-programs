// pure.js: pure functions, side effects and composing functions
let total = 0;
function addImpure(x) {          // changes outside state: side effect
  total += x;
  return total;
}
const addPure = (sum, x) => sum + x;   // same input, same output
console.log(addImpure(5), addImpure(5), "| impure gives", total);
console.log(addPure(0, 5), addPure(0, 5), "| pure is predictable");
const trim = (s) => s.trim();
const lower = (s) => s.toLowerCase();
const dashes = (s) => s.replace(/\s+/g, "-");
const compose = (...fns) => (x) => fns.reduceRight((v, f) => f(v), x);
const pipe = (...fns) => (x) => fns.reduce((v, f) => f(v), x);
const slug = pipe(trim, lower, dashes);
console.log(slug("  Modern JavaScript For Students "));
console.log(compose(dashes, lower, trim)("  Pipe And Compose "));
const discount = (pct) => (price) => price * (1 - pct / 100);
const gst = (rate) => (price) => price * (1 + rate / 100);
const finalPrice = pipe(discount(10), gst(18), Math.round);
console.log("final price of 1000:", finalPrice(1000));
