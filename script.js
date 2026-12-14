document.addEventListener("DOMContentLoaded", () => {
    // Aqui obtenemos los elementos que requerimos, siendo el loader, el boton para alternar temas y lo relacionado a las secciones para remarcarlas despues
    const loader = document.getElementById("loader");
    const botonTema = document.getElementById("btnTema");
    const enlacesMenu = document.querySelectorAll(".menu a");
    const secciones = document.querySelectorAll("main section");

    // Revisamos si el usuario cuenta con una conexion lenta de tipo 3g o menor. Aunque ya ni se usa 2g pero por si acaso; (Alternativamente si esta en ahorro de datos).
    const conexion = navigator.connection;
    let yaCargo = false;

    // Por medio de un IF manejamos los casos para mostrar el flex 
    if (conexion) {
        if (conexion.saveData == true) {
            loader.style.display = "flex";
        } else if (conexion.effectiveType == "slow-2g") {
            loader.style.display = "flex";
        } else if (conexion.effectiveType == "2g") {
            loader.style.display = "flex";
        } else if (conexion.effectiveType == "3g") {
            loader.style.display = "flex";
        }
    } else {
        // Si el navegador no soporta navigator.connection, entonces nos guiamos por medio del tiempo que tarde (>400 ms)
        setTimeout(() => {
            if (yaCargo == false) {
                loader.style.display = "flex";
            }
        }, 400);
    }

    // Una vez se cargan los recursos, entonces ocultamos el loader
    window.addEventListener("load", () => {
        yaCargo = true;
        loader.style.display = "none";
    });

    // Esta funcion va ligada al botón que se encuentra al tope en la derecha. Alternamos el estilo de la pagina de claro a oscuro y viceversa
    botonTema.onclick = function () {
        document.body.classList.toggle("oscuro");

        if (document.body.classList.contains("oscuro")) {
            botonTema.innerHTML = '<i class="fa-solid fa-sun"></i>';
        } else {
            botonTema.innerHTML = '<i class="fa-solid fa-moon"></i>';
        }
    }

    // Con esta funcón, marcamos como activo el enlace del menu segun la seccion en la que se encuentre al hacer scroll
    window.onscroll = function () {
        let seccionActual = "";

        secciones.forEach((seccion) => {
            // El -150 es para compensar el alto de la barra fija de arriba
            if (window.scrollY >= seccion.offsetTop - 150) {
                seccionActual = seccion.getAttribute("id");
            }
        });

        enlacesMenu.forEach((enlace) => {
            enlace.classList.remove("activo");
            if (enlace.getAttribute("href") == "#" + seccionActual) {
                enlace.classList.add("activo");
            }
        });
    }
})
