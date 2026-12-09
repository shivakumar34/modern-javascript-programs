// console_tools.js: more than console.log for debugging
const students = [
  { name: "Asha", branch: "IT", cgpa: 8.7 },
  { name: "Ravi", branch: "CSE", cgpa: 9.1 },
  { name: "Meena", branch: "ECE", cgpa: 7.9 },
];
console.table(students);
console.group("Branch report");
console.log("IT: 1 student");
console.log("CSE: 1 student");
console.groupEnd();
console.warn("Warning: 1 student below 8.0");
console.assert(students.length === 3, "expected three students");
console.assert(students.length === 4, "expected four students");
const counts = {};
for (const s of [...students, students[0]]) {
  counts[s.name] = (counts[s.name] ?? 0) + 1;
}
console.dir(counts);
console.log("%s scored %d%%", "Asha", 87);
