// guess.js: guessing a number with a smart strategy (binary search)
const secret = 73;
let low = 1, high = 100, tries = 0, guess;
do {
  guess = Math.floor((low + high) / 2);   // always guess the middle
  tries++;
  if (guess < secret) {
    console.log(`try ${tries}: ${guess} is too low`);
    low = guess + 1;
  } else if (guess > secret) {
    console.log(`try ${tries}: ${guess} is too high`);
    high = guess - 1;
  }
} while (guess !== secret);
console.log(`found ${secret} in ${tries} tries`);
