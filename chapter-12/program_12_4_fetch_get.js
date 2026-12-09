// fetch_get.js: reading data from a REST API with fetch
const { startServer } = require("./api_server.js");
const BASE = "http://localhost:4000/api";
async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) {                    // 404, 500 ... do not throw
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  return res.json();                         // also returns a promise
}
(async () => {
  const server = await startServer();
  const res = await fetch(`${BASE}/students`);
  console.log("status:", res.status, res.ok,
              "| type:", res.headers.get("content-type"));
  const all = await res.json();
  console.log("students:", all.map((s) => s.name));
  const it = await getJSON(`${BASE}/students?branch=IT`);
  console.log("IT only:", it);
  try {
    await getJSON(`${BASE}/students/99`);
  } catch (e) {
    console.log("error:", e.message);
  }
  try {
    await fetch("http://localhost:4999/api");   // nothing listening
  } catch (e) {
    console.log("network error:", e.name, e.message);
  }
  server.close();
})();
