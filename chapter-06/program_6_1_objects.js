// objects.js: creating and using objects
const student = {
  name: "Asha",
  roll: "160123737001",
  branch: "IT",
  "hostel room": 214,                    // key with a space
  address: { city: "Hyderabad", pin: "500075" },
  marks: [78, 85, 91],
  average() {                            // a method
    return this.marks.reduce((s, m) => s + m, 0) / this.marks.length;
  },
};
console.log(student.name, student["hostel room"], student.address.city);
const field = "branch";
console.log("dynamic key:", student[field]);
student.email = "asha@cbit.ac.in";       // add
student.branch = "CSE";                  // change
delete student["hostel room"];           // remove
console.log(Object.keys(student).join(", "));
console.log("has email?", "email" in student,
            "| own phone?", Object.hasOwn(student, "phone"));
console.log("phone:", student.phone, "| average:",
            student.average().toFixed(2));
const name = "Ravi", age = 20, key = "score";
const s2 = { name, age, [key + "_1"]: 88 };    // shorthand, computed
console.log(s2);
