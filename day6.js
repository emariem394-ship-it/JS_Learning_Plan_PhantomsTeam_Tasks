function newline(){
    console.log('\n');
}
function requirement(requirementNumber){
    console.log(`${requirementNumber} Requirement:`);
}

// First Requirement (Creating a list of purchases(5 items) as an array and performing an addition and deletion)
requirement('First');

let purchases = ['T-shirt', 'Jeans', 'Skirt', 'Hoody', 'Sweatshirt'];

//addition
purchases.push('Vest') // it will add a new item in the end of the array after Sweatshirt, increase the length of the array to be 6

console.log(`purchases after adding Vest item: ${purchases}`); // purchases is now ['T-shirt', 'Jeans', 'Skirt', 'Hoody', 'Sweatshirt', 'Vest']

//deletion
purchases.shift(); // it will remove the first item from the array, decrease the length of the array to be 5.

console.log(`purchases after removing the first item: ${purchases}`); //purchases is now ['Jeans', 'Skirt', 'Hoody', 'Sweatshirt', 'Vest']

newline();

// Second Requirement (A function that determines the largest and the smallest numbers in array)
requirement('Second');

function largestNumber(array){
    let largestNumber = array[0];

    for(let number of array){
        if(number > largestNumber){
            largestNumber = number;
        }
    }

    return largestNumber;
}
function smallestNumber(array){
    let smallestNumber = array[0];
    
    for(let number of array){
        if(number < smallestNumber){
            smallestNumber= number;
        }
    }

    return smallestNumber;
}

//test
let numbers = [5, 10, 44, 3, 84];

console.log(largestNumber(numbers));
console.log(smallestNumber(numbers));

newline();

// Third Requirement (A function that calculates the avarage of array numbers)
requirement('Third');

function avarage(array){
    let sum = 0;
    let Nonumbers = 0;

    for(let number of array){
        sum += number;
        Nonumbers++;
    }

    return sum / Nonumbers;
}

//test
let numbers2 = [3, 5, 5, 7, 10]; // sum = 30 __ Nonumbers = 5 __ avarage = 30/5 = 6
console.log(avarage(numbers2));

newline();

// Fourth Requirement (A function that removes the duplicated items from an array)
requirement('Fourth');

function removeDuplicates(array){
    for(let index1 = 0; index1 < array.length; index1++){
        for(let index2 = index1 + 1; index2 < array.length; index2++){
            if(array[index2] == array[index1]){
                array.splice(index2, 1);
            }
        }
    }
    
    return array;
}

// test
let numbers3 = [1, 2, 5, 8, 8, 3, 2]
console.log(removeDuplicates(numbers3));

newline();

// Fifth Requirement (A function that count the times of an item redundancy)
requirement('Fifth');

function redundancyTimes(array){
    for(let index1 = 0; index1 < array.length; index1++){
        redundancy = 1;

        for(let index2 = index1 + 1; index2 < array.length; ){
            if(array[index2] == array[index1]){
                redundancy++;
                array.splice(index2, 1);
                continue;
            }

            index2++;
        }

        console.log(`${array[index1]} redundancy: ${redundancy} times.`)
    }
}

//test
redundancyTimes([1,2,1,2,5,4,5,1]);