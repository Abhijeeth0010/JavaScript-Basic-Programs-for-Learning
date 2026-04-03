let student = 17;
if(student >= 18) {
    console.log("Eligible for Voting");
} else {
    console.log("Bhag Bsdk");
}

let num = 20;
if (num < 0) {
    return "Negative";
} else {
    return "Positive";
}

let marks = 69;
if (marks >= 40) {
    if (marks >= 80) {
        return "Distinction";
    }
}

let grade = "B"; 
switch (grade) {
    case "A":
        console.log("Excellent");
        break;
    case "B":
        console.log("Good");
        break;
    case "C":
        console.log("Average");
        break;
    case "Poor":
        console.log("Good");
        break;
}

let season = 1
switch (season) {
    case 3, 4, 5:
        console.log("Summer");
        break;
    case 11, 12, 1, 2:
        console.log("Winter");
        break;
    case 6, 7, 8, 9, 10:
        console.log("Rainy");
        break;
}
