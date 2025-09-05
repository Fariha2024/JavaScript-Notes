const marvel_heros = ["thor", "ironman", "spiderman"]
const dc_heros = ["superman", "flash", "batman"]

// push method
marvel_heros.push(dc_heros);

console.log(marvel_heros)
console.log(marvel_heros[3][1])// not recommended

// concat method
const allHeros = marvel_heros.concat(dc_heros)//returns new array
console.log(allHeros)

//spread method
const all_new_heros = [...marvel_heros, ...dc_heros]
console.log(all_new_heros)

// Infinity method
const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]
const real_another_array = another_array.flat(Infinity)
console.log(real_another_array)

// 
console.log(Array.isArray("fariha"))// find out isArray
console.log(Array.from("fariha"))//output [ 'f', 'a', 'r', 'i', 'h', 'a' ]
console.log(Array.from({name: "fariha"})) //output empty array

let score1 = 100
let score2 = 200
let score3 = 300
console.log(Array.of(score1, score2, score3)) //convert set of values to array

//gpt questions:
// Mutating Methods of array means when you use these methods, the origional array is modified directly.

//.push() add to the end
let arr =  [1, 2]
arr.push(4)
console.log(arr)

// .pop method remove from the end
let name = ['fariha','ali', 'ibrahim']
name.pop()
console.log(name)

// .shift() remove from the start

let cars = ['nisan', 'alto', 'mehran']
cars.shift()
console.log(cars)

// .unshift() add to the start

let nums = [1, 3, 5, 7, 9, 11]
nums.unshift(0, 5)
console.log(nums)
  
// .splice() add/remove at any position
  let alphabet = ['s','p','l', 'i', 'c', 'e']
  alphabet.splice('2','3', 8, 9)// [ 's', 'p', 8, 9, 'e' ]
  console.log(alphabet)

  // .reverse() reverse the array

  let desc = ['I am fariha', 'fariha is in the class', 'the class is off today']
  desc.reverse()
  console.log(desc)

  // .sort() sorts the array (alphabetically by default)
  // .sort() sort is wrong for numbers
  let vegetables = ['onion','tomato','peas','green chilli','garlic']
  vegetables.sort()
  console.log(vegetables)

  let numbers = [5, 50, 30] // wrong for numbers
  numbers.sort()
  console.log(numbers)


// non-mutating methods (dont change the origional array)

// .slice() returns a portion
let array = ['fariha','ali','ibrahim','fatima']
let part = array.slice(1, 3)
console.log(array)// origional stays the same
console.log(part)// output [ 'ali', 'ibrahim' ]

// .concat() joins array
let ids = [6666, 7777, 5555]
let names = ['ali', 'ahmer', 'asim']
let joined = ids.concat(names)
let joined2 = names.concat(ids)
console.log(joined)
console.log(joined2)

// .join() turns into string
let items = ['spoons', 'plates', 'bowl', 'tray']
console.log(items.join("-"))

// .includes() checks if value exists
let list = ['a','b','c','d']
console.log(list.includes('c'))// boolean value always

// .indexOf() finds index of value
let fur = ['sofa','table','chair','bed']
console.log(fur.indexOf('bed'))

// .lastIndexOf() finds last index of value
let lists = [2, 4, 5, 6, 6, 4, 2, 1, 66, 99]
console.log(lists.lastIndexOf(99))// 9



// accessing elements in array

let food = [
    ['ata','roti','oil'],
    ['biryani','qeema','pulao'],
    ['bread','butter','cheese']
]
// accessing 'biryani'
console.log(food[1][0])

// accessing "cheese"
console.log(food[2][2])

// accessing "oil"
console.log(food[0][2])


// nested array access
let deep = [
[
    ['red','blue'],
    ['green','orange']
],
[
    ['rose','lilly'],
    ['sun','moon']
]
];
// accessing orange
console.log(deep[0][1][1])

// accessing lilly
console.log(deep[1][0][1])

// accessing sun
console.log(deep[1][1][0])