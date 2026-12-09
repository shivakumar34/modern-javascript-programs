// nested.js: a worked example with nested objects and arrays
const order = {
  id: "ORD-2026-0042",
  customer: { name: "Asha", contact: { email: "asha@cbit.ac.in" } },
  items: [
    { sku: "BK-01", title: "Modern JavaScript", qty: 2, price: 450 },
    { sku: "PN-07", title: "Gel pen pack", qty: 3, price: 60 },
  ],
  coupon: { code: "STUDENT10", percent: 10 },
};
const { customer: { name, contact: { email } }, items } = order;
console.log(`${name} <${email}> ordered ${items.length} lines`);
const subtotal = items.reduce((s, { qty, price }) =>
  s + qty * price, 0);
const pct = order.coupon?.percent ?? 0;
const discount = Math.round((subtotal * pct) / 100);
console.log({ subtotal, discount, payable: subtotal - discount });
console.log("phone:", order.customer.contact.phone ?? "not given");
console.log("city:", order.customer.address?.city ?? "not given");
const updated = {
  ...order,
  items: order.items.map((it) =>
    it.sku === "PN-07" ? { ...it, qty: it.qty + 1 } : it),
};
console.log("original pens:", order.items[1].qty,
            "| updated pens:", updated.items[1].qty,
            "| books shared:", order.items[0] === updated.items[0]);
