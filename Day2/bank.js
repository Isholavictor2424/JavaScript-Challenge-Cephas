const bankName = "Deprovic microfinance Bank";

function greetCustomer(name) {
    return `Welcome to ${bankName}, ${name}!`;
}

function addNumber(a, b) {
    return a + b;
}

function subNuber(a, b) {
    return a - b;
}

const customerData = [
    { id: Math.random(), customerID: 1, name: "John Doe", accountNumber: "1234567890", balance: 5000 },
    { id: Math.random(), customerID: 2, name: "Jane Smith", accountNumber: "0987654321", balance: 7500 },
    { id: Math.random(), customerID: 3, name: "Alice Johnson", accountNumber: "1122334455", balance: 3000 },
];

function addCustomer(id, name, accountNumber, balance) {
    customerData.push({ id, name, accountNumber, balance });
}

function customerNames() {
    return customerData.map(customer => customer.name);
}


const findCustomer = (cutId) => {
    let customer = {}
    customerData.map((data) => {
        if (data.customerID === cutId) {
            customer = data
            return console.log('customer details', customer)

        }
    })
};

function addTransaction(customerID, type, amount) {
    newTransaction.push({ id: Math.random(), customerID, type, amount });
}

function countTransaction() {
    return newTransaction.length;
}

const transactionHistory = [
    { accountNumber: "1234567890", transactions: [{ type: "deposit", amount: 2000, date: "2023-01-15" }] },
    { accountNumber: "0987654321", transactions: [{ type: 'withdrawal', amount: 1500, date: '2023-02-20' }] },
    { accountNumber: "1122334455", transactions: [{ type: 'deposit', amount: 1000, date: '2023-03-10' }] }
];

const newTransaction = [
    {id : Math.random(), customerID:1, type: "deposit", amount: 3000},
    {id : Math.random(), customerID:2, type: "withdrawal", amount: 2000},
    {id : Math.random(), customerID:3, type: "deposit", amount: 1500},
]


console.log(greetCustomer("Emily Davis"));
console.log(addNumber(10, 20));
console.log(subNuber(30, 15));

addCustomer(Math.random(), "Emily Davis", "5566778899", 6000);
console.log(customerData);

console.log(customerNames())

findCustomer(1)

console.log(addTransaction(4, "deposit", 4000));
console.log(newTransaction)

for (i in newTransaction){
    console.log(newTransaction[i]);
}

console.log(countTransaction())

