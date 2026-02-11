//importamos los ficheros necesarios

import Boton from './componentes/Boton';
import Contador from './componentes/Contador';
import Historial from './componentes/Historial';
import freeCodeCampLogo from './imagenes/freecodecamp-logo.png';
//función importada desde react, hook mas importante de React, para actualizar un componente especifico
import { useState } from 'react';

function App() {

  //array con dos elementos
  //numClics: el valor que queremos usar como el estado
  //setNumClics función que nos permite actualizar el estado, la palabra set es una convención set + nombre estado
  //a esto se le asigna el valor retornado por useState, cuyo valor inicial es 0
  const [numClics, setNumClics] = useState(0);
  const [historialNumeros, setNumeroHistorial] = useState([]);

  // [...historialNumeros] copia los elementos anteriores
  //  Agregar sin mutar el original (inmutabilidad)
  const agregarNumeroHistorial = (nuevoNumero) => {
    setNumeroHistorial([...historialNumeros, nuevoNumero])
  }

  //defino las dos funciones que me van hacer falta, las paso como props
  const manejarClic = () => {
    //para comprobar si esta llegando hasta aqui
    console.log("Clic");
    //actualiza solo lo que es necesario, en nuestro caso el numclics, no se actualiza toda la página
    setNumClics(numClics + 1);
    agregarNumeroHistorial(numClics + 1);
  }

    const restarClic = () => {
    //para comprobar si esta llegando hasta aqui
    console.log("Clic-");
    //actualiza solo lo que es necesario, en nuestro caso el numclics, no se actualiza toda la página
    setNumClics(numClics - 1);
    agregarNumeroHistorial(numClics - 1);
  }

  const reiniciarContador = () => {
    console.log("Reiniciar");
    setNumClics(0);
    agregarNumeroHistorial(0);
  }
  //alternativa a la importación de imagenes vista en testimonios añado la ruta de imagen a traves de una importación
  //defino tres componentes Contador y boton que lo voy a llamar dos veces 
  return (
    <div className="container-fluid min-vh-100 bg-black text-light d-flex flex-column align-items-center py-5">

      <div className="mb-4">
        <img
          className="img-fluid"
          style={{ maxWidth: "250px" }}
          src={freeCodeCampLogo}
          alt="Logo de freeCodeCamp"
        />
      </div>

      <div className="container bg-dark rounded shadow-lg p-5">

        <div className="row mb-4 g-4">
          <div className="col-md-6">
            <Contador numClics={numClics} />
          </div>

          <div className="col-md-6">
            <Historial historial={historialNumeros} />
          </div>
        </div>

        <div className="row g-3">
          <div className="col-12">
            <Boton
              texto="Sumar"
              esBotonDeClic={true}
              manejarClic={manejarClic}
            />
          </div>

          <div className="col-12">
            <Boton
              texto="Restar"
              esBotonDeClic={true}
              manejarClic={restarClic}
            />
          </div>

          <div className="col-12">
            <Boton
              texto="Reiniciar"
              esBotonDeClic={false}
              manejarClic={reiniciarContador}
            />
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;
