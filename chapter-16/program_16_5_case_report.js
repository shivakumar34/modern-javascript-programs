// case_report.js: Case study 1, a command-line result report from CSV
const fs = require("node:fs/promises");
const parse = (text) => {
  const [header, ...lines] = text.trim().split("\n");
  const cols = header.split(",");
  return lines.map((line) => Object.fromEntries(line.split(",")
    .map((v, i) => [cols[i], i > 2 ? Number(v) : v])));
};
const SUBJECTS = ["dbms", "os", "cn", "ai"];
async function main() {
  const rows = parse(await fs.readFile("marks.csv", "utf8"));
  const results = rows.map((r) => {
    const marks = SUBJECTS.map((s) => r[s]);
    const total = marks.reduce((a, b) => a + b, 0);
    const failed = SUBJECTS.filter((s) => r[s] < 40);
    return { ...r, total, pct: total / SUBJECTS.length, failed };
  }).sort((a, b) => b.total - a.total);
  console.log("Rank Name    Branch Total   %    Result");
  results.forEach((r, i) => {
    const rank = String(i + 1).padStart(4);
    const total = String(r.total).padStart(5);
    const result = r.failed.length ? `FAIL (${r.failed.join(", ")})`
                                   : "PASS";
    console.log(`${rank} ${r.name.padEnd(7)} ${r.branch.padEnd(6)}` +
                `${total} ${r.pct.toFixed(1).padStart(5)}  ${result}`);
  });
  const toppers = SUBJECTS.map((s) => {
    const best = rows.reduce((a, b) => (b[s] > a[s] ? b : a));
    return `${s.toUpperCase()}: ${best.name} ${best[s]}`;
  });
  console.log("Subject toppers:", toppers.join(" | "));
  const byBranch = Object.groupBy(results, (r) => r.branch);
  for (const [b, list] of Object.entries(byBranch)) {
    const avg = list.reduce((s, r) => s + r.pct, 0) / list.length;
    console.log(`${b}: ${list.length} students,`,
                `average ${avg.toFixed(1)}%`);
  }
  await fs.writeFile("report.json", JSON.stringify(results, null, 1));
  console.log("saved report.json with", results.length, "records");
}
main().catch((e) => console.error("report failed:", e.message));
