// defensive.js: guard clauses and assertions
const assert = require("node:assert/strict");
function percentage(part, whole) {
  if (whole === 0) return null;              // guard clause
  if (part < 0 || part > whole) {
    throw new RangeError(`part ${part} is outside 0..${whole}`);
  }
  return Math.round((part / whole) * 1000) / 10;
}
assert.equal(percentage(45, 60), 75);
assert.equal(percentage(1, 3), 33.3);
assert.equal(percentage(5, 0), null);
assert.throws(() => percentage(70, 60), RangeError);
console.log("all checks passed");
try {
  assert.equal(percentage(2, 3), 66.6);       // wrong expectation
} catch (e) {
  console.log(e.name, "-", e.message.split("\n")[0]);
}
