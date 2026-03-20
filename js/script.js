// User
const user = {
    name: "Pavlo",
    age: 12,
    premium: true,
    hobby: "sleeping",
}
user.mood = "happy";
user.hobby = "skydiving";
user.premium = false;
const res = Object.keys(user);
for (const elem of res) {
    console.log(`${elem}: ${user[elem]}`);
    
}

// Props
const player = {
    name: "Pasha",
    age: 67,
    location: "Grace"
}
const countProps = (obj) => {
    const allProps = Object.entries(player).length;
    console.log(allProps);
};
countProps(player);

// Workers
const workers = {
    Vasyl: 34,
    Lola: 98,
    Mykola: 12,
};

const entries = Object.entries(workers);

const findBestEmployee = (employees) => {
    let total = 0;
    let totalName = "";

    for (const elem of entries) {
        const name = elem[0];   
        const tasks = elem[1];  

        if (total < tasks) {    
            total = tasks;
            totalName = name;
        }
    }

    return `${totalName}: ${total}`;
};

console.log(findBestEmployee(workers)); 



// Salary
const salary = {
    Igor: 30000,
    Ira: 25000,
    Max:40000,
}

function countTotalSalary(employees) {
    let total = 0;
    const allValues = Object.values(employees)

    
for (const item of allValues) {
    total+=item
    }
    return total

}
console.log(countTotalSalary(salary));

// Array of objects
const list = [
  { product: "milk", price: 37, },
  { product: "juice", price: 48, },
  { product: "energy bar", price: 67, }
];

const getAllPropValues = (arr, prop) => {
    let res = [];
    for (const elem of arr) {
        if (elem[prop] !== undefined) {
            res.push(elem[prop])
        }
    }
    return res;
}

console.log(getAllPropValues(list, "product"));
console.log(getAllPropValues(list, "price"));

// Products

const products = [
    { name: "apple", price: 35, quantity: 2,},
    { name: "bread", price: 45, quantity: 5,},
    { name: "kinder", price: 90, quantity: 3,}
];

const calculateTotalPrice = (allProducts, productName) => {
    let total = 0;
    for (const elem of allProducts) {
        if (elem.name === productName) {
            total = elem.price * elem.quantity;
        }
    }
    return total;
}
console.log(calculateTotalPrice(products, "kinder"));
console.log(calculateTotalPrice(products, "apple"));
console.log(calculateTotalPrice(products, "bread"));
