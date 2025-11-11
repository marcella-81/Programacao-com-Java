const frm = document.querySelector("form")
const Resp1 = document.querySelector("#Resp1")
const Resp2 = document.querySelector("#Resp2")
const Resp3 = document.querySelector("#Resp3")

frm.addEventListener("submit", (e) => {
    e.preventDefault()
    // checar para ser com notas de 10 50 e 100
    const saque = Number(frm.valor.value)
    if (saque % 10 != 0) {
        alert("O valor do saque invalido para notas disponíveis")
        return
    }
    const notas100 = Math.floor(saque / 100)// quanto o minimo de notas para o saque 
    let resto = saque % 100 // o que sobra do saque
    const notas50 = Math.floor(resto / 50)
    resto = resto % 50
    const notas10 = Math.floor(resto / 10)

    Resp1.innerText = `Notas de 100: ${notas100}`
    Resp2.innerText = `Notas de 50: ${notas50}`
    Resp3.innerText = `Notas de 10: ${notas10}`
})
