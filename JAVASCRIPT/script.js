// recogemos el formulario html
const formulario = document.querySelector('form');

// cuando alguien haga click en el boton enviar activamos el evento
formulario.addEventListener('submit', (evento) => {
    // Gracias a este evento evitamos que la pagina se recargue 
    evento.preventDefault();

    //Capturamos los valores de los campos que envio el usuario 
    const nombre = formulario.name.value;
    const apellido = formulario.last_name.value;
    const correo = formulario.email.value;
    const servicio = formulario.querySelector('.services').value;
    const mensaje = formulario.msm.value;

    // condicional para verificar de forma basica que no envie nada si falta alguna variable
    if (nombre === "" || apellido === "" || correo === "" || servicio === "") {
        alert("¡Por favor, completa los campos obligatorios!");
        return; // Detiene el código aquí
    }

    // Mostramos los datos en la consola 
    console.log("--- Nuevo Mensaje de Contacto ---");
    console.log("Nombre completo: " + nombre + " " + apellido);
    console.log("Correo: " + correo);
    console.log("Servicio interesado: " + servicio);
    console.log("Mensaje: " + mensaje);
    console.log("---------------------------------");

    alert("Mensaje enviado con exito");
    
    // Limpiamos el formulario despues de enviar
    formulario.reset();
});