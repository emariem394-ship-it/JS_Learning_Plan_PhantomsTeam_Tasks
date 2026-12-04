function newline(){
    console.log('\n');
}
function requirement(requirementNumber){
    console.log(`${requirementNumber} Requirement:`);
}

// First Requirement (Printing each element in [5, 12, 8, 130, 44, 3, 21] array using forEach())
requirement('First');

let array1 = [5, 12, 8, 130, 44, 3, 21];
array1.forEach((elemenet) => console.log(elemenet));

newline();

// Second Requirement (Creating a new array includes each element within it multiplied by 2 using map())
requirement('Second');

let array2 = array1.map((elemenet) => elemenet * 2);
//test
console.log(array2);

newline();

// Third Requirement (find the numbers that are larger than 10 using filter())
requirement('Third');

let numbersLg10 = array1.filter((elemenet) => elemenet > 10);
console.log(numbersLg10);

newline();

// Fourth Requirement (Getting sum of the elements using reduce)
requirement('Fourth');

let array3 = [1, 2, 5, 18, 64];
let elementesSum = array3.reduce((accumulator, number) => accumulator + number);
console.log(elementesSum);

newline();

// Fifth Requirement (Arranging numbers in ascending and descending order)
requirement('Fifth');

let array4 = [5, 41, 35, 10, 54, 4];

//ascending order
array4.sort((number1, number2) => number1 - number2);
console.log(array4);

//descending order
array4.sort((number1, number2) => number2 - number1);
console.log(array4);

newline();

// Sixth Requirement (converting array's names' letters to upper case letters and return the names that have more than 4 letters)
requirement('Sixth');

let names = ['Menna', 'Zainab', 'Fayrooz', 'Reda', 'Manar', 'Laila'];

//converting names letters to upper case letter
let upperCaseNames = names.map((name) => name.toUpperCase());
console.log(upperCaseNames)

//getting names that have more than 4 letters
let mt4Letters_Names = names.filter((name) => name.length > 4);
console.log(mt4Letters_Names);