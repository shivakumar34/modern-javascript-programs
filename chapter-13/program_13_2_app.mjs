// app.mjs: importing from a module
import report, { grade, average, PASS_MARK as PASS }
  from "./grades.mjs";
import * as G from "./grades.mjs";
console.log(report("Asha", [78, 91, 85]));
console.log(grade(64), average([10, 20]), "pass mark", PASS);
console.log("namespace keys:", Object.keys(G).sort().join(", "));
const { grade: g2 } = await import("./grades.mjs");   // dynamic import
console.log("dynamic import works:", g2(95));
console.log("top-level await in a module:",
            await new Promise((r) => setTimeout(() => r("done"), 50)));
console.log("this is undefined at module level:", this === undefined);
