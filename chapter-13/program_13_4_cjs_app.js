// cjs_app.js: using a CommonJS module and built-in Node modules
const { milesToKm, kmToMiles } = require("./units.js");
const path = require("node:path");
const os = require("node:os");
console.log("26.2 miles =", milesToKm(26.2).toFixed(2), "km");
console.log("100 km =", kmToMiles(100).toFixed(2), "miles");
console.log("path.join:", path.join("src", "lib", "util.js"));
console.log("extension:", path.extname("report.final.pdf"));
console.log("os.EOL is newline?", os.EOL === "\n");
