// === Bank System ===

// --- Day 1 & 2 Functions ---
const bankName = "Deprovic Microfinance Bank";

// Basic utility functions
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
  { id: Math.random(), customerID: 2, name: "Jane Smith", accountNumber: "0987654321", balance: 17500 },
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

// --- Transactions ---
const transactionHistory = [
  { accountNumber: "1234567890", transactions: [{ type: "deposit", amount: 2000, date: "2023-01-15" }] },
  { accountNumber: "0987654321", transactions: [{ type: "withdrawal", amount: 1500, date: "2023-02-20" }] },
  { accountNumber: "1122334455", transactions: [{ type: "deposit", amount: 1000, date: "2023-03-10" }] },
];

const newTransactions = [
  { id: Math.random(), customerID: 1, type: "deposit", amount: 3000, transactionID: generateTransactionID()},
  { id: Math.random(), customerID: 2, type: "withdrawal", amount: 2000, transactionID: generateTransactionID()},
  { id: Math.random(), customerID: 3, type: "deposit", amount: 1500, transactionID: generateTransactionID()},
];

function addTransaction(customerID, type, amount) {
  newTransactions.push({ id: Math.random(), customerID, type, amount });
}

function createTransaction(customerID, type, amount) {
  newTransactions.push({ id: Math.random(), customerID, type, amount });
}

function getTransactionByCustomerID(customerID) {
  return newTransactions.filter(t => t.customerID === customerID);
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

function countTransactions() {
  return newTransactions.length;
}

// --- Day 3 Functions (New Features) ---
function deposit(customerID, amount) {
  const customer = customerData.find(c => c.customerID === customerID);
  if (!customer) return console.log("Customer not found");
  if (amount <= 0) return console.log("Invalid amount");

  customer.balance += amount;
  console.log("Deposit successful:", customer);
}

function withdrawal(customerID, amount) {
  const customer = customerData.find(c => c.customerID === customerID);
  if (!customer) return console.log("Customer not found");

  const newBalance = customer.balance - amount;
  if (newBalance < 0) return console.log("Add more funds");
  if (amount > customer.balance) return console.log("Insufficient balance");

  customer.balance = newBalance;
  console.log("Withdrawal successful. New balance:", newBalance);
}

function getCurrentBalance(customerID) {
  const customer = customerData.find(c => c.customerID === customerID);
  if (customer) console.log("Current balance:", customer.balance);
}

// --- Day 4 Functions ---
function calcDeposit(customerID) {
  let total = 0;
  for (const txn of newTransactions) {
    if (txn.type === "deposit" && txn.customerID === customerID) {
      total += txn.amount;
    }
  }
  console.log(`Total deposits for Customer ${customerID}:`, total);
}

function calcWithdrawal(customerID) {
  let total = 0;
  for (const txn of newTransactions) {
    if (txn.type === "withdrawal" && txn.customerID === customerID) {
      total += txn.amount;
    }
  }
  console.log(`Total withdrawals for Customer ${customerID}:`, total);
}

function status(customerID) {
  const customer = customerData.find(c => c.customerID === customerID);
  if (!customer) return console.log("Customer not found");

  if (customer.balance > 10000) {
    console.log(`${customer.name} is a rich customer`);
  } else {
    console.log(`${customer.name} is a poor customer`);
  }
}

function addBonus() {
  for (let customer of customerData) {
    if (customer.balance > 10000) {
      customer.balance += 500;
      console.log("Bonus added:", customer);
    }
  }
}

function handleNetBal(customerID) {
  let totalDeposit = 0;
  let totalWithdrawal = 0;

  for (const txn of newTransactions) {
    if (txn.customerID === customerID) {
      if (txn.type === "deposit") totalDeposit += txn.amount;
      else if (txn.type === "withdrawal") totalWithdrawal += txn.amount;
    }
  }

  const netBalance = totalDeposit - totalWithdrawal;
  console.log(`Net balance for Customer ${customerID}:`, netBalance);
}

function custBalance() {
  const output = customerData.map(c => ({ balance: c.balance }));
  console.log({ output });
}

// --- Testing & Logs ---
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

withdrawal(2, 8000);
updateTransaction(2, "deposit", 2121);
getCurrentBalance(1);
deposit(3, 3000);

createTransaction(1, "withdrawal", 2000);
createTransaction(1, "deposit", 4000);
createTransaction(1, "deposit", 1000);

console.log("Customer 2 Transactions:", getTransactionByCustomerID(2));

// Day 4 Tests
console.log("=== Day 4 Tests ===");
customerData.forEach(c => console.log("Balance:", c.balance));

calcDeposit(1);
calcWithdrawal(2);
handleNetBal(2);
status(1);
custBalance();
addBonus();


// day 5
function addCustomerWithNB(name, balance) {
  customerData.push({ id: Math.random(), customerID: customerData.length + 1, name, accountNumber: generateAccountNumber(), balance });
  console.log(customerData)
}
function generateTransactionID(){
    return Math.floor(100000 + Math.random() * 900000).toString();
}

function removeCustomer(customerID) {
    const index = customerData.filter((pop) => pop.customerID !== customerID);
    if (index) {
        console.log("Customer removed successfully");
        return index;
    } else {
        console.log("Customer not found");
        return null;
    }
   
}

function generateAccountNumber() {
  return Math.floor(1000000000 + Math.random() * 9000000000).toString();
}

function customerSummary(customerID){
  let summary = {};
    const customer = customerData.find(c => c.customerID === customerID);
    if (!customer) return console.log("Customer not found");

    const deposits = newTransactions.filter(t => t.type === 'deposit' && t.customerID === customerID);
    const withdrawals = newTransactions.filter(t => t.type === 'withdrawal' && t.customerID === customerID);


    const totdep = newTransactions.reduce((acc,txn) => acc + txn.amount,0);
    const totwithdrawl = newTransactions.reduce((acc,txn) => acc + txn.amount,0);
    summary.name = customer.name;
    summary.balance = customer.balance;
    summary.totalDeposits = totdep;
    summary.totalWithdrawals = totwithdrawl;
    console.log(summary)
}

function bankTotalBalance(){
  const totalbalance = customerData.reduce((acc, customer) => acc + customer.balance,0);
  console.log('Total Bank Balance:', totalbalance)
}
console.log('sssssss', generateAccountNumber());
addCustomerWithNB("New Customer", 7000);
console.log(generateTransactionID())
console.log(newTransactions)
console.log(customerData)
console.log('tttt', removeCustomer(1))
customerSummary(2);
bankTotalBalance();