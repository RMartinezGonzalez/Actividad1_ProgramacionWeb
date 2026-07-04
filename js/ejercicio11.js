function convertir() {
    let kilometros = document.getElementById('kilometros').value;
    if (kilometros.trim() === '') {
        document.querySelector('.mensaje-error').textContent = 'Ingrese un valor válido para la conversión';
        setTimeout(() => {
        document.querySelector('.mensaje-error').textContent = '';
        }, 1500);
    } else {
        let millas = (kilometros * 0.621371);
        document.getElementById('millas').value = millas;
    }
}