//Carga inicial del listado de productos
const catalogo = [
    { id: 1, nombre: "Te negro La Virginia", origen: "Argentina", presentacion: "25 saquitos", precio: 1500, stock: 15 },
    { id: 2, nombre: "Te verde Taragüi", origen: "Argentina", presentacion: "25 saquitos", precio: 1850, stock: 25 },
    { id: 3, nombre: "Te Earl Grey Twinings", origen: "Reino Unido", presentacion: "25 saquitos", precio: 6500, stock: 8 },
    { id: 4, nombre: "Te rojo Pu-Erh Inti Zen", origen: "China", presentacion: "15 saquitos", precio: 4200, stock: 5 },
    { id: 5, nombre: "TTe en hebras Chai Saint Gottard", origen: "India", presentacion: "50 gramos", precio: 3000, stock: 4 }
]

const contenedorCatalogo = document.getElementById("catalogo")
const formCatalogo = document.getElementById("form-catalogo")

//Muestra el array 
function mostrarCatalogo() {
    contenedorCatalogo.innerHTML = ""
    catalogo.forEach(producto => {
        let card = document.createElement("div")
        card.innerHTML = `<span class="card-id">ID: ${producto.id}</span>
                    <h3 class="card-nombre">Producto: ${producto.nombre}</h3>
                    <p>Precio: $${producto.precio}</p>
                    <p>Stock: ${producto.stock}</p>
                    <button class="btn" id="eliminar">Eliminar</button>
                    `
        card.querySelector("#eliminar").addEventListener("click", () => eliminarItem(producto.id, card))
        contenedorCatalogo.appendChild(card)
    })
}

//Elimina un objeto del array
function eliminarItem(id, card) {
    const idBuscado = catalogo.findIndex(i => i.id === id);
    catalogo.splice(idBuscado, 1);
    mostrarCatalogo()
    const msj = document.querySelector("#mensaje")
    msj.textContent = "Producto con ID " + id + " fue eliminado"
}

// Agrega productos nuevos
formCatalogo.addEventListener("submit", (e) => {
    e.preventDefault()
    let nuevoId
    if (catalogo.length===0) {
        nuevoId = 1
    }else{
        nuevoId = catalogo[catalogo.length - 1].id
        nuevoId++
    }
    
    const nuevoProducto = {
        id: nuevoId,
        nombre: document.getElementById("nombre").value.trim(),
        origen: document.getElementById("origen").value.trim(),
        presentacion: document.getElementById("presentacion").value.trim(),
        precio: Number(document.getElementById("precio").value),
        stock: Number(document.getElementById("stock").value)
    }

    catalogo.push(nuevoProducto)
    mostrarCatalogo()
    formCatalogo.reset()
    const msj = document.querySelector("#mensaje")
    msj.textContent = "¡Nuevo producto añadido!"
})

mostrarCatalogo()

//Detecta cuando ingresamos algun contenido a los input
let msjInput
let inputNombre = document.getElementById("nombre")
inputNombre.onkeyup = () => {
    msjInput = document.querySelector("#mensaje")
    msjInput.textContent = "Ingresando nombre..."
}
let inputOrigen = document.getElementById("origen")
inputOrigen.onkeyup = () => {
    msjInput = document.querySelector("#mensaje")
    msjInput.textContent = "Ingresando origen..."
}
let inputPresentacion = document.getElementById("presentacion")
inputPresentacion.onkeyup = () => {
    msjInput = document.querySelector("#mensaje")
    msjInput.textContent = "Ingresando presentacion..."
}
let inputPrecio = document.getElementById("precio")
inputPrecio.onkeyup = () => {
    msjInput = document.querySelector("#mensaje")
    msjInput.textContent = "Ingresando precio..."
}
inputPrecio.onchange = () => {
    msjInput = document.querySelector("#mensaje")
    msjInput.textContent = "Ingresando precio..."
}
let inputStock = document.getElementById("stock")
inputStock.onkeyup = () => {
    msjInput = document.querySelector("#mensaje")
    msjInput.textContent = "Ingresando stock..."
}
inputStock.onchange = () => {
    msjInput = document.querySelector("#mensaje")
    msjInput.textContent = "Ingresando stock..."
}