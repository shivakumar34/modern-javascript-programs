// tokens.js: a worked example, a tokenizer written as a generator
function* tokenize(expr) {
  const re = /\s*(?:(\d+\.?\d*)|([+\-*/()]))/y;     // sticky regex
  let m, pos = 0;
  while ((m = re.exec(expr)) !== null) {
    pos = re.lastIndex;                           // end of this token
    if (m[1]) yield { type: "number", value: Number(m[1]) };
    else yield { type: "op", value: m[2] };
  }
  if (pos < expr.trimEnd().length) {
    const bad = expr.slice(pos).trim()[0];
    throw new SyntaxError(`unexpected "${bad}" after position ${pos}`);
  }
}
for (const t of tokenize("12 + 3.5*(4 - 1)")) {
  console.log(t.type.padEnd(7), t.value);
}
const numbers = [...tokenize("7 * 6 / 2")].filter((t) => t.type ===
  "number").map((t) => t.value);
console.log("numbers only:", numbers);
try {
  [...tokenize("2 + x")];
} catch (e) {
  console.log(e.name + ":", e.message);
}
