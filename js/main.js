// const productos= [
//     {
//         id: 1, 
//         nombre: "televisor", 
//         precio: 5000
//     },
//     {
//         id: 2, 
//         nombre: "lavarropas", 
//         precio: 8000
//     },
//     {
//         id: 3, 
//         nombre: "microondas", 
//         precio: 2000
//     },
//     {
//         id: 4, 
//         nombre: "secadora", 
//         precio: 4000
//     },
//     {
//         id: 5, 
//         nombre: "cocina", 
//         precio: 13000
//     },
// ]


//getElementById -- querySelector(#)
// let titulo = document.getElementById("title")
// console.log(titulo)
// let titleContainer = document.getElementById("title-container")
//console.log(titleContainer)

//getElementsByClassName -- querySelectorAll(.)
// let pastas = document.getElementsByClassName("pasta")
// console.log(pastas[1])

//innerText
// titulo.innerText = "Hola coder!!"

//innerHTML
// let contenedor = document.getElementById("container")
// contenedor.innerHTML = "<h2>Hola Comision <span>92485</span></h2>"

//createElement
// let subtitulo = document.createElement("h3")
// subtitulo.innerHTML = "<span>Aguante la pizza!!</span>"
// document.body.append(subtitulo)

//remove
// titulo.remove()
// pastas[0].remove()


// let zapatillas = ["nike", "vans", "DC", "puma", "jordan"]
// let marcas = document.getElementById("marcas")

// for(const zapatilla of zapatillas) {
//     let lista = document.createElement("li")
//     lista.innerHTML = zapatilla
//     marcas.appendChild(lista)
// }


// let products = document.getElementById("productos")

// productos.forEach(producto => {
//     let card = document.createElement("div")
//     card.innerHTML = `<span class="card-id">ID: ${producto.id}</span>
//                       <h3 class="card-nombre">Producto: ${producto.nombre}</h3>
//                       <p>Precio: $${producto.precio}</p>`
//     products.appendChild(card)
// })


//EVENTOS

let evento = document.getElementById("h1")

//addEventListener
// function clickTest() {
//     console.log("Test de click")
// }
// evento.addEventListener("click", clickTest)

//on prefix
// let clicks = 0
// evento.onclick = () => {
//     clicks++
//     console.log("Cantidad de clicks: ", clicks)
// }

// let sumar = document.getElementById("plus-button")
// let restar = document.getElementById("minus-button")
// let counter = document.getElementById("counter")
// let contador = 0

// sumar.onclick = () => {
//     contador++
//     counter.innerHTML = contador
//     restar.disabled = false
// }

// restar.onclick = () => {
//     if(contador == 0) {
//         restar.disabled = true
//     } else {
//         contador--
//         counter.innerHTML = contador
//     }
// }

// let input = document.getElementById("input")
// input.onkeyup = () => {
//     console.log("Apretaste una tecla")
// }

// let zapatillas = ["nike", "vans", "DC", "puma", "jordan"]

// input.onchange = () => {
//     const marca = zapatillas.find(zapatilla => zapatilla == input.value)
//     console.log(marca)
// }

let precio = document.getElementById("precio")
let calcular = document.getElementById("calcular")
let cuotas = document.getElementById("cuotas")

let calculoCuota = document.getElementById("calculo-cuota")

calcular.onclick = () => {
    let precioCuota = precio.value/cuotas.value

    calculoCuota.innerHTML = `Son ${cuotas.value} cuotas de $${precioCuota}`
}