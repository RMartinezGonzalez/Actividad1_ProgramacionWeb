function convertir() {
    let edad = document.getElementById('edad').value;
    if (edad.trim() === '' || edad < 0) {
        document.querySelector('.mensaje-error').textContent = 'Ingrese una edad valida';
        document.getElementById('votar').value = '';

        setTimeout(() => {
        document.querySelector('.mensaje-error').textContent = '';
        }, 1500);
    } else if (edad < 18) {
        document.getElementById('votar').value = 'No puedes votar';
    } else {
        document.getElementById('votar').value = 'Puedes votar';
    }
}