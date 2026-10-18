import React, { useState } from 'react';
import { InstagramWindow } from './InstagramWindow';
import { toggleSound, isSoundEnabled } from './sound';
import './v3.css';

export const PortfolioApp: React.FC = () => {
  const [soundOn, setSoundOn] = useState(isSoundEnabled());

  const handleSoundToggle = () => {
    const next = toggleSound();
    setSoundOn(next);
  };

  return (
    <div className="portfolio-main-env">
      {/* Subtle Floating Audio Toggle in corner */}
      <button 
        className="w95-btn v3-sound-toggle-btn"
        onClick={handleSoundToggle}
        title="Toggle audio click feedback"
      >
        {soundOn ? 'Sound: ON' : 'Sound: Muted'}
      </button>

      {/* Heroic Centered Instagram.exe Application Window */}
      <InstagramWindow />
    </div>
  );
};

export default PortfolioApp;
