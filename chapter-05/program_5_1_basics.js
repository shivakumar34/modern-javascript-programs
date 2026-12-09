// basics.js: creating, reading and changing arrays
const cities = ["Hyderabad", "Pune", "Chennai"];
console.log(cities.length, cities[0], cities.at(-1), cities[5]);
cities.push("Kochi");            // add at the end
cities.unshift("Delhi");         // add at the start
console.log(cities);
const last = cities.pop();       // remove from the end
const first = cities.shift();    // remove from the start
console.log("removed:", first, last, "->", cities);
console.log("includes Pune?", cities.includes("Pune"),
            "| indexOf Chennai:", cities.indexOf("Chennai"),
            "| indexOf Agra:", cities.indexOf("Agra"));
const nums = [10, 20, 30, 40, 50];
console.log("slice(1, 3):", nums.slice(1, 3), "original:", nums);
const removed = nums.splice(1, 2, 99);    // remove 2, insert 99
console.log("splice removed", removed, "now", nums);
const mixed = [1, "two", true, null, [5, 6], { k: 7 }];
console.log("mixed:", mixed.length, "items;", mixed[4][1], mixed[5].k);
