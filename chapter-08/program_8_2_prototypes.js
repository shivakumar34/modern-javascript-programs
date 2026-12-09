// prototypes.js: objects inherit from prototypes
const animal = {
  speak() { return `${this.name} makes a sound`; },
};
const dog = Object.create(animal);     // dog's prototype is animal
dog.name = "Tommy";
dog.bark = function () { return "Woof!"; };
console.log(dog.speak(), "|", dog.bark());
console.log("own name?", Object.hasOwn(dog, "name"),
            "| own speak?", Object.hasOwn(dog, "speak"));
console.log("prototype is animal?",
            Object.getPrototypeOf(dog) === animal);
function Student(name, cgpa) {               // old-style constructor
  this.name = name;
  this.cgpa = cgpa;
}
Student.prototype.isDistinction = function () {
  return this.cgpa >= 8.5;
};
const s = new Student("Kiran", 9.1);
console.log(s.name, s.isDistinction(), s instanceof Student);
console.log("shared method?",
            s.isDistinction === new Student("X", 7).isDistinction);
const proto = Object.getPrototypeOf;
console.log("chain:", proto(s) === Student.prototype,
            proto(Student.prototype) === Object.prototype,
            proto(Object.prototype));
console.log("toString comes from Object.prototype:", s.toString());
