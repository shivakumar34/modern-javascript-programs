// grades.mjs: a module that exports functions and a constant
export const PASS_MARK = 40;
export function grade(marks) {
  if (marks >= 90) return "O";
  if (marks >= 80) return "A+";
  if (marks >= 70) return "A";
  if (marks >= 60) return "B";
  if (marks >= PASS_MARK) return "C";
  return "F";
}
export const average = (xs) =>
  xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0;
function round1(x) { return Math.round(x * 10) / 10; }   // private
export default function report(name, marks) {
  const avg = average(marks);
  return `${name}: average ${round1(avg)}, grade ${grade(avg)}`;
}
