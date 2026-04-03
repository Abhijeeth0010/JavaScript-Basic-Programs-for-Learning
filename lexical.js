// function x() {
//     var a = 10;
//     function y() {
//         console.log(a);
//     }
//     y();
// }
// x();

let golobalVar = "I'm global";

function outerFunction() {
    let outerVar = "I'm Outer function";

    function innerFunction() {
        let innerVar = "I'm Inner function";

        console.log(golobalVar);
        console.log(outerVar);
        console.log(innerVar);
    }
    innerFunction();
}
outerFunction();