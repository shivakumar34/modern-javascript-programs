// destructure.js: destructuring and the spread operator
const marks = [92, 85, 78, 64];
const [first, second, ...rest] = marks;
console.log(first, second, rest);
const [, , third = 0, , fifth = "none"] = marks;   // skip, defaults
console.log(third, fifth);
let a = 1, b = 2;
[a, b] = [b, a];                          // swap
console.log("swapped:", a, b);
const it = ["DBMS", "OS"], cse = ["AI", "CN"];
const all = [...it, ...cse, "Maths"];     // merge
console.log(all);
const copy = [...marks];
copy[0] = 0;
console.log("copy changed:", copy, "original:", marks);
const grid = [[1, 2], [3, 4]];
const shallow = [...grid];
shallow[0][0] = 99;                       // inner array is shared!
console.log("shallow copy affects original:", grid[0]);
const deep = structuredClone(grid);
deep[1][1] = -1;
console.log("deep copy leaves original:", grid[1], deep[1]);
