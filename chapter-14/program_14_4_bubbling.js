// bubbling.js: propagation, delegation and default actions
const { JSDOM } = require("jsdom");
const { window } = new JSDOM(`
  <div id="outer"><ul id="list">
    <li data-id="1">Task 1 <button class="del">x</button></li>
    <li data-id="2">Task 2 <button class="del">x</button></li>
  </ul></div>
  <a id="link" href="https://example.com">external</a>`);
const { document } = window;
const log = (name) => (e) =>
  console.log(`${name} heard a click on ${e.target.tagName}`);
const outer = document.getElementById("outer");
const list = document.getElementById("list");
const onDiv = log("div"), onUl = log("ul");
outer.addEventListener("click", onDiv);
list.addEventListener("click", onUl);
document.querySelector("button").click();          // bubbles upward
outer.removeEventListener("click", onDiv);
list.removeEventListener("click", onUl);
list.addEventListener("click", (e) => {            // one listener
  const btn = e.target.closest(".del");
  if (!btn) return;
  const li = btn.closest("li");
  console.log("delegation: deleting task", li.dataset.id);
  li.remove();
});
document.querySelectorAll(".del")[1].click();
console.log("tasks left:", list.children.length);
const li = document.createElement("li");           // added later...
li.dataset.id = "3";
li.innerHTML = 'Task 3 <button class="del">x</button>';
list.append(li);
li.querySelector(".del").click();                  // ...still handled
console.log("tasks left:", list.children.length);
const a = document.getElementById("link");
a.addEventListener("click", (e) => {
  e.preventDefault();                               // do not navigate
  console.log("link click cancelled:", e.defaultPrevented);
});
a.click();
