// async_basics.js: async functions and await
const delay = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));
async function getResult(roll) {          // always returns a promise
  await delay(100);
  if (!/^\d{12}$/.test(roll)) throw new Error(`bad roll ${roll}`);
  return { roll, cgpa: 8.4 };
}
console.log("calling returns:", getResult("160123737001"));
async function main() {
  const r = await getResult("160123737001");    // waits, no then
  console.log("cgpa:", r.cgpa);
  const pct = r.cgpa * 9.5;
  console.log("percentage:", pct.toFixed(1));
  try {
    await getResult("12AB");
  } catch (e) {
    console.log("caught:", e.message);
  } finally {
    console.log("finally runs too");
  }
  return "main finished";
}
main().then((msg) => console.log(msg));
console.log("this line runs while main is waiting");
