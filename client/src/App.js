import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import StartScreen from './components/StartScreen';
import LevelSelectScreen from './components/LevelSelectScreen';
import GameScreen from './components/GameScreen';
import LoginRegisterScreen from './components/LoginRegisterScreen';
import SignUpScreen from './components/SignUpScreen';
import LoginScreen from './components/LoginScreen';
import ProfileScreen from './components/ProfileScreen';
import { authService } from './services/authService';
import GameScreenError from './components/GameScreenError';
import GameScreenGod from './components/GameScreenGod';
import './App.css';

function App() {
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [monsterRequest, setMonsterRequest] = useState(1);
  const [selectedCookie, setSelectedCookie] = useState(null);
  const [hearts, setHearts] = useState(3);
  const [score, setScore] = useState(0);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        if (authService.isAuthenticated()) {
          const userData = await authService.getCurrentUserFromServer();
          setUser(userData);
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        authService.logout();
        setIsAuthenticated(false);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Authentication handlers
  const handleLogin = async (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    authService.logout();
    setIsAuthenticated(false);
    setUser(null);
  };

  // Lógica de selección de nivel
  const handleSelectLevel = (level) => {
    setSelectedLevel(level);
    setMonsterRequest(Math.floor(Math.random() * 5) + 1);
    setHearts(3);
    setScore(0);
  };

  // Lógica del juego (simplificada)
  const handleCookieSelect = (num) => setSelectedCookie(num);
  const handleSubmitCookies = () => {
    if (selectedCookie === monsterRequest) {
      setScore(score + 1);
      setMonsterRequest(Math.floor(Math.random() * 5) + 1);
      setSelectedCookie(null);
    } else {
      setHearts(hearts - 1);
      setSelectedCookie(null);
    }
  };

  // Protected Route component
  const ProtectedRoute = ({ children }) => {
    if (loading) {
      return <div>Loading...</div>;
    }
    if (!isAuthenticated) {
      return <Navigate to="/login-register" replace />;
    }
    return children;
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/login-register" element={<LoginRegisterScreen />} />
        <Route path="/login" element={<LoginScreen onLogin={handleLogin} />} />
        <Route path="/register" element={<SignUpScreen onLogin={handleLogin} />} />

        {/* Protected routes */}
        <Route path="/home" element={
          <ProtectedRoute>
            <StartScreen onLogout={handleLogout} user={user} />
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute>
            <ProfileScreen user={user} onLogout={handleLogout} />
          </ProtectedRoute>
        } />
        <Route path="/levels" element={
          <ProtectedRoute>
            <LevelSelectScreen onSelectLevel={handleSelectLevel} />
          </ProtectedRoute>
        } />
        <Route path="/game" element={
          <ProtectedRoute>
            <GameScreen
              monsterRequest={monsterRequest}
              onCookieSelect={handleCookieSelect}
              selectedCookie={selectedCookie}
              onSubmit={handleSubmitCookies}
              hearts={hearts}
              score={score}
            />
          </ProtectedRoute>
        } />
        
        {/* Redirect root and any unknown routes to login-register */}
        <Route path="/" element={<Navigate to="/login-register" replace />} />
        <Route path="*" element={<Navigate to="/login-register" replace />} />
          } 
        />
        <Route 
          path="/game-error" 
          element={
            <GameScreenError
              monsterRequest={monsterRequest}
              onCookieSelect={handleCookieSelect}
              selectedCookie={selectedCookie}
              onSubmit={handleSubmitCookies}
              hearts={hearts}
              score={score}
            />
          } 
        />
        <Route 
          path="/game-god" 
          element={
            <GameScreenGod
              monsterRequest={monsterRequest}
              onCookieSelect={handleCookieSelect}
              selectedCookie={selectedCookie}
              onSubmit={handleSubmitCookies}
              hearts={hearts}
              score={score}
            />
          } 
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
