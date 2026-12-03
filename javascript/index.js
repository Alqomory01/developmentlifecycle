// primitive data types
// string
// number
// boolean
// undefined
// null
// BigInt

// template literals
employer = "segun";
employerAge= 30;
employerLocation = "Lagos";

console.log(`My name is ${employer} and I am ${employerAge} years old i live at ${employerLocation}  `)

// ternary operator
// age = parseInt(prompt("Enter you age: "))
// if (age >=18){
//     console.log(`you are eligible to vote, you are ${age} years old`)
// }
// else{
//     console.log(`you are not eligible to vote, you are ${age} years old`)
// }
// num1 = 10
//  num2 = "10"
//  console.log (num1 + num2)
//  ternary operator
// console.log(num1 == num2)
// console.log(num1 === num2)
// console.log(age >= 18 ? "you are eligible for voting" : "you are not eligible for voting")

// function is a block of reusable code that performs a specific task
// function declaration
// function expression
// arrow function
function Greet(){
    console.log("You are welcome!!!")
}

Greet()
Greet()

function add(num1, num2){
    return num1 + num2
}

addition = add(10, 20)
console.log(addition)
// function declaration
function fruitProcessor(mangoes, apples){
    console.log(`The Company has ${mangoes} mangoes and ${apples} apples in their stores`)
}
fruitProcessor(12, 23)
// funcction expression
const calcAge = function(birthYear){
    const myAge = new Date().getFullYear() - birthYear
    return `my current age is ${myAge}`
}
console.log(calcAge(1990))
// myNewAge = calcAge(1990)
// console.log(myNewAge)

// arrow function
const calcMyage = birthYear => new Date().getFullYear() - birthYear
console.log(calcMyage(1981))

const retirementAge = (birthYear, firstname) => {
    const currentAge = new Date().getFullYear() - birthYear
    console.log(` ${firstname} is ${currentAge} years old`)
    const retirement  = 65 - currentAge
    return `${firstname} retires in ${retirement} years` 

}
console.log(retirementAge(2000, "bola"))
// objects
// object allow us to store related data in a single variable
employer = {
    firstName: "Tayo",
    lastName: "Femi",
    occupation: "Banker",
    age: 35,
    location: "Ebonyi"
}
// dot notation and bracket notation
console.log(employer.firstName)
console.log(employer.occupation)
console.log(employer["age"])

let myStatus = prompt("what can you say about the employer that make him unique?")
if(employer[myStatus]){
    console.log(employer[myStatus])
}else{
    console.log("unknown status")
}
if(employer.myStatus){
    console.log(employer.myStatus)
}else{
    console.log("unknown status")
}


// object methods
// object method is a function that is a property of an object
// this.name = name
const employee ={
    name: "wale",
    age: 35,
    location: "Lagos",
    getSummary: function(){
        return  `${this.name} is ${this.age} years old and lives in ${this.location}`
    }, 
    hobbies: ["reading", "swimming", "travelling"],
    
}
console.log(this)
employee.getSummary()
console.log(Object.keys(employee))
console.log(Object.values(employee))
console.log(Object.entries(employee))

setTimeout(function(){
    console.log("Welcome Ajibade")
}, 3000)

setTimeout(()=>{
    console.log("start after 5 seconds")
}, 5000)

// setInterval(function(){
//     console.log("we are the best in the market place")
// }, 3000)

// setInterval(()=> {
// let newDigit = Math.trunc(Math.random()*20 );
// console.log(newDigit);
// }, 3000);

// destructuring is a feature in javascript that allows you to extract values from object and then assign them to a variable

let employeeDetails ={
    name: "chuka",
    age:45,
    state: "niger",
    occupation: "developer",

}


let {name, age, state, occupation} = employeeDetails
console.log(occupation)
console.log(state)
console.log(age)
// spread operator is a feature in javascript that allows you to expand an array or objects into individual elements

let firstFiveMonth = ["January", "february", "march", "april", "may" ]
let remainingMonth = ["june", "july", "august", "september", "october", "november", "december"] 

let monthOftheYear = [firstFiveMonth, ...remainingMonth]
console.log(monthOftheYear);

// Arrays is list-like ordered collections  that are used to store multiple values in a single variable


fruit1 = "mangoes";
fruit2 = "oranges";
fruit3 = "apples";
fruit4 = "banana";

let fruits = ["mangoes", "oranges", "apples", "banana", "grapes", "pawpaw", "watermellon"]
console.log(fruits[0])
console.log(fruits[1])
console.log(fruits[5])
console.log(fruits[2])
console.log(fruits.length)

// array methods
// unshift()- adds element to the begining of the array
// shift() - removes element from the begining of the array
// push() - add element to the end of the array
// pop() - removes element fom the end of the array
fruits.unshift("guava");
console.log(fruits)
fruits.shift()
// push
fruits.push("cherry")
console.log(fruits)
// pop
fruits.pop()
// Data transformation - refers to the process of modifying, filtering or aggregating data typically in array
// map() - creates a new array by appying a function to each element
// filter() - creates a new array by filtering elements base on condition
// reduce() - reduces an array to a single value 
const numb = [2,3,4,5,6,7,8,9]
// const squared = numb.map(function(num){
//     return num * num
// }) 
const squared = numb.map(num => num * num)
console.log(squared)
// filter()
const score = [22,32,5, 43,30, 20, 42, 50]
const newScore = score.filter((x) => x%2 !==0)
console.log(newScore);
// reduce()
const myScore = [17,22,19,35,78,40,50,60]
const totalScore = myScore.reduce((acc,cur) => acc + cur)
console.log(totalScore)

// rest operators
function myAggregate (a,b,c){
    return a+b +c
}
console.log(myAggregate(10,20,30))

function sumOfNumbers (...numbers){
    return numbers.reduce((acc, cur) => acc + cur, 0)
}
console.log(sumOfNumbers(10,20,30,40,50))

const transactions = [ 250, -300, 120, 4000, 650, 1200, -500, 3000, 200]

for(const transaction of transactions){
    if(transaction >0){
        console.log(`You deposited ${transaction}`)
    }
    else{
        console.log(`You withdrew ${transaction}`)
    }
}
// forEach() - executes a provided function once for each array element
transactions.forEach(function(transaction){
    if(transaction>0){
        console.log(`You deposited ${transaction}`)
    }
    else{
        console.log(`You withdrew ${transaction}`)
    }
})

// using map()
const usdtoNaira =1300

const transactionsInNaira = transactions.map((transaction)=> transaction * usdtoNaira)
console.log(transactionsInNaira)

const transactionDescription=transactions.map((transaction, i) => {
    if(transaction>0){
        console.log(`transaction ${i+1} deposited ${transaction}`)
    }else{
        console.log(`transaction ${i+1} withdrew ${Math.abs(transaction)}`)
    }
})
const deposits= transactions.filter(function(transaction){
    return transaction > 0
})
console.log(deposits);

const withdraw = transactions.filter(function(withdraw){
    return withdraw < 0
})
console.log(withdraw);

const balance = transactions.reduce(function(acc, cur){
    return acc + cur;
})
console.log(`he has a sum of ${balance} as his balance`);
// dom -document object module 
// DOM manipulation 
let javascript = document.getElementsByClassName("dom");
javascript[0].innerHTML = "welcome to javascript class"
let syntax = document.getElementsByClassName("mydom")
syntax[0].textContent = "Javascripts is an easy programming language"
// let myBackgroundPage = document.getElementById("background")
// myBackgroundPage.style.backgroundColor ="#000"
// myBackgroundPage.style.color = "#fff"

let buttonIncrease = document.querySelector(".increase");
let displayText = document.querySelector(".display");
let buttonDecrease = document.querySelector(".decrease")

let decisiveNumber =0;
buttonIncrease.addEventListener("click", ()=>{
    displayText.innerHTML = ++decisiveNumber;
})
buttonDecrease.addEventListener("click", ()=>{
    displayText.innerHTML = --decisiveNumber;
})

// let changeBackground = ["red", "blue", "pink", "yellow", "purple"]

// let changeBackgroundColor = document.querySelector(".changecolor")

// function randomColor(){
//     // return changeBackground[0]
//     return changeBackground[Math.floor(Math.random() * changeBackground.length)]
// }

// function changedBackgroundColor(){
//     document.body.style.backgroundColor = randomColor();
// }
// changedBackgroundColor()
// setInterval(changedBackgroundColor, 2000)
// changeBackgroundColor.addEventListener("click", ()=>{
//         let newBackground = randomColor();
//         document.body.style.backgroundColor = newBackground
// })

// function changeBackgroundColor() {
//     document.body.style.backgroundColor = randomColor();
// }

const h = document.querySelector(".h")
// changeBackgroundColor();
// setInterval(changeBackgroundColor, 2000);
// synchronous code 
//  synchronous code runs line after line and one after the other
// let newcontent =document.querySelector(".newtext")
// newcontent.textContent = "synchronous code"
// alert("welcome here")
// document.body.style.backgroundColor = "indigo"

// Asynchronous code
setTimeout(()=>{
    h.textContent = "it is life"
    alert("asynchronous code");
    h.style.color = "blue"
}, 2000)

// Fires a real request against the demo API key.
// Click the button below to run it. The response opens in the Explorer panel.
// const response = await fetch(
//   'https://api.restcountries.com/countries/v5/codes.alpha_2/CA?pretty=1',
//   { headers: { 'Authorization': 'Bearer rc_live_demo' } }
// );
// const result = await response.json();
