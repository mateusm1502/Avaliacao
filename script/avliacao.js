//funcao
//getelementbyid
//addevelistner

//----------exercicio6----------//
function exercicio6() {
    const segundos = Number(prompt("digite a duracao em segundos do evento:"))
    const horas = (segundos / 3600)
    const minutos = ((segundos % 3600) / 60)
    const seg = segundos % 60
    alert("horas: " + horas + "minutos: " + minutos + "segundos: " + segundos)

}
const buttonexercicio6 = document.getElementById("exercicio6")
buttonexercicio6.addEventListener('click', () => { exercicio6() })


//----------exercicio4----------//
function exercicio4() {
    const Celsius = Number(prompt("digite a temperatura:"))
    const resultado = (9 * temperatura + 160) / 5
    alert("temperatura e: " + resultado)
}
const buttonexercicio4 = document.getElementById("exercicio4")
buttonexercicio4.addEventListener('click', () => { exercicio4() })


//----------exercicio7----------//
function exercicio7() {
    const distancia = Number(prompt("digite uma distancia em km:"))
    const metros = distancia * 1000
    const centimetros = distancia * 100000
    alert("metros: " + metros + "centimetros: " + centimetros)
}
const buttonexercicio7 = document.getElementById("exercicio7")
buttonexercicio7.addEventListener('click', () => { exercicio7() })


//----------exercicio----------//
function exercicio18() {
    const custo = Number(prompt("digite o custo de fabrica do carro:"))
    const lucro = custo * 0.28
    const impostos = custo * 0.45
    const valor = custo + lucro + impostos
    alert("o valor final do consumidor e:" + valor)
}
const buttonexercicio18 = document.getElementById("exercicio18")
buttonexercicio18.addEventListener('click', () => { exercicio18() })
