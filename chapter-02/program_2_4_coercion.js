// coercion.js: automatic type conversion and strict equality
console.log('"5" + 3  =', "5" + 3);       // number becomes a string
console.log('"5" - 3  =', "5" - 3);       // string becomes a number
console.log('"5" * "2" =', "5" * "2");
console.log('"abc" * 2 =', "abc" * 2);    // NaN: not a number
console.log("5 == '5' :", 5 == "5");      // loose: converts first
console.log("5 === '5':", 5 === "5");     // strict: no conversion
console.log("0 == ''  :", 0 == "", "| null == undefined:",
            null == undefined);
console.log("Number('42'):", Number("42"), "| Number(''):",
            Number(""), "| Number('4 2'):", Number("4 2"));
console.log("parseInt('42px'):", parseInt("42px"),
            "| parseFloat('3.5kg'):", parseFloat("3.5kg"));
console.log("String(99):", String(99) + "!", "| (99).toString(2):",
            (99).toString(2));
const falsy = [false, 0, -0, 0n, "", null, undefined, NaN];
console.log("falsy values:", falsy.map(v => Boolean(v)).join(" "));
console.log("truthy:", Boolean("0"), Boolean("false"), Boolean([]),
            Boolean({}));
console.log("NaN === NaN:", NaN === NaN, "| Number.isNaN(NaN):",
            Number.isNaN(NaN));
