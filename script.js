function mostrarSeccion(id) {
    let secciones = document.querySelectorAll("section");

    secciones.forEach(seccion => {
        seccion.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");
}

function enviarFormulario(event) {
    event.preventDefault();
    alert("Formulario enviado correctamente");
}
