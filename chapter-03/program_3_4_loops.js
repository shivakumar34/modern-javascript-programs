// loops.js: for, while and do...while
for (let i = 1; i <= 5; i++) {
  console.log(`7 x ${i} = ${7 * i}`);
}
let balance = 10000, years = 0;
while (balance < 20000) {          // how long to double at 8%?
  balance *= 1.08;
  years++;
}
console.log(`doubled in ${years} years: Rs ${balance.toFixed(0)}`);
let n = 1234, digits = 0;
do {                               // runs at least once
  digits++;
  n = Math.floor(n / 10);
} while (n > 0);
console.log("1234 has", digits, "digits");
