function convertir() {
    let pesos = document.getElementById('pesos').value;
    if (pesos.trim() === '' || pesos < 0) {
        document.querySelector('.mensaje-error').textContent = 'Ingrese un valor válido para la conversión';
        setTimeout(() => {
        document.querySelector('.mensaje-error').textContent = '';
        }, 1500);
    } else {
        let dolares = (pesos * 0.055).toFixed(2);
        document.getElementById('dolares').value = dolares;
    }
}