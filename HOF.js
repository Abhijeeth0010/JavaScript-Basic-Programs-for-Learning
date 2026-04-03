// function x() {
//     var a = 10;
//     return function y() {
//         console.log(a);
//     }
// } 

// var z = x();
// console.log(z);
// z();

function x(callback) {
    var a = 10;
    callback(a);
}

x(function y(num) {
    console.log(num);
});