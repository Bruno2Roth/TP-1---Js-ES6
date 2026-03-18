// ejercicio 1
function formatearNombre() {
    let nombre = document.getElementById("nombre").value;
    let a = nombre[0].toUpperCase() + nombre.slice(1).toLowerCase();
    document.getElementById("bruno").innerHTML = a;
    return a;
}

//Ejercicio 2 — Contar letras

function ContarLetras() {
    let nombre = document.getElementById("texto").value;
    nombre = nombre.split('')
    document.getElementById("brunubi").innerHTML = nombre.length;
}

//EJERCICIO 3   
function máximo(a, b, c) {
    let mostrar = 'a'
    a = parseInt(document.getElementById("a").value);
    b = parseInt(document.getElementById("b").value);
    c = parseInt(document.getElementById("c").value);
    if (a > b && a > c) {
        mostrar = a;
    } else if (b > a && b > c) {
        mostrar = b;
    } else {
        mostrar = c;
    }
    document.getElementById("brunovich").innerHTML = mostrar;
}




//ejercicio 4

function validarPassword() {
    let contieneNum = false;

    password = document.getElementById("password").value;

    for (let p of password) {
        if (!isNaN(p)) {
            contieneNum = true;
        }
    }

    if (password.length >= 8 && contieneNum) {
        document.getElementById("brunovski").innerHTML = "Contraseña válida";
    } else {
        document.getElementById("brunovski").innerHTML = "Contraseña inválida";
    }
}


//ej 5
function sumarArray(numeros) {

    let nums = document.getElementById("array").value;
    let numsA = nums.split(',');

    let sum = 0;
    for (let a of numsA) {
        sum += parseInt(a);
    }
    document.getElementById("bruninho").innerHTML = sum;
    ;
}

//ej 6

function mayorNumero() {

    let nums = document.getElementById("mayorArray").value;
    let numsA = nums.split(',');
    let mayor = numsA[0];
    for (let a of numsA) {
        if (parseInt(a) > parseInt(mayor)) {
            mayor = a;
        }
    }
    document.getElementById("brunoLove").innerHTML = mayor;
}

//ej 7

function obtenerPares() {

    let nums = document.getElementById("arrays7").value;
    let numsA = nums.split(',');
    let pares = [];
    for (let a of numsA) {
        if (parseInt(a) % 2 == 0) {
            pares.push(parseInt(a));
        }
    }
    document.getElementById("brunardo").innerHTML = "";
    for (let p of pares) {
        document.getElementById("brunardo").innerHTML += p + " ";
    }
}

//ej 8
function descripcionUsuario() {
    const usuario = {
        nombre: "Ana",
        edad: 20,
        activo: false
    }

    document.getElementById("bruni").innerHTML = `${usuario.nombre} tiene ${usuario.edad} años`;
}

//ej 9 

function activarUsuario() {
    const usuario = {
        nombre: "Ana",
        edad: 20,
        activo: false
    }

    usuario.activo = true;

    if (usuario.activo) {
        document.getElementById("brunazo").innerHTML = `${usuario.nombre} tiene ${usuario.edad} años y está active`;
    }
}

//ej 10

function precioTotal() {
    const productos = [
        { nombre: "Mouse", precio: 10 },
        { nombre: "Teclado", precio: 25 },
        { nombre: "Monitor", precio: 200 }
    ]
    let suma = 0;
    for (let i = 0; i < productos.length; i++) {
        suma += productos[i].precio;
    }
    document.getElementById("brunalvinylasardillas").innerHTML = `El precio total es: ${suma}`;
}

//ej 11

function map() {
    const usuarios = [
        { nombre: "Ana", edad: 17 },
        { nombre: "Juan", edad: 25 },
        { nombre: "Pedro", edad: 30 }
    ]

    document.getElementById("bruno2MásBrunoQueNunca").textContent = "";

    for (let i = 0; i < usuarios.length; i++) {
        document.getElementById("bruno2MásBrunoQueNunca").textContent += usuarios[i].nombre + " ";
    }
}

//ej 12

function filter() {
    const usuarios = [
        { nombre: "Ana", edad: 17 },
        { nombre: "Juan", edad: 25 },
        { nombre: "Pedro", edad: 30 }
    ]
    document.getElementById("brunoEsUnTipazo").textContent = "";

    for (let i = 0; i < usuarios.length; i++) {

        if (usuarios[i].edad >= 18) {
            document.getElementById("brunoEsUnTipazo").textContent += usuarios[i].nombre + " ";
        }
    }
}

//ej 13

function reduce() {

    const usuarios = [
        { nombre: "Ana", edad: 17 },
        { nombre: "Juan", edad: 25 },
        { nombre: "Pedro", edad: 30 }
    ]
    let sumEdad = 0;
    for (let i = 0; i < usuarios.length; i++) {

        sumEdad += usuarios[i].edad;
    }
    document.getElementById("brunoNoEsNo").textContent = sumEdad;
}


//ej 14

function destructuring() {
    const producto = {
        nombre: "Notebook",
        precio: 1000
    }

    const { nombre, precio } = producto;

    document.getElementById("brunoTeAmo").textContent = `El precio total de ${nombre} es: ${precio}`;

}

//ej 15


function spreadOperator() {
    const producto = {
        nombre: "Notebook",
        precio: 1000
    }
    const nuevoProducto = {
        ...producto, stock: 5
    }
    document.getElementById("brunoElPicanteRoth").textContent = `El stock es: ${nuevoProducto.stock}`;

}

//Ej 16

function buscarProducto(productos, nombre) {

    let nombreProd = document.getElementById("sofiBrasTeAmoAtteBruno").value;
    let productoEncontrado = false;

    const productosV2 = [
        { nombre: "Notebook", precio: 1000 },
        { nombre: "Mouse", precio: 25 },
        { nombre: "Teclado", precio: 45 }, //No sabíamos si recibir el array era esto o ingresar los productos con coma
        { nombre: "Monitor", precio: 300 },
        { nombre: "Auriculares", precio: 80 }
    ];

    let index
    for (let i = 0; i < productosV2.length; i++) {

        if (productosV2[i].nombre.toLowerCase() == nombreProd.toLowerCase()) {
            productoEncontrado = true;
            index = i;
        }
    };
    if (!productoEncontrado) {
        document.getElementById("brunoParaPresidente2027").textContent = "Producto no encontrado";
    } else {
        document.getElementById("brunoParaPresidente2027").textContent = `El producto: ${productosV2[index].nombre} tiene un precio de: ${productosV2[index].precio}`;

    }
}

//ej 17
function productosCaros() {

    const productosV3 = [
        { nombre: "Chocolate", precio: 70 },
        { nombre: "Chicle", precio: 25 },
        { nombre: "Caramelo", precio: 10 },
        { nombre: "Chupetin", precio: 50 },
        { nombre: "Gaseosa", precio: 90 }
    ];


    for (let i = 0; i < productosV3.length; i++) {

        if (productosV3[i].precio >= 50) {
            document.getElementById("sueñoConBruno").textContent += productosV3[i].nombre + " ";
        }
    }
}

//ej 18

function promedio() {

    let nums = document.getElementById("prom").value;
    let numsA = nums.split(',');

    let suma = 0;
    let contador = 0;

    for (let i = 0; i < numsA.length; i++) {
        contador++;
        suma += parseFloat(numsA[i]);
    }
    document.getElementById("BrunoJuegaKogMawJungla").textContent = `El promedio es de: ${suma / contador}`;
}

//desafio final

function obtenerUsuarios() {
    const usuarios = [
        { id: 1, nombre: "Ana", edad: 20 },
        { id: 2, nombre: "Juan", edad: 15 },
        { id: 3, nombre: "Pedro", edad: 30 }
    ]

    let msj = "";
    for (let i = 0; i < usuarios.length; i++) {

        msj += `ID: ${usuarios[i].id} - Nombre: ${usuarios[i].nombre} - Edad: ${usuarios[i].edad}`;
        if (i != usuarios.length - 1) {
            msj += " || ";
        }
        document.getElementById("meQuedeSinChistes").textContent = msj;
    }
}

function mostrarID() {
    document.getElementById("mayorEdad").style.display = "inline-block";
    document.getElementById("mayorEdadBoton").style.display = "inline-block";

}
function obtenerUsuarioPorId() {
    const usuarios = [
        { id: 1, nombre: "Ana", edad: 20 },
        { id: 2, nombre: "Juan", edad: 15 },
        { id: 3, nombre: "Pedro", edad: 30 }
    ]
    let idP = document.getElementById("mayorEdad").value;
    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].id == idP) {
            document.getElementById("meQuedeSinChistes").textContent = `El id ${idP} es de ${usuarios[i].nombre}`;

        }
    }
}

function obtenerMayores() {
    const usuarios = [
        { id: 1, nombre: "Ana", edad: 20 },
        { id: 2, nombre: "Juan", edad: 15 },
        { id: 3, nombre: "Pedro", edad: 30 }
    ]

    let mayores = [];
    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].edad >= 18) {
            mayores.push(usuarios[i])
        }
    }
    document.getElementById("meQuedeSinChistes").innerHTML = "";
    for (let p of mayores) {
        document.getElementById("meQuedeSinChistes").innerHTML += p.nombre + " ";
    }
}
function mostrarCrear() {
    document.getElementById("crearUsuarioBoton").style.display = "inline-block";
    document.getElementById("nom").style.display = "inline-block";
    document.getElementById("edad").style.display = "inline-block";
}
function crearUsuario(nombre, edad) {

    const usuarios = [
        { id: 1, nombre: "Ana", edad: 20 },
        { id: 2, nombre: "Juan", edad: 15 },
        { id: 3, nombre: "Pedro", edad: 30 }
    ]
    let nombreP = document.getElementById("nom").value;
    let edadP = document.getElementById("edad").value;

    const nuevoUsuario = { id: usuarios.length + 1, nombre: nombreP, edad: parseInt(edadP) };

    let indx = usuarios.length;
    usuarios.push(nuevoUsuario);
    document.getElementById("meQuedeSinChistes").textContent = `ID: ${usuarios[indx].id} - Nombre: ${usuarios[indx].nombre} - Edad: ${usuarios[indx].edad}`;

}

function showEjercicio(idP) {
    const lista = ["", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "e10", "e11", "e12", "e13", "e14", "e15", "e16", "e17", "e18", "de"];

    for (const item of lista) {
        if (item === idP) {
            document.getElementById(item).style.display = "inline-block";
        } else {
            if (item !== "") {
                document.getElementById(item).style.display = "none";
            }
        }
    }
}