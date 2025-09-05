//functions

console.log('h')
console.log('k')
console.log('j')
console.log('g')
console.log('f')

function sayMyName(){
console.log('h')
console.log('k')
console.log('j')
console.log('g')
console.log('f')

}
sayMyName()

function addTwoNumbers(number1, number2){
    console.log(number1 + number2)
}
addTwoNumbers(5, 3, "2", 5)

function calculateCartPrice(num1, num2){
    console.log((num1, num2),[num1, num2], {num1, num2})
    return
   
}
const result = calculateCartPrice(5, 5)
console.log(result)
calculateCartPrice(5, 5)

// rest parameter or spread operator
function calculateCartPrice(...num1){
    return num1
}
console.log(calculateCartPrice(22, 333, 5555, 666))


function calculateCartPrice(val1, val2, ...num1){
    const sumval = val1 + val2 
    return[sumval, ...num1]
}
console.log(calculateCartPrice(200, 500, 6000, 5000, 300, 2200))


function recipe(whiteRice, chicken){
    const biryani =`making biryani is not easy by ${whiteRice} whiteRice and the ${chicken} chicken.`
    return(biryani)
}
const dish = recipe('1kg','half kg')
console.log(dish)

function loginUserMessage(userName){
    return`${userName} just logged in`
    
}

console.log(loginUserMessage("fariha"))
console.log(loginUserMessage())

const user = {
    username: 'fariha',
    price: 999
}

function handleObject(anyobject){
    return(`Username is ${anyobject.username} and price is ${anyobject.price}`)

}
const result1 = handleObject(user)
//handleObject(user)
console.log(result1)    //OR

console.log(handleObject
({
    username: 'ali',
    price: 299
}))


const mynewArray = [33, 44, 55, 555]

function returnSecondValue(getArray){
    return getArray[2]

}
//console.log(returnSecondValue(mynewArray)) //or
//console.log(returnSecondValue([433, 44, 5577, 55, 5455]))

//scopes 
// global and local scopes
// nested scope hoisting

// arrow functions
// this keyword

const user2 = {
    user: 'fariha',
    price: 999,

welcomeMessage: function(){
    console.log(`${this.user} , welcome to website`)
    console.log(this)
}
}
//user2.welcomeMessage()
//user2.user = "sam"
//user2.welcomeMessage()
//console.log(this)// browser k ander window objects
// vs code main {} empty objects
//function k ander this use nahen ho sakta , object main ho sakta hai
function chai(){
    let user = "sam"
    console.log(this.user)
}
//chai()


const addtwo = (num5, num6) => {
    return num5 + num6
}
//console.log(addtwo(4,6))

//implicit return
//const addtwo1 = (num5, num6) => ( num5 + num6 )

// object return implicit

//const addthree = (n2, n4, n6) => ({username: 'fariha'})
//console.log(addthree(55, 5, 555))

//IIFE function
(function chaii(){
         // named IIFE
    console.log(`DB CONNECTED`);
})(); //semi colon important to separate

( (name) =>{
   console.log(`DB CONNECTED AGAIN ${name}`)
}
     
) ('fariha')

//