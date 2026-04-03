const person = {
    name : "lodu lalit",
    email : "lalitIsLodu@yahoo.com",
    age : 45
};

// console.log(person["email"]);

const {name : userName , age, email} = person;

console.log(userName, age, email);
