// map_set.js: Map and Set collections
const visits = new Map();
for (const page of ["home", "about", "home", "cart", "home"]) {
  visits.set(page, (visits.get(page) ?? 0) + 1);
}
console.log(visits, "size:", visits.size);
console.log("home visits:", visits.get("home"),
            "| has blog?", visits.has("blog"));
for (const [page, n] of visits) console.log(page, n);
const objKey = { id: 1 };
const meta = new Map([[objKey, "an object key"], [42, "a number key"]]);
console.log(meta.get(objKey), "|", meta.get(42));
const it = new Set(["Asha", "Ravi", "Kiran"]);
const sports = new Set(["Ravi", "Meena", "Kiran"]);
it.add("Asha");                                  // duplicate ignored
console.log("IT:", [...it], "size", it.size);
console.log("both:", [...it.intersection(sports)]);
console.log("either:", [...it.union(sports)]);
console.log("IT only:", [...it.difference(sports)]);
console.log("Map to object:", Object.fromEntries(visits));
