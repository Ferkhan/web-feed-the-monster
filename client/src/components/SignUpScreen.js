import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import forest from '../assets/backgrounds/forest.png';
import monsterWaving from '../assets/backgrounds/monster/monster_waving.png';
import buttonBackHome from '../assets/Button-actions/Button-Back-Home.png';
import { authService } from '../services/authService';
import './SignUpLogin.css';

function SignUpScreen({ onLogin }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    cedula: '',
    age: '',
    school: '',
    grade: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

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
      await authService.register(formData);
      setSuccess(true);
      // Wait for 2 seconds to show the success message
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (error) {
      setError(error.message || 'An error occurred during registration');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-bg-gradient">
      <div className="auth-container login-container">
        <div className="auth-left signup-left" style={{ backgroundImage: `url(${forest})` }}>
          <div className="monster-bg signup-monster-bg">
            <h2 className="welcome-title signup-welcome-title">WELCOME</h2>
            <img src={monsterWaving} alt="Monster Waving" className="monster-waving-img signup-monster-img" />
            <button 
              className="signup-back-btn-img" 
              onClick={() => navigate('/login-register')}
              disabled={loading}
            >
              <img src={buttonBackHome} alt="Back Home" className="img-back-btn" />
            </button>
          </div>
        </div>
        <div className="auth-right signup-right">
          <h2 className="form-title signup-title">Sign up</h2>
          {error && <div className="error-message">{error}</div>}
          {success && (
            <div className="success-message">
              Registration successful! Redirecting to login...
            </div>
          )}
          <form className="signup-form" onSubmit={handleSubmit}>
            <label>Name
              <div className="name-input">
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name" 
                  required 
                  disabled={loading || success}
                />
              </div>
            </label>
            <label>Cédula
              <div className="cedula-input">
                <input 
                  type="text" 
                  name="cedula"
                  value={formData.cedula}
                  onChange={handleChange}
                  placeholder="Enter your cédula" 
                  required 
                  disabled={loading || success}
                />
              </div>
            </label>
            <label>Age
              <div className="age-input">
                <input 
                  type="number" 
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="Enter your age" 
                  required 
                  disabled={loading || success}
                />
              </div>
            </label>
            <label>Educational unit
              <input 
                type="text" 
                name="school"
                value={formData.school}
                onChange={handleChange}
                placeholder="Enter your educational unit" 
                required 
                disabled={loading || success}
              />
            </label>
            <label>Level
              <div className="level-input">
                <input 
                  type="text" 
                  name="grade"
                  value={formData.grade}
                  onChange={handleChange}
                  placeholder="Enter your level" 
                  required 
                  disabled={loading || success}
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
                  disabled={loading || success}
                />
                <span className="eye-icon">👁️</span>
              </div>
            </label>
            <button 
              className="submit-btn signup-btn-main" 
              type="submit"
              disabled={loading || success}
            >
              {loading ? 'Creating Account...' : success ? 'Account Created!' : 'Create Account'}
            </button>
          </form>
          <div className="form-footer">
            Already have an account <span className="form-link signup-link" onClick={() => navigate('/login')}>Log in</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUpScreen; 