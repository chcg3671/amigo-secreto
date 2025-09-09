// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

//Crear un array para almacenar los nombres
let amigos = [];

// Expresión regular para nombres válidos: letras y espacios normales, sin caracteres raros
const nombreValido = /^[a-zA-ZÀ-ÿ\s'-]{1,30}$/;

// Manejadores de eventos para los botones

document.querySelector("#botonAgregar")?.addEventListener('click', agregarAmigo);
document.querySelector("#botonEliminar")?.addEventListener('click', eliminarNombreSeleccionado);
document.querySelector("form")?.addEventListener("submit", function (e) {
    e.preventDefault();
});

// Agregar amigo
function agregarAmigo() {
    let input = document.querySelector("#amigo");
    let nombre = input.value.trim();
    const mensajeValidacion = document.getElementById('mensajeValidacion');

    // Validaciones
    if (nombre === "") {
        mensajeValidacion.textContent = 'Por favor, introduce un nombre válido.';
        input.focus();
        return;
    }

    if (!nombreValido.test(nombre)) {
        mensajeValidacion.textContent = 'Nombre inválido. Solo letras y espacios permitidos (máx 30 caracteres).';
        input.focus();
        return;
    }

    if (amigos.includes(nombre)) {
        mensajeValidacion.textContent = 'Ese nombre ya ha sido agregado.';
        input.focus();
        return;
    }

    // Si pasa todas las validaciones
    amigos.push(nombre);
    input.value = '';
    mensajeValidacion.textContent = '';
    mostrarAmigos();
}

// Muestra la lista de amigos en la página
function mostrarAmigos() {
    const lista = document.querySelector("#listaAmigos");
    lista.innerHTML = "";
    amigos.forEach((amigo, index) => {
        let option = document.createElement("option");
        option.textContent = amigo;
        lista.appendChild(option);
    });
}

// Eliminar un amigo por índice
function eliminarAmigo(index) {
    amigos.splice(index, 1);
    mostrarAmigos();
    document.querySelector("#nombreSeleccionado").innerHTML = "";
}

// Eliminar amigo seleccionado del menú desplegable
function eliminarNombreSeleccionado() {
    const listaNombres = document.getElementById('listaAmigos');
    const nombreAeliminar = listaNombres.options[listaNombres.selectedIndex]?.text;
    
    if (nombreAeliminar) {
        amigos = amigos.filter(nombre => nombre !== nombreAeliminar);
        mostrarAmigos();
    }
}

// Sorteo con validación de mínimo 2 amigos y animación
function sortearAmigo() {
    const resultado = document.getElementById("nombreSeleccionado");

    if (amigos.length < 2) {
        resultado.textContent = 'Debes agregar al menos dos amigos para sortear';
        return;
    }

    resultado.textContent = 'Sorteando...';
    
    setTimeout(() => {
        const sorteado = Math.floor(Math.random() * amigos.length);
        const nombreSorteado = amigos[sorteado];
        resultado.innerHTML = `🎉 El amigo secreto es: <strong>${nombreSorteado}</strong>`;
//        reiniciarLista(); // Limpiamos la lista después del sorteo
       resultado.style.opacity = 1;

        // Limpiamos lista pero sin reiniciar la página
        document.querySelector("#listaAmigos").innerHTML = "";
        amigos = [];
}, 1000);
}

// Reiniciar manual
function reiniciarLista() {
    amigos = [];
    mostrarAmigos();
    mensajeValidacion.textContent = '';
    document.getElementById('nombreSeleccionado').textContent = 'El nombre elegido aparecerá aquí.';
}

window.onload = () => {
    document.getElementById('amigo').focus();
    mostrarAmigos();
};
