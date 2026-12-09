// more.js: building, flattening and converting arrays
console.log(Array.from({ length: 5 }, (_, i) => i * i));
console.log(new Array(3).fill("-"));
console.log(Array.from("hello"), Array.of(7, 8));
const nested = [1, [2, [3, [4]]]];
console.log(nested.flat(), nested.flat(Infinity));
const sentences = ["learn modern js", "write clean code"];
console.log(sentences.flatMap((s) => s.split(" ")));
console.log("CSV:", ["a", "b", "c"].join(","), "| split:",
            "10-20-30".split("-").map(Number));
const table = [[1, 2, 3], [4, 5, 6]];
const transposed = table[0].map((_, c) => table.map((r) => r[c]));
console.log("rows:", table.length, "cols:", table[0].length,
            "| transpose:", transposed);
console.log([..."banana"].filter((c, i, arr) => arr.indexOf(c) === i));
console.log("unique via Set:", [...new Set([3, 1, 3, 2, 1])]);
