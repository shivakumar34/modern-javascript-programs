// transform.js: forEach, map, filter, reduce, find, some and every
const prices = [499, 1299, 89, 2499, 349];
prices.forEach((p, i) => console.log(`item ${i + 1}: Rs ${p}`));
const withGst = prices.map((p) => Math.round(p * 1.18));
console.log("with GST:", withGst);
const affordable = prices.filter((p) => p < 500);
console.log("under 500:", affordable);
const total = prices.reduce((sum, p) => sum + p, 0);
console.log("total:", total);
const max = prices.reduce((m, p) => (p > m ? p : m));
console.log("max:", max);
console.log("first above 1000:", prices.find((p) => p > 1000),
            "at index", prices.findIndex((p) => p > 1000));
console.log("any free?", prices.some((p) => p === 0),
            "| all positive?", prices.every((p) => p > 0));
const words = ["apple", "bat", "apple", "cat", "bat", "apple"];
const freq = words.reduce((acc, w) => {
  acc[w] = (acc[w] ?? 0) + 1;
  return acc;
}, {});
console.log("frequencies:", freq);
