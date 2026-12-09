// first_class.js: functions are values
const shout = (s) => s.toUpperCase() + "!";
const whisper = (s) => s.toLowerCase() + "...";
function speak(text, style) {           // receives a function
  return style(text);
}
console.log(speak("Hello", shout), speak("Hello", whisper));
function multiplier(factor) {           // returns a function
  return (x) => x * factor;
}
const double = multiplier(2), triple = multiplier(3);
console.log("double(7) =", double(7), "| triple(7) =", triple(7));
const marks = [72, 85, 64, 91];
console.log("with GST:", [100, 250].map((p) => p * 1.18));
console.log("passed:", marks.filter((m) => m >= 70));
const ops = { add: (a, b) => a + b, sub: (a, b) => a - b };
for (const name in ops) console.log(name, ops[name](10, 4));
