console.clear();
// @ NON USARE MAI VARIABILI GLOBALI IN UNA FUNZIONE
// @ TUTTO QUELLO CHE C'E' IN UNA FUNZIONE NON DEVE VENIRE DALL'ESTERNO

function invertiParola(parola){
    let parolaInvertita = "";

    for (let index = 0; index < parola.length ; index++) {
        parolaInvertita = parola[index] + parolaInvertita;
    }

    return parolaInvertita;
}


function controllaSePalindroma(parola){
    if (parola === invertiParola(parola)){
        return true;
    } else {
        return false;
    }
}


// console.log(controllaSePalindroma("ciao"));
// console.log(controllaSePalindroma("ottetto"));