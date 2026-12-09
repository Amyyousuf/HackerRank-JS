function breakingRecords(scores) {
    let minimum = scores[0];
    let maximum = scores[0];
    let minCount = 0;
    let maxCount = 0;

    for (let i = 1; i < scores.length; i++){
        if (scores[i] < minimum){
            minimum = scores[i];
            minCount++;
        }
        if (scores[i] > maximum){
            maximum = scores[i];
            maxCount++;
        }
    }
    return [minCount, maxCount];
}
console.log(breakingRecords([12, 24, 10, 24]));