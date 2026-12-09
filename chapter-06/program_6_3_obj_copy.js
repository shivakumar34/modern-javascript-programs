// obj_copy.js: destructuring, spreading, references and freezing
const user = { id: 7, name: "Kiran", role: "admin",
               address: { city: "Pune", pin: "411001" } };
const { name, role: userRole, phone = "not given",
        address: { city } } = user;
console.log(name, userRole, phone, city);
const { id, ...publicInfo } = user;          // everything except id
console.log(publicInfo);
const defaults = { theme: "light", fontSize: 14, lang: "en" };
const prefs = { fontSize: 18 };
const settings = { ...defaults, ...prefs };  // later keys win
console.log(settings);
const a = { x: 1 };
const b = a;                                 // same object
const c = { ...a };                          // new object
b.x = 99;
console.log("a.x:", a.x, "| a === b:", a === b, "| a === c:", a === c);
console.log("{} === {}:", {} === {});
const config = Object.freeze({ port: 3000, db: { host: "local" } });
config.port = 80;                       // ignored (error in strict)
config.db.host = "remote";                   // inner object not frozen
console.log(config);
