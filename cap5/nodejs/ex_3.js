const prompt = require('prompt-sync')();
console.log("Programa anos de Copas do Mundo. Digite 0 para sair: ");
console.log ("-------------------------------");

do {
    let ano = Number(prompt("Ano: "));
    if (ano == 0) {
        break;
    } else if ( ano == 1942 || ano == 1946) {
        console.log(`Não houve Copa em ${ano} -- segunda guerra mundial`);
    } else if ( ano >= 1930 && ano % 4 == 2) { // anos que divididos por 4 com resto 2
        console.log(`Houve Copa em ${ano}`);
    } else {
        console.log(`Não houve Copa em ${ano}`);
    }
} while (true);

console.log("Fim do programa.");