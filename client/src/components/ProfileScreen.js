import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ProfileScreen.css';
import monsterImage from '../assets/backgrounds/monster/ned-like.png';

function ProfileScreen({ user }) {
  const navigate = useNavigate();

  return (
    <div className="profile-bg-gradient">
      <div className="profile-container">
        <div className="profile-header">
          <button className="profile-icon-btn" onClick={() => navigate('/')} title="Inicio">🏠</button>
          <button className="profile-icon-btn" onClick={() => navigate('/login-register')} title="Cerrar sesión">🔓</button>
        </div>
        <div className="profile-content">
          <div className="profile-left">
            <h2 className="profile-title">Profile</h2>
            <div className="profile-photo-wrapper">
              {/* Aquí va la imagen del niño */}
              <div className="profile-photo-placeholder">FOTO</div>
            </div>
            <div className="profile-info">
              <strong>{user.name}</strong>
              <div>{user.age} AÑOS</div>
              <div>{user.unit}</div>
              <div>{user.level}</div>
            </div>
            <div className="profile-member-since">Member since {user.memberSince}</div>
          </div>
          <div className="profile-right">
            <div className="profile-monster-box">
              <div className="profile-monster-title">YOUR MONSTER</div>
              <img src={monsterImage} alt="Monster" className="profile-monster-image" />
            </div>
            <div className="profile-missions-box">
              <div className="profile-missions-title">Missions</div>
              <div className="profile-missions-list">
                <div className="mission active">
                  <span className="mission-icon">🍪</span>
                  <div>
                    <strong>First Meal</strong>
                    <div className="mission-desc">You fed the Monster For The First Time!</div>
                  </div>
                </div>
                <div className="mission">
                  <span className="mission-icon">⭐</span>
                  <div>
                    <strong>Quick Counter</strong>
                    <div className="mission-desc">Answer 5 Questions Correctly In A Row!</div>
                  </div>
                </div>
                <div className="mission">
                  <span className="mission-icon">🏆</span>
                  <div>
                    <strong>Level Expert</strong>
                    <div className="mission-desc">You Completed 5 Different Levels!</div>
                  </div>
                </div>
                <div className="mission">
                  <span className="mission-icon">🍪</span>
                  <div>
                    <strong>Master Biscuit</strong>
                    <div className="mission-desc">You Counted 50 Cookies Correctly!</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileScreen; 