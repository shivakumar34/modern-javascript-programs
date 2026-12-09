// short_circuit.js: ?:, &&, ||, ?? and ?. as expressions
const age = 19;
const ticket = age < 12 ? "child" : age >= 60 ? "senior" : "adult";
console.log("ticket:", ticket);
console.log("|| gives first truthy or last:", "" || "guest", 0 || 10);
console.log("&& gives first falsy or last:", "Asha" && 0, 5 && "ok");
console.log("?? replaces only null/undefined:", 0 ?? 10, null ?? 10);
const settings = { volume: 0, theme: "" };
console.log("volume with || :", settings.volume || 50);  // wrong
console.log("volume with ?? :", settings.volume ?? 50);  // right
const user = { name: "Ravi", address: { city: "Hyderabad" } };
const guest = { name: "Guest" };
console.log("city:", user.address?.city);
console.log("guest city:", guest.address?.city);       // no error
console.log("guest city or default:", guest.address?.city ?? "unknown");
let count = null;
count ??= 0;                       // assign only if null or undefined
count += 1;
console.log("count:", count);
