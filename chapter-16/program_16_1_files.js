// files.js: reading and writing files with node:fs/promises
const fs = require("node:fs/promises");
const path = require("node:path");
async function main() {
  const dir = path.join(".", "data");
  await fs.mkdir(dir, { recursive: true });
  const file = path.join(dir, "students.json");
  const students = [{ roll: 1, name: "Asha", cgpa: 8.7 },
                    { roll: 2, name: "Ravi", cgpa: 9.1 }];
  await fs.writeFile(file, JSON.stringify(students, null, 2));
  console.log("wrote", file);
  const loaded = JSON.parse(await fs.readFile(file, "utf8"));
  loaded.push({ roll: 3, name: "Kiran", cgpa: 9.3 });
  await fs.writeFile(file, JSON.stringify(loaded, null, 2));
  const when = new Date(2026, 0, 5).toISOString();
  const log = path.join(dir, "log.txt");
  await fs.appendFile(log, `added Kiran ${when}\n`);
  const info = await fs.stat(file);
  console.log("size:", info.size, "bytes | records:", loaded.length);
  console.log("files in data:", (await fs.readdir(dir)).sort());
  try {
    await fs.readFile("data/missing.json", "utf8");
  } catch (e) {
    console.log("missing file:", e.code);
  }
  console.log("arguments:", process.argv.slice(2),
              "| NODE_ENV:", process.env.NODE_ENV ?? "(not set)");
}
main();
