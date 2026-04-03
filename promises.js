p = new Promise((resolve, reject) => {
    setTimeout(() => {
        let app = "BMS";
        if (app === "BMS") {
            resolve("Open BMS");
        } else {
            reject(new Error("BMS not found"));
        }
    }, 2000);
});

p.then((app) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`Opened ${app}`);
            resolve();
        }, 2000);
    });
})
.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`Search for  movie`);
            resolve();
        }, 3000);
    });
})
.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`Book Movie`);
            resolve();
        }, 4000);
    });
})
.catch((err) => {
    console.log("Error.", err.message);
})
.finally(() => {
    setTimeout(() => {
        console.log("Closed Phone");
    }, 5000);
});
