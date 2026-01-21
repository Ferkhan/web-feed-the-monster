import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Monster from './Monster';
import CookieButton from './CookieButton';
import room from '../assets/backgrounds/Room.png';
import nedHambre from '../assets/backgrounds/monster/ned-hambre.png';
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
  
  // Generar secuencia de 3 números aleatorios
  const [sequence] = useState(() => {
    const numbers = ['one', 'two', 'three', 'four', 'five'];
    const shuffled = [...numbers].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 3);
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const currentNumber = sequence[currentIndex];

  // Mapeo de números a índices de galletas
  const numberToCookieIndex = {
    'one': 0,
    'two': 1,
    'three': 2,
    'four': 3,
    'five': 4
  };

  // Función para reproducir el texto
  const speakText = () => {
    // Cancelar cualquier reproducción en curso
    window.speechSynthesis.cancel();
    
    const text = `Feed me ${currentNumber} cookies`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 1.2; // Velocidad más rápida para sonar más animado
    utterance.pitch = 1.5; // Tono más alto para sonar más divertido
    
    // Asegurarse de que la voz esté disponible
    const voices = window.speechSynthesis.getVoices();
    const englishVoice = voices.find(voice => voice.lang.includes('en-US'));
    if (englishVoice) {
      utterance.voice = englishVoice;
    }
    
    window.speechSynthesis.speak(utterance);
  };

  // Asegurarse de que las voces estén cargadas
  useEffect(() => {
    if (window.speechSynthesis.getVoices().length === 0) {
      window.speechSynthesis.addEventListener('voiceschanged', () => {
        const voices = window.speechSynthesis.getVoices();
        const englishVoice = voices.find(voice => voice.lang.includes('en-US'));
        if (englishVoice) {
          speakText();
        }
      });
    }
  }, []);

  // Actualizar selectedCookie automáticamente cuando cambia currentNumber
  useEffect(() => {
    onCookieSelect(numberToCookieIndex[currentNumber] + 1);
  }, [currentNumber, onCookieSelect]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const keyPressed = e.key;
      
      // Mapeo de números a teclas esperadas
      const numberToKey = {
        'one': '1',
        'two': '2',
        'three': '3',
        'four': '4',
        'five': '5'
      };

      const expectedKey = numberToKey[currentNumber];

      if (keyPressed === expectedKey) {
        // Número correcto
        if (currentIndex < sequence.length - 1) {
          // Si no es el último número, avanzar al siguiente
          setCurrentIndex(prev => prev + 1);
        } else {
          // Si es el último número, ir a game-god
          navigate('/game-god');
        }
      } else {
        // Número incorrecto - redirigir inmediatamente a game-error con el número actual
        navigate('/game-error', { state: { errorNumber: currentNumber } });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentNumber, currentIndex, sequence, navigate]);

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
      <h1 className="main-title">Feed me {currentNumber} cookies</h1>
      {/* Bloque blanco superior con petición y controles */}
        <div className="top-right">
          <button className="icon-btn play-btn" onClick={speakText}><img src={buttonPlay} alt="Play" /></button>
          <button className="icon-btn music-btn"><img src={musicGame} alt="Music" /></button>
        </div>
     
      {/* Monstruos */}
      <div className="monsters-wrapper">
        <img src={nedHambre} alt="Ned Hambre" className="monster-main" />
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