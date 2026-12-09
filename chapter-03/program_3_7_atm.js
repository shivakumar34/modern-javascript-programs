// atm.js: a worked example with loops, switch and conditions
let balance = 5000;
const PIN = "4321";
const transactions = [
  { pin: "1111" }, { pin: "4321", type: "withdraw", amount: 1500 },
  { pin: "4321", type: "withdraw", amount: 7000 },
  { pin: "4321", type: "deposit", amount: 2500 },
  { pin: "4321", type: "balance" }, { pin: "4321", type: "transfer" },
];
let wrongPins = 0;
for (const t of transactions) {
  if (t.pin !== PIN) {
    wrongPins++;
    console.log(`wrong PIN (${wrongPins} of 3)`);
    if (wrongPins === 3) break;
    continue;
  }
  switch (t.type) {
    case "withdraw":
      if (t.amount % 100 !== 0) console.log("amount must be in 100s");
      else if (t.amount > balance) console.log("insufficient balance");
      else { balance -= t.amount; console.log(`withdrew ${t.amount}`); }
      break;
    case "deposit":
      balance += t.amount;
      console.log(`deposited ${t.amount}`);
      break;
    case "balance":
      console.log(`balance is ${balance}`);
      break;
    default:
      console.log(`unknown transaction "${t.type}"`);
  }
}
