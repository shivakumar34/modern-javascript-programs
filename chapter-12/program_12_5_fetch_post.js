// fetch_post.js: sending JSON data with POST
const { startServer } = require("./api_server.js");
const BASE = "http://localhost:4000/api/students";
async function addStudent(student) {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}
(async () => {
  const server = await startServer();
  const created = await addStudent({ name: "Kiran", branch: "IT",
                                     cgpa: 9.3 });
  console.log("created (201):", created);
  const list = await (await fetch(BASE)).json();
  console.log("now", list.length, "students:",
              list.map((s) => `${s.id}:${s.name}`).join(" "));
  server.close();
})();
