const frm = document.querySelector("form");
const resp = document.querySelector("pre");

addEventListener("submit", (e) => {
    e.preventDefault(); 

    const numInicial = Number(frm.inNumero.value);
    const anos = Number(frm.inAnos.value);

    if (numInicial < 2) {
        alert("Informe um número inicial maior que 2 (um casal)");
        return;
    }
// loop pra proximos anos
    let numChinchilas = numInicial; // inicia com num inicial 
    let total = `Ano 1 - ${numChinchilas} chinchilas\n`; // primeiro ano mantem valor inicial

    for (let i =2; i <= anos; i++) { //laço vai de 2 até o número de anos informado
        numChinchilas *= 3; // a cada ano o número de chinchilas triplica
        total += `Ano ${i} - ${numChinchilas} chinchilas\n`;
    }

    resp.innerText = total;

});


