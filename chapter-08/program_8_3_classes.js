// classes.js: fields, methods, getters, setters and statics
class Student {
  static #count = 0;                    // private static field
  #marks = [];                          // private instance field
  constructor(name, branch) {
    this.name = name;
    this.branch = branch;
    Student.#count++;
  }
  addMark(m) {
    if (m < 0 || m > 100) throw new RangeError(`invalid mark ${m}`);
    this.#marks.push(m);
    return this;                        // allows chaining
  }
  get average() {                       // used like a property
    if (this.#marks.length === 0) return 0;
    return this.#marks.reduce((a, b) => a + b, 0) / this.#marks.length;
  }
  set fullName(value) {
    [this.name] = value.split(" ");
  }
  toString() {
    const avg = this.average.toFixed(1);
    return `${this.name} (${this.branch}) avg ${avg}`;
  }
  static get count() { return Student.#count; }
}
const a = new Student("Asha", "IT").addMark(78).addMark(91);
const b = new Student("Ravi", "CSE");
b.addMark(66);
console.log(String(a), "|", `${b}`);
console.log("students created:", Student.count);
try { a.addMark(150); } catch (e) { console.log(e.name, e.message); }
console.log("private marks visible?", "#marks" in a, a.marks);
a.fullName = "Asha Rani";
console.log("name set by setter:", a.name);
console.log(typeof Student, Object.keys(a));
