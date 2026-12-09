// use_index.mjs: importing everything through the entry point
import { report, grade, VERSION } from "./index.mjs";
console.log(`marks library v${VERSION}`);
console.log(report("Kiran", [88, 92, 95]));
console.log("grade for 72:", grade(72));
