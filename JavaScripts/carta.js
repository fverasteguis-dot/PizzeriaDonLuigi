/* Identificamos los contenedores de index.html */
const contenedorPizzas = document.getElementById("contenedorPizzas");
const contenedorVinos = document.getElementById("contenedorVinos");
const contenedorPostres = document.getElementById("contenedorPostres");
const contenedorRapida = document.getElementById("contenedorRapida"); 

fetch("Json/productos.json")
.then(respuesta => respuesta.json())
.then(productos => {

    /* Filtramos por categoría de productos */
    const pizzas = productos.filter(producto => producto.categoria === "pizzas");
    const vinos = productos.filter(producto => producto.categoria === "vinos");
    const postres = productos.filter(producto => producto.categoria === "postres");
    const rapida = productos.filter(producto => producto.categoria === "rapida");

    /* Llamamos a la función 'mostrarProductos' */
    mostrarProductos(pizzas, contenedorPizzas);
    mostrarProductos(vinos, contenedorVinos);
    mostrarProductos(postres, contenedorPostres);
    mostrarProductos(rapida, contenedorRapida);

    const botonesDetalle = document.querySelectorAll(".btnDetalle");

    /* Obtenemos el obtenemos el cuadro Modal */
    botonesDetalle.forEach(boton => {
        boton.addEventListener("click", () => {
            /* Obtenemos el 'id' del producto luego de hacer click al botón 'Ver Detalles' */
            const id = parseInt(boton.dataset.id);

            /* Buscamos el producto de acuerdo al 'id' encontrado. */
            const producto = productos.find( producto => producto.id === id);

            /* Rellenamos los datos en el Modal de acuerdo al producto encontrado según el 'id' */
            document.getElementById("tituloModal").textContent = producto.nombre;
            document.getElementById("imagenModal").src = producto.imagen;
            document.getElementById("imagenModal").alt = producto.nombre;
            document.getElementById("descripcionModal").textContent = producto.descripcion;
            document.getElementById("ingredientesModal").textContent = producto.ingredientes;
            document.getElementById("precioModal").textContent = producto.precio;

            document.getElementById("btnWhatsappModal").href = `https://wa.me/34603220697?text=Hola, me gustaría pedir ${producto.nombre}`;

            /* Abrimos el Modal */
            const modal = new bootstrap.Modal(document.getElementById("modalProducto"));
            modal.show();
            });
    });

});


/* Función para relacionar las categorias con sus propios contenedores */
function mostrarProductos(categoria, contenedor){
    categoria.forEach(producto => {
        contenedor.innerHTML += `
        <div class="col-md-6 col-lg-4">
            <div class="card h-100">
                <img src="${producto.imagen}" class="card-img-top" alt="${producto.nombre}">

                <div class="card-body">
                    <h5 class="card-title">
                        ${producto.nombre}
                        <span class="badge bg-success float-end">${producto.precio}</span>
                    </h5>
                    <p class="card-text">${producto.ingredientes}</p>
                    <button class="btn btn-danger mt-auto btnDetalle" data-id="${producto.id}">Ver detalles</button>
                </div>
            </div>
        </div>
    `;
    });
}

/* Funcionalidad del botón de Whatsapp */
document.getElementById("btnWhatsappModal").href = `https://wa.me/34603220697?text=Hola, me gustaría pedir ${producto.nombre}`;