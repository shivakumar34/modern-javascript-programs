// run_todo.js: using the to-do app in a simulated browser
const { JSDOM } = require("jsdom");
const fs = require("node:fs");
const html = fs.readFileSync("todo.html", "utf8")
  .replace('<script src="todo-app.js"></script>', "");
const app = fs.readFileSync("todo-app.js", "utf8");
function openPage(saved = {}) {
  const dom = new JSDOM(html, { url: "http://localhost/",
                                runScripts: "outside-only" });
  for (const [k, v] of Object.entries(saved)) {
    dom.window.localStorage.setItem(k, v);
  }
  dom.window.eval(app);
  return dom.window;
}
function show(w, label) {
  const items = [...w.document.querySelectorAll("#list li")]
    .map((li) => (li.className === "done" ? "[x] " : "[ ] ") +
                 li.querySelector("span").textContent);
  const summary = w.document.querySelector("#summary").textContent;
  console.log(`${label} (${summary})`);
  console.log("   ", items.join(" | ") || "(empty)");
}
let w = openPage();
show(w, "new page:");
for (const t of ["Finish JS lab", "Submit record", "<b>Revise</b>"]) {
  w.document.querySelector("#new-task").value = t;
  w.document.querySelector("#add-form").requestSubmit();
}
show(w, "after adding 3:");
w.document.querySelector("#list li span").click();        // toggle
show(w, "first done:");
w.document.querySelector("[data-filter=open]").click();
show(w, "filter open:");
w.document.querySelector("[data-filter=all]").click();
w.document.querySelectorAll(".delete")[1].click();
show(w, "deleted second:");
const saved = { "todos-v1": w.localStorage.getItem("todos-v1") };
w = openPage(saved);                                       // reload
show(w, "after reload:");
