// event_loop.js: the order of synchronous code, microtasks and tasks
console.log("A: synchronous start");
setTimeout(() => console.log("F: timer task (0 ms)"), 0);
Promise.resolve().then(() => console.log("D: promise microtask"));
queueMicrotask(() => console.log("E: queued microtask"));
(function busy() {
  const end = Date.now() + 200;              // block for 200 ms
  while (Date.now() < end) {}
  console.log("B: finished 200 ms of blocking work");
})();
console.log("C: synchronous end");
