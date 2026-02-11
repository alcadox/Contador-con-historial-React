import React from 'react';

//solo tiene un props que es numclics
//otra alternativa es que podemos pasar props como parametro dentro de la funcion y a la hora de llamarlo hacer props.numClics
function Contador({ numClics }) {
  return (
    <div className='display-1 fw-bold text-center text-success bg-dark rounded shadow py-4'>
      {numClics}
    </div>
  );   
}

export default Contador;
