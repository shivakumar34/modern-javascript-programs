// registration.js: a worked example, cleaning and checking a record
const raw = { name: "  asha   RANI ", email: " Asha.Rani@CBIT.ac.in ",
              mobile: "+91 98480-12345", dob: "2006-07-20",
              fee: "125000" };
const clean = {
  name: raw.name.trim().split(/\s+/)
    .map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase())
    .join(" "),
  email: raw.email.trim().toLowerCase(),
  mobile: raw.mobile.replace(/\D/g, "").slice(-10),
  dob: new Date(raw.dob),
  fee: Number(raw.fee),
};
const problems = [];
if (!/^[a-z0-9.]+@[a-z0-9.]+\.[a-z]{2,}$/.test(clean.email)) {
  problems.push("email");
}
if (!/^[6-9]\d{9}$/.test(clean.mobile)) problems.push("mobile");
if (Number.isNaN(clean.dob.getTime())) problems.push("date of birth");
const ref = new Date(2026, 6, 1);
let age = ref.getFullYear() - clean.dob.getFullYear();
const md = (d) => d.getMonth() * 100 + d.getDate();
if (md(ref) < md(clean.dob)) age--;          // birthday not yet come
console.log(clean.name, "|", clean.email, "|", clean.mobile);
console.log("age on 1 July 2026:", age, "| problems:",
            problems.length ? problems : "none");
console.log("born:", clean.dob.toLocaleDateString("en-IN",
            { day: "numeric", month: "long", year: "numeric" }));
console.log("fee:", new Intl.NumberFormat("en-IN",
            { style: "currency", currency: "INR" }).format(clean.fee));
