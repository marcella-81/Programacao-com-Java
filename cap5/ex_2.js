const frm = document.querySelector("form");
const resp = document.querySelector("pre");

frm.addEventListener("submit", (e) => {
    e.preventDefault();   
    const num = Number(frm.inNumero.value);
    //let numDivisores = 0;
    // (let i =1; i <= num; i++) { // loop de 1 até num; considera todos numeros divisores
        //if (num % i == 0) { // verifica se é divisor de num
        //   numDivisores++; // conta mais um
    //if (numDivisores == 2) { // se tiver só dois divisores é primo
        //resp.innerText = num + " é primo.";
    //} else {
        //resp.innerText = num + " não é primo.";
    let temDivisores = 0 // ou false

    for (let i = 2; i<= num / 2; i++) { // loop de 2 até num/2; não considera 1 e o próprio num (csao dos divisores primos)
        if (num % i == 0) { 
            temDivisores = 1; 
            break; 
        }   
    }

    if (num > 1 && temDivisores == 0) { // 0 = false 1+ = true
        resp.innerText = num + " é primo.";
    } else {
        resp.innerText = num + " não é primo.";
    }   
})
