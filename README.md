# Esercizio
L'utente ha 3 tentativi per indovinare la password. Stampa "Benvenuto" se riesce nei tentativi consentiti, altrimenti "Bloccato".

## Codifica
```js
let counter = 0;

while (true) {

    const password = prompt("Qual è la password?");

    if (password === "1234") {
        console.log("Benvenuto");
        break;

    };

    counter++;

    if (counter >= 3) {

        console.log("Bloccato");
        break;

    };

};
```