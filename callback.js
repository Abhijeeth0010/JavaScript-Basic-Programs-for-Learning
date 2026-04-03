//HOF function
function order(callprepare) {
    console.log("Orders food");
    callprepare();
}

//Callback function --> is a function that is passed as parameter to another function
function prepare() {
    console.log("Order is being prepared");
}

order(prepare);