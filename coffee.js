let stock = {
    coffee: ["cc", "l", "e"],
    sugar: ["brown", "white", "brown"],
    cup: ["l", "m", "s"],
};

let order = (coffeename, call_prepare) => {
    setTimeout(() => {
        console.log(`${stock.coffee.coffeename} was selected by customer`);
        call_prepare();
    }, 2000);
}

let prepare = () => {
    setTimeout(() => {
        console.log("Preparation Started");
        setTimeout(() => {
            console.log("Add Milk and Coffee");
            setTimeout(() => {
                console.log(`${stock.sugar[1]} Selected`);
                setTimeout(() => {
                    console.log("Then Boil and Filter");
                    setTimeout(() => {
                        console.log(`${stock.cup[0]} was selected add it`);
                        setTimeout(() => {
                            console.log(`Coffee Served`);
                        }, 1000);
                    }, 1000); 
                }, 4000);
            }, 1000);
        }, 3000); 
    }, 0);
}

order(1, prepare);