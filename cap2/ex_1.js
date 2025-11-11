const frm = document.querySelector("form")
const resp1 = document.querySelector('h3')
const resp2 = document.querySelector('h4')

frm.addEventListener("submit", (e) => {
    e.preventDefault(); // evita recarregar a página
    const modelo = frm.inModelo.value;
    const preco = Number(frm.inPreco.value);
    const valorEntrada = Number(preco * 0.5);
    const saldo = (preco / 12);

    resp1.innerText = modelo //exibe a mensagem
    resp2.innerText = 'O valor de entrada será de R$ ' + valorEntrada.toFixed(2) +
        ' e o saldo devedor será de 12 x R$ ' + saldo.toFixed(2)
})  