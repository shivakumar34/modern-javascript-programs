// numbers.js: Math, rounding, random numbers and formatting
console.log("round/floor/ceil/trunc of 4.6:", Math.round(4.6),
            Math.floor(4.6), Math.ceil(4.6), Math.trunc(4.6));
console.log("of -4.6:", Math.round(-4.6), Math.floor(-4.6),
            Math.ceil(-4.6), Math.trunc(-4.6));
console.log("abs, sqrt, cbrt, hypot:", Math.abs(-7), Math.sqrt(144),
            Math.cbrt(27), Math.hypot(3, 4));
console.log("min/max:", Math.min(4, 9, 2), Math.max(...[4, 9, 2]));
console.log("PI to 4 places:", Math.PI.toFixed(4));
const roundTo = (x, d) => Math.round(x * 10 ** d) / 10 ** d;
console.log("roundTo(2.345, 2):", roundTo(2.345, 2),
            "| roundTo(1.005, 2):", roundTo(1.005, 2),
            "| (1.005).toFixed(2):", (1.005).toFixed(2));
const randInt = (lo, hi) =>
  lo + Math.floor(Math.random() * (hi - lo + 1));
const rolls = Array.from({ length: 6000 }, () => randInt(1, 6));
const inRange = rolls.every((r) => r >= 1 && r <= 6);
console.log("6000 dice rolls all between 1 and 6?", inRange);
console.log("isInteger(5.0):", Number.isInteger(5.0),
            "| isFinite('5'):", Number.isFinite("5"));
const inr = new Intl.NumberFormat("en-IN",
  { style: "currency", currency: "INR" });
console.log(inr.format(1234567.891));
console.log((9876543.21).toLocaleString("en-IN"), "|",
            (9876543.21).toLocaleString("en-US"));
console.log(new Intl.NumberFormat("en-IN",
  { style: "percent", maximumFractionDigits: 1 }).format(0.4567));
