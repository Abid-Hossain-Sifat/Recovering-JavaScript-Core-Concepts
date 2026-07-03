// Task 1 
let age = 22;

if (age >= 18 ){
    console.log ("You are an Adult")
}
// Output: You are an Adult 

let marks = 65;

if (marks >= 33){
    console.log ("Pass")
}
// Output: Pass 

// Task 2 
let isLoggedIn = false;

if (isLoggedIn === true){
    console.log ("Welcome")
} else{
    console.log ("Please Login")
};
// Output: Please Login 

let balance = 500;

if (balance >= 1000){
    console.log ("You can Withdraw")
} else {
    console.log ("Insufficient Balance")
}
// Output: Insufficient Balance 

// Task 3 
let Marks = 78;

if (Marks > 80){
    console.log ("A+")
} else if (Marks > 70){
    console.log ("A")
} else if (Marks > 60){
    console.log ("A-")
} else if (Marks >50){
    console.log("B")
} else if (Marks >40){
    console.log ("C")
} else {
    console.log ("Fail")
}
// Output: A 
// Task 4 
let month = 4;

switch (month){
    case 1:
        console.log("January")
        break;
    
    case 2:
        console.log ("February")
        break;

    case 3:
        console.log ("March")
        break;

    case 4:
        console.log ("April")
        break;

    case 5:
        console.log ("May")
        break;

    case 6:
        console.log ("June")
        break;

    case 7:
        console.log ("July")
        break;

    case 8:
        console.log ("August")
        break;

    case 9:
        console.log ("September")
        break;

    case 10:
        console.log("October")
        break;

    case 11:
        console.log("November")
        break;
    
    case 12:
        console.log ("December")
        break;

    default:
        console.log ("Invalid")
}
// Output: April 

let browser = "crome";

switch (browser){

    case "brave":
        console.log ("Brave")
        break;

    case "crome":
        console.log ("Google Crome")
        break;

    case "edge":
        console.log ("Microsoft Edge")
        break;

    default:
        console.log ("Invalid")
}

// Output: Google Crome 

// Task 5 
let Age = "20";
Age = Number(Age);

let check = Age >= 18 ? "Eligible" : "Not Eligible"
console.log (check)
// Output: Eligible 

// Task 6 
let username = "";

if (username === ""){
    console.log ("Username Missing")
}

let email = "abid@gmail.com";

if (email === ""){
    console.log ("Email not Found")
} else {
    console.log ("Email Found")
}
// Output: Email Found

// Task 7 
let productprice = "800";
let quantity = "3";

let productPrice = Number(productprice);
let Quantity = Number(quantity);

let total = productPrice*Quantity;

if (total >= 2000){
    console.log ("Free Delivery")
} else {
    console.log ("Delivery Charge 120")
}
// Output: Free Delivery 

// Task 8 
let userName = "Abid";
let password = "123456";

if (userName === "Abid" && password === "123456"){
    console.log ("Login Successful")
} else {
    console.log ("Invalid Credentials")
}
// Output: Login Successful 

// Bonus Challenge  
let age2 = 20;
if (age2 > 18){
    console.log ("A");
    console.log ("B");
}
// My guess: A B both got output. 

let marks2 = 90;

if (marks2 >= 80) {
    console.log("A+");
}
else if (marks2 >= 70) {
    console.log("A");
}
else {
    console.log("Fail");
}
// My guess: A+ 

let day2 = 2;

switch (day2) {

    case 1:
        console.log("Saturday");
        break;

    case 2:
        console.log("Sunday");
        break;

    default:
        console.log("Invalid");
}
// My guess: Sunday 
