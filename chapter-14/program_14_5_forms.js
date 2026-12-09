// forms.js: handling a form submission with validation
const { JSDOM } = require("jsdom");
const { window } = new JSDOM(`
  <form id="reg">
    <input name="name"> <input name="email"> <input name="age">
    <select name="branch"><option>IT</option><option>CSE</option>
    </select>
    <button>Register</button>
  </form>
  <ul id="errors"></ul><p id="ok"></p>`);
const { document } = window;
const form = document.getElementById("reg");
function validate({ name, email, age }) {
  const errs = [];
  if (name.trim().length < 2) errs.push("Name is too short");
  if (!/^[\w.]+@[\w.]+\.\w+$/.test(email)) {
    errs.push("Email is invalid");
  }
  if (!(Number(age) >= 17 && Number(age) <= 30)) {
    errs.push("Age must be 17 to 30");
  }
  return errs;
}
form.addEventListener("submit", (e) => {
  e.preventDefault();                         // stay on the page
  const data = Object.fromEntries(new window.FormData(form));
  const errs = validate(data);
  const ul = document.getElementById("errors");
  ul.replaceChildren(...errs.map((m) => {
    const li = document.createElement("li");
    li.textContent = m;
    return li;
  }));
  document.getElementById("ok").textContent =
    errs.length ? "" : `Welcome, ${data.name} (${data.branch})!`;
  console.log("submitted:", JSON.stringify(data));
  console.log("errors:", errs.length ? errs : "none");
});
function fill(values) {
  for (const [k, v] of Object.entries(values)) {
    form.elements[k].value = v;
  }
  form.requestSubmit();
}
fill({ name: "A", email: "asha@cbit", age: "15" });
fill({ name: "Asha", email: "asha@cbit.ac.in", age: "19",
       branch: "CSE" });
console.log("page shows:", document.getElementById("ok").textContent);
