// abort_retry.js: timeouts with AbortSignal, and retrying with backoff
const { startServer } = require("./api_server.js");
const BASE = "http://localhost:4000/api";
const delay = (ms) => new Promise((r) => setTimeout(r, ms));
async function fetchWithRetry(url, tries = 4) {
  for (let attempt = 1; attempt <= tries; attempt++) {
    const res = await fetch(url);
    if (res.ok) return res.json();
    const wait = 100 * 2 ** (attempt - 1);     // 100, 200, 400 ms
    console.log(`  attempt ${attempt}: HTTP ${res.status},`,
                `retrying in ${wait} ms`);
    await delay(wait);
  }
  throw new Error(`gave up after ${tries} attempts`);
}
(async () => {
  const server = await startServer();
  try {
    await fetch(`${BASE}/slow`, { signal: AbortSignal.timeout(500) });
  } catch (e) {
    console.log("slow request:", e.name);
  }
  const ctrl = new AbortController();
  setTimeout(() => ctrl.abort(), 100);   // e.g. user pressed Cancel
  try {
    await fetch(`${BASE}/slow`, { signal: ctrl.signal });
  } catch (e) {
    console.log("cancelled request:", e.name);
  }
  console.log("flaky service:");
  console.log("  result:", await fetchWithRetry(`${BASE}/flaky`));
  server.close();
})();
