// Async
// setTimeout(() => {
//    console.log("1. Open BMS") 
// }, 2000);
// setTimeout(() => {
//  console.log("2. Search Movie");
// }, 5000);
// setTimeout(() => {
//  console.log("3. Select Seats");
// }, 3000);
// setTimeout(() => {
//  console.log("4. Ticket Booked");
// }, 8000);


// Async- Callback
setTimeout(() => {
    console.log("1. Open BMS");
    setTimeout(() => {
        console.log("2. Select Movie");
        setTimeout(() => {
            console.log("3. Select Seats");
            setTimeout(() => {
                console.log("4. Ticket Booked");
            }, 2000);
        }, 4000);
    }, 2000);
}, 3000);
