// fee_calculator.js: a worked example combining types and operators
const formInput = { tuition: "125000", hostel: "65000",
                    transport: "", scholarshipPct: "25" };
const tuition = Number(formInput.tuition);
const hostel = Number(formInput.hostel);
const transport = Number(formInput.transport) || 0;   // "" becomes 0
const pct = Number(formInput.scholarshipPct);
const wrongTotal = formInput.tuition + formInput.hostel;  // strings!
console.log("wrong total (strings joined):", wrongTotal);
const gross = tuition + hostel + transport;
const scholarship = Math.round((tuition * pct) / 100);
const net = gross - scholarship;
const inInstalments = net % 2 === 0 ? net / 2 : Math.ceil(net / 2);
const isHigh = net > 150000;
console.log(`gross        : Rs ${gross}`);
console.log(`scholarship  : Rs ${scholarship} (${pct}% of tuition)`);
console.log(`net payable  : Rs ${net}`);
console.log(`2 instalments: Rs ${inInstalments} each`);
console.log(`high fee?    : ${isHigh}`);
console.log(`type check   : ${typeof gross}, ${Number.isFinite(net)}`);
