/*

Given the array below, write code to: 
1. Add 'pineapple' to the end
2. Remove the first item
3. Log the updated array and its length

*/

const fruits = ["mango", "orange", "banana"];
fruits.push("pineapple"); //adds 'pineapple' to the end of the array
console.log(fruits);

fruits.shift(); //removes the first item in the array
console.log(fruits);
console.log(fruits.length);


