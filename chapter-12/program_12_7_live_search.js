// live_search.js: a worked example, cancelling outdated requests
const delay = (ms, signal) => new Promise((res, rej) => {
  const t = setTimeout(res, ms);
  signal?.addEventListener("abort", () => {
    clearTimeout(t);
    rej(new DOMException("aborted", "AbortError"));
  });
});
const catalogue = ["java", "javascript", "json", "jsdom", "jquery"];
async function search(q, signal) {             // a slow "server"
  await delay(150, signal);
  return catalogue.filter((w) => w.startsWith(q));
}
let current = null;
async function onInput(q) {
  current?.abort();                            // cancel the old request
  current = new AbortController();
  try {
    const results = await search(q, current.signal);
    console.log(`results for "${q}":`, results);
  } catch (e) {
    if (e.name === "AbortError") console.log(`  "${q}" cancelled`);
    else throw e;
  }
}
const typed = ["j", "ja", "jav", "java"];
typed.forEach((q, i) => setTimeout(() => onInput(q), i * 60));
setTimeout(() => onInput("js"), 600);
