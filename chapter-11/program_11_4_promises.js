// promises.js: creating, consuming and chaining promises
function checkResult(roll) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!/^\d{12}$/.test(roll)) reject(new Error(`bad roll ${roll}`));
      else resolve({ roll, cgpa: 8.4 });
    }, 100);
  });
}
const p = checkResult("160123737001");
console.log("immediately:", p);              // still pending
p.then((r) => console.log("fulfilled:", r));
checkResult("12AB")
  .then((r) => console.log("never printed", r))
  .catch((e) => console.log("rejected:", e.message))
  .finally(() => console.log("finally: hide the loading spinner"));
checkResult("160123737002")
  .then((r) => r.cgpa)                       // returns a value
  .then((cgpa) => cgpa * 9.5)                // receives it
  .then((pct) => {
    if (pct < 90) throw new Error(`only ${pct.toFixed(1)}%`);
    return "scholarship";
  })
  .then((x) => console.log("chain result:", x))
  .catch((e) => console.log("chain stopped:", e.message));
