import React from 'react';

function Monster({ request }) {
  return (
    <div className="monster-container">
      {/* Aquí va la imagen/animación del monstruo */}
      <div className="monster-image">MONSTRUO</div>
      <div className="monster-request">
        {/* Texto dinámico para la cantidad de galletas */}
        <h3>Feed me with {request} cookies</h3>
      </div>
    </div>
  );
}

export default Monster; 