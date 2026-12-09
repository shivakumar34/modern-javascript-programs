// emitter.js: event-based APIs with EventEmitter, and once()
const { EventEmitter, once } = require("node:events");
class Download extends EventEmitter {
  start(file, size) {
    let done = 0;
    const timer = setInterval(() => {
      done += 25;
      this.emit("progress", file, Math.min(done, size) / size * 100);
      if (done >= size) {
        clearInterval(timer);
        this.emit("finished", file);
      }
    }, 50);
    return this;
  }
}
const d = new Download();
d.on("progress", (f, pct) => console.log(`${f}: ${pct.toFixed(0)}%`));
d.on("finished", (f) => console.log(`${f}: done (listener)`));
d.start("notes.pdf", 100);
(async () => {
  const [file] = await once(d, "finished");   // event -> promise
  console.log(`${file}: done (awaited with once)`);
})();
