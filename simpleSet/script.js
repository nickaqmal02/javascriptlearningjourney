const myArray = [ 1,2,3,4,5,1,2,3,4,5,6,7,4,3];
const mySet = new Set(myArray);

//mySet.add(8);
//mySet.delete(2);
//mySet.clear();

// we can also make Set only have unique number of that array how ?
const uniqueArray = [ ...mySet];

//here we can see that Set also have function and built in method like .add .delete .clear 
console.log(myArray);
console.log(mySet);
console.log(uniqueArray);

//rano nk cari set tuh ado no tuh dk ? and the result will return true or false 
console.log(mySet.has(6));
console.log(mySet.size); //hkni akan return size of Set

