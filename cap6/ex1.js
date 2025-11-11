const frm = document.querySelector("form");
const respNome = document.querySelector("span");
const respLista = document.querySelector("pre");

const pacientes = [];
frm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nome = frm.inPaciente.value;
    pacientes.push(nome);
    let lista = "";
    
    for (let i = 0; i < pacientes.length; i++) {
        lista += `${i+ 1}. ${pacientes[i]}\n`;
    }
    
    respLista.innerText = lista;//exibe a lista de pacientes
    frm.inPaciente.value = ""; 
    frm.inPaciente.focus();
});
//BOTAO URGENCIA
//add ouvinte de evento click ao btn
frm.btUrgencia.addEventListener("click", () => {
    if ( !frm.checkValidity() ) {
        alert("Informe o nome do paciente");
        frm.inPaciente.focus();
        return;
    }   
//BOTAO URGENCIA
const nome = frm.inPaciente.value;  //obtem o nome do paciente
pacientes.unshift(nome); //adiciona o nome no início 
let lista = ""; 
//forEach sobre o array pacientes
pacientes.forEach( (paciente, i) => (lista += `${i + 1}. ${paciente}\n`) ); //monta a lista
respLista.innerText = lista; //exibe a lista 
frm.inPaciente.value = "";
frm.inPaciente.focus();
});

frm.btAtender.addEventListener("click", () => {
    //se o tamanho do array for 0
    if (pacientes.length == 0) {
        alert("Não há pacientes na lista de espera");
        frm.inPaciente.focus();
        return;
    }
    const atender = pacientes.shift(); //remove o primeiro paciente da fila
    respNome.innerText = atender; //exibe o nome do paciente
    let lista = ""; 
    pacientes.forEach( (paciente, i) => (lista += `${i + 1}. ${paciente}\n`) );
    respLista.innerText = lista;
});