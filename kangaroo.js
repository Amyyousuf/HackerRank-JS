//x1 and v1 are starting point and jump distance of kangaroo 1
//x2 and v2 are starting point and jump distance of kangaroo 2

function kangaroo(x1, v1, x2, v2) {
    if (v1 === v2){
        if (x1 === x2)
            return "YES";
        else 
            return "NO";
    }

    if((x2 - x1) % (v1 - v2) === 0 && (x2 - x1) / (v1 - v2) >= 0){
        return "YES";
    }
    return "NO";
}
console.log(kangaroo(2, 1, 1, 2));
console.log(kangaroo(2, 2, 2, 2));