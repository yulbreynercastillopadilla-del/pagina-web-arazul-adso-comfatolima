// Buscamos el botón Saludar en el HTML
const boton = document.querySelector("#saludar");

// Cuando hacemos clic, mostramos un mensaje
boton.addEventListener("click", function() {
    alert("¡Bienvenido a Arazul SAS!");
});


/* =========================================
   2. CAMBIAR EL TÍTULO PRINCIPAL
   ========================================= */

// Buscamos el título principal
const titulo = document.querySelector("h1");

// Buscamos el botón para cambiar el título
const botonTitulo = document.querySelector("#cambiarTitulo");

// Cuando hacemos clic, cambiamos el texto del título
botonTitulo.addEventListener("click", function() {
    titulo.textContent = "¡Arazul SAS, al servicio de todos!";
});


/* =========================================
   3. VENTANA MODAL DE BIENVENIDA
   ========================================= */

// Buscamos la ventana y el botón para cerrarla
const ventana = document.querySelector("#ventanaEmergente");
const botonCerrar = document.querySelector("#btnCerrar");

// Mostramos la ventana al cargar la página
ventana.style.display = "flex";

// Cerramos la ventana cuando hacemos clic
botonCerrar.addEventListener("click", function() {
    ventana.style.display = "none";
});


/* =========================================
   4. VENTANA EMERGENTE PUBLICITARIA
   ========================================= */

// Buscamos la ventana publicitaria y su botón
const ventanaPublicidad = document.querySelector("#ventanaPublicidad");
const botonCerrarPublicidad = document.querySelector("#btnCerrarPublicidad");

// Mostramos la publicidad al cargar la página
ventanaPublicidad.style.display = "flex";

// Cerramos la publicidad cuando hacemos clic
botonCerrarPublicidad.addEventListener("click", function() {
    ventanaPublicidad.style.display = "none";
});


/* =========================================
   5. CARRUSEL DE IMÁGENES
   ========================================= */

// Creamos una lista con las fotografías
const imagenes = [
    "IMAGENES/FOTO EDS.jpeg",
    "IMAGENES/PROMOCION.jpeg"
];

// Buscamos los elementos del carrusel en el HTML
const imagenSlider = document.querySelector("#imagenSlider");
const botonAnterior = document.querySelector("#anterior");
const botonSiguiente = document.querySelector("#siguiente");
const contador = document.querySelector("#contador");

// Guardamos la posición de la imagen actual
let indiceActual = 0;

// Función que muestra la imagen seleccionada
function mostrarImagen() {

    // Cambiamos la fotografía
    imagenSlider.src = imagenes[indiceActual];

    // Actualizamos el contador
    contador.textContent =
        "Imagen " + (indiceActual + 1) + " de " + imagenes.length;
}

// Botón para avanzar a la siguiente imagen
botonSiguiente.addEventListener("click", function() {

    indiceActual++;

    // Si llegamos al final, volvemos a la primera imagen
    if (indiceActual >= imagenes.length) {
        indiceActual = 0;
    }

    mostrarImagen();
});

// Botón para regresar a la imagen anterior
botonAnterior.addEventListener("click", function() {

    indiceActual--;

    // Si estamos en la primera, pasamos a la última
    if (indiceActual < 0) {
        indiceActual = imagenes.length - 1;
    }

    mostrarImagen();
});

// Mostramos la primera imagen al cargar
mostrarImagen();


/* =========================================
   6. GESTOR DE PRODUCTOS: SELECTORES
   ========================================= */

// Buscamos los elementos del gestor en el HTML
const tituloGestor = document.querySelector("#tituloGestor");
const botonCambiarColor = document.querySelector("#cambiarColor");

const campoProducto = document.querySelector("#nuevoProducto");
const botonAgregar = document.querySelector("#agregarProducto");

const listaProductos = document.querySelector("#listaProductos");
const contadorProductos = document.querySelector("#contadorProductos");
const mensajeVacio = document.querySelector("#mensajeVacio");


/* =========================================
   7. CAMBIAR COLOR DEL TÍTULO DEL GESTOR
   ========================================= */

// Escuchamos el clic en el botón
botonCambiarColor.addEventListener("click", function() {

    // Cambiamos el color del título
    tituloGestor.style.color = "#dc3545";
});


/* =========================================
   8. ACTUALIZAR CONTADOR Y MENSAJE
   ========================================= */

// Creamos una función para actualizar la lista
function actualizarEstadoLista() {

    // Contamos cuántos productos hay registrados
    const total = listaProductos.children.length;

    // Mostramos el total de productos
    contadorProductos.textContent = "Total de productos: " + total;

    // Si no hay productos, mostramos el mensaje
    if (total === 0) {
        mensajeVacio.style.display = "block";
    } else {
        mensajeVacio.style.display = "none";
    }
}


/* =========================================
   9. AGREGAR Y ELIMINAR PRODUCTOS
   ========================================= */

// Escuchamos el clic en el botón Agregar producto
botonAgregar.addEventListener("click", function() {

    // Obtenemos el texto escrito y quitamos espacios sobrantes
    const nombreProducto = campoProducto.value.trim();

    // Verificamos que el campo no esté vacío
    if (nombreProducto === "") {
        alert("Por favor, escribe el nombre de un producto.");
        return;
    }

    // Creamos un nuevo elemento de lista
    const nuevoElemento = document.createElement("li");

    // Escribimos el nombre del producto
    nuevoElemento.textContent = nombreProducto;

    // Creamos el botón Eliminar
    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";

    // Escuchamos el clic en el botón Eliminar
    botonEliminar.addEventListener("click", function() {

        // Eliminamos el producto de la lista
        nuevoElemento.remove();

        // Actualizamos el contador y el mensaje
        actualizarEstadoLista();
    });

    // Agregamos el botón Eliminar al producto
    nuevoElemento.appendChild(botonEliminar);

    // Agregamos el producto a la lista
    listaProductos.appendChild(nuevoElemento);

    // Limpiamos el campo de escritura
    campoProducto.value = "";

    // Actualizamos el contador y el mensaje
    actualizarEstadoLista();
});


/* =========================================
   10. ESTADO INICIAL DEL GESTOR
   ========================================= */

// Actualizamos el contador al abrir la página
actualizarEstadoLista();