import React, { useState } from 'react';
import './components.css';

const ProfileCard = ({ name, bio, profilePicture }) => {
  const [bgColor, setBgColor] = useState('#f0f0f0');

  const handleMouseEnter = () => {
    setBgColor('#d1c4e9');
  };

  const handleMouseLeave = () => {
    setBgColor('#f0f0f0');
  };

  return (
    <div
      className="profile-card"
      style={{ backgroundColor: bgColor }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="profile-picture-wrapper">
        <img
          src={profilePicture}
          alt={`${name}'s profile`}
          className="profile-picture"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.parentElement.classList.add('profile-picture-fallback');
          }}
        />
      </div>
      <div className="profile-info">
        <h2 className="profile-name">{name}</h2>
        <p className="profile-bio">{bio}</p>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <div className="profile-card-container">
      <ProfileCard
        name="Profil Name"
        bio="Hello I am a Computer science student in BLDEACET "
        profilePicture="logo.png"
      />
    </div>
  );
};

export default App;
