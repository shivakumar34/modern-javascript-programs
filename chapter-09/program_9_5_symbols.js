// symbols.js: unique keys and well-known symbols
const id1 = Symbol("id"), id2 = Symbol("id");
console.log("same description, equal?", id1 === id2);
const user = { name: "Ravi", [id1]: 501 };
console.log("value by symbol:", user[id1]);
console.log("keys:", Object.keys(user),
            "| JSON:", JSON.stringify(user));
console.log("symbol keys:", Object.getOwnPropertySymbols(user));
console.log("global registry:",
            Symbol.for("app") === Symbol.for("app"));
class Money {
  constructor(paise) { this.paise = paise; }
  [Symbol.toPrimitive](hint) {
    return hint === "number" ? this.paise / 100
                             : `Rs ${(this.paise / 100).toFixed(2)}`;
  }
  get [Symbol.toStringTag]() { return "Money"; }
}
const price = new Money(24950);
console.log(`${price}`, "|", +price * 2, "|",
            Object.prototype.toString.call(price));
