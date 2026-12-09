// custom_iterable.js: making your own object iterable
class Range {
  constructor(start, end, step = 1) {
    this.start = start; this.end = end; this.step = step;
  }
  [Symbol.iterator]() {
    let current = this.start;
    const { end, step } = this;
    return {
      next() {
        if (current <= end) {
          const value = current;
          current += step;
          return { value, done: false };
        }
        return { value: undefined, done: true };
      },
    };
  }
}
const r = new Range(1, 10, 3);
for (const n of r) console.log("n =", n);
console.log("spread:", [...r]);
console.log("Array.from:", Array.from(new Range(1, 3)));
console.log("max:", Math.max(...new Range(5, 50, 15)));
const [a, b] = new Range(100, 200, 50);
console.log("destructured:", a, b);
console.log("iterate twice:", [...r].length, [...r].length);
