// error_types.js: the built-in kinds of error
const attempts = [
  () => undefinedVariable + 1,              // ReferenceError
  () => null.length,                        // TypeError
  () => (42)(),                             // TypeError
  () => JSON.parse("{bad json}"),           // SyntaxError
  () => new Array(-1),                      // RangeError
  () => (1.5).toFixed(200),                 // RangeError
  () => decodeURIComponent("%"),            // URIError
];
for (const f of attempts) {
  try {
    f();
  } catch (e) {
    console.log(`${e.name.padEnd(15)}${e.message}`);
  }
}
