// tree.js: generators make iterables easy, with yield* for recursion
class Range {
  constructor(start, end) { this.start = start; this.end = end; }
  *[Symbol.iterator]() {                 // a generator method
    for (let i = this.start; i <= this.end; i++) yield i;
  }
}
console.log([...new Range(3, 7)]);
const folder = {
  name: "project",
  children: [
    { name: "index.html" },
    { name: "src", children: [{ name: "app.js" },
      { name: "lib", children: [{ name: "util.js" }] }] },
    { name: "README.md" },
  ],
};
function* walk(node, depth = 0) {
  yield "  ".repeat(depth) + node.name;
  for (const child of node.children ?? []) {
    yield* walk(child, depth + 1);       // delegate to the sub-tree
  }
}
for (const line of walk(folder)) console.log(line);
const files = [...walk(folder)].filter((n) => n.includes("."));
console.log("files:", files.map((f) => f.trim()));
