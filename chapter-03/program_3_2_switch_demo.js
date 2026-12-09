// switch_demo.js: choosing among many fixed values
function dayType(day) {
  switch (day) {
    case "Sat":
    case "Sun":
      return "weekend";
    case "Fri":
      return "almost weekend";
    default:
      return "weekday";
  }
}
for (const d of ["Mon", "Fri", "Sat", "Sun"]) {
  console.log(`${d}: ${dayType(d)}`);
}
// forgetting break makes execution "fall through"
const level = 2;
switch (level) {
  case 1:
    console.log("level 1 bonus");
  case 2:
    console.log("level 2 bonus");
  case 3:
    console.log("level 3 bonus");
    break;
  default:
    console.log("no bonus");
}
