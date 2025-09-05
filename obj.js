//singleton with constructors method
// for example: object.create

//object literals 
//has key value pairs
// syntax: 
const user = {
    name: 'fariha',
    "full name": 'fariha nizam',
    age: 20,
    location: 'karachi',
    email: 'farihanizam@gmail.com',
    isLoggedIn: true,
    lastLoggedIn: ['monday', 'saturday']
}

console.log(user)
// accessing object
console.log(user.email) // or
console.log(user['email'])

//not possible to access 'full name' through dot notation
//console.log(user."full name")// wrong
//console.log(user.full name)// wrong
console.log(user["full name"])// correct access

// symbol (primitive data type)as key
// question: make a Symbol, declare as object key and access it 
const mySymbol =  Symbol("key1")
const mySym = Symbol("key2")
const user1 = {
    name: 'fariha',
    "full name": 'fariha nizam',
    age: 20,
    [mySymbol]: "key1",
    mySym: 'key2',
    location: 'karachi',
    email: 'farihanizam@gmail.com',
    isLoggedIn: true,
    lastLoggedIn: ['monday', 'saturday']
}

console.log(user1[mySymbol])// key1
console.log(typeof user1[mySymbol])//value is a string 
console.log(typeof mySymbol)// key itself is a symbol

// accessing mySym
console.log(user1.mySym)// key2
console.log(typeof user1.mySym)//value = string
console.log(typeof mySym)// symbol ??? make me understand!

// change value of an object
user.email = "farihaahson@gmail.com"
console.log(user)

// freez a value of an object
user.email = 'fatimanizam@gmail.com'
//Object.freeze(user)// even after freezing an object , its type remains "object"; freezing only affacts its mutability, not its type.
console.log(user)
console.log(typeof user)
console.log(Object.isFrozen(user))

// change a freez value not possible
user.email = 'alinizam@gmail.com'
console.log(user)

user.greeting = function(){
    console.log("user hello")
}
user.greeting2 = function(){
    console.log(`hello user, ${this.name}`)// back tick are string intrepolation
}

console.log(user.greeting)//[Function (anonymous)]
console.log(user.greeting())
console.log(user.greeting2())

// singleton object
const tinderUser = new Object()// singleton
 // or
const tinderUser1 = {} // non singleton
console.log(tinderUser)//output {}
console.log(tinderUser1)// output {}

tinderUser.id = "134abc"
tinderUser.name = "fari"
tinderUser.isLoggedIn = false

console.log(tinderUser)

// nested objects and its access

const regularUser = {
    email: "fari.ahson@gamil.com",
    fullName:{
    userFullName: {
        firstName: "fariha",
        lastName: "ahson"
    }
    }
}
console.log(regularUser.email)
console.log(regularUser.fullName.userFullName.firstName)
console.log(regularUser.fullName.userFullName.lastName)

// combine objects
const obj = {2: 's', 4: 'h'}
const obj2 = {3: 't', 6: 'u'}

const obj1 = {obj, obj2}
const obj3 = Object.assign(obj, obj2) 
const obj33 = Object.assign({}, obj, obj2)

// spread method
const obj4 = {...obj1, ...obj2}

console.log(obj1)
console.log(obj3)
console.log(obj33)
console.log(obj4)

// array object from database

const users = [
    {
        id: 1,
        email: "fariha@gmail.com"
    },
     {
        id: 2,
        email: "fari@gmail.com"
    },
     {
        id: 3,
        email: "farha@gmail.com"
    },
     {
        id: 4,
        email: "faria@gmail.com"
    },
     {
        id: 5,
        email: "faria@gmail.com"
    },
     {
        id: 6,
        email: "fara@gmail.com"
    },
]

// accessing by global object methods
// assign, keys, values, entries, hasOwn, these are global methods, where word object is a must with method 

//Inherited prototype methodes are 
//toString() ->	All objects
//toFixed() ->	Numbers
//toPrecision() -> Numbers
//push(), pop()	 -> Arrays
//charAt(), slice()	 -> Strings
console.log(users[4].email)//faria@gmail.com
console.log(users[2].id, users[2].email)
//3 farha@gmail.com

console.log(Object.keys(users))
console.log(Object.values(users))
console.log(Object.keys(users[1].email))
console.log(Object.values(users[2].id))
console.log(Object.values(users[2].email))
console.log(users[2].email)
console.log(Object.entries(users))
console.log(Object.hasOwn(users[2],"email"))
console.log(users.hasOwnProperty('isLoggedIn'))
console.log(user.hasOwnProperty('email'))

//Destructuring of objects

const course = {
    courseName:"js",
    price: 999,
    courseInstructor: "fariha"
}
//console.log(course.courseInstructor)

const {courseInstructor} = course
const {courseInstructor: teacher} = course
console.log(courseInstructor)
console.log(teacher)

const navbar = ({company}= {company: 'ami'}) => {
    console.log(company)
}
navbar()
navbar({company: 'ali'})

//api values in xml form, now in json format in every language

{
   "name": "fariha"
    "courseName": 'js'
    "price": 'free'
}
[
    {},
    {},
    {},
]
