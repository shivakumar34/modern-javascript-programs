// combinators.js: Promise.all, allSettled, race and any
const t0 = Date.now();
const ms = () => `${Math.round((Date.now() - t0) / 100) * 100} ms`;
const task = (name, time, ok = true) => new Promise((res, rej) =>
  setTimeout(() => (ok ? res(name) : rej(new Error(name + " failed"))),
             time));
Promise.all([task("marks", 300), task("attendance", 200),
             task("fees", 100)])
  .then((r) => console.log("all       :", r, "at", ms()));
Promise.all([task("a", 100), task("b", 200, false)])
  .catch((e) => console.log("all (fail):", e.message, "at", ms()));
Promise.allSettled([task("x", 100), task("y", 150, false)])
  .then((r) => console.log("allSettled:",
    r.map((s) => s.status + ":" + (s.value ?? s.reason.message))));
Promise.race([task("server A", 250), task("server B", 120)])
  .then((w) => console.log("race      :", w, "won at", ms()));
Promise.any([task("mirror 1", 100, false), task("mirror 2", 200)])
  .then((w) => console.log("any       :", w, "at", ms()));
