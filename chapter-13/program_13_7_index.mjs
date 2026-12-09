// index.mjs: one entry point that re-exports a package's modules
export { grade, average, PASS_MARK } from "./grades.mjs";
export { default as report } from "./grades.mjs";
export const VERSION = "1.0.0";
