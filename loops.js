// loops  or iterations
// for loops
array = [ 'a' , 'b' , 'c' , 'd' , 'e' , 'f' , 'g' ]
for (let index = 0; index < array.length; index++)
    // variable      // condition check    //incr/decri
{
    const element = array[index];
    console.log(element)
    
}

//for loop over data

const users = ["ali", 'fariha', 'bob']
for (let index = 0; index < users.length; index++) {
    console.log(`sending email to ${users[index]}`)
    //const element = array[index];
    
}


// calculations or aggregations
// calculate average
const scores = [59, 39, 69, 29]
let total = 0

for (let index = 0; index < scores.length; index++) {
    total += scores[index]
}

const average = total / scores.length;
console.log(`average score: ${average}`)

/*🟢 Step 1: Understand the data
const scores = [59, 39, 69, 29]


This is an array (a list of numbers).

It contains 4 scores: 59, 39, 69, 29.

Think of it like a basket holding these numbers.*/


/*🟢 Step 2: Create a place to keep the total
let total = 0


Before adding anything, we start with 0.

We’ll keep adding all the scores into this total.*/


/*🟢 Step 3: Loop through each score
for (let index = 0; index < scores.length; index++) {
    total += scores[index]
}


for (...) { ... } → A loop that repeats steps.

scores.length → tells us how many items are in the array (here: 4).

The loop goes through each score one by one:

1. First round → index = 0 → score = 59 → total = 0 + 59 = 59

2. Second round → index = 1 → score = 39 → total = 59 + 39 = 98

3. Third round → index = 2 → score = 69 → total = 98 + 69 = 167

4. Fourth round → index = 3 → score = 29 → total = 167 + 29 = 196

👉 After the loop ends → total = 196*/



/*🟢 Step 4: Calculate the average
const average = total / scores.length


Formula for average:

average= sum of all numbers
         how many numbers

Here:
196÷4=49*/


/*🟢 Step 5: Show the result
console.log(`average score: ${average}`)


Prints:
average score: 49*/

/*✅ Final understanding:
This program adds up all the scores → finds the total → divides by the number of scores → gives the average.*/


for (let index = 0; index <= 10; index++) {
    const element = index;
    if(element == 5){
        console.log("number 5 is lucky")
    }
    console.log(element)
}

const array1 = ['3', '5', '23', '25']
const array2 = ['a', 'b', 'c', 'd', 'e']
for (let i = 0; i < array1.length && array1.length < 5; i++) {
    console.log(`outer loop: ${array1[i]}`)
    for (let j = 0; j < array2.length && array2.length < 7; j++) {
        const element = array2[j]
        console.log(element)
        
    }
    
}
