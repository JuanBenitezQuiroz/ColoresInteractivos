/* ============================
   Funciones básicas
============================ */

function showAlert() {
    alert("🔔 Estos son nuestros colores favoritos");
}

function logMessage() {
    console.log("📌 Este es un mensaje desde JavaScript sobre nuestros colores de Froonty Colors");
}

/* ============================
   Cambios de color con onclick
============================ */

document.getElementById("purple").onclick = function () {
    this.style.color = "purple";
    console.log("Has hecho clic en el color morado, aunque en verdad me gusta el color azul marino");
};

document.getElementById("pink").onclick = function () {
    this.style.color = "pink";
    console.log("Has hecho clic en el color rosado, y sí, me gusta el rosado");
};

document.getElementById("blue").onclick = function () {
    this.style.color = "blue";
    console.log("Has hecho clic en el color azul, y al igual que el Jota, me gusta el azul");
};

document.getElementById("yellow").onclick = function () {
    this.style.color = "yellow";
    console.log("Has hecho clic en el color amarillo, porque soy muy pro");
};

document.getElementById("green").onclick = function () {
    this.style.color = "greenyellow";
    console.log("Has hecho clic en el color verde, y a Oscar le gusta el verdoso en todas sus formas");
};

document.getElementById("red").onclick = function () {
    this.style.color = "red";
    console.log("Has hecho clic en el color rojo, y sí, SauloTaurus no está en extinción");
};



/*document.getElementById("blue").onclick = function () {
    this.style.color = "blue";
    console.log("🫐 Las moras NO son azules 😆");
};
*/

/* ============================
   BONUS, BABY
============================ */


const span = document.getElementById("revelar");
const mensaje = document.getElementById("mensaje");

span.onclick = function() {
    mensaje.classList.remove("oculto");
    mensaje.classList.add("mostrar");
};