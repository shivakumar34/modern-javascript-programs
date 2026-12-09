// iterate.js: for...of, for...in, break and continue
const subjects = ["DBMS", "OS", "CN", "AI"];
for (const s of subjects) console.log("subject:", s);
for (const ch of "IT") console.log("char:", ch);
const marks = { DBMS: 78, OS: 84, CN: 69 };
for (const key in marks) console.log(key, "=", marks[key]);
for (const [i, s] of subjects.entries()) console.log(i + 1, s);
const nums = [4, 9, -1, 16, 25];
for (const x of nums) {
  if (x < 0) {
    console.log("negative found, stopping");
    break;
  }
  console.log("sqrt", x, "=", Math.sqrt(x));
}
for (let i = 1; i <= 10; i++) {
  if (i % 3 !== 0) continue;       // skip the rest of this pass
  console.log("multiple of 3:", i);
}
