const frm = document.querySelector("form")
const resp = document.querySelector("#resp")

frm.addEventListener("submit", (e) => {
    e.preventDefault()
    const velocidadeVia = Number(frm.velPermitida.value)
    const velocidadeCond = Number(frm.velCondutor.value)
    
    if (velocidadeCond <= velocidadeVia) {
        resp.innerText = "Dentro do limite"
    } else if (velocidadeCond <= velocidadeVia * 1.2) {
        resp.innerText = "Multa leve"
    } else {
        resp.innerText = "Multa grave"
    }
})