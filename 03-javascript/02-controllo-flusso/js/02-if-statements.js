/*
    Un if statement viene usato per prendere decisioni all'interno del codice:
        - la parola chiave if dice allo script di eseguire il blocco di codice che si trova tra le parentesi graffe SE viene rispettata la condizione riportata tra le parentesi tonde.

    Operatori di confronto:
    < <= > >= == === != !==
*/
let age = 22;

if (age > 20) {
    console.log('Tu hai più di 20 anni');
}

// Possiamo usare un if statement anche per controllare dati
const students = ['Topolino', 'Paperino', 'Pippo'];

if (students.length > 2) {
    console.log('Abbiamo più di 2 studenti!!!');
}

if (2 === '2') {
    console.log('Condizione vera');
}

// if else
// Grazie a else possiamo aggiungere un blocco di codice da eseguire nel caso in cui la condizione dell'if non venga rispettata
const password = 'pass';

if (password.length >= 8) {
    console.log('La tua password è abbastanza lunga');
} else {
    console.log('La password deve essere di almeno 8 caratteri');
}

// else if
// Quando abbiamo la necessità di controllare molteplici condizioni, possiamo ricorrere all'uso di else if
const username = 'bohchenesoio';

if (username.length > 12) {
    console.log('Lo username non deve superare i 12 caratteri');
} else if (username.length >= 8) {
    console.log('Il tuo username è perfetto');
} else {
    console.log('Lo username deve essere di almeno 8 caratteri');
}

// Operatore ternario
/*
    L'operatore ternario è un modo conciso per scrivere una condizione che restituisce uno dei due valori in base a una valutazione booleana. Viene usato come alternativa compatta all'istruzione if-else, ma solo quando si hanno due opzioni.

    condizione ? valoreSeVero : valoreSeFalso
*/
let eta = 55;
let maggioreEta = (eta >= 18) ? "maggiorenne" : "minorenne";
console.log(`L'utente è ${maggioreEta}`);
