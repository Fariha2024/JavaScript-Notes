// How to dry run code:
// what is dry run?
// A dry run is the process of going through you code line by line manually to see what it does - -without actually running it on a computer. its like simulating how your program behaves. 

// its useful for:
/* 1. Debugging
   2. Understanding what your code is doing 
   3. Explaining you code to others(or to yourself)*/

// Step by step
// 1. make name.html file
// 2. make name.js file
// 3. link js file in html file using script tag. give path of js file carefully.
// 4. install live server extension in vs code.
// 5. open html file with live server, then right click and go inspect and then go to console and now ready to dry run
// 6. code in js file and dry run in above console
// 7. only console.log statements will be appear in dry run.


let a = 5;
let b = 10;
let sum = a + b;
console.log(sum);



// video 11 chai aur js  line 27-122
// Modern String interpolation --Definition and Benefits

// Definition
/* String interpolation is a modern technique that lets you enbed variables or expressions directly inside string literal.

In JavaScript the modern way is using template literals(backticks ` ) with ${...}
syntax:*/

const name = "fariha";
 console.log(`Hello, ${name}!`);


// the older clulmsier method was
console.log("Hello, " + name + "!");



/* Benefits:
1. Readability: Easier to read and write, especially for long strings.
2. Multiline support: use multiline string without \n or string concatenation.
3. Embed expression: Directly use expression inside strings (${ 2 + 3 } -> 5)
4. No messy + operators: Cleaner syntax, especially with multiple variables.
5. Safer and less error-prone: Reduces chances of forgetting quotes, plus signs, etc.*/

 const name1 = "fariha";
console.log(`Hello, ${name}!`); 

const name2 = "ali"
const repoCount = 50;
console.log(`Hello my name id ${name} and my repo is $(repoCount) `)





//String {'fariha'}
/* This means it's a String object (not just a string primitive). It has:

Characters indexed like an array:
0: "f", 1: "a", 2: "r", ...

Length: 6

Prototype Methods: All built-in methods available to string objects, like .charAt(), .toUpperCase(), .slice(), etc. */

/* 🧠 Summary (in plain English):
You’re looking at the internal structure of the string "fariha" when it's wrapped in a String object. It behaves like an array of characters and comes with lots of useful methods (like slice(), includes(), toUpperCase(), etc.). */

const name3 = "fariha"; // primitive string
const gameName = new String(`fariha`); // string object

//When you use the second version (new String(...)), it creates that detailed structure you're seeing.
              
console.log(gameName[0]);
console.log(gameName.__proto__);
console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(2));
console.log(gameName.indexOf(`h`));



 const name4 = "fariha"; // primitive string
const gameName1 = new String(`fariha-baloch`); // string object


// slice method/ substring doesnt allow nagative values
const newstring = gameName1.substring(0,4); // last value does not include it counts o-3 but we write o-4
console.log(newstring);

// reverse slice/ slice allow negative values
const anotherString = newstring.slice(-5, 3)
console.log(anotherString);

// trim method// trim start//trimend
const newStringOne = "      fariha      ";
console.log(newStringOne);// space can be seen
console.log(newStringOne.trim()); // spaces trimed.

// replace method
const url = "https://google.com/pixels%20cars"

console.log(url.replace('%20', '-'))//replaced by -

console.log(url.includes('cars'));

console.log(url.includes('ali'));

console.log(gameName1.split('-'))/* output
(2) ['fariha', 'baloch']
0: "fariha"
1: "baloch"
length: 2 */

// practice string methods to enhab=nce expertise over strings


//  video 12 chai aur js 
// Numbers and Maths

//Numbers
const score = 400
console.log(score)

const balance = new Number(100)
console.log(balance)

// toString method

console.log(balance.toString())// number typeOf changed to string

console.log(balance.toString().length)//length of 100 is 3


// toFixed method
console.log(balance.toFixed(2));// 2 means 2 points after decimal

console.log(balance.toFixed(5));// 5 points after decimal change number as required


// toPrecision method

/* Definition
 toPricision(n) formats a number to n digits (not decimal places).
It returns the results as a string. rounding off if needed. */
// for more values it uses exponential 
const otherNumber = 23.987445
console.log(otherNumber.toPrecision());

console.log(otherNumber.toPrecision(4));// output 23.99

const hundreds = 1000000;
console.log(hundreds.toLocaleString());// changes to hundred thousands by separating with comma 

// write Number in console and enter 
// write Number. in console and dont enter this time .you will find range of max and min values.
// if you click max value it will show you max value of numbers in javascript which must be positive values.
// if you choose min value it will show you min value of numbers in javascript. which ust be in negative values.

// ***************Number Ended*****************


// Maths / by default library with js
/* Mis capital/ Math is an object {}, which has manyproperties */

console.log(Math);

// abs is absolute value 
console.log(Math.abs(-4)); // negative value changes to positive value

// Math.round is a function
console.log(Math.round());// output NaN
console.log(Math.round(4.3));// it gives round off of a number 

// To controll round off ceiling or ceil and floor or lowest value
console.log(Math.ceil(5.4))
console.log(Math.floor(5.4))

// min or max value in an array
console.log(Math.min(5, 7, 9, 4, 6))// output min value is 4

console.log(Math.max(5, 8, 3, 9, 4))// output 9 is max value


// Math.random is a method
// its values are o to 1 always changes randomly

console.log(Math.random());
console.log(Math.random());

const min = 10;
const max = 20;

