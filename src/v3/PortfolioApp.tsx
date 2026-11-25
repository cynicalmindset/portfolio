import React, { useState } from 'react';
import { InstagramWindow } from './InstagramWindow';
import { toggleSound, isSoundEnabled } from './sound';
import './v3.css';

interface PortfolioAppProps {
  onSwitchToV4?: () => void;
}

export const PortfolioApp: React.FC<PortfolioAppProps> = ({ onSwitchToV4 }) => {
  const [soundOn, setSoundOn] = useState(isSoundEnabled());

  const handleSoundToggle = () => {
    const next = toggleSound();
    setSoundOn(next);
  };

  return (
    <div className="portfolio-main-env">
      {/* Top action controls */}
      <div style={{ position: 'fixed', top: 12, right: 12, display: 'flex', gap: 8, zIndex: 9999 }}>
        {onSwitchToV4 && (
          <button 
            className="w95-btn"
            onClick={onSwitchToV4}
            title="Switch to Story Portfolio (v4)"
            style={{ fontWeight: 'bold' }}
          >
            ← v4 Story
          </button>
        )}
        <button 
          className="w95-btn v3-sound-toggle-btn"
          onClick={handleSoundToggle}
          title="Toggle audio click feedback"
        >
          {soundOn ? 'Sound: ON' : 'Sound: Muted'}
        </button>
      </div>

      {/* Heroic Centered Instagram.exe Application Window */}
      <InstagramWindow />
    </div>
  );
};

export default PortfolioApp;
