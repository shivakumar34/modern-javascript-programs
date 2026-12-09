// marks_analysis.js: a worked example, analysing a class's marks
const names = ["Asha", "Ravi", "Kiran", "Meena", "John", "Divya"];
const marks = [[78, 85, 91], [65, 38, 72], [88, 92, 95],
               [45, 52, 41], [81, 79, 86], [72, 66, 35]];
const subjects = ["DBMS", "OS", "CN"];
const totals = marks.map((row) => row.reduce((a, b) => a + b, 0));
const ranked = names.map((n, i) => ({ n, total: totals[i] }))
  .toSorted((a, b) => b.total - a.total);
const order = ranked.map((r, i) => `${i + 1}.${r.n}`);
console.log("ranks:", order.join(" "));
subjects.forEach((s, j) => {
  const col = marks.map((row) => row[j]);
  const avg = col.reduce((a, b) => a + b, 0) / col.length;
  const fails = names.filter((_, i) => col[i] < 40);
  const max = Math.max(...col);
  console.log(`${s.padEnd(5)} avg ${avg.toFixed(1)}  max ${max}` +
              `  fails: ${fails.join(", ") || "none"}`);
});
const allPass = names.filter((_, i) => marks[i].every((m) => m >= 40));
console.log("passed all subjects:", allPass.join(", "));
const bands = { "75+": 0, "60-74": 0, "<60": 0 };
for (const t of totals) {
  const avg = t / 3;
  bands[avg >= 75 ? "75+" : avg >= 60 ? "60-74" : "<60"]++;
}
console.log("bands:", bands);
