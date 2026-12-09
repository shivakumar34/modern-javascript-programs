// create.js: building page content from data
const { JSDOM } = require("jsdom");
const { document } = new JSDOM(`<table id="t"><tbody></tbody></table>
  <div id="msg"></div>`).window;
const students = [
  { roll: 1, name: "Asha", cgpa: 8.7 },
  { roll: 2, name: "Ravi", cgpa: 9.1 },
  { roll: 3, name: "Meena", cgpa: 6.8 },
];
const tbody = document.querySelector("#t tbody");
for (const s of students) {
  const tr = document.createElement("tr");
  for (const v of [s.roll, s.name, s.cgpa]) {
    const td = document.createElement("td");
    td.textContent = v;                       // safe: text, not HTML
    tr.append(td);
  }
  if (s.cgpa < 7) tr.classList.add("low");
  tbody.append(tr);
}
console.log("rows:", tbody.children.length);
console.log(tbody.lastElementChild.outerHTML);
tbody.firstElementChild.remove();
console.log("after remove:", tbody.children.length, "rows");
const input = "<img src=x onerror=alert('hacked')>";
const msg = document.getElementById("msg");
msg.textContent = input;                      // shown as plain text
console.log("textContent:", msg.innerHTML);
msg.innerHTML = input;                        // parsed as HTML!
console.log("innerHTML  :", msg.innerHTML);
