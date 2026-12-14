
function migratoryBirds(arr) {
    // let maxCount = 0;
    // let birdId = 0;

    // for (let i = 0; i < arr.length; i++) {
    //     let count = 0;

    //     for (let j = 0; j < arr.length; j++) {
    //         if (arr[i] === arr[j]) {
    //             count++;
    //         }
    //     }

    //     if (count > maxCount) {
    //         maxCount = count;
    //         birdId = arr[i];
    //     } 
    //     else if (count === maxCount && arr[i] < birdId) { //checks the tie and return the smallest id
    //         birdId = arr[i];
    //     }
    // }
    // return birdId;

    let freq = {};

    // Count the frequency of each bird
    for (let bird of arr) {
        freq[bird] = (freq[bird] || 0) + 1;
    }
    let maxCount = 0;
    let result = 0;
    // Find the bird with the highest frequency
    for (let i = 1; i <= 5; i++) {
        if (freq[i] > maxCount) {
            maxCount = freq[i];
            result = i;
        }
    }
    return result;
}
console.log(migratoryBirds([1, 1, 2, 2, 3]));
console.log(migratoryBirds([1, 4, 4, 4, 5, 3]));
console.log(migratoryBirds([1, 2, 3, 4, 5, 4, 3, 2, 1, 3, 4]));