import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Monster from './Monster';
import CookieButton from './CookieButton';
import HeartsBar from './HeartsBar';
import room from '../assets/backgrounds/Room.png';
import nedComiendo from '../assets/backgrounds/monster/ned-comiendo.png';
import buttonBack from '../assets/Button-actions/Button-Back.png';
import buttonPlay from '../assets/Button-actions/Button-Play.png';
import musicGame from '../assets/Button-actions/Music-Game.png';
import blockWhite from '../assets/levels/BlockWhite.png';
import feedLetters from '../assets/levels/FeedLeters.png';
import galleta1 from '../assets/cookies/galleta 1.png';
import galleta2 from '../assets/cookies/galleta 2.png';
import galleta3 from '../assets/cookies/galleta 3.png';
import galleta4 from '../assets/cookies/galleta 4.png';
import galleta5 from '../assets/cookies/galleta 5.png';
import './GameScreen.css';

function GameScreen({ monsterRequest, onCookieSelect, selectedCookie, onSubmit, hearts, score }) {
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '4') {
        navigate('/level2');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);
  

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '3') {
        navigate('/game-error');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  const handleSubmit = () => {
    onSubmit();
    if (hearts <= 1) {
      setTimeout(() => navigate('/levels'), 1000);
    }
  };

  const cookies = [galleta1, galleta2, galleta3, galleta4, galleta5];

  return (
    <div className="game-screen" style={{ backgroundImage: `url(${room})` }}>
      {/* Botón de retroceso */}
      <button className="icon-btn back-btn" onClick={() => navigate('/levels')} title="Atrás">
        <img src={buttonBack} alt="Atrás" />
      </button>
      {/* Título principal */}
      <h1 className="main-title">Thank you</h1>
      {/* Bloque blanco superior con petición y controles */}
        <div className="top-right">
          <button className="icon-btn play-btn"><img src={buttonPlay} alt="Play" /></button>
          <button className="icon-btn music-btn"><img src={musicGame} alt="Music" /></button>
        </div>
     
      {/* Monstruos */}
      <div className="monsters-wrapper">
        <img src={nedComiendo} alt="Ned Hambre" className="monster-main" />
      </div>
      {/* Barra de selección de galletas */}
      <div className="bottom-block" style={{ backgroundImage: `url(${blockWhite})` }}>
        <div className="progress-bar">
          <div className="progress" style={{ width: '60%' }}></div>
        </div>
        <div className="cookie-buttons-row">
          {cookies.map((img, idx) => (
            <button key={idx+1} className={`cookie-btn${selectedCookie === idx+1 ? ' selected' : ''}`} onClick={() => onCookieSelect(idx+1)}>
              <img src={img} alt={`Galleta ${idx+1}`} className="cookie-img" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default GameScreen;