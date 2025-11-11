const frm = document.querySelector("form")
const resp1 = document.querySelector('h3')
const resp2 = document.querySelector('h4')

frm.addEventListener("submit", (e) => {
    e.preventDefault();
    const produto = frm.inNome.value;
    const preco = Number(frm.inPreco.value);

    const descontoTerceiro = Number(preco *0.5);
    const total = Number(preco *2) + descontoTerceiro;

    resp1.innerText = `Promoção leve 3 por ${total.toFixed(2)}`;
    resp2.innerText = `Pague um por R$ ${descontoTerceiro.toFixed(2)}`;
})  