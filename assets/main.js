console.log("script caricato");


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