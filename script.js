document.addEventListener("DOMContentLoaded", () => {
    const btnSaludo = document.getElementById("btnSaludo");
    const btnColor = document.getElementById("btnColor");

    function mostrarSaludo() {
        alert("¡Hola! Bienvenido a NaVi Architect's");
    }

    function cambiarColorFondoAleatorio() {
        const colorAleatorio = `rgb(${numeroAleatorio(256)}, ${numeroAleatorio(256)}, ${numeroAleatorio(256)})`;
        document.body.style.backgroundColor = colorAleatorio;
    }

    function numeroAleatorio(max) {
        return Math.floor(Math.random() * max);
    }

    btnSaludo.addEventListener("click", mostrarSaludo);
    btnColor.addEventListener("click", cambiarColorFondoAleatorio);
});