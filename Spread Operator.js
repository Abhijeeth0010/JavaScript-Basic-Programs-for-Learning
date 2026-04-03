const arr1 = [1, 2, 3, 4, 5];
const arr2 = [6, 7, 8, 9, 10];

const merged = arr1.concat(arr2);
// console.log(merged);
// -----------------------
//Spread Operator
const merged1 = [...arr1, ...arr2];
console.log(merged1);

const obj1 = {
    name : "Mahesh",
    age : 22,
};

const obj2 = {
    hobbies : ["dancing", "swimming"],
};

const user = {...obj1, ...obj2, email : "ghapagap.com"};
console.log(user);