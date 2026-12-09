// fetch_render.js: loading, error and success states in the UI
const { JSDOM } = require("jsdom");
const { startServer } = require("./api_server.js");
const { window } = new JSDOM(`<button id="load">Load</button>
  <p id="status"></p><ul id="out"></ul>`);
const { document } = window;
async function loadStudents(url) {
  const status = document.getElementById("status");
  const out = document.getElementById("out");
  const btn = document.getElementById("load");
  btn.disabled = true;                        // no double clicks
  status.textContent = "Loading...";
  out.replaceChildren();
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`server said ${res.status}`);
    const data = await res.json();
    out.replaceChildren(...data.map((s) => {
      const li = document.createElement("li");
      li.textContent = `${s.name} (${s.branch}) ${s.cgpa}`;
      return li;
    }));
    status.textContent = `${data.length} students loaded`;
  } catch (e) {
    status.textContent = `Could not load: ${e.message}`;
  } finally {
    btn.disabled = false;
  }
}
(async () => {
  const server = await startServer();
  const p = loadStudents("http://localhost:4000/api/students");
  console.log("while waiting:", document.getElementById("status")
    .textContent, "| button disabled:",
    document.getElementById("load").disabled);
  await p;
  console.log("after:", document.getElementById("status").textContent);
  console.log(document.getElementById("out").innerHTML);
  await loadStudents("http://localhost:4000/api/nothing");
  console.log("error case:",
              document.getElementById("status").textContent);
  server.close();
})();
