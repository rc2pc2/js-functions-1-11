// % Questa funzione e' stata dichiarata e definita
// ^ Ho acquistato il libro e l'ho messo in libreria
function stampaCiao(){
    console.log("C");
    // prendo un elemento
    // quando subisce un evento di click
    // faccio n cose
}

// & invocazione di una funzione
// * prendere ed aprire il libro
stampaCiao();

// ! Una funzione per poter essere eseguita ha SEMPRE bisogno di essere INVOCATA


// # funzione con delle parametri che possono essere usate solo al suo interno
// % che valore hanno questi parametri?
function somma(addendo, addizionando){
    // & mostra quello che ti ho passato come argomento
    console.log(addendo + addizionando);
    return addendo + addizionando;
}

// * invocazione di una funzione con argomenti
somma(2,3);
somma(10,10);

function quadrato(numero){
    // # per poter rispondere a chi invoca questa funzione
    return numero * numero;
}

console.clear();
let numeroDue = 444;

const risultato = quadrato(numeroDue);

console.log(risultato);

// console.log("ciao")