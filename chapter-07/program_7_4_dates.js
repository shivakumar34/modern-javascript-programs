// dates.js: creating, reading, comparing and formatting dates
const d = new Date(2026, 0, 26, 9, 30);   // months count from 0!
console.log(d.toString());
console.log("year", d.getFullYear(), "month", d.getMonth() + 1,
            "date", d.getDate(), "weekday", d.getDay(),
            "hour", d.getHours());
const iso = new Date("2026-08-15T00:00:00+05:30");
console.log("ISO:", iso.toISOString());
const msPerDay = 24 * 60 * 60 * 1000;
const days = Math.round((iso - d) / msPerDay);
console.log("days from 26 Jan to 15 Aug 2026:", days);
const due = new Date(d);
due.setDate(due.getDate() + 45);          // add 45 days
console.log("due date:", due.toDateString());
console.log(d.toLocaleDateString("en-IN"), "|",
            d.toLocaleDateString("en-IN", { weekday: "long",
              day: "numeric", month: "long", year: "numeric" }));
console.log(d.toLocaleTimeString("en-IN", { hour: "2-digit",
                                            minute: "2-digit" }));
const dob = new Date(2005, 6, 20);
let age = d.getFullYear() - dob.getFullYear();
const birthdayPassed = d.getMonth() > dob.getMonth() ||
  (d.getMonth() === dob.getMonth() && d.getDate() >= dob.getDate());
if (!birthdayPassed) age--;
console.log("age on", d.toDateString() + ":", age);
console.log("invalid:", new Date("31/02/2026").getTime());
