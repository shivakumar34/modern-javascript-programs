// case_timetable.js: Case study 3, finding clashes in a timetable
const slots = [
  { faculty: "Rao", section: "IT-1", room: "L101", day: "Mon",
    start: "09:00", end: "10:00", course: "Java" },
  { faculty: "Rao", section: "IT-2", room: "L102", day: "Mon",
    start: "09:30", end: "10:30", course: "Java" },
  { faculty: "Devi", section: "IT-1", room: "L101", day: "Mon",
    start: "10:00", end: "11:00", course: "DBMS" },
  { faculty: "Khan", section: "IT-3", room: "L101", day: "Mon",
    start: "10:30", end: "11:30", course: "OS" },
  { faculty: "Devi", section: "IT-2", room: "L103", day: "Tue",
    start: "09:00", end: "10:00", course: "DBMS" },
];
const minutes = (t) => { const [h, m] = t.split(":").map(Number);
                         return h * 60 + m; };
const overlap = (a, b) => a.day === b.day &&
  minutes(a.start) < minutes(b.end) &&
  minutes(b.start) < minutes(a.end);
const clashes = [];
for (let i = 0; i < slots.length; i++) {
  for (let j = i + 1; j < slots.length; j++) {
    const [a, b] = [slots[i], slots[j]];
    if (!overlap(a, b)) continue;
    for (const key of ["faculty", "section", "room"]) {
      if (a[key] === b[key]) {
        const one = `${a.course} ${a.start}-${a.end}`;
        const two = `${b.course} ${b.start}-${b.end}`;
        clashes.push(`${key} ${a[key]}: ${one} and ${two} on ${a.day}`);
      }
    }
  }
}
console.log(clashes.length ? clashes.join("\n") : "no clashes");
const load = Object.entries(Object.groupBy(slots, (s) => s.faculty))
  .map(([f, list]) => `${f}: ${list.reduce((h, s) =>
    h + (minutes(s.end) - minutes(s.start)) / 60, 0)} h`);
console.log("weekly load:", load.join(", "));
