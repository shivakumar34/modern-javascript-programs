// traffic.js: a generator as a state machine
function* trafficLight() {
  while (true) {
    yield { colour: "green", seconds: 30 };
    yield { colour: "amber", seconds: 5 };
    yield { colour: "red", seconds: 35 };
  }
}
const light = trafficLight();
let clock = 0;
for (let i = 0; i < 7; i++) {
  const { colour, seconds } = light.next().value;
  console.log(`t=${String(clock).padStart(3)}s  ${colour.padEnd(5)}` +
              ` for ${seconds}s`);
  clock += seconds;
}
console.log("one full cycle takes 70 s; after 7 phases t =", clock);
