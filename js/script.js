let texto = document.querySelector('#text')
const codernada = document.querySelector('#codernada')

const mss = ["Aguardando", "Escaneando digital...", "Acesso Liberado", "Acesso negado"]

const container = document.querySelector('.container')

texto.innerText = mss[0]

container.addEventListener('mouseover', () => {
    texto.innerText = mss[1]
})
container.addEventListener('click', () => {
    texto.innerText = mss[3]
    container.style.backgroundColor = "rgb(212, 62, 62)"
})
container.addEventListener('dblclick', () => {
    texto.innerText = mss[2]
    container.style.backgroundColor = "rgb(38, 153, 38)"
})
container.addEventListener('mouseout', () => {
    container.style.backgroundColor = "rgb(197, 197, 197)"
    texto.innerText = mss[0]
})


container.addEventListener('mousemove', (c) => {
    const x = c.offsetX
    const y = c.offsetY
    // .offsetY a partir do elemento
    // .pageY a patir da pagina
    codernada.innerText = (`x: ${x} y: ${y}`)

    // container.style.transform.translatex = `${x}px` ------errado----
    // container.style.transform = `translatex(${x}px) translatey(${y}px)`

})

container.addEventListener('mouseover', () => {
    // container.style.border = "2px solid black" rrado
    container.style.border = "1px solid black"
})
container.addEventListener('mouseout', () => {
    container.style.border = "none"
})