import React from 'react';

function HeartsBar({ hearts }) {
  return (
    <div className="hearts-bar">
      {Array.from({ length: 3 }).map((_, i) => (
        <span key={i} className={i < hearts ? 'heart full' : 'heart empty'}>❤️</span>
      ))}
    </div>
  );
}

export default HeartsBar; 