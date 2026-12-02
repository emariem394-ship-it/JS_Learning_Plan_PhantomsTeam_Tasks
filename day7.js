function newline(){
    console.log('\n');
}
// The Requirement (Student grade calculator)
//first step
let grades = [85, 53, 96, 77, 48];

//second step
function calculateGradesStates(array){
    let sum = 0;
    let noSubjects = 0;
    let totlaGrade = 400;
    
    // calculate the sum
    for(let grade of array){
        sum += grade;
        noSubjects++;
    }

    let avarage = sum / noSubjects;
    
    let precentage = (sum / totlaGrade) * 100;

    return {
        sum : sum,
        avarage : avarage,
        precentage : precentage
    }
}

//third step
function rate(precentage){
    if(precentage < 100 && precentage >= 80){
        return 'Excellent';
    }
    else if(precentage < 80 && precentage >= 70){
        return 'Very Good';
    }
    else if(precentage < 70 && precentage >= 60){
        return 'Good';
    }
    else if(precentage < 60 && precentage >= 50){
        return 'Passed';
    }
    else if(precentage < 50 && precentage >= 0){
        return 'Failed';
    }
    else{
        return 'Incorrect precentage';
    }
}

// last step
function fullReport(grades){
    console.log('The Grades:');
    for(let index = 0; index < grades.length; index++){
        console.log(`${index+1}- ${grades[index]}`);
    }
    newline();

    console.log(`The Sum of Grades: ${calculateGradesStates(grades).sum}.`);
    newline()

    console.log(`The Avarage of Grades: ${calculateGradesStates(grades).avarage}.`);
    newline();
    
    console.log(`The Precentage of Grades: ${calculateGradesStates(grades).precentage}%.`);
    newline();

    console.log(`The Rate: ${rate(calculateGradesStates(grades).precentage)}.`);
}
fullReport(grades)
