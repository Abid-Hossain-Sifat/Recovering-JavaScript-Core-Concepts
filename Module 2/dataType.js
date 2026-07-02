// Data type:- 
// In javaScript have 2 type of Data. 
// 1. Primitive
// 2. Reference type / non primitive 

// 1. Primitive Data typef: 
// String, Number, Boolean, null, undefined, BigInt, Symbol 
// 2. reference type / non primitive 
// Object, array, function 


// primitive vs non primitive 
// copy by value & copy by reference 


// typeof:- 
// typeof operator use for check Data type of a value 

// Important:- 
typeof null
// output: "object" (JavaScript historical bug)



// Task 1 :- check DataType 

let name = "Abid" // String
let age = 20; // Number
let isStudent = true; // Boolean
let city; // null
let phone = null; // i confused this but i think this is undefined


// Task 2:- prmitive or reference 
"Hello" // primitive
123 // primitive
true // primitve
["A", "B", "C"] // Reference
{ name: "Abid"} // Reference
function test() {} // Reference


// Task 3:- What is Output 

console.log(typeof "Hello"); // String
console.log(typeof 100); // Number
console.log(typeof false); // Boolean
console.log(typeof undefined); //undefined
console.log(typeof null); // object


// Task 4:- make Variable 

const fullName = "Abid Hossain Sifat"
let cgpa = 3.80;
let isDeveloper = true;
let skills = ["Html", "CSS", "Tailwind", "JavaScript", "React", "Next", "Node", "Express", "MongoDB"];
let profile = {
    Facebook = true,
    LinkedIn = "Yes",
    gmail = 15,
}