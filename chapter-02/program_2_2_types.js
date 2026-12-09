// types.js: the primitive types and typeof
const values = [42, 3.75, "hello", true, undefined, null,
                10n, Symbol("id"), { a: 1 }, [1, 2], function () {}];
for (const v of values) {
  const shown = typeof v === "symbol" ? v.toString() : String(v);
  console.log(shown.padEnd(22), typeof v);
}
console.log("Array.isArray([1, 2]):", Array.isArray([1, 2]));
console.log("null === null:", null === null);
