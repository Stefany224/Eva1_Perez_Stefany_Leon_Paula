// realizamos un DOM (no el videojuego) para que la pagina cargue x completo 
document.addEventListener("DOMContentLoaded", () => {
    // asignacion de las variables al menu hamburguesa
    const nav = document.querySelector("#nav");
    const abrir = document.querySelector("#abrir");

    // Condicional, si el btn del menu hamburguesa y el nav se encuentran
    // se podra desplegar el menu burguer
    if (abrir && nav) {
        abrir.addEventListener("click", () => {
            nav.classList.toggle("visible");
        });
    }

    //asignamos una variable a los links en para que cada 
    //que alguno sea presionado se cierre el menu burguer
    const links = document.querySelectorAll(".nav-menu a");
    links.forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("visible");
        });
    });
});