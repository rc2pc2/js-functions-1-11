console.clear();

// Creo una funzione che generi un numero randomico tra due numeri, inclusi
function generaNumeroRandomico(numeroMinimo, numeroMassimo){
    return Math.floor(Math.random() * (numeroMassimo - numeroMinimo + 1));
}

// for (let index = 0; index < 100; index++) {
    // console.log(generaNumeroRandomico(0,5));
// }

console.log(generaNumeroRandomico(0,1000));


// & sei tu pari?
function isEven(number){
    if (number % 2 === 0){
        return true;
    } else {
        return false;
    }
}

// * sei tu dispari?
function isOdd(numberToCheck){
    return !isEven(numberToCheck);
}