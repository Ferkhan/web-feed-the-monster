import React from 'react';

function RegisterScreen({ onBack, onRegister }) {
  return (
    <div className="register-screen">
      <button className="back-btn" onClick={onBack}>⬅️</button>
      <h2>Registro</h2>
      {/* Formulario de registro */}
      <form onSubmit={onRegister}>
        <input type="text" placeholder="Usuario" required />
        <input type="password" placeholder="Contraseña" required />
        <button type="submit">Registrar</button>
      </form>
    </div>
  );
}

export default RegisterScreen; 