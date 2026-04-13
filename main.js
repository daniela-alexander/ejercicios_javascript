// 0 - FUNDAMENTOS 
let temperatura = 23;
if (temperatura > 30) {
    console.log("Hace calor");
} else if (temperatura < 30) {
    console.log("Hace fresco");
} else {
    console.log("Hace exactamente 30 grados");
}


let a = 7;
let b = 10;
if (a > b) {
    console.log("a es mayor que b");
} else if (a < b) {
    console.log("a es menor que b");
} else {
    console.log("a es igual a b");
}

// NIVEL 1 - IF - ELSE IF - ELSE
let edad = 50;
if (edad < 12) {
    console.log("Eres un niño");
} else if (edad < 18) {
    console.log("Eres un adolescente");
} else if (edad < 65) {
    console.log("Eres un adulto");
} else {
    console.log("Eres un señor mashor");
}

//BONUS : TERNARIAS
let edad2 = 15;
console.log(edad2 <18 ? "Eres un menor de edad" : "Eres un adulto");



let hora = (0 - 23);
if (hora < 6 - 11) {
    console.log("Mañana");
} else if (hora < 12 - 19) {
    console.log("Tarde");
} else if (hora < 20 - 23) {
    console.log("Noche");
} else if (hora < 0 - 5) {
    console.log("Madrugada");
} else {
    console.log("Hora no válida");
}


// NIVEL 2 - TERNARIAS
let logueado = false;
console.log(logueado ? "Bienvenido" : "Inicia sesión");

let num = 10;
console.log(num > 10 ? "Mayor que 10" : "Menor o igual a 10");


// NIVEL 3 - ANIDADOS
let saldo = 1000;
let retirar = 500;

if (retirar > saldo) {
    console.log("Retiro exitoso");
} else if (retirar < saldo) {
    console.log("Cantidad no válida");
} else if (retirar > saldo) {
    console.log("Saldo insuficiente");
} else {
    console.log("Retiro exitoso");
}

let tieneCuenta = true;
let cursoPagado = true;

if (tieneCuenta) {
    if (cursoPagado) {
        console.log("Acceso al curso");
    } else {
        console.log("Compra el curso");
    } 
}
else {
    console.log("Crea una cuenta");
}

// BONUS : NUMEROS NEGATIVOS
let saldo2 = -1200;
let retirar2 = -300;

if (retirar2 > saldo2) {
    console.log("Retiro exitoso");
} else if (retirar2 < saldo2) {
    console.log("Cantidad no válida");
} else if (retirar2 > saldo2) {
    console.log("Saldo insuficiente");
} else {
    console.log("Retiro exitoso");
}



// NIVEL 4 - SWITCH
let rol = "admin";
switch (rol) {
    case "admin":
        console.log("Control total");
        break;
    case "editor":
        console.log("Puede editar");
        break;
    case "viewer":
        console.log("Solo lectura");
        break;
    default:
        console.log("Rol desconocido");
}

// BONUS : SWITCH CON IF-ELSE
let rol2 = "admin";
if (rol2 === "admin") {
    console.log("Control total");
} else if (rol2 === "editor") {
    console.log("Puede editar");
} else if (rol2 === "viewer") {
    console.log("Solo lectura");
} else {
    console.log("Rol desconocido");
}

// NIVEL 5 - AVANZADO 
let nota = 4;
let recuperacion = false;

if (nota >= 5) {
    console.log("Aprobado");
} else if (recuperacion) {
    console.log("Aprobado por recuperación");
} else {
    console.log("Suspendido");
}



