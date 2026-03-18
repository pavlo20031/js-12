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