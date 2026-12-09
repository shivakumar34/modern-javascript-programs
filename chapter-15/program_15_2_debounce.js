// debounce.js: running a handler only after the user pauses
function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);                 // cancel the previous one
    timer = setTimeout(() => fn(...args), ms);
  };
}
function throttle(fn, ms) {
  let last = 0;
  return (...args) => {
    const now = Date.now();
    if (now - last >= ms) { last = now; fn(...args); }
  };
}
const search = (q) => console.log(`  search request for "${q}"`);
const debounced = debounce(search, 300);
const typed = ["j", "ja", "jav", "java"];
console.log("user types quickly:");
typed.forEach((q, i) => setTimeout(() => debounced(q), i * 100));
const onScroll = throttle((y) => console.log(`  handle scroll at ${y}`),
                          200);
setTimeout(() => {
  console.log("scroll events every 50 ms for 500 ms:");
  for (let i = 0; i <= 10; i++) {
    setTimeout(() => onScroll(i * 50), i * 50);
  }
}, 800);
