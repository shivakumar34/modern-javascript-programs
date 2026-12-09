// params.js: rest parameters, spread arguments and option objects
function total(...amounts) {            // any number of arguments
  let sum = 0;
  for (const a of amounts) sum += a;
  return sum;
}
console.log("total(10, 20, 30) =", total(10, 20, 30));
console.log("total() =", total());
const bill = [250, 120, 899];
console.log("total(...bill) =", total(...bill));   // spread an array
function makeLabel(text,
                   { size = 12, bold = false, color = "black" } = {}) {
  return `[${text}] size=${size} bold=${bold} color=${color}`;
}
console.log(makeLabel("Title", { size: 20, bold: true }));
console.log(makeLabel("Note", { color: "blue" }));
console.log(makeLabel("Plain"));
