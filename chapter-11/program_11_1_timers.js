// timers.js: code that runs later does not block code that runs now
console.log("1. order placed");
setTimeout(() => console.log("4. food delivered (after 300 ms)"), 300);
setTimeout(() => console.log("3. order confirmed (after 100 ms)"), 100);
console.log("2. browsing other items meanwhile");
let ticks = 0;
const id = setInterval(() => {
  ticks++;
  console.log(`   tick ${ticks}`);
  if (ticks === 3) clearInterval(id);       // stop repeating
}, 120);
