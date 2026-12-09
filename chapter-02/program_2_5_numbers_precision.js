// numbers_precision.js: floating-point surprises and BigInt
console.log("0.1 + 0.2 =", 0.1 + 0.2);
console.log("equal to 0.3?", 0.1 + 0.2 === 0.3);
const diff = Math.abs(0.1 + 0.2 - 0.3);
console.log("close enough?", diff < Number.EPSILON);
console.log("rounded:", (0.1 + 0.2).toFixed(2));
const priceInPaise = 1999 + 2999;          // work in whole paise
console.log("total Rs", (priceInPaise / 100).toFixed(2));
console.log("1 / 0 =", 1 / 0, "| -1 / 0 =", -1 / 0);
console.log("max safe integer:", Number.MAX_SAFE_INTEGER);
console.log("2 ** 53 + 1 =", 2 ** 53 + 1, "(wrong!)");
console.log("2n ** 53n + 1n =", 2n ** 53n + 1n);
let fact = 1n;
for (let i = 1n; i <= 25n; i++) fact *= i;
console.log("25! =", fact);
