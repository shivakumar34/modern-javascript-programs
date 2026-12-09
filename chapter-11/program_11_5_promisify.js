// promisify.js: from callbacks to promises
const fs = require("node:fs");
const util = require("node:util");
fs.writeFileSync("notes.txt", "Promises make async code readable.\n");
fs.readFile("notes.txt", "utf8", (err, text) => {       // callback API
  console.log("callback  :", err ? err.message : text.trim());
});
const readFileP = util.promisify(fs.readFile);          // wrap it
readFileP("notes.txt", "utf8")
  .then((t) => console.log("promisify :", t.trim().length, "chars"));
fs.promises.readFile("missing.txt", "utf8")              // built-in
  .then((t) => console.log(t))
  .catch((e) => console.log("fs.promises:", e.code));
const delay = (ms, value) =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));
delay(150, "done waiting").then((v) => console.log("delay     :", v));
