// sorting.js: sorting numbers, strings and objects correctly
const n = [25, 100, 3, 42, 7];
console.log("default sort :", [...n].sort());          // as strings!
console.log("numeric sort :", [...n].sort((a, b) => a - b));
console.log("descending   :", n.toSorted((a, b) => b - a));
console.log("original kept:", n);
const names = ["ravi", "Asha", "chitra", "Bhanu", "anil"];
console.log("default:", [...names].sort());
console.log("locale :", [...names].sort((a, b) =>
  a.localeCompare(b, "en", { sensitivity: "base" })));
const students = [
  { name: "Asha", branch: "IT", cgpa: 8.7 },
  { name: "Ravi", branch: "CSE", cgpa: 9.1 },
  { name: "Kiran", branch: "IT", cgpa: 9.1 },
  { name: "Meena", branch: "CSE", cgpa: 8.2 },
];
students.sort((a, b) =>
  b.cgpa - a.cgpa || a.name.localeCompare(b.name));
for (const s of students) console.log(s.cgpa, s.name, s.branch);
console.log("reversed:", [1, 2, 3].reverse());
