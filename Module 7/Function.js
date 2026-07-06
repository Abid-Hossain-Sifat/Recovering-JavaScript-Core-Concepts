// Task 1 

function welcome(){
    console.log ("Welcome to JavaScript")
}

welcome()
welcome()
welcome()

// Task 2 

function sayHello(name){
    console.log("Hello",(name))
}

sayHello("Abid")
sayHello("Sifat")
sayHello("Rahim")


// Task 3 

const showMessage = function (){
    console.log ("Learning JavaScript Functions")
}

showMessage()

// Task 4

const showCourse = () => {
    console.log ("Complete JavaScript Course")
}

showCourse()

// Task 5 

function studenInfo(name, age){
    console.log ("Name:", (name), "Age:", (age))
}

studenInfo("Abid", 20)
studenInfo("Sifat", 24)
studenInfo("Rahim", 22)

// Task 6 

function calculator (num1, num2){
    console.log ("Addition is:", (num1 + num2))
    console.log ("Subtraction is:", (num1 - num2))
    console.log ("Multiplication is:", (num1 * num2))
    console.log ("Division is:", (num1 / num2))
}

calculator (20, 5)

// Task 7 
function checkNumber(number){
    if (number%2 === 0){
        console.log ("Number is Even Number")
    } else {
        console.log ("Number is Odd Number")
    }
}

checkNumber (6)
checkNumber (23452345)
checkNumber (54)
checkNumber (2342211)


// Bonus 1 

function test(){
    console.log ("Hello")
}
test()
test()

// My predict: Hello Hello mane console loge e 2 bar Hello print hobe 

// Bonus 2 

function greet(name){
    console.log ("Hi"+ name)
}
greet()

// my predict : Hi undefined dekhabe kintu eita sure na Hiundefined naki Hi undefined dekhabe 

// Bonus 3 
const hello = () =>{
    console.log("Arrow Function")
};

hello();

// eitar output hobe Arrow Function 
