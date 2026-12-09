//less than 40 --> fail
//if grade and the next multiple of 5 of it's difference is <3, roundup to next multiple of 5
//if grade is <38, no roundup

function gradingStudents(grades) {
    // if (grades < 38){ //for single numbers
    //     return grades;
    // }

    // let nextGrade = Math.ceil(grades / 5) * 5;
    // let difference = nextGrade - grades;

    // if (difference < 3){
    //     return nextGrade;
    // } else {
    //     return grades;
    // }

    // let result = []; //for loop method

    // for (let i = 0; i < grades.length; i++) {
    //     if (grades[i] < 38) {
    //         result.push(grades[i]);
    //         continue;
    //     }
    //     let nextGrade = Math.ceil(grades[i] / 5) * 5;
    //     let difference = nextGrade - grades[i];

    //     if (difference < 3) {
    //         result.push(nextGrade);
    //     } else {
    //         result.push(grades[i]);
    //     }
    // }
    // return result;

    return grades.map(grades => { //for array of marks
        if (grades < 38){
            return grades;
        }
        let nextGrade = Math.ceil(grades / 5) * 5;
        let difference = nextGrade - grades;
        if (difference < 3){
            return nextGrade;
        }
        return grades;
    });
}
console.log(gradingStudents([73, 67, 38, 33]));