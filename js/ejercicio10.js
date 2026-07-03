function convertir() {
    let celsius = document.getElementById('celsius').value;
    if (celsius.trim() === '' || celsius < -273.25) {
        document.querySelector('.mensaje-error').textContent = 'Ingrese un valor válido para la conversión';
        setTimeout(() => {
        document.querySelector('.mensaje-error').textContent = '';
        }, 1500);
    } else {
        let fahrenheit = celsius * 9/5 + 32
        document.getElementById('fahrenheit').value = fahrenheit;
    }
}