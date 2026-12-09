// try_catch.js: try, catch, finally and rethrowing
function parseMarks(text) {
  const data = JSON.parse(text);            // may throw SyntaxError
  if (!Array.isArray(data.marks)) {
    throw new TypeError("marks must be an array");
  }
  return data.marks;
}
for (const input of ['{"marks": [78, 91]}', '{"marks": 78}', "{oops"]) {
  try {
    const m = parseMarks(input);
    console.log("ok:", m);
  } catch (err) {
    console.log("failed:", err.name, "-", err.message);
  } finally {
    console.log("  (finished checking one input)");
  }
}
function withCleanup() {
  try {
    return "returned from try";
  } finally {
    console.log("finally runs even after return");
  }
}
console.log(withCleanup());
function loadConfig() {
  try {
    return JSON.parse("{");
  } catch (err) {
    throw new Error("config file is corrupt", { cause: err });
  }
}
try {
  loadConfig();
} catch (e) {
  console.log(e.message, "| caused by:", e.cause.name);
}
