// select.js: finding elements and reading or changing their content
const { JSDOM } = require("jsdom");
const { document } = new JSDOM(`
  <h1 id="title">CBIT Library</h1>
  <ul id="books">
    <li class="book" data-id="11" data-copies="3">Clean Code</li>
    <li class="book new" data-id="12" data-copies="0">JS Basics</li>
    <li class="book" data-id="13" data-copies="5">Web APIs</li>
  </ul>
  <a id="more" href="/catalogue">More books</a>`).window;
const title = document.getElementById("title");
console.log("title text:", title.textContent);
const first = document.querySelector(".book");          // first match
console.log("first book:", first.textContent);
const all = document.querySelectorAll("#books .book");  // all matches
console.log("count:", all.length, "| titles:",
            [...all].map((li) => li.textContent).join(" / "));
const newOne = document.querySelector("li.new");
console.log("dataset:", newOne.dataset.id, newOne.dataset.copies);
const out = [...all].filter((li) => li.dataset.copies === "0");
out.forEach((li) => li.classList.add("unavailable"));
console.log("classes:", newOne.className);
const link = document.querySelector("#more");
link.setAttribute("href", "/catalogue?page=2");
console.log("href:", link.getAttribute("href"));
title.textContent = "CBIT Central Library";
console.log("parent of a book:", first.parentElement.id,
            "| next sibling:", first.nextElementSibling.textContent);
console.log(title.outerHTML);
