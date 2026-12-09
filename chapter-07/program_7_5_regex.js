// regex.js: finding, checking and replacing with regular expressions
const text = "Call 98480 12345 or 9123456780. Mail asha@cbit.ac.in " +
             "or RAVI@Mail.com before 15-01-2026.";
console.log(/\d{5}\s?\d{5}/.test(text));
console.log("phones:", text.match(/\d{5}\s?\d{5}/g));
console.log("emails:", text.match(/[\w.]+@[\w.]+\.\w+/gi));
const m = text.match(/(\d{2})-(\d{2})-(\d{4})/);
console.log("date parts:", m[1], m[2], m[3], "at index", m.index);
const re = /(?<y>\d{4})-(?<mo>\d{2})-(?<d>\d{2})/;
const named = "2026-01-26".match(re);
console.log("named groups:", { ...named.groups });
console.log("reformat:", "2026-01-26".replace(
  /(\d{4})-(\d{2})-(\d{2})/, "$3/$2/$1"));
for (const x of text.matchAll(/(\w+)@(\w+)/g)) {
  console.log("user", x[1], "domain", x[2]);
}
const valid = {
  pin: /^\d{6}$/, mobile: /^[6-9]\d{9}$/,
  roll: /^\d{12}$/, strong: /^(?=.*[A-Z])(?=.*\d).{8,}$/,
};
const tests = { pin: "500075", mobile: "5123456789",
                roll: "160123737001", strong: "secret12" };
for (const k in tests) {
  console.log(k, tests[k], valid[k].test(tests[k]));
}
console.log("words:", "  too   many    spaces ".trim().split(/\s+/));
