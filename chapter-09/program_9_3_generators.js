// generators.js: functions that pause and resume with yield
function* countdown(n) {
  while (n > 0) {
    yield n;                             // pause here, hand out n
    n--;
  }
  return "lift-off";
}
const g = countdown(3);
for (let i = 0; i < 5; i++) console.log(g.next());
console.log("as array:", [...countdown(5)]);
function* idGenerator(prefix) {          // infinite but lazy
  let n = 1;
  while (true) yield `${prefix}-${String(n++).padStart(3, "0")}`;
}
const ids = idGenerator("IT");
console.log(ids.next().value, ids.next().value, ids.next().value);
function* fibonacci() {
  let [a, b] = [0, 1];
  while (true) { yield a; [a, b] = [b, a + b]; }
}
function* take(n, iterable) {
  for (const x of iterable) {
    if (n-- <= 0) return;
    yield x;
  }
}
console.log("first 10 Fibonacci:",
            [...take(10, fibonacci())].join(" "));
function* conversation() {
  const name = yield "What is your name?";
  const branch = yield `Hello ${name}, your branch?`;
  return `${name} studies ${branch}`;
}
const c = conversation();
console.log(c.next().value);
console.log(c.next("Asha").value);
console.log(c.next("IT").value);
