// express_api.js: a REST API with Express (CRUD, validation, errors)
const express = require("express");
const app = express();
app.use(express.json());                          // parse JSON bodies
app.use((req, res, next) => {                     // logging middleware
  console.log(`  -> ${req.method} ${req.originalUrl}`);
  next();
});
let nextId = 3;
const students = [{ id: 1, name: "Asha", branch: "IT", cgpa: 8.7 },
                  { id: 2, name: "Ravi", branch: "CSE", cgpa: 9.1 }];
function validate(body) {
  const errors = [];
  if (typeof body.name !== "string" || body.name.trim().length < 2) {
    errors.push("name must have at least 2 characters");
  }
  if (!["IT", "CSE", "ECE"].includes(body.branch)) {
    errors.push("branch must be IT, CSE or ECE");
  }
  if (!(body.cgpa >= 0 && body.cgpa <= 10)) errors.push("cgpa 0 to 10");
  return errors;
}
app.get("/api/students", (req, res) => {
  const { branch } = req.query;
  res.json(branch ? students.filter((s) => s.branch === branch)
                  : students);
});
app.get("/api/students/:id", (req, res) => {
  const s = students.find((x) => x.id === Number(req.params.id));
  s ? res.json(s) : res.status(404).json({ error: "not found" });
});
app.post("/api/students", (req, res) => {
  const errors = validate(req.body);
  if (errors.length) return res.status(400).json({ errors });
  const s = { id: nextId++, ...req.body };
  students.push(s);
  res.status(201).json(s);
});
app.delete("/api/students/:id", (req, res) => {
  const i = students.findIndex((x) => x.id === Number(req.params.id));
  if (i < 0) return res.status(404).json({ error: "not found" });
  students.splice(i, 1);
  res.status(204).end();
});
app.get("/api/crash", () => { throw new Error("database down"); });
app.use((err, req, res, next) => {                // error handler
  console.log("  !! error:", err.message);
  res.status(500).json({ error: "internal error" });
});
module.exports = app;
