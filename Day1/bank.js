const bankName = "Deprovic microfinance Bank";

function greetCustomer(name) {
    return `Welcome to ${bankName}, ${name}!`;
}

function addNumber(a,b) {
    return a + b;
}

function subNuber(a,b) {
    return a - b;
}

const customerData = [
    {id: 1, name: "John Doe", accountNumber: "1234567890", balance: 5000 },
    {id: 2, name: "Jane Smith", accountNumber: "0987654321", balance: 7500 },
    {id: 3, name: "Alice Johnson", accountNumber: "1122334455", balance: 3000 },
];

const transactionHistory = [
    { accountNumber: "1234567890", transactions: [ { type: "deposit", amount: 2000, date: "2023-01-15" }]},
    { accountNumber: "0987654321", transactions: [{type: 'withdrawal', amount: 1500, date: '2023-02-20'}]},
    {accountNumber: "1122334455", transactions: [{type: 'deposit', amount: 1000, date: '2023-03-10'}]}
    ]

    console.log(greetCustomer("Emily Davis"));
    console.log(addNumber(10, 20));
    console.log(subNuber(30, 15));
    

