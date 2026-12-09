// if_else.js: choosing between actions with if, else if and else
function grade(marks) {
  if (marks < 0 || marks > 100) {
    return "invalid";
  } else if (marks >= 90) {
    return "O";
  } else if (marks >= 80) {
    return "A+";
  } else if (marks >= 70) {
    return "A";
  } else if (marks >= 60) {
    return "B";
  } else if (marks >= 40) {
    return "C";
  } else {
    return "F";
  }
}
for (const m of [95, 83, 71, 40, 39, 105]) {
  console.log(`${String(m).padStart(3)} -> ${grade(m)}`);
}
const attendance = 72, marks = 65;
if (marks >= 40) {
  if (attendance >= 75) {
    console.log("Pass");
  } else {
    console.log("Detained: attendance below 75%");
  }
}
