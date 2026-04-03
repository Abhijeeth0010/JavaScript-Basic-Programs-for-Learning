const products = ["Mobile", "Tablet", "Laptop"];

const displayItems = products.map((product) =>
    `<li> ${product} </li>`
);

console.log(displayItems);