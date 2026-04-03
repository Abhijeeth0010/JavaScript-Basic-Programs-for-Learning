//Asynchronous function

// setTimeout(() => {
//     console.log("Open Book My show");
// }, 3000);

// setTimeout(() => {
//     console.log("Search Movie");
// }, 2000);

// setTimeout(() => {
//     console.log("Select Seats");
// }, 5000);

// setTimeout(() => {
//     console.log("Ticket Booked");
// }, 1000);

// Synchronous function

setTimeout(() => {
    console.log("Step 1: Open Book My Show");
    setTimeout(() => {
        console.log("Step2: Search Movies");
        setTimeout(() => {
            console.log("Step3: Seats");
            setTimeout(() => {
                console.log("Step4: Movie watched")
            }, 1000);
        }, 5000);
    }, 3000);
}, 2000);