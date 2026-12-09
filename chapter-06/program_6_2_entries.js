// entries.js: looping over and transforming objects
const stock = { pens: 120, notebooks: 45, files: 8, markers: 0 };
console.log("keys  :", Object.keys(stock));
console.log("values:", Object.values(stock));
for (const [item, qty] of Object.entries(stock)) {
  const status = qty === 0 ? "OUT" : qty < 10 ? "LOW" : "ok";
  const q = String(qty).padStart(4);
  console.log(`${item.padEnd(10)}${q}  ${status}`);
}
const total = Object.values(stock).reduce((s, q) => s + q, 0);
console.log("total items:", total);
const doubled = Object.fromEntries(
  Object.entries(stock).map(([k, v]) => [k, v * 2]));
console.log("doubled:", doubled);
const inStock = Object.fromEntries(
  Object.entries(stock).filter(([, v]) => v > 0));
console.log("in stock:", inStock);
