// styles.js: changing appearance with classes, styles and variables
const { JSDOM } = require("jsdom");
const { window } = new JSDOM(`<style>
  :root { --accent: navy; }
  .card { color: var(--accent); }
  .card.highlight { font-weight: bold; }
  .hidden { display: none; }
</style>
<div class="card" id="c">Results</div>
<p id="note">Details</p>`, { pretendToBeVisual: true });
const { document } = window;
const card = document.getElementById("c");
card.classList.add("highlight");                     // preferred way
console.log("classes:", card.className,
            "| bold?", window.getComputedStyle(card).fontWeight);
card.style.border = "2px solid teal";                // inline style
card.style.marginTop = "8px";                        // camelCase names
console.log("inline style:", card.getAttribute("style"));
document.documentElement.style.setProperty("--accent", "crimson");
console.log("CSS variable now:", document.documentElement.style
  .getPropertyValue("--accent"));
const note = document.getElementById("note");
note.classList.toggle("hidden");
console.log("note hidden?", window.getComputedStyle(note).display);
let frames = 0, width = 0;
function grow() {                                    // animation loop
  width += 25;
  card.style.width = `${width}px`;
  if (++frames < 4) window.requestAnimationFrame(grow);
  else console.log(`after ${frames} frames width is`, card.style.width);
}
window.requestAnimationFrame(grow);
