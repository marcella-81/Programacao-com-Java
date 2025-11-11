const frm = document.querySelector('form');
const resp = document.querySelector('pre');

const clubes = [];

const inClube = document.getElementById('inClube');
const btListar = document.getElementById('btListar');
const btTabela = document.getElementById('btTabela');

// Validar preenchimento
frm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nomeClube = inClube.value;//pega no input

    if (nomeClube === "") {
        alert('Informe o nome do clube');
        return;
    }
    clubes.push(nomeClube);
    inClube.value = "";
    inClube.focus();
});

function listarClubes() {
    if (clubes.length === 0) {
        alert('Não há clubes na lista');
        return;
    }

    let lista = "Clubes cadastrados:\n";
    clubes.forEach((clube, i) => { 
        lista += `${i + 1}. ${clube}\n`;
    });

    resp.innerText = lista;
}

// montar tabela
function tabelaClubes() {
    if (clubes.length === 0) {
        alert('Não há clubes na lista');
        return;
    }
    if (clubes.length % 2 !== 0) {
        resp.innerText = "Número ímpar de clubes. Não é possível formar pares.";
        return;
    }

    const numClubes = clubes.length;
    let tabela = "Tabela de Jogos dos Clubes\n\n";

    for (let i = 0; i < numClubes / 2; i++) {//pega metade dos clubescd
        const clube1 = clubes[i];
        const clube2 = clubes[numClubes - 1 - i];
        tabela += `Jogo ${i + 1}: ${clube1} x ${clube2}\n`;/
    }

    resp.innerText = tabela;
}

// eventos dos botões
btListar.addEventListener('click', listarClubes);
btTabela.addEventListener('click', tabelaClubes);
