function createBankAccount() {
  let balance = 1000;

  function deposit() {
    let amount = Number(prompt("Enter deposit amount:"));

    balance += amount;

    alert(`Amount deposited! New balance: ${balance}`);
  }

  function withdraw() {
    let amount = Number(prompt("Enter withdrawal amount:"));

    if (amount > balance) {
      alert("Insufficient balance!");
    } else {
      balance -= amount;
      alert(`Withdrawal successful! Remaining balance: ${balance}`);
    }
  }

  function getBalance() {
    alert(`Your current balance is: ${balance}`);
  }

  let choice = prompt(
    "Choose an option:\n1. Deposit\n2. Withdraw\n3. Get Balance"
  );

  switch (choice) {
    case "1":
      deposit();
      break;

    case "2":
      withdraw();
      break;

    case "3":
      getBalance();
      break;

    default:
      alert("Invalid option!");
  }
}

createBankAccount();