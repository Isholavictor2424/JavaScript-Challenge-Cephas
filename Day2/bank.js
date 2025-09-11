// === Bank System ===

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

// Add a new transaction
function addTransaction(customerID, type, amount) {
  newTransactions.push({ id: Math.random(), customerID, type, amount });
}

// Count total transactions
function countTransactions() {
  return newTransactions.length;
}

// === Testing our functions ===

// Greeting
console.log(greetCustomer("Emily Davis"));

// Math operations
console.log("10 + 20 =", addNumbers(10, 20));
console.log("30 - 15 =", subtractNumbers(30, 15));

// Add a new customer
addCustomer(4, "Emily Davis", "5566778899", 6000);
console.log("All Customers:", customerData);

// Get all customer names
console.log("Customer Names:", getCustomerNames());

// Find a specific customer
findCustomer(1);

// Add a transaction
addTransaction(4, "deposit", 4000);
console.log("New Transactions:", newTransactions);

// Log all transactions individually
newTransactions.forEach((txn, index) => {
  console.log(`Transaction ${index + 1}:`, txn);
});

// Count total transactions
console.log("Total Transactions:", countTransactions());
