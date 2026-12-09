// callbacks.js: asynchronous steps with callbacks, and "callback hell"
const db = {
  users: { 7: { name: "Asha" } },
  orders: { 7: [101, 102] },
  items: { 101: "Earbuds", 102: "Power bank" },
};
function getUser(id, cb) {
  setTimeout(() => {
    const u = db.users[id];
    u ? cb(null, u) : cb(new Error(`no user ${id}`));   // error first
  }, 50);
}
function getOrders(id, cb) {
  setTimeout(() => cb(null, db.orders[id]), 50);
}
function getItem(no, cb) {
  setTimeout(() => cb(null, db.items[no]), 50);
}
getUser(7, (err, user) => {
  if (err) return console.log("error:", err.message);
  getOrders(7, (err, orders) => {
    if (err) return console.log("error:", err.message);
    getItem(orders[0], (err, item) => {
      if (err) return console.log("error:", err.message);
      console.log(`${user.name}'s first order: ${item}`);
    });
  });
});
getUser(9, (err, user) => {
  if (err) return console.log("error:", err.message);
  console.log(user.name);
});
