// What is Variables? 
// => A variable is a container that stores data 

// What is Variable Declaration?
// => Variable declaration means creating a variable

// What is Variable Initialization?
// => initialization means assign a value to a variable.

// What is Variable declaration Keywords?
// => Variable declaration keywords is a keyword used to declare a variable 

// How many variable declaration keywords? 

// => 3 keywords have to decalare a variable. 
// number 1. 

// -------------- var :

// var হচ্ছে পুরনো keyword. Reassign করা যায় না. Redeclare করা যায় না।

// const: যখন value change হবে না তখন const use করা হয়, Reassign করা যায়না, Redeclare করা যায় না. 


// let : এটি সবচেয়ে বেশি use করা হয়, কারণ এটি Reassign করা যায় কিন্তু Redeclare করা যায় না। 


// Reassignment :-
// => change before value 

// Redeclaration :- 
// => Declare multiple variable as same name 

// Naming Convention 

// 1. Use camelCase: firstName, lastName, totalUser. 
// 2. Don't Start with Number: 1user- this is wrong right is user1.
// 3. Don't add Space. 
// 4. This can be use: -, _.
// 5. Use Meaningfull Name



// Task 1: Declare variable 

const name = "Abid Hossain Sifat";
let age = 20;
let isStudent = true;

// Task 2: let or const 

// 1. website Name: 
const websiteName = "Google";

// 2. User score: 
let userScore = 34;

// 3. PI 
const PI = 3.1416;

// 4. Shopping Cart total 
let totalCart = 3;


// Task 3: Reassignment 

// what is the output of this code: 

let price = 100;
price = 200;

console.log(price);

// Output is: 200 


// Task 4: find Error 

// A. 
let age = 20;
let age = 25;

// Ans is: Error. couse let not approve redeclaration.

// B. 
const country = "Bangladesh";
country = "India";

// Ans is: Error. Couse const not approve Reassignment 

// C. 

var name = "Abid";
var name = "Sifat";

// Ans is: output showing Sifat. couse var approve redeclaration 


// Task 5: Naming Convention 

let firstName; // Valid
let first_name; // Valid
let user1; // Valid
let 1user1; // not valid
let total-price; // not valid
let $price; //not confirm but i think this is valid.


// Task 6: 

const name = "Abid Hossain Sifat";
let age = 20;
let isStudent = true;
let Institute = "National Polytechnic Institute";  // you use const but i think i can change my institute anytime thats why i use let.
let isDeveloper = true;


// Bonus Challenge: 

const name = "Abid";
let age = 22;
var country = "Bangladesh";

age = 23;
country = "India";
name = "Sifat";

let age = 24;

// ans is: total 2 error in this code.
// Error 1: in this line: name = "sifat" 
// Error 2: in this line: let age = 24; 
// Final age = 22; country = "India" 


