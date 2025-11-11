const frm = document.querySelector('form');
const resp = document.querySelector('pre');

const criancas = []//declarar vetor global

frm.addEventListener('submit', (e) => {
    e.preventDefault()
    const nome = frm.inNome.value
    const idade = Number(frm.inIdade.value)
    criancas.push({nome, idade})//adiciona ao vetor criancas
    frm.reset()
    frm.inNome.focus()
    frm.btListar.dispatchEvent(new Event('click')) //dispacha click em botao listar
})

frm.btListar.addEventListener('click', () =>{
    if (criancas.length == 0) {
        alert('Não há crianças na lista')
        return
    }
    let lista = ""//nova lista pra concatenar no vetor criancas (idade,nome) = 1 valor
    for (const crianca of criancas) {
        const {nome, idade} = crianca //desestruturação
        lista += nome + " - " + idade + " anos\n"
    }
    resp.innerText = lista //resp vira lista
})

frm.btResumir.addEventListener('click', () => {
    if (criancas.length == 0) {
        alert ('Não há crianças na lista')
        return
    }
    const copia = [...criancas]//COPIA vetor criancas '...'
    copia.sort((a,b) => a.idade - b.idade) //ordena pela idade
    let resumo = ""
    let aux = copia[0].idade //pega menor idade do vetor copia
    let nomes = []//reorganizar cada nome e idade
    for (const crianca of copia) {
        const {nome, idade} = crianca
        if (idade === aux) {
            nomes.push(nome)//pega o nome da menor idade
        }
        else {//resumo de todas idades
            resumo += aux + " ano(s): " + nomes.length + " criança(s) - "
            resumo += ((nomes.length / copia.length) *100).toFixed(2) +"%\n"
            resumo += "(" + nomes.join(', ') + ")\n\n"
            aux = idade //obtem nova idade na ordem 
            nomes = []
            nomes.push(nome) //add primeiro da nova idade
        }
    }
    //add ultima crianca
resumo += aux + " ano(s): " +nomes.length + " criança(s) - "
resumo += ((nomes.length / copia.length) *100).toFixed(2) + " %\n"
resumo += "(" + nomes.join(', ') + ")\n\n"
resp.innerText = resumo 
})