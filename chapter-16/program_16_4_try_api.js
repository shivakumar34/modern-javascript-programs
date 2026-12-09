// try_api.js: calling the Express API as a client would
const app = require("./express_api.js");
const BASE = "http://localhost:5050/api/students";
const send = async (method, url, body) => {
  const res = await fetch(url, { method,
    headers: { "Content-Type": "application/json" },
    body: body && JSON.stringify(body) });
  const text = await res.text();
  console.log(res.status, text || "(no body)");
};
const server = app.listen(5050, async () => {
  await send("GET", BASE);
  await send("GET", `${BASE}?branch=IT`);
  await send("GET", `${BASE}/9`);
  await send("POST", BASE, { name: "K", branch: "MBA", cgpa: 12 });
  await send("POST", BASE, { name: "Kiran", branch: "IT", cgpa: 9.3 });
  await send("DELETE", `${BASE}/1`);
  await send("GET", BASE);
  await send("GET", "http://localhost:5050/api/crash");
  server.close();
});
