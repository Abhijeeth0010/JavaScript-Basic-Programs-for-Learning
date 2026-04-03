//1. Open Book MY Show - 2s
//2. Select the Movie - 3s
//3. Select the seat - 4s
//4. Book the tickets - 1s

p = new Promise((resolve, reject) => {
    let app = "BMS";
    if (app === "BMS") {
        resolve();
    } else {
        reject(new Error("BMS not found"));
    }
})
p.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Open BMS");
            resolve();
        }, 2000);
    });
})
.then(() => {
    return  new Promise((resolve) => {
        setTimeout(() => {
            console.log("Select the Movie");
            resolve();
        }, 3000);
    });
})
.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Select the seat");
            resolve();
        }, 4000);
    });
})
.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Book Tickets");
            resolve();
        }, 1000);
    });
})
.catch((e) => {
    console.log("Error ", e.message);
})
.finally(() => {
    console.log("Close BMS");
});

//--------------------------------------------------------------------
