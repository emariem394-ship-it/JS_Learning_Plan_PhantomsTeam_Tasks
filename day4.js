// The First Requirement (Printing the numbers from 0 to 100)
console.log('First Requirement:');

for(let number = 1; number <=100; number++){
    console.log(number);
}

console.log('\n');

//The Second Requirements (Calculate the sum of the numbers from 0 to 100)
console.log('Second Requirement:');

let sum = 0;
let number = 1;

while(number <= 100){
    sum += number;
    number++;
}

console.log(`The sum of the numbers from 0 to 100 is ${sum}`);

console.log('\n');

//The Third Requirement (Printing the multiplication table of a specific number)
console.log('Third Requirement:');

let mulNumber = 5;
for(let n = 0; n <=12; n++){
    let multiplication = n*mulNumber
    console.log(`${mulNumber} × ${n} = ${multiplication}`);
}

console.log('\n');

// The Fourth Requirement (Famous FizzBuzz Task)
console.log('Fourth Requirement:');

for(let num = 1; num <= 50; num++){
    if(num%5 == 0 && num%3 == 0){
        console.log(`${num}: FizzBuzz`);
    }
    else if(num%5 == 0){
        console.log(`${num}: Buzz`);
    }
    else if(num%3 == 0){
        console.log(`${num}: Fizz`);
    }
}

console.log('\n');

// The Fifth Requirement (Drawing a traingle made from stars)
console.log('Fifth Requirement:');

let stars = '';
for(let r = 1; r <= 10; r++){
    stars += '* ';
    console.log(stars);
}