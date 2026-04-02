//what is the benefit of using Map than "when we use object as a key we can define a map"

//const myMap = new Map ( [ ['name', 'John'], ['surname', 'Doe']])

//console.log(myMap);
// Map(2) { 'name' => 'John', 'surname' => 'Doe' }

// gapo bena kepentingan of using Map ?
// javascript objects only support one key object if we add a multiple key objects it only remember the last one 

//rano tuh ? ok lets do this 
/* const myObject = {};

const a = {};
const b = {};

myObject[a] ='a';
myObject[b] ='b';

console.log(myObject); /*
// if we only use this " user@nicky-macky simpleMap % node script.js
//{ a: 'a' } " thats the output 
//but what if we add new object new key object = 'b' ? 
// hence it will output like this " { '[object Object]': 'b' } " and this is actually
// what we wanna solve using map napok dk setiap kali add key baru dia just amik hk ngelah

*/

const a = {}; // ibarat seperti locker
const b = {};
// for your information nicky here is declaration for empty object a and b
/// sini kito tnyo gapo dale locker a
const myMap = new Map ([ [a,'a'], [b,'b']]);

console.log(myMap);

//Map(2) { {} => 'a', {} => 'b' }
// ok so, as we can see that it just show the item in each locker 
// but we didn't really know in which locker it is 
// hence, we shall use .get() method to get exactly item in locker a or locker b, for example we have console.log(myMap.get(a))

// what if we create new object and just use .get() directly ?, the answer is "undefined"
//how ?
// for example const c = {};
//             console.log(myMap.get(c));  //the answer for this just undefined

// map exercise 2
