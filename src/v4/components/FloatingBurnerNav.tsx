import React, { useState } from 'react';
import { playPaperClick } from '../storyAudio';
import { Volume2, VolumeX, ArrowUpRight } from 'lucide-react';
import { ShareSheet } from './ShareSheet';

interface FloatingBurnerNavProps {
  onSwitchVersion?: () => void;
  soundMuted: boolean;
  onToggleSound: () => void;
  onNavigate: (sectionId: string) => void;
}

export const FloatingBurnerNav: React.FC<FloatingBurnerNavProps> = ({
  onSwitchVersion,
  soundMuted,
  onToggleSound,
  onNavigate,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const chapters = [
    { id: 'hero', label: 'Origin' },
    { id: 'college', label: 'College' },
    { id: 'building', label: 'Learning to Building' },
    { id: 'projects', label: 'The Work & Projects' },
    { id: 'rabbit-holes', label: 'Rabbit Holes' },
    { id: 'serious', label: 'The Serious Bit' },
    { id: 'footer', label: 'Who Am I?' },
  ];

  const handleSelectChapter = (id: string) => {
    playPaperClick();
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <div className="burner-nav-wrapper">
      <nav className="burner-pill-nav" aria-label="Main Navigation">
        {/* Left: MENU button with dropdown */}
        <div className="burner-nav-left">
          <button 
            className={`burner-menu-trigger ${menuOpen ? 'active' : ''}`}
            onClick={() => {
              playPaperClick();
              setMenuOpen(!menuOpen);
            }}
            aria-expanded={menuOpen}
          >
            <span className="burger-icon" aria-hidden="true">
              <span className="line" />
              <span className="line" />
            </span>
            <span>MENU</span>
          </button>
        </div>

        {/* Center: Brand Name (like "Burner") */}
        <div className="burner-nav-center">
          <button 
            className="burner-brand-title"
            onClick={() => handleSelectChapter('hero')}
            title="Scroll to top"
          >
            Yash
          </button>
        </div>

        {/* Right: ShareSheet + Version Switch / Sound (like "(0) BAG") */}
        <div className="burner-nav-right">
          <ShareSheet buttonText="Share" className="burner-nav-share" />

          <button 
            className="burner-sound-toggle"
            onClick={() => {
              playPaperClick();
              onToggleSound();
            }}
            title={soundMuted ? 'Unmute paper audio' : 'Mute paper audio'}
          >
            {soundMuted ? <VolumeX size={12} /> : <Volume2 size={12} />}
          </button>

          {onSwitchVersion && (
            <button 
              className="burner-retro-badge"
              onClick={() => {
                playPaperClick();
                onSwitchVersion();
              }}
              title="Switch to Retro Windows 95 version"
            >
              <span>(v3) RETRO</span>
              <ArrowUpRight size={11} className="retro-arrow" />
            </button>
          )}
        </div>
      </nav>

      {/* Floating Dropdown for chapters */}
      {menuOpen && (
        <div className="burner-menu-dropdown">
          <div className="dropdown-header">
            <span className="dropdown-title">STORIES & CHAPTERS</span>
            <button className="dropdown-close" onClick={() => setMenuOpen(false)}>×</button>
          </div>
          <ul className="dropdown-list">
            {chapters.map((ch, idx) => (
              <li key={ch.id}>
                <button 
                  className="dropdown-item" 
                  onClick={() => handleSelectChapter(ch.id)}
                >
                  <span className="item-num">0{idx + 1}</span>
                  <span className="item-name">{ch.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
