// iterables.js: the iteration protocol behind for...of
const marks = [78, 85];
const it = marks[Symbol.iterator]();   // ask for an iterator
console.log(it.next());
console.log(it.next());
console.log(it.next());                  // done
for (const ch of "Hi!") console.log("char", ch);
const m = new Map([["a", 1], ["b", 2]]);
for (const [k, v] of m) console.log("map", k, v);
for (const x of new Set([3, 3, 4])) console.log("set", x);
console.log("spread a string:", [..."IT"], "| a Map:", [...m]);
const [first, ...rest] = new Set(["x", "y", "z"]);
console.log("destructure a Set:", first, rest);
const plain = { a: 1 };
try {
  for (const v of plain) console.log(v);
} catch (e) {
  console.log("plain object:", e.message);
}
