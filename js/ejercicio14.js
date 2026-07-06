
let inputIngresado = document.querySelector('.numero-ingresado-input');
let inputResultado = document.querySelector('.resultado-input');
let datosIngresados = []

function ingresar() {
    // console.log(inputIngresado.value);
    datosIngresados.push(inputIngresado.value);
    inputIngresado.value = '';
}

function calcularMayor() {
    let mayor = Math.max(...datosIngresados)
    inputResultado.value = mayor;
}

function calcularMenor() {
    let menor = Math.min(...datosIngresados)
    inputResultado.value = menor;
}

function calcularPromedio() {
    let promedio = 0;
    datosIngresados.forEach(valor => {
        promedio = promedio + Number(valor);
    });

    // console.log(promedio)
    promedio = promedio / datosIngresados.length;

    // console.log(promedio)
    
    inputResultado.value = promedio;
}

function limpiar() {
    datosIngresados = []
    inputResultado.value = '';
}

function mostrar() {
    datosIngresados.forEach(dato => {
        console.log(dato);
    });
}

