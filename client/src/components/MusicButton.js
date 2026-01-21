import React from 'react';

function MusicButton({ onClick, isPlaying }) {
  return (
    <button className="music-btn" onClick={onClick}>
      {isPlaying ? '🔊' : '🔈'}
    </button>
  );
}

export default MusicButton; 