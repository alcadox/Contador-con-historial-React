import React from 'react';


function Historial({ historial }) {
  return (
    <div className="bg-dark text-success rounded shadow p-3 h-100">
      <div className="fw-bold border-bottom border-success mb-2 pb-1">
        HISTORIAL
      </div>

      <div className="overflow-auto" style={{ maxHeight: "190px" }}>
        <table className="table table-dark table-sm mb-0">
          <tbody className="font-monospace">
            {historial.length > 0 ? (
              historial.map((numero, index) => (
                <tr key={index}>
                  <td className="text-success">{numero}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="text-secondary">Historial vacío.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}


export default Historial;