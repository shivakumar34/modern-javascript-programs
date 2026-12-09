// http_server.js: a web server with Node's built-in http module
const http = require("node:http");
const server = http.createServer((req, res) => {
  console.log(`  server got ${req.method} ${req.url}`);
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Welcome to CBIT IT</h1>");
  } else if (req.url === "/api/time") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ zone: "IST", ok: true }));
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
  }
});
server.listen(5000, async () => {
  console.log("listening on http://localhost:5000");
  for (const p of ["/", "/api/time", "/admin"]) {
    const r = await fetch("http://localhost:5000" + p);
    const type = r.headers.get("content-type");
    console.log(r.status, type, await r.text());
  }
  server.close();
});
