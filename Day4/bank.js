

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
    { id: Math.random(), customerID: 2, name: "Jane Smith", accountNumber: "0987654321", balance: 17500 },
    { id: Math.random(), customerID: 3, name: "Alice Johnson", accountNumber: "1122334455", balance: 3000 },
];

function addCustomer(id, name, accountNumber, balance) {
    customerData.push({ id, name, accountNumber, balance });
}

function customerNames() {
    return customerData.map(customer => customer.name);
}

function deposit (customerID, amount){
   const call = customerData.find((lookup) => lookup.customerID === customerID)
   if (amount <= 0){
    return console.log('invalid amount')
   }else if (call) {
    sum = call.balance + amount
    console.log(object = { ...call, balance: sum })
   }
   
}

function withdrawal (customerID, amount){
    const call = customerData.find(lookup => lookup.customerID === customerID)
    remove = call.balance - amount
    if (remove < 0){
        return console.log('Add more ')
    }else if (remove < amount){
        return console.log('insufficient balance')
    }

    console.log(remove)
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

function updateTransaction(customerID, type, amount) {
    const update = newTransaction.find((lookup) => lookup.customerID === customerID)
    update.type = type
    update.amount = amount
    return update
}

function addTransaction(customerID, type, amount) {
    newTransaction.push({ id: Math.random(), customerID, type, amount });
}

function createTransaction(customerID, type, amount) {
    newTransaction.push({ id: Math.random(), customerID, type, amount });
}

function getTransactionByCustomerID(customerID) {
    return newTransaction.filter(transactions => transactions.customerID === customerID);
    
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

function getCurrentBalance(customerID){
    customerData.map((data) => {
        if(data.customerID === customerID){
            console.log("Current balance:", data.balance)
        }
    })
}

for (i in newTransaction){
    console.log(newTransaction[i]);
}

console.log(greetCustomer("Emily Davis"));
console.log(addNumber(10, 20));
console.log(subNuber(30, 15));

addCustomer(Math.random(), "Emily Davis", "5566778899", 6000);
console.log(customerData);

console.log(customerNames())

findCustomer(1)

console.log(addTransaction(4, "deposit", 4000));
console.log(newTransaction)

console.log(countTransaction())

withdrawal(2, 8000)

console.log(newTransaction)
updateTransaction(2, "deposit", 2121)
console.log(newTransaction)

getCurrentBalance(1)

deposit(3, 3000)

createTransaction(1, "withdrawal", 2000)
createTransaction(1, "deposit", 4000)
createTransaction(1, "deposit", 1000)
console.log('dddddddddddddddd',newTransaction)



console.log('aaaaaaaaaa',getTransactionByCustomerID(2))

// day 4 loop
console.log('class 4')

for (i in customerData){
    main = customerData[i].balance
    console.log(main)
}

function calcDeposit(customerID){
    let total = 0
    for (i in newTransaction){
        if (newTransaction[i].type === 'deposit' && newTransaction[i].customerID === customerID){
            total += newTransaction[i].amount
        }
    }
    console.log(total);
}
console.log(newTransaction);
calcDeposit(1)

function calcWithdrawal(customerID){
    let total = 0
    for (i in newTransaction){
        if(newTransaction[i].type === 'withdrawal' && newTransaction[i].customerID === customerID){
            total += newTransaction[i].amount
        }
    }
    console.log(total);
}

function status (customerID){
    for (i in customerData){
        if (customerData[i].customerID === customerID && customerData[i].balance > 10000){
            console.log(`${customerData[i].name} is a rich customer`)
        } else if (customerData[i].customerID === customerID && customerData[i].balance < 10000){
            console.log(`${customerData[i].name} is a poor customer`)
    }
}}

function handleNetBal(customerID){
    totaldeposit = 0
    totalwithdrawal = 0
    netbal = 0
    for (i in newTransaction){
        if (newTransaction[i].type === 'deposit' && newTransaction[i].customerID === customerID){
            totaldeposit += newTransaction[i].amount
            console.log(totaldeposit)
        } else if (newTransaction[i].type === 'withdrawal' && newTransaction[i].customerID === customerID){
            totalwithdrawal += newTransaction[i].amount
            console.log(totalwithdrawal)
        }
    }
    netbal = totalwithdrawal - totaldeposit
    return console.log('net balance is', netbal)
}

function custBalance(){
    output = []
    customerData.map((data)=> {
        output.push({balance: data.balance})
        
    })
    return console.log({output})
}

createTransaction(2, "withdrawal", 5000)
createTransaction(2, "withdrawal", 3000)
createTransaction(2, "withdrawal", 2000)
// console.log('nnnnnnnnnnnnnnnn',newTransaction)
calcWithdrawal(2)
console.log('oya na')
handleNetBal(2)

console.log('qqqqqqqqqqq',customerData)

status(1)

custBalance()
