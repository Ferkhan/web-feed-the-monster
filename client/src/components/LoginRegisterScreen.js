import React from 'react';
import { useNavigate } from 'react-router-dom';
import forest from '../assets/backgrounds/forest.png';
import logo from '../assets/backgrounds/Logo-FTM.png';
import monsterWaving from '../assets/backgrounds/monster/monster_waving.png';
import loginButton from '../assets/Button-actions/Login.png';
import registerButton from '../assets/Button-actions/Register.png';
import './LoginRegisterScreen.css';

function LoginRegisterScreen() {
  const navigate = useNavigate();

  return (
    <div className="login-register-screen" style={{ backgroundImage: `url(${forest})` }}>
      <img src={logo} alt="Feed the Monster" className="game-logo" />
      <div className="auth-buttons">
        <button className="login-btn" onClick={() => navigate('/login')}>
          <img src={loginButton} alt="Login" className="button-img" />
        </button>
        <button className="register-btn" onClick={() => navigate('/register')}>
          <img src={registerButton} alt="Register" className="button-img" />
        </button>
      </div>
      <img src={monsterWaving} alt="Monster Waving" className="monster-waving-img" />
    </div>
  );
}

export default LoginRegisterScreen; 