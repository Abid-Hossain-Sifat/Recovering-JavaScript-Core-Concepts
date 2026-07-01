// Task 1 
let num1 = 25;
let num2 = 4;

console.log ( num1 + num2 ); // 29
console.log (num1-num2); //21
console.log (num1*num2); // 100
console.log (num1/num2); //6.25
console.log (num1%num2); // 1
console.log (num1**num2); // 390625


// task 2 

let score = 50;

score += 10;
console.log (score); // 60
score -= 5;
console.log (score); //55
score *= 2;
console.log (score);  // 110
score /= 2;
console.log (score); //55
score %= 3;
console.log (score) //1



// task 3

let x = 20;
let y ="20";

console.log ( x==y ); // true
console.log (x===y); //false
console.log (x!=y); //false
console.log (x!==y); //true
console.log ( x>15); // true
console.log (y<30); //true
console.log (x>= 20); // true
console.log (y<=10); // false


// task 4 
let age = 20
let isDevloper = true;
let hasExperience = false;
console.log ("task 4")
console.log (age >= 18 && isDevloper); // true
 console.log (age >= 18 || hasExperience ) // true
 console.log (!isDevloper) //false
 console.log (age < 18 || hasExperience) //false
 console.log (age > 30 && isDevloper) //false


//  task 5 
let count = 15;
count++;
console.log(count) //16
count--;
console.log(count); // 15

console.log (typeof count) // number

// task 6 

let marks = 65;

let result = marks >= 50 ? "pass": "fail";
console.log (result)  // pass


let age2 = 17;

let result2 = age >= 18 ? "Minor": "Adult";
console.log (result2) // Minor

// Task 7 

let balance = 5000;
let wirhdraw = 1200;
let newBalace = balance - wirhdraw ;
console.log(newBalace); // 3800


let productPrice = 800;
let quantity = 3;

let totalPrice = productPrice * quantity;
console.log (totalPrice); // 2400


// task 8 

let marks2 = 78;
let attendence = 90;

let result3 = marks >= 40 && attendence >= 75 ? "Eligible" : "Not Eligible";
console.log (result3); // Eligible

// Bonus 
let a = 5;

console.log (a++) // 5 (ami vabsi 6 hobe kintu console.log e 5 dekhaise)
console.log (a) // 6

console.log (++a); //7
console.log (a) // 7
