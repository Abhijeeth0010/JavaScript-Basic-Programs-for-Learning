//[] array
let num = [1, 2, 3];
console.log(num);

//constructor - new keyword
let colors = new Array("red", "green", "yello", "pink");
console.log(colors);

//Array method 
colors.push("white"); //add element at last position
console.log(colors);
colors.unshift("orange"); //add element at starting positiom
console.log(colors);
console.log(colors[4]);

colors.pop(); //removes the last element
console.log(colors);
colors.shift(colors); //remove the first element
console.log(colors);

let color = new Array("red", "pink", "blue", "green", "yellow");
console.log(color);
//arrar.splice(start index, deleteCount, item1, item2, .....)
console.log(color.splice(2, 2, "kalu", "lalu"));
console.log(color);


console.log(color.slice(1, 3)); // 0 to n - 1 {(1, 2) will return the element 1 itself only}

let fruits = ["pineapple", "guava", "apple", "banana", "cherry"];
console.log(fruits.indexOf("banana")); //Fiding index of element

fruits.sort(); //Sorting an array
fruits.reverse();
console.log(fruits);


let letters = ["c", "a", "d", "b"];
letters.sort();

console.log(letters);

//For loop 
let numbers = [1, 2, 3, 4, 5]
for (let i = 0; i < 5; i++) {
    console.log(numbers[i]);
}



let fruit = ["pineapple", "guava", "apple", "banana", "cherry"];
for (let i = 0; i <= fruit.length - 1; i++) {
    console.log(fruit[i]);
}

//for each loop
numbers.forEach(i => console.log(i));


//VIP Function Topics 
//spread operator
let arr = [1, 2, 3];
// let newarr = (...arr);

let arr1 = [1, 2, 3];
arr1.forEach(i => console.log(i * i));

// map functions
let number  = [1, 2, 3, 4];
let squared = number.map(num => num * num);
console.log(squared);

//WAP to sum the number of a given array
let Sum = 0;
let newSum = (number.map(num => Sum += num));
console.log(newSum);

//filters
let num1 = [1, 2, 3, 4, 5];
let evenNumbers = num1.filter(num => num % 2 === 0);
console.log(evenNumbers);
console.log(num1);

//reduce
let num2 = [1, 2, 3, 4];
let sum1 = num2.reduce((sum, num) => sum + num, 0);
console.log(sum1); //Output : 10

//concat
let arr01 = [1, 2];
let arr02 = [3, 4];
let combined = arr02.concat(arr01);
console.log(combined);


//join()
let words = ["Hello", "World", "You", "are", "Chinnar"];
let sentence = words.join(" - ");
console.log(sentence);

//array destruct
let fruit1 = ["pineapple", "guava", "apple", "cherry"];
let [first, second, third] = fruit1;
console.log(first);
console.log(second);
console.log(third);