//asignamos las variables a los botones necesarios y para los links
const btnAbout = document.getElementById("btn-nosotros");
const btnServices = document.getElementById("btn-servicio");
const contenedorDatosNosotros = document.getElementById('lista_datos');
const API_URL_NOSOTROS = 'https://ciisa.coningenio.cl/v1/about-us/';
const contenedorDatosServices = document.getElementById('lista_datos_serv');
const API_URL_SERVICES = 'https://ciisa.coningenio.cl/v1/services/';

// si se detecta el click cargara la funcion correspondiente
btnAbout.addEventListener('click', cargarDatosAutenticadosAbout);
btnServices.addEventListener('click', cargarDatosAutenticadosServices);

//funcion de carga de datos (nosotros)
function cargarDatosAutenticadosAbout() {
   const configAbout = {
       method: 'GET', // El metodo GET
       headers: {
           // cabeceras y llaves
           'Authorization': 'Bearer ciisa', 
           'Content-Type': 'application/json' // Indica que el contenido enviado/esperado es JSON
       }
};

   fetch(API_URL_NOSOTROS, configAbout) // <-- Ahora pasamos la URL y el objeto 'confiAbout'
       .then(respuesta => {
        // en caso de error se mostrara en consola:
           if (!respuesta.ok) {
               throw new Error(`Error: ${respuesta.status}`);
           }
           // Se retornan los valores 
           return respuesta.json();
          
       })
       .then(data => {
           console.log('Datos autenticados:', data);
           //llama a la funcion para pintar en html
           contenedorDatosNosotros.innerHTML = `<p>${data.description || "Datos cargados"}</p>`;
       })
       .catch(err => {
           contenedorDatosNosotros.innerHTML = `<p style="color: red;">Error: No se pudo conectar con el servidor.</p>`;
           console.error('El dominio no existe', err);
       });

}


function cargarDatosAutenticadosServices() {
   const configServices = {
       method: 'GET', // El metodo GET
       headers: {
           // cabeceras y llaves
           'Authorization': 'Bearer ciisa', 
           'Content-Type': 'application/json' 
       }
   };
   fetch(API_URL_SERVICES, configServices) // <-- Ahora pasamos la URL y el objeto 'configuracion'
       .then(respuesta => {
         // en caso de error se mostrara en consola:
           if (!respuesta.ok) {
               throw new Error(`Error: ${respuesta.status}`);
           }
           // se retornan los valores
               return respuesta.json();
           
       })
       .then(data => {
           console.log('Datos autenticados:', data);
           //llama a la funcion para pintar en html
           contenedorDatosServices.innerHTML = `<p>${data.description || "Datos cargados"}</p>`;
       })
       .catch(err => {
           contenedorDatosServices.innerHTML = `<p class="error-msg"> Error: No se pudo conectar con el servidor.</p>`;
           console.error('El dominio no existe', err);
       });

}


