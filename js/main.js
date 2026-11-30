
const catalogo = [
    { id:1, nombre: "Te negro La Virginia", origen: "Argentina", presentacion: "25 saquitos", precio: 1500, stock: 15 },
    { id:2, nombre: "Te verde Taragüi", origen: "Argentina", presentacion: "25 saquitos", precio: 1850, stock: 25 },
    { id:3, nombre: "Te Earl Grey Twinings", origen: "Reino Unido", presentacion: "25 saquitos", precio: 6500, stock: 8 },
    { id:4, nombre: "Te rojo Pu-Erh Inti Zen", origen: "China", presentacion: "15 saquitos", precio: 4200, stock: 5 },
    { id:5, nombre: "TTe en hebras Chai Saint Gottard", origen: "India", presentacion: "50 gramos", precio: 3000, stock: 4}
]

let products = document.getElementById("catalogo")

catalogo.forEach(producto => {
let card = document.createElement("div")
    card.innerHTML = `<span class="card-id">ID: ${producto.id}</span>
                    <h3 class="card-nombre">Producto: ${producto.nombre}</h3>
                    <p>Precio: $${producto.precio}</p>
                    <p>Stock: ${producto.stock}</p>
                    <button class="btn" id="eliminar">Eliminar</button>
                    `
    products.appendChild(card)
}) 