
function minimumDistances(a) {
    let minDistance = Infinity; //represents a value greater than any finite number

    for (let i = 0; i < a.length; i++) {
        for (let j = i + 1; j < a.length; j++) {
            if (a[i] === a[j]) {
                let difference = j - i;
                if (difference < minDistance) {
                    minDistance = difference;
                }
            }
        }
    }
    if (minDistance === Infinity) {
        return -1;
    }
    return minDistance;
}
console.log(minimumDistances([3, 2, 1, 2, 3]));
console.log(minimumDistances([1, 2, 3, 4, 10]));