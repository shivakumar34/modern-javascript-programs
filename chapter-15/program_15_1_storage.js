// storage.js: saving data in the browser with localStorage
const { JSDOM } = require("jsdom");
const { window } = new JSDOM("", { url: "https://cbit.example/" });
const { localStorage, sessionStorage } = window;
localStorage.setItem("theme", "dark");
localStorage.setItem("fontSize", 18);             // stored as text
console.log(localStorage.getItem("theme"),
            typeof localStorage.getItem("fontSize"));
const prefs = { lang: "te", notify: true, recent: ["DBMS", "OS"] };
localStorage.setItem("prefs", JSON.stringify(prefs));   // objects: JSON
const back = JSON.parse(localStorage.getItem("prefs"));
console.log("restored:", back.recent, back.notify);
console.log("missing key:", localStorage.getItem("nothing"));
console.log("keys:", Object.keys(localStorage).join(", "),
            "| length:", localStorage.length);
localStorage.removeItem("fontSize");
sessionStorage.setItem("draft", "Dear Sir,");     // this tab only
console.log("after remove:", localStorage.length, "items;",
            "session draft:", sessionStorage.getItem("draft"));
function load(key, fallback) {                    // safe loader
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
localStorage.setItem("broken", "{not json");
console.log("safe load:", load("broken", []), load("prefs", {}).lang);
