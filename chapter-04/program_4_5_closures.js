// closures.js: functions that remember their surroundings
function makeCounter() {
  let count = 0;                         // private to this counter
  return {
    increment: () => ++count,
    reset: () => { count = 0; },
    value: () => count,
  };
}
const a = makeCounter(), b = makeCounter();
a.increment(); a.increment(); b.increment();
console.log("a =", a.value(), "| b =", b.value());
console.log("count is not reachable:", typeof count);
function makeAccount(owner, balance) {
  return {
    deposit(amount) {
      if (amount <= 0) return "invalid amount";
      balance += amount;
      return `${owner}: balance Rs ${balance}`;
    },
  };
}
const acc = makeAccount("Ravi", 1000);
console.log(acc.deposit(500));
console.log(acc.deposit(-50));
const withVar = [], withLet = [];
for (var i = 0; i < 3; i++) withVar.push(() => i);
for (let j = 0; j < 3; j++) withLet.push(() => j);
console.log("var:", withVar.map((f) => f()));
console.log("let:", withLet.map((f) => f()));
