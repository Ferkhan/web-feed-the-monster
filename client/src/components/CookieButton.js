import React from 'react';

function CookieButton({ number, selected, onClick }) {
  return (
    <button className={`cookie-btn${selected ? ' selected' : ''}`} onClick={onClick}>
      {/* Aquí va la imagen de la galleta */}
      <span className="cookie-img">🍪</span>
      <span className="cookie-number">{number}</span>
    </button>
  );
}

export default CookieButton; 