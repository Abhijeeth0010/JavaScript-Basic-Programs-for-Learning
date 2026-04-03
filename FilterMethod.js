const ages = [3, 42, 23, 9, 18,  23, 12];

const adults = ages.filter((age) => { 
    return age !== 18;
});

console.log(adults)