//asignamos una variable al boton de clima 
const btnClima = document.getElementById('boton-clima');

// y si se detecta el click hacer: 
btnClima.addEventListener('click', () => {
    // funcion toggle para poner la clase (parte del css) si no esta quitarla si ya se encuentra
    document.body.classList.toggle('modo-noche');
    
});