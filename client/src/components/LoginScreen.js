import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import forest from '../assets/backgrounds/forest.png';
import monsterWaving from '../assets/backgrounds/monster/monster_waving.png';
import buttonBack from '../assets/Button-actions/Button-Back.png';
import { authService } from '../services/authService';
import './SignUpLogin.css';

function LoginScreen({ onLogin }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    cedula: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
    setError(''); // Clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authService.login(formData);
      onLogin(response.user);
      navigate('/home');
    } catch (error) {
      setError(error.message || 'An error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-bg-gradient">
      <div className="auth-container login-container">
        <div className="auth-left login-left">
          <h2 className="form-title login-title">Login</h2>
          {error && <div className="error-message">{error}</div>}
          <form className="login-form" onSubmit={handleSubmit}>
            <label>Cédula
              <div className="cedula-input">
                <input 
                  type="text" 
                  name="cedula"
                  value={formData.cedula}
                  onChange={handleChange}
                  placeholder="Enter your cédula" 
                  required 
                  disabled={loading}
                />
              </div>
            </label>
            <label>Password
              <div className="password-input">
                <input 
                  type="password" 
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password" 
                  required 
                  disabled={loading}
                />
                <span className="eye-icon">👁️</span>
              </div>
            </label>
            <button 
              className="submit-btn login-btn-main" 
              type="submit"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
          <div className="form-footer">
            Do not have an account <span className="form-link" onClick={() => navigate('/register')}>Sign up</span>
          </div>
          <button 
            className="login-back-btn-img" 
            onClick={() => navigate('/login-register')}
            disabled={loading}
          >
            <img src={buttonBack} alt="Back" className="img-back-btn" />
          </button>
        </div>
        <div className="auth-right login-right" style={{ backgroundImage: `url(${forest})` }}>
          <div className="monster-bg login-monster-bg">
            <h2 className="welcome-title login-welcome-title">WELCOME BACK</h2>
            <img src={monsterWaving} alt="Monster Waving" className="monster-waving-img login-monster-img" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginScreen; 