
let inputIngresado = document.querySelector('.numero-ingresado-input');
let inputResultado = document.querySelector('.resultado-input');
let advertencia = document.querySelector('.advertencia');
let datosIngresados = []

function ingresar() {
    // console.log(inputIngresado.value);
    datosIngresados = inputIngresado.value.split(',').map(dato => Number(dato.trim()));

    let error = false;

    datosIngresados.forEach(dato => {
        if(Number.isNaN(dato)){
            error = true;
        }
    });

    if(error) {
        datosIngresados = [0];
        advertencia.textContent = 'Ingresa un número válido';
        advertencia.style.color = 'red';
        setTimeout(() => {
            advertencia.textContent = 'Ingrese numeros:';
            advertencia.style.color = '#FFF0F5';
        }, 2000);
    }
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
    datosIngresados = [0]
    inputResultado.value = '';
    inputIngresado.value = '';
}

function mostrar() {
    datosIngresados.forEach(dato => {
        console.log(dato);
    });
}

