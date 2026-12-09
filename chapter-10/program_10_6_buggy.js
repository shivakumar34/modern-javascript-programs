// buggy.js: a worked example, finding and fixing three bugs
const orders = [{ id: 1, qty: "2", price: 150 },
                { id: 2, qty: 1, price: 400 },
                { id: 3, price: 90 }];
function totalBuggy(list) {
  let sum = 0;
  for (let i = 0; i <= list.length; i++) {        // bug 1: <=
    sum += list[i]?.qty * list[i]?.price;          // bugs 2 and 3
  }
  return sum;
}
console.log("buggy total:", totalBuggy(orders));
console.table(orders.map((o) => ({ id: o.id, qty: o.qty,
  type: typeof o.qty, line: o.qty * o.price })));
function totalFixed(list) {
  let sum = 0;
  for (const o of list) {                          // no index errors
    const qty = Number(o.qty ?? 0);                // convert, default
    if (!Number.isFinite(qty)) {
      throw new TypeError(`bad qty in order ${o.id}`);
    }
    sum += qty * o.price;
  }
  return sum;
}
console.log("fixed total:", totalFixed(orders));
