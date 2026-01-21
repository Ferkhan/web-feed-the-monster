import React from 'react';
import { useNavigate } from 'react-router-dom';
import forest from '../assets/backgrounds/forest.png';
import logo from '../assets/backgrounds/Logo-FTM.png';
import monsterWaving from '../assets/backgrounds/monster/monster_waving.png';
import playButton from '../assets/Button-actions/Play-Home.png';
import userButton from '../assets/Button-actions/Button-User.png';
import musicButton from '../assets/Button-actions/Button-Music-Home.png';
import './StartScreen.css';

function StartScreen() {
  const navigate = useNavigate();

  return (
    <div className="start-screen" style={{ backgroundImage: `url(${forest})` }}>
      <img src={logo} alt="Feed the Monster" className="game-logo" />
      <button className="play-btn" onClick={() => navigate('/levels')}>
        <img src={playButton} alt="Play" className="button-img" />
      </button>
      <div className="bottom-buttons">
        <button className="user-btn" onClick={() => navigate('/profile')}>
          <img src={userButton} alt="User" className="button-img" />
        </button>
        <button className="music-btn">
          <img src={musicButton} alt="Music" className="button-img" />
        </button>
      </div>
      <img src={monsterWaving} alt="Monster Waving" className="monster-waving-img" />
    </div>
  );
}

export default StartScreen; 