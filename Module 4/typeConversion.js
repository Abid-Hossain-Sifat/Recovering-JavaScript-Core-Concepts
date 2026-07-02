
// task 1 
console.log("10"+5); //105
console.log("10"-5); //5
console.log("10"*5); //50
console.log("10"/5); //2
console.log(true+5); //6
console.log(false+10); //10
console.log("20"+ true); // 20 true


// task 2 
let num = "150";
console.log (num) //150
console.log (typeof num) // string
num = Number(num)
console.log (num) // 150
console.log(typeof num) // number


let price = 500;
console.log (typeof price); //number
price = String (price); 
console.log (price) //500
console.log (typeof price) // string
price = Boolean (price);
console.log (price) //true
console.log (typeof price) // boolean

let value = "99.75"
console.log (typeof value) // string
value = parseInt (value)
console.log (value) //99
console.log (typeof value) //number
value = parseFloat (value);
console.log (value); //99
console.log (typeof value) // number


let empty ="";
console.log (empty); // 
console.log (typeof empty); //string
empty = Boolean (empty);
console.log (empty) // false
console.log (typeof value); // number

// // task 3 
// Boolean(0) //false
// Boolean(1) //true
// Boolean("") //false
// Boolean(" ") //true
// Boolean("JavaScript") // true
// Boolean([]) // true
// Boolean({}) // true
// Boolean(null) // false
// Boolean(undefined) // false
// Boolean(Nan) // False


// Task 4 
let firstName = "Abid";
console.log (typeof firstName); // string
let age = "20";
console.log (typeof age) // string
age = Number(age);
console.log (typeof age) // number
let isStudent = "true";
console.log (typeof isStudent) // string
isStudent = Boolean (isStudent)
console.log (typeof isStudent) //boolean
let city;
console.log (typeof city) // undefined
console.log (city) // undefined


// task 5 
let a = "15";
let b = 5;

console.log (a+b); // 155
console.log (a-b); // 10
console.log (a*b) // 75
console.log (a/b) // 3
console.log (a % b) // 0

// task 6 
let productPrice = "1200";
let quantity = "3"
productPrice = Number (productPrice);
quantity = Number (quantity);
totalPrice = productPrice * quantity;
console.log (totalPrice) // 3600

// Task 7 
let username = "";
let email = "itzabid006@gmail.com";

let final = username === "" ? "No userName" : "Username found"
console.log (final) //No userName

let result = email === "" ? "No email Found" : "Email Found"
console.log (result); //Email Found


// Task 8 
let firstNumber = "50";
let secondNumber = 20;
let discount = "10";

firstNumber = Number (firstNumber);
discount = Number (discount);

let total_Price = firstNumber + secondNumber;
let afterDiscount = total_Price - discount;
console.log (afterDiscount) // 60
console.log (typeof afterDiscount) // number

let valid = afterDiscount >= 50 ? "Valid price" : "Invalid Price"
console.log (valid) //Valid price


// Bonus
console.log ("5" + 5 -2); // my guess is 53;
console.log (Number("20") + "5"); // my guess 205, 20 Number e convert hocche kintu 5 to hocche na.
console.log (Boolean("false")) // my guess true
console.log (Number(true) + Number(false)) // 1 karon true er value 1;
console.log ("10" * "5") // my guess 50

