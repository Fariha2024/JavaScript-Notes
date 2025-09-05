const isUserloggedin = true

if (3 !== 2){
    console.log("executed")
}

// < ,> ,<= , >= , == , !=, ===, !==, 

const temprature = 60;
if (temprature < 50){
    console.log("less than 50")  
}else{
    console.log("temperature is greater than 50")
}

// scope

const  score = 200

if (score > 100){
    var power = "200"// var is global scope
    //const power = "fly"// const make it undefined not accessable outside the scope
    console.log(`user power: ${power}`);
}
console.log(` user power: ${power}`)


const balance = 1000

if (balance < 500){
    console.log("less than 500")
}else if(balance < 900){
    console.log("less than 750")
 }else if(balance > 1000){
    console.log("greater than 1000")
}else{
    console.log ("less than 1200")
}

const userLoggedIn = true
const debitcard = true
const loggedInFromGoogle = false
const loggedInFromFacebook = true

if (userLoggedIn && debitcard){
    console.log("Allow to buy courses")  
}
if(loggedInFromGoogle || loggedInFromFacebook){
    console.log("user logged in")
}

// switch casses basic syntax

const month = 3

switch (month){
    case 1:
        console.log("january")
    break;
    case 2:
        console.log("febuary")
    break;
    case 3:
        console.log("March")
    break;
    case 4:
        console.log("April")
    break;
    default:
        console.log("Not in calendar")
        break;
}

