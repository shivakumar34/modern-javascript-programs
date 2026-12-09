// seq_parallel.js: awaiting one after another versus all together
const delay = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));
const fetchMark = (subject, ms) => delay(ms, `${subject}: ok`);
const t = () => `${Math.round((Date.now() - t0) / 100) * 100} ms`;
let t0;
async function sequential() {
  t0 = Date.now();
  const a = await fetchMark("DBMS", 300);
  const b = await fetchMark("OS", 300);
  const c = await fetchMark("CN", 300);
  console.log("sequential:", [a, b, c].join(", "), "in", t());
}
async function parallel() {
  t0 = Date.now();
  const results = await Promise.all([fetchMark("DBMS", 300),
    fetchMark("OS", 300), fetchMark("CN", 300)]);
  console.log("parallel  :", results.join(", "), "in", t());
}
async function loopWithAwait() {
  t0 = Date.now();
  for (const s of ["AI", "ML"]) {
    console.log("  got", await fetchMark(s, 200), "at", t());
  }
}
async function* ticker(n) {                  // async generator
  for (let i = 1; i <= n; i++) yield delay(100, `tick ${i}`);
}
(async () => {
  await sequential();
  await parallel();
  await loopWithAwait();
  for await (const tk of ticker(3)) console.log("  for await:", tk);
})();
