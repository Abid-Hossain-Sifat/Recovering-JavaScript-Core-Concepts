// Task 1 
for (let i = 1; i <= 10; i++){
    console.log (i)
}

for (let n = 10; n>= 1; n--){
    console.log (n)
}

//  task 2 
for (let e =2; e<= 20; e+=2){
    console.log (e)
}

for (let o = 1; o<=20; o+=2){
    console.log (o)
}

// task 3 
let p = 1;
while (p<=5){
    console.log (p);
    p++
}

let p2 =5;

while (p2 >=1){
    console.log (p2);
    p2--
}

// task 4 
let p3 = 1;

do{
    console.log (p3);
    p3++
} while (p3<=5);

let p4 = 10;

do{
    console.log (p4);
    p4++
} while (p4<=5);

// Output show only 10 couse is already 5 theke boro

// Task 5 
let colors = ["Red", "Green", "Blue", "Black"];

for (let color of colors){
    console.log (color)
}
console.log (colors.length); //4

// Task 6 
let student = {
    name: "Abid",
    age: 20,
    country: "Bangladesh"
};

for (let key in student){
    console.log (key)
    console.log (student[key])
}
// output: name
// Abid
// age
// 20
// country
// Bangladesh


// Task 7 
for (let nu =1; nu <= 10; nu++){
    console.log (nu);
    if (nu === 7){
        break;
    }
}

// Task 8 
for (let num = 1; num <= 10; num++){
    if (num===4 || num === 7){
        continue;
    }
    
    console.log (num);
}

// Task 9 

let numbers = ["10", "20", "30", "40"];
let total = 0;

for (let number of numbers){
    number = Number(number)
    total = total + number;
}
if (total >= 100){
        console.log ("Total is 100 or more")
    } else {
        console.log ("Total is less than 100")
    }

// Output: Total is 100 or more 

// Bonus Challenge 
// Bonus 1 
for (let i = 1; i <= 5; i++) {
    if (i === 3) continue;
    console.log(i);
}
// My predict output is: 1 2 4 5

// Bonus 2 
for (let i = 1; i <= 5; i++) {
    if (i === 3) break;
    console.log(i);
}
// My Predict output is: 1 2

// Bonus 3 
let a = 5;

while (a < 5) {
    console.log(a);
    a++;
}

// my predict: a to 5 er soto na tai ei loop cholbe na (i agei declare kora tai a disi)

// Bonus 4 
let b = 5;

do {
    console.log(b);
    b++;
} while (b < 5);

// eita output 5 hobe karon age console log kortese pore check kore dekhtese. tai age 5 print hoye ++ hocche kintu dekhtese eita 5 theke soto na boro tai ar loop choltese na 
