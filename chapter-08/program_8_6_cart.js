// cart.js: a worked example, a shopping cart built from classes
class Product {
  constructor(sku, name, price) {
    Object.assign(this, { sku, name, price });
  }
}
class CartLine {
  constructor(product, qty) { this.product = product; this.qty = qty; }
  get total() { return this.product.price * this.qty; }
}
class Cart {
  #lines = new Map();
  add(product, qty = 1) {
    const line = this.#lines.get(product.sku);
    if (line) line.qty += qty;
    else this.#lines.set(product.sku, new CartLine(product, qty));
    return this;
  }
  remove(sku) { this.#lines.delete(sku); return this; }
  get subtotal() {
    return [...this.#lines.values()].reduce((s, l) => s + l.total, 0);
  }
  *[Symbol.iterator]() { yield* this.#lines.values(); }
}
class DiscountCart extends Cart {
  constructor(percent) { super(); this.percent = percent; }
  get subtotal() { return super.subtotal * (1 - this.percent / 100); }
}
const pen = new Product("PN", "Pen", 20);
const book = new Product("BK", "JS Book", 450);
const cart = new DiscountCart(10).add(book).add(pen, 3).add(pen, 2);
for (const l of cart) {
  console.log(`${l.product.name.padEnd(8)} x${l.qty}  Rs ${l.total}`);
}
console.log("subtotal after 10% off: Rs", cart.subtotal);
cart.remove("PN");
console.log("after removing pens: Rs", cart.subtotal);
