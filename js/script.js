
/* =====================================
   VENTANAS DE DETALLES DE LOS PROYECTOS
===================================== */

// Funcion para abrir una ventana especifica
function openModal(id) {

    const modal = document.getElementById(id);

    if (modal) {
        modal.style.display = "flex";
    }

}

// Funcion para cerrar una ventana especifica
function closeModal(id) {

    const modal = document.getElementById(id);

    if (modal) {
        modal.style.display = "none";
    }

}

// Cerrar la ventana al hacer clic fuera de su contenido
window.addEventListener("click", function(event) {

    if (event.target.classList.contains("modal")) {
        event.target.style.display = "none";
    }

});

// Cerrar ventanas con la tecla Escape
window.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        const ventanas = document.querySelectorAll(".modal");

        ventanas.forEach(function(ventana) {
            ventana.style.display = "none";
        });

    }

});


/* =====================================
   FORMULARIO DE CONTACTO
===================================== */

// Obtener el formulario
const contactForm = document.getElementById("contact-form");

// Detectar cuando el usuario envia el formulario
if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        // Evitar que la pagina se recargue
        event.preventDefault();

        // Obtener los datos escritos
        const nombre = document.getElementById("nombre").value.trim();

        const correo = document.getElementById("correo").value.trim();

        const mensaje = document.getElementById("mensaje").value.trim();

        // Comprobar que los campos no esten vacios
        if (nombre === "" || correo === "" || mensaje === "") {

            alert("Por favor, completa todos los campos.");

            return;
        }

        // Comprobar el formato del correo
        const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formatoCorreo.test(correo)) {

            alert("Por favor, escribe un correo electronico valido.");

            return;
        }

        // Correo que recibira el mensaje
        const correoDestino = "ac977563@gmail.com";

        // Crear el contenido del correo
        const asunto = encodeURIComponent("Mensaje desde mi portafolio");

        const contenido = encodeURIComponent(
            "Nombre: " + nombre +
            "\nCorreo: " + correo +
            "\n\nMensaje:\n" + mensaje
        );

        // Abrir el programa de correo del visitante
        window.location.href =
            "mailto:" + correoDestino +
            "?subject=" + asunto +
            "&body=" + contenido;

    });

}


/* =====================================
   APARICION DE ELEMENTOS AL DESPLAZARSE
===================================== */

// Seleccionar los elementos que tendran animacion
const elementos = document.querySelectorAll(
    ".section, .project-card, .skill-card, " +
    ".hero-content, .hero-image, .about-content, " +
    ".education-card, .section-title, .section-description"
);

// Comprobar si el navegador soporta IntersectionObserver
if ("IntersectionObserver" in window) {

    // Crear el observador de animaciones
    const observador = new IntersectionObserver(function(entradas) {

        entradas.forEach(function(entrada) {

            if (entrada.isIntersecting) {

                // Activar la animacion
                entrada.target.classList.add("visible");

                // Dejar de observar el elemento
                observador.unobserve(entrada.target);
            }

        });

    }, {
        threshold: 0.15
    });

    // Agregar la animacion a cada elemento
    elementos.forEach(function(elemento) {

        elemento.classList.add("reveal");

        observador.observe(elemento);

    });

} else {

    // Mostrar los elementos si el navegador no soporta el observador
    elementos.forEach(function(elemento) {
        elemento.classList.add("visible");
    });

}
