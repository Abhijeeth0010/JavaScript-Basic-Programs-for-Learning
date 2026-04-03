try {
    abc();
} catch(er) {
    console.log(er.message);
} finally {
    console.log("close function");
}

//Throw 
function agevalidation(age) {
    if (age < 18) {
        throw new Error("Under Age.");
    } else {
        console.log("Valid Age");
    }
    console.log(e.message);
}

try { 
    agevalidation(12);
} catch(e) {
    console.log("Error is: ", e.message);
}