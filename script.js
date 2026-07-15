/*=========================================
        BTP ELECTRICIDAD
        script.js
=========================================*/

// =============================
// MENÚ RESPONSIVE
// =============================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("activo");

});


botonSubir.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// =============================
// NAVBAR AL HACER SCROLL
// =============================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "rgba(13,71,161,.98)";
        header.style.boxShadow = "0 10px 25px rgba(0,0,0,.25)";

    } else {

        header.style.background = "rgba(13,71,161,.90)";
        header.style.boxShadow = "none";

    }

});

// =============================
// CONTADORES ANIMADOS
// =============================

const contadores = document.querySelectorAll(".contador");

const iniciarContadores = () => {

    contadores.forEach(contador => {

        const objetivo = Number(contador.dataset.target);

        let numero = 0;

        const incremento = objetivo / 80;

        const actualizar = () => {

            numero += incremento;

            if (numero < objetivo) {

                contador.textContent = Math.floor(numero);

                requestAnimationFrame(actualizar);

            } else {

                contador.textContent = objetivo;

            }

        };

        actualizar();

    });

};

const seccionEstadisticas = document.querySelector(".estadisticas");

if (seccionEstadisticas) {

    const observador = new IntersectionObserver((entradas) => {

        entradas.forEach(entrada => {

            if (entrada.isIntersecting) {

                iniciarContadores();

                observador.disconnect();

            }

        });

    });

    observador.observe(seccionEstadisticas);

}

// =============================
// CERRAR MENÚ AL HACER CLIC
// =============================

document.querySelectorAll(".nav-links a").forEach(enlace => {

    enlace.addEventListener("click", () => {

        navLinks.classList.remove("activo");

    });

});

// =============================
// EFECTO EN BOTONES
// =============================

document.querySelectorAll(".btn-principal").forEach(boton => {

    boton.addEventListener("mouseenter", () => {

        boton.style.transform = "translateY(-6px) scale(1.03)";

    });

    boton.addEventListener("mouseleave", () => {

        boton.style.transform = "translateY(0) scale(1)";

    });

});

console.log("Proyecto BTP en Electricidad cargado correctamente.");