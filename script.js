const btnAbrir = document.getElementById("btnAbrir");
const messageDiv = document.getElementById("message");
const opciones = document.getElementById("opciones");
const btnSi = document.getElementById("btnSi");
const btnNo = document.getElementById("btnNo");

btnAbrir.addEventListener("click", () => {
    const mensaje = "¿Quieres ser mi San Valentín mi vida? ❤️";
    let i = 0;
    messageDiv.innerHTML = "";  
    opciones.style.display = "none";

    const interval = setInterval(() => {
        if(i < mensaje.length) {
            messageDiv.innerHTML += mensaje[i];
            i++;
        } else {
            clearInterval(interval);
            opciones.style.display = "block"; // Muestra los botones cuando termina
        }
    }, 100);
});

btnSi.addEventListener("click", () => {
    window.location.href = "carta.html"; // Abre la carta romántica
});

btnNo.addEventListener("click", () => {
    alert("Oh no 😢, otra vez será…");
});
