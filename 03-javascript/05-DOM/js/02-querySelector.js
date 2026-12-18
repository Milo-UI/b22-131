/*
    Quando lavoriamo sul DOM e editiamo, cambiamo o eliminiamo contenuti, il primo passo da fare è decidere quale elemento vogliamo selezionare per aggiungergli/rimuovergli contenuti o per cambiarlo in qualche modo ed entrare nel DOM per ottenere un riferimento a quell'elemento. Questo è chiamato 'querying the DOM'.

    Salvando in una variabile il reiferimento all'elemento che ci interessa, possiamo poi farne ciò che vogliamo. Per farlo richiamiamo l'elemento document e usiamo il metodo querySelector().

    querySelector() va a recuperare la rima occorrenza dell'elemento selezionato tramite il selettore passatogli come argomento e scritto in sintassi CSS.
*/
// Recupero il primo P che incontro nel documento
const paragrafo = document.querySelector('p');

console.log(paragrafo);

// Se volessi un P specifico a cui è stata assegnata una classe:
const errorMessage = document.querySelector('.alert');

console.log(errorMessage);

// Se però volessimo un altro elemento che non sia un P ma che anch'esso abbia classe alert:
const errorMessage2 = document.querySelector('div.alert');

console.log(errorMessage2);

/*
    Se volessimo selezionare tutti gli elementi P presenti nella pagina, dovremmo ricorrere al metodo querySelectorAll(). Questo metodo crea un riferimento a una NodeList che conterrà tutti gli elementi P della pagina.

    Una NodeList assomiglia molto a un array, ma non lo è. Però possiamo utilizzare la bracket notation per selezionare determinati elementi al suo interno e possiede il metodo forEach()
*/
const paragrafi = document.querySelectorAll('p');

console.log(paragrafi);
console.log(paragrafi[1]);

paragrafi.forEach(paragrafo => {
    console.log(paragrafo);
});

const allAlerts = document.querySelectorAll('.alert');

console.log(allAlerts);