// practica1.js - Código JavaScript en archivo independiente 
alert("Esto es JavaScript");

//practica2.js - Escritura directa y formatos de salto en línea
alert("Esto va en la 1ª línea, \n y esto en la 2ª línea");

// practica4.js - Operaciones aritmeticas y concatenacion de cadenas
var precioProducto = 20;
var cantidadComprada = parseInt(prompt("Cuantos dias a la semana quieres clases particulares"));
var costeTotal = precioProducto * cantidadComprada;

var resumen = "El coste total de su compra es: " + costeTotal + " euros.";
document.write(resumen + "<br>");

// practica5. js - Captura de datos del usuario mediante prompt
var nombreUsuario = prompt("Por favor, introduce tu nombre:");
var mensajeBienvenida = "Bienvenido/a a nuestra web, " + nombreUsuario;

document.write(mensajeBienvenida + "<br>");

// practica7.js - Estructura condicional if / else
var edadUsuario = parseInt(prompt("Dime tu edad:"));

// practica9.js - Definición de función ejecutada por evento onclick
function ejecutarMensaje() {
alert("¡Estupendo! El botón ha ejecutado la función correctamente.");
}

// practica10.js - Lectura de campos de texto de formularios HTML
function escribe() {
    var campo = document.getElementsByName('cuadro1')[0];
    if (campo) {
        var textoIngresado = campo.value;
        document.getElementById('resultados').innerHTML =
            "Has indicado que tu bloque de matemáticas favorito es: " + textoIngresado
    } else {
        alert("No se encontró el campo 'cuadro1' en el formulario.");
    }
} 