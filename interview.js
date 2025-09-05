//switch break interesting note

//yaad rahe ager key match k baad ager break nahen tou agay wala code match hi nahen hota.  
//switch main by default break k baad jahan key match hota hai uc k baad saara ka saara code execute ho jata hai default execute nahen hota. saara water fall ki tarah execute ho jata hai.

// video 26/36 minutes
// truthy and falsy
// 1. falsy values
//false, 0, -0, BigInt 0n ,"", null, undefined, NaN 

//truthy values
//"0", 'false', " ", [], {}, function(){}

// to check empty array
const emptyArray = []
if (emptyArray.length === 0){
    console.log("Array is empty");
}

// to check empty object
const emptyObject = {}
if (Object.keys(emptyObject).length === 0){
    console.log ("Object is empty");
}

// basics 

false == 0 // output true
false == '' // true
 0 == '' // true

 // Nullish Coalescing Operator (??): null undefined

 let val1;
//val1 = 5 ?? 10
// val1 = null ?? 10
 val1 = undefined ?? 15
 val1 = null ?? 10 ?? 20
console.log(val1)

// terniary Operator

// condition ? true : false

const iceTeaPrice =100
iceTeaPrice <= 80 ? console.log("less than 80") : console.log("more than 80")
