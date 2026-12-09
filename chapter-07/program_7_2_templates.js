// templates.js: template literals and tagged templates
const item = "Notebook", qty = 3, price = 45.5;
const cost = (qty * price).toFixed(2);
console.log(`${qty} x ${item} @ Rs ${price} = Rs ${cost}`);
const html = `
<ul>
  ${["DBMS", "OS", "CN"].map((s) => `<li>${s}</li>`).join("\n  ")}
</ul>`;
console.log(html);
function safe(strings, ...values) {      // a tag function
  const esc = (v) => String(v).replaceAll("<", "&lt;")
                              .replaceAll(">", "&gt;");
  return strings.reduce((out, str, i) =>
    out + str + (i < values.length ? esc(values[i]) : ""), "");
}
const comment = "<script>alert('hi')</script>";
console.log(safe`<p>User said: ${comment}</p>`);
console.log(String.raw`C:\new\table`, "|", "C:\\new\\table");
