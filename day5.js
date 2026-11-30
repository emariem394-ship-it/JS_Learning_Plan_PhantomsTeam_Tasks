// First Requirement (a function that returns the sum of two numbers)
console.log('First Requirement:');

function sum(number1, number2){
    return number1 + number2;
}
//test
console.log(sum(5, 6));

console.log('\n');

// Second Requirement (A function that calculates the factorial for a number)
console.log('Second Requirement:');

function factorial(number){
    if(number == 0 || number == 1){
        return 1;
    }

    return number * factorial(number - 1);
}

//test
console.log(factorial(10));

console.log('\n');

// Third Requirement (A function that determines if the number is a prime number or not)
console.log('Third Requirement:');

function isPrime(number){
    if(number <= 1){
        return `${number} isn't a prime number`;
    }
    for(let i = 2; i < number; i++){
        if(number % i == 0){
            return `${number} isn't a prime number`;
        }
    }
    return `${number} is a prime number`;
}

//test
console.log(isPrime(5));

console.log('\n');

// Fourth Requirement (A function that reverses a string)

function reverseS(string){
    let lettersNumber = string.length
    let indexes = lettersNumber - 1;
    let reverse = '';
    for(indexes; indexes >= 0; indexes--){
        reverse += string[indexes];
    }
    return reverse;
}

//test
console.log(reverseS('Mariem'));

console.log('\n');

// Fifth Requirement (Rewriting previous two functions as arrow functions)
console.log('Fifth Requirement:');

//sum function
let sumFunction = (number1, number2) => number1 + number2;
console.log(sumFunction(10, 5));

//factorial function
let factorialFunction = (number) => {
    if(number == 0 || number == 1){
        return 1;
    }
    return number * factorialFunction(number - 1);
}
console.log(factorialFunction(10));