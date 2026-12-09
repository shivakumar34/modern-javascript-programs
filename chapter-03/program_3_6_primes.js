// primes.js: nested loops and a labelled break
const primes = [];
outer: for (let n = 2; primes.length < 10; n++) {
  for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) continue outer;   // not prime: try next n
  }
  primes.push(n);
}
console.log("first 10 primes:", primes.join(" "));
for (let row = 1; row <= 4; row++) {
  console.log(" ".repeat(4 - row) + "*".repeat(2 * row - 1));
}
