// strings.js: everyday string methods
const s = "  Modern JavaScript  ";
const t = s.trim();
console.log(`[${s}] -> [${t}] length ${t.length}`);
console.log(t.toUpperCase(), "|", t.toLowerCase());
console.log("first:", t[0], "| last:", t.at(-1),
            "| code of M:", t.charCodeAt(0));
console.log("includes 'Script':", t.includes("Script"),
            "| startsWith 'Mod':", t.startsWith("Mod"),
            "| endsWith 'pt':", t.endsWith("pt"));
console.log("indexOf 'a':", t.indexOf("a"), "| lastIndexOf 'a':",
            t.lastIndexOf("a"), "| indexOf 'z':", t.indexOf("z"));
console.log("slice(0, 6):", t.slice(0, 6), "| slice(-6):", t.slice(-6));
console.log("replace:", "a-b-c".replace("-", "+"),
            "| replaceAll:", "a-b-c".replaceAll("-", "+"));
console.log("split:", "DBMS,OS,CN".split(","));
console.log("pad:", "7".padStart(3, "0"), "| repeat:", "ab".repeat(3));
const word = "level";
const isPal = word === [...word].reverse().join("");
console.log(`"${word}" is a palindrome? ${isPal}`);
let name = "ravi";
name[0] = "R";                    // ignored: strings are immutable
console.log(name, "->", name[0].toUpperCase() + name.slice(1));
