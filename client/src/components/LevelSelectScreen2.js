import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import bgLevels from '../assets/backgrounds/Levels.png';
import blocksUnique from '../assets/levels/Blocks.png';
import level1 from '../assets/levels/Level1.png';
import level2 from '../assets/levels/Level2-WOpacity.png';
import level3 from '../assets/levels/Level3.png';
import level4 from '../assets/levels/Level4.png';
import level5 from '../assets/levels/Level5.png';
import nedPuff from '../assets/backgrounds/monster/ned-puff.png';
import btnLogout from '../assets/Button-actions/Logout - Game Selection.png';
import btnAchievements from '../assets/Button-actions/Button-Reward.png';
import './LevelSelectScreen.css';

function LevelSelectScreen({ onSelectLevel }) {
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '1') {
        onSelectLevel(1);
        navigate('/game');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLevelSelect = () => {
    onSelectLevel(1);
    navigate('/game');
  };

  return (
    <div className="level-select-bg" style={{ backgroundImage: `url(${bgLevels})` }}>
      <div className="level-select-header">
        <button className="icon-btn" onClick={() => navigate('/login-register')} title="Logout">
          <img src={btnLogout} alt="Logout" />
        </button>
        <button className="icon-btn" title="Achievements">
          <img src={btnAchievements} alt="Achievements" />
        </button>
        <h2 className="level-select-title">SELECT A LEVEL</h2>
      </div>
      <div className="level-map-container">
        {/* Único bloque */}
        <div className="level-block block-unique" onClick={handleLevelSelect}>
          <img src={blocksUnique} alt="Block" className="block-img" />
          <img src={nedPuff} alt="Ned Puff" className="ned-puff-img" />
          <img src={level1} alt="Level 1" className="level-1-img" />
          <img src={level2} alt="Level 2" className="level-2-img" />
          <img src={level3} alt="Level 3" className="level-3-img" />
          <img src={level4} alt="Level 4" className="level-4-img" />
          <img src={level5} alt="Level 5" className="level-5-img" />
        </div>
      </div>
    </div>
  );
}

export default LevelSelectScreen; 