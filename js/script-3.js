console.clear();

// ^ scriviamo una funzione che inverta l'ordine dei caratteri in una stringa
// & funzione che giri una stringa
function invertiStringa(parola){
    let parolaInvertita = "";

    for (let i = parola.length - 1; i >= 0; i--){
        // console.log(parola.charAt(i));
        parolaInvertita = parolaInvertita + parola.charAt(i);        
    }        

    return parola;
}

// console.log(invertiStringa("esempio"));


// @ crea una funzione che renda maiuscola solo la prima lettera di una parola
function capitalizzaParola(parola){
    const primaLetteraMaiuscola = parola.charAt(0).toUpperCase();
    const restoDellaParolaMinuscola =  parola.substring(1).toLowerCase();
    // return parola.charAt(0).toUpperCase() + parola.substring(1).toLowerCase();
    return primaLetteraMaiuscola + restoDellaParolaMinuscola;
}

// console.log(capitalizzaParola("cIASNDIOWDNIOQNsnoiawndioanidowan"))

//  crea una funzione che renda maiuscole la prima lettera di ogni parola
function capitalizzaFrase(frase){
    const fraseArray = frase.split(" ");

    for (let i = 0; i < fraseArray.length ; i++){
        fraseArray[i] = capitalizzaParola(fraseArray[i]);
    }

    return fraseArray.join(" ");
}


console.log("io domani VORREI aNDARE al mare con il mio windsurf, ma il vento e off-shore e mi ritroverei in sardEGna");
console.log(capitalizzaFrase("io domani VORREI aNDARE al mare con il mio windsurf, ma il vento e off-shore e mi ritroverei in sardEGna"));


console.clear();
// @ Arrow functions

// function () { return true } 
const generaRandom2 = () => Math.floor(Math.random() * 10) + 1;

const generaRandom = (numeroMassimo) => {
    return Math.floor(Math.random() * numeroMassimo) + 1;
}

const somma = (addendo, addizionando) => {
    return addendo + addizionando;
}

const sommaMini = (addendo, addizionando) => addendo + addizionando;

const isEven = (number) => number % 2 === 0; 

console.log(generaRandom2());
console.log(generaRandom(100));

// # callback function => funzione che viene data in pasto ad un'altra
// $ con lo scopo di essere invocata dalla stessa
