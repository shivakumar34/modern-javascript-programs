// events.js: listening for and responding to events
const { JSDOM } = require("jsdom");
const { window } = new JSDOM(`<button id="like">Like (0)</button>
  <input id="search"><p id="echo"></p>`);
const { document } = window;
let likes = 0;
const btn = document.getElementById("like");
btn.addEventListener("click", (event) => {
  likes++;
  event.target.textContent = `Like (${likes})`;
  console.log("clicked:", event.type, "| target:", event.target.id);
});
btn.click();
btn.click();
console.log("button now reads:", btn.textContent);
const search = document.getElementById("search");
search.addEventListener("input", (e) => {
  document.getElementById("echo").textContent =
    `Searching for "${e.target.value}"`;
});
search.value = "java";                      // simulate typing
search.dispatchEvent(new window.Event("input"));
console.log(document.getElementById("echo").textContent);
const once = () => console.log("this runs only once");
btn.addEventListener("click", once, { once: true });
btn.click(); btn.click();
console.log("likes:", likes);
