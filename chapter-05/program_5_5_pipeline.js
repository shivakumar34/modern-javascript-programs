// pipeline.js: chaining array methods on records
const students = [
  { name: "Asha", branch: "IT", marks: [78, 85, 91] },
  { name: "Ravi", branch: "CSE", marks: [65, 58, 72] },
  { name: "Kiran", branch: "IT", marks: [88, 92, 95] },
  { name: "Meena", branch: "ECE", marks: [45, 38, 52] },
  { name: "John", branch: "CSE", marks: [81, 79, 86] },
];
const avg = (xs) => xs.reduce((s, x) => s + x, 0) / xs.length;
const top = students
  .map((s) => ({ ...s, avg: avg(s.marks) }))
  .filter((s) => s.avg >= 60)
  .toSorted((a, b) => b.avg - a.avg)
  .slice(0, 3)
  .map((s) => `${s.name} (${s.branch}) ${s.avg.toFixed(1)}`);
console.log("top three:", top);
const byBranch = Object.groupBy(students, (s) => s.branch);
for (const [br, list] of Object.entries(byBranch)) {
  console.log(br, "->", list.map((s) => s.name).join(", "));
}
const failed = students.filter((s) => s.marks.some((m) => m < 40));
console.log("with any mark below 40:", failed.map((s) => s.name));
