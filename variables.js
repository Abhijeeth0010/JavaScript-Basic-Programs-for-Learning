var a = 10;
a = 34;
var a = 47;
console.log(a); // Output: 47

var x;
console.log(x); // Output: Undefined


let b = 20;
b = 45;
// let b = 73 (This will throw error)
console.log(b);

//Dynamicallu Typed
var z = 20;
z = "Hello";
z = true;
console.log(z); // output: true
console.log(typeof z); //datatype of z i.e, boolean

const pi = 3.14;
//pi = 2.33;
console.log(pi);

var d = 10 / 0;
console.log(d); //Output: Infinity
console.log(typeof d); //Output: number

var d = 0 / 10;
console.log(d); //Output: 0

var d = 0 / 0;
console.log(d); //Output: NaN (Not a Number)
console.log(typeof d); // Output: Number

let num = 20;
