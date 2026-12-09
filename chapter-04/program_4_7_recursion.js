// recursion.js: functions that call themselves
function factorial(n) {
  if (n <= 1) return 1;                  // base case
  return n * factorial(n - 1);           // recursive case
}
console.log("5! =", factorial(5));
function sumNested(list) {               // sum numbers at any depth
  let s = 0;
  for (const item of list) {
    s += Array.isArray(item) ? sumNested(item) : item;
  }
  return s;
}
console.log("sum:", sumNested([1, [2, 3], [4, [5, [6]]]]));
const memo = new Map();
function fib(n) {                        // with memoisation
  if (n < 2) return n;
  if (memo.has(n)) return memo.get(n);
  const r = fib(n - 1) + fib(n - 2);
  memo.set(n, r);
  return r;
}
console.log("fib(50) =", fib(50));
let calls = 0;
function slowFib(n) {
  calls++;
  return n < 2 ? n : slowFib(n - 1) + slowFib(n - 2);
}
slowFib(25);
console.log("calls without memo for fib(25):", calls);
