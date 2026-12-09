// run_page.js: load page.html in a simulated browser (jsdom)
const { JSDOM } = require("jsdom");
const fs = require("fs");
const html = fs.readFileSync("page.html", "utf8");
const dom = new JSDOM(html, { runScripts: "dangerously" });
const doc = dom.window.document;
console.log("Title:", doc.title);
const btn = doc.getElementById("btn");
btn.click();                 // simulate the user clicking twice
btn.click();
console.log("Message:", doc.getElementById("msg").textContent);
