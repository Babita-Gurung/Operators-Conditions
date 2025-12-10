//arithmetic operators +, /, *, -
let a = 5;
let b = 2;
console.log(a+b)

//modulus
let c = 5;
let d = 2;
console.log(a%b)

//exponentiation
let e = 3;
let f = 4;
console.log(e ** f) // 3 ^ 4

//unary operators
let g = 1;
console.log(g + 1);
g = 1;
console.log(g++); //prints 1
console.log(g); //prints 2

g = 1;
console.log(++g); //prints 2
console.log(g); //prints 2

//++g preincrement
//g++ post increment

//************************************************************************************ 

//Assignment operators
let h = 5;
let i = 6;
h+=5 //same as doing h = h + 5;
console.log(h);

//************************************************************************************ */
//comparison operators
/*
equal to ==
not equal to !=

*/

let j = 5;
let k = "5";
console.log("j == k ",j == k)
console.log("j === k ",j === k)
console.log("j !== k ",j !== k)

//**************************************************************************** */

//Ternary operators
//condition ? true output : false output
//compact version of if else

let age = 26;

console.log(age >= 25 ? "a is greater than 25" : "a is less than 25");

//******************************************************************************** */
//Practice 1
//alert("hello");//one time pop up

let number = prompt("Enter a number");

console.log(number%5 == 0 ? "Number is mulple of 5" : "Number is not mulple of 5");

//******************************************************************************** */
//Practice 2

let score = prompt("Enter you score");

if(score >= 80 && score <=100){
console.log("A");
} else if (score >= 70 && score <=89){
console.log("B");
}else if (score >= 60 && score <=69){
console.log("C");
}else if (score >= 50 && score <=59){
console.log("D");
} else {
    console.log("F")
}