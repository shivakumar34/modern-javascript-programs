// case_shortener.js: Case study 2, a URL shortener service
const express = require("express");
const crypto = require("node:crypto");
const app = express();
app.use(express.json());
const links = new Map();               // code -> { url, hits }
app.post("/shorten", (req, res) => {
  let url;
  try {
    url = new URL(req.body.url);                 // validates the URL
  } catch {
    return res.status(400).json({ error: "invalid URL" });
  }
  if (!["http:", "https:"].includes(url.protocol)) {
    return res.status(400).json({ error: "only http and https" });
  }
  const code = crypto.createHash("sha256").update(url.href)
    .digest("base64url").slice(0, 6);           // same URL, same code
  links.set(code, links.get(code) ?? { url: url.href, hits: 0 });
  res.status(201).json({ short: `http://localhost:6060/${code}` });
});
app.get("/:code", (req, res) => {
  const link = links.get(req.params.code);
  if (!link) return res.status(404).send("unknown link");
  link.hits++;
  res.redirect(302, link.url);
});
app.get("/stats/:code", (req, res) => {
  const link = links.get(req.params.code);
  link ? res.json(link) : res.status(404).json({ error: "unknown" });
});
const server = app.listen(6060, async () => {
  const post = (url) => fetch("http://localhost:6060/shorten", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }) }).then((r) => r.json());
  const { short } = await post("https://www.cbit.ac.in/departments/it");
  console.log("short link:", short);
  console.log("again     :", (await post("https://www.cbit.ac.in/" +
                                         "departments/it")).short);
  console.log("bad input :", await post("not a url"));
  console.log("unsafe    :", await post("javascript:alert(1)"));
  for (let i = 0; i < 3; i++) {
    const r = await fetch(short, { redirect: "manual" });
    if (i === 0) console.log("visit     :", r.status,
                             "->", r.headers.get("location"));
  }
  const code = short.split("/").pop();
  console.log("stats     :", await (await fetch(
    `http://localhost:6060/stats/${code}`)).json());
  server.close();
});
