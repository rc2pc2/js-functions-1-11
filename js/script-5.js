console.clear();

function isInArray(haystack, needle){
    for (let index = 0; index < haystack.length; index++) {
        if (haystack[index] === needle ){
            return true;
        }   
    }
    return false;
}

const isInArrayArrow = (haystack, needle) => {
    let found = false;

    for (let index = 0; index < haystack.length && found === false; index++) {
        if (haystack[index] === needle ){
            found = true;
        }   
    }

    return found;
}


console.log(isInArray([1,2,3,4,5], parseInt(prompt("Scrivi numero"))))
console.log(isInArray([1,2,3,4,5], 33))
console.log(isInArray(["luigina", "gino","gina"], "gina"))