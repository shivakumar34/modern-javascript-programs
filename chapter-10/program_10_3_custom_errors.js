// custom_errors.js: defining and handling your own error types
class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}
class InsufficientFundsError extends Error {
  constructor(balance, amount) {
    super(`cannot withdraw ${amount}; balance is ${balance}`);
    this.name = "InsufficientFundsError";
    this.shortBy = amount - balance;
  }
}
function withdraw(account, amount) {
  if (typeof amount !== "number" || Number.isNaN(amount)) {
    throw new ValidationError("amount", "amount must be a number");
  }
  if (amount <= 0) {
    throw new ValidationError("amount", "amount must be positive");
  }
  if (amount > account.balance) {
    throw new InsufficientFundsError(account.balance, amount);
  }
  account.balance -= amount;
  return account.balance;
}
const acc = { owner: "Asha", balance: 5000 };
for (const amt of [1200, -5, "100", 9000]) {
  try {
    console.log(`withdraw ${amt}: balance now ${withdraw(acc, amt)}`);
  } catch (e) {
    if (e instanceof ValidationError) {
      console.log(`invalid input (${e.field}): ${e.message}`);
    } else if (e instanceof InsufficientFundsError) {
      console.log(`refused: ${e.message}, short by ${e.shortBy}`);
    } else {
      throw e;                               // unknown: pass it on
    }
  }
}
