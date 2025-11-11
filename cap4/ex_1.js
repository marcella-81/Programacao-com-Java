const frm = document.querySelector("form")
const resp = document.querySelector("h3")

frm.addEventListener("submit", (e) => {
    e.preventDefault()

    const horaBrasil = Number(frm.hora_brasil.value)
    let horafranca = horaBrasil + 5
    if (horafranca >= 24) {
        horafranca = horafranca - 24
    }   

resp.innerText = `Hora na França: ${horafranca.toFixed(2)}h`
})  