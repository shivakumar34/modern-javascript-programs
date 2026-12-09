// accessors.js: getters, setters and property descriptors
const temperature = {
  _celsius: 25,
  get fahrenheit() { return this._celsius * 9 / 5 + 32; },
  set fahrenheit(f) { this._celsius = ((f - 32) * 5) / 9; },
};
console.log("F:", temperature.fahrenheit);
temperature.fahrenheit = 212;
console.log("C after setting 212 F:", temperature._celsius);
const product = { name: "Pen" };
Object.defineProperty(product, "id", {
  value: "PN-01", writable: false, enumerable: false,
});
product.id = "changed";                     // ignored: not writable
console.log(product.id, "| keys:", Object.keys(product),
            "| JSON:", JSON.stringify(product));
console.log(Object.getOwnPropertyDescriptor(product, "name"));
const sealed = Object.seal({ a: 1 });
sealed.a = 2;                    // allowed: change
sealed.b = 3;                    // ignored: add
delete sealed.a;                 // ignored: delete
console.log("sealed:", sealed, Object.isSealed(sealed));
