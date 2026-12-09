// dashboard.js: a worked example, loading independent panels
const t0 = Date.now();
const at = () => `${Math.round((Date.now() - t0) / 100) * 100} ms`;
const service = (name, ms, fails = false) => new Promise((res, rej) =>
  setTimeout(() => (fails ? rej(new Error(`${name} unavailable`))
                          : res(`${name} data`)), ms));
const panels = {
  attendance: service("attendance", 300),
  results: service("results", 500),
  fees: service("fees", 200, true),
  notices: service("notices", 100),
};
for (const [name, p] of Object.entries(panels)) {   // show as ready
  p.then((d) => console.log(`${at().padStart(6)}  ${name}: ${d}`))
   .catch((e) =>
     console.log(`${at().padStart(6)}  ${name}: ${e.message}`));
}
Promise.allSettled(Object.values(panels)).then((all) => {
  const ok = all.filter((r) => r.status === "fulfilled").length;
  console.log(`${at().padStart(6)}  dashboard ready:`,
              `${ok} of ${all.length} panels loaded`);
});
