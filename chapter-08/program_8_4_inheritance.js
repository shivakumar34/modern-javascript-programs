// inheritance.js: extends, super, overriding and polymorphism
class Shape {
  constructor(name) { this.name = name; }
  area() { return 0; }
  describe() {
    return `${this.name.padEnd(10)} area ${this.area().toFixed(2)}`;
  }
}
class Circle extends Shape {
  constructor(r) {
    super("Circle");                    // call the parent constructor
    this.r = r;
  }
  area() { return Math.PI * this.r ** 2; }       // override
}
class Rectangle extends Shape {
  constructor(w, h) { super("Rectangle"); this.w = w; this.h = h; }
  area() { return this.w * this.h; }
}
class Square extends Rectangle {
  constructor(side) { super(side, side); this.name = "Square"; }
  describe() { return super.describe() + " (all sides equal)"; }
}
const shapes = [new Circle(1), new Rectangle(3, 4), new Square(2)];
for (const s of shapes) console.log(s.describe());   // polymorphism
const total = shapes.reduce((t, s) => t + s.area(), 0);
console.log("total area:", total.toFixed(2));
const sq = shapes[2];
console.log(sq instanceof Square, sq instanceof Rectangle,
            sq instanceof Shape, sq instanceof Circle);
