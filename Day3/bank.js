// === Bank System ===

// --- Day 1 & 2 Functions ---
// Bank details
const bankName = "Deprovic Microfinance Bank";

// Utility functions
function greetCustomer(name) {
  return `Welcome to ${bankName}, ${name}!`;
}

function addNumbers(a, b) {
  return a + b;
}

function subtractNumbers(a, b) {
  return a - b;
}

// Customer Data
const customerData = [
  { id: Math.random(), customerID: 1, name: "John Doe", accountNumber: "1234567890", balance: 5000 },
  { id: Math.random(), customerID: 2, name: "Jane Smith", accountNumber: "0987654321", balance: 7500 },
  { id: Math.random(), customerID: 3, name: "Alice Johnson", accountNumber: "1122334455", balance: 3000 },
];

// Add a new customer
function addCustomer(customerID, name, accountNumber, balance) {
  customerData.push({ id: Math.random(), customerID, name, accountNumber, balance });
}

// Get all customer names
function getCustomerNames() {
  return customerData.map(customer => customer.name);
}

// Find a customer by ID
function findCustomer(customerID) {
  const customer = customerData.find(c => c.customerID === customerID);
  if (customer) {
    console.log("Customer details:", customer);
    return customer;
  } else {
    console.log("Customer not found.");
    return null;
  }
}

// Transaction History
const transactionHistory = [
  { accountNumber: "1234567890", transactions: [{ type: "deposit", amount: 2000, date: "2023-01-15" }] },
  { accountNumber: "0987654321", transactions: [{ type: "withdrawal", amount: 1500, date: "2023-02-20" }] },
  { accountNumber: "1122334455", transactions: [{ type: "deposit", amount: 1000, date: "2023-03-10" }] },
];

// Current Transactions
const newTransactions = [
  { id: Math.random(), customerID: 1, type: "deposit", amount: 3000 },
  { id: Math.random(), customerID: 2, type: "withdrawal", amount: 2000 },
  { id: Math.random(), customerID: 3, type: "deposit", amount: 1500 },
];

// Add a transaction
function addTransaction(customerID, type, amount) {
  newTransactions.push({ id: Math.random(), customerID, type, amount });
}

// Count total transactions
function countTransactions() {
  return newTransactions.length;
}

// --- Day 3 Functions (New Features) ---
function deposit(customerID, amount) {
  const customer = customerData.find(c => c.customerID === customerID);
  if (!customer) {
    return console.log("Customer not found");
  }
  if (amount <= 0) {
    return console.log("Invalid amount");
  }

  customer.balance += amount;
  console.log("Deposit successful:", { ...customer });
}

function withdrawal(customerID, amount) {
  const customer = customerData.find(c => c.customerID === customerID);
  if (!customer) {
    return console.log("Customer not found");
  }

  const remainingBalance = customer.balance - amount;
  if (remainingBalance < 0) {
    return console.log("Add more funds");
  }
  if (amount > customer.balance) {
    return console.log("Insufficient balance");
  }

  customer.balance = remainingBalance;
  console.log("Withdrawal successful. New balance:", remainingBalance);
}

function updateTransaction(customerID, type, amount) {
  const transaction = newTransactions.find(t => t.customerID === customerID);
  if (transaction) {
    transaction.type = type;
    transaction.amount = amount;
    console.log("Transaction updated:", transaction);
    return transaction;
  } else {
    console.log("Transaction not found");
    return null;
  }
}

function createTransaction(customerID, type, amount) {
  newTransactions.push({ id: Math.random(), customerID, type, amount });
}

function getTransactionByCustomerID(customerID) {
  return newTransactions.filter(t => t.customerID === customerID);
}

function getCurrentBalance(customerID) {
  const customer = customerData.find(c => c.customerID === customerID);
  if (customer) {
    console.log("Current balance:", customer.balance);
    return customer.balance;
  } else {
    console.log("Customer not found");
    return null;
  }
}

// === Testing our functions ===

// Day 1 & 2 Tests
console.log(greetCustomer("Emily Davis"));
console.log("10 + 20 =", addNumbers(10, 20));
console.log("30 - 15 =", subtractNumbers(30, 15));

addCustomer(4, "Emily Davis", "5566778899", 6000);
console.log("All Customers:", customerData);

console.log("Customer Names:", getCustomerNames());
findCustomer(1);

addTransaction(4, "deposit", 4000);
console.log("Transactions:", newTransactions);
console.log("Total Transactions:", countTransactions());

// Day 3 Tests
withdrawal(2, 8000);
updateTransaction(2, "deposit", 2121);
getCurrentBalance(1);
deposit(3, 3000);

createTransaction(1, "withdrawal", 2000);
console.log("Updated Transactions:", newTransactions);
console.log("Transactions for Customer 1:", getTransactionByCustomerID(1));
