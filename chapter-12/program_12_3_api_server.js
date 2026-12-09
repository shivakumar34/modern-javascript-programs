// api_server.js: a tiny local REST API used by this chapter's programs
const http = require("node:http");
function startServer(port = 4000) {
  const students = [
    { id: 1, name: "Asha", branch: "IT", cgpa: 8.7 },
    { id: 2, name: "Ravi", branch: "CSE", cgpa: 9.1 },
  ];
  let flaky = 0;
  const server = http.createServer((req, res) => {
    const send = (code, data, delay = 50) => setTimeout(() => {
      res.writeHead(code, { "Content-Type": "application/json" });
      res.end(JSON.stringify(data));
    }, delay);
    const url = new URL(req.url, `http://localhost:${port}`);
    const id = Number(url.pathname.split("/")[3]);
    if (req.method === "GET" && url.pathname === "/api/students") {
      const br = url.searchParams.get("branch");
      return send(200, br ? students.filter((s) => s.branch === br)
                          : students);
    }
    const one = url.pathname.startsWith("/api/students/");
    if (req.method === "GET" && one) {
      const s = students.find((x) => x.id === id);
      return s ? send(200, s) : send(404, { error: "not found" });
    }
    if (req.method === "POST" && url.pathname === "/api/students") {
      let body = "";
      req.on("data", (c) => (body += c));
      return req.on("end", () => {
        const s = { id: students.length + 1, ...JSON.parse(body) };
        students.push(s);
        send(201, s);
      });
    }
    if (url.pathname === "/api/slow") return send(200, { ok: 1 }, 2000);
    if (url.pathname === "/api/flaky") {
      flaky++;
      return flaky < 3 ? send(503, { error: "busy" })
                       : send(200, { ok: true, attempt: flaky });
    }
    send(404, { error: "no such route" });
  });
  return new Promise((resolve) => server.listen(port, () =>
    resolve(server)));
}
module.exports = { startServer };
