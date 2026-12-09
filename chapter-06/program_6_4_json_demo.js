// json_demo.js: converting objects to and from JSON
const order = {
  id: 1042,
  customer: "Asha",
  items: [{ sku: "TEA", qty: 2, price: 260 }],
  paid: true,
  createdAt: new Date("2026-01-15T10:30:00Z"),
  notes: undefined,                           // dropped by JSON
  total() { return 520; },                    // dropped by JSON
};
const text = JSON.stringify(order);
console.log(text);
console.log(JSON.stringify({ a: 1, b: [1, 2] }, null, 2));
const back = JSON.parse(text);
console.log(typeof back.createdAt, back.items[0].sku);
const revived = JSON.parse(text, (k, v) =>
  k === "createdAt" ? new Date(v) : v);
console.log(revived.createdAt instanceof Date,
            revived.createdAt.getUTCFullYear());
try {
  JSON.parse("{name: 'Asha'}");               // not valid JSON
} catch (e) {
  console.log("invalid JSON:", e.name);
}
