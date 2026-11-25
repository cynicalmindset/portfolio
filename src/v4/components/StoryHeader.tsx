import React, { useState } from 'react';
import { Volume2, VolumeX, Moon, Sun, Music, ArrowUpRight } from 'lucide-react';
import { playPaperClick, toggleAmbient, isAmbientActive, toggleMute, isAudioMuted } from '../storyAudio';

interface StoryHeaderProps {
  currentChapter: string;
  theme: 'paper' | 'midnight';
  onToggleTheme: () => void;
  onSwitchVersion: () => void;
  scrollProgress: number;
}

export const StoryHeader: React.FC<StoryHeaderProps> = ({
  currentChapter,
  theme,
  onToggleTheme,
  onSwitchVersion,
  scrollProgress,
}) => {
  const [ambientOn, setAmbientOn] = useState(isAmbientActive());
  const [soundMuted, setSoundMuted] = useState(isAudioMuted());

  const handleAmbient = () => {
    playPaperClick();
    const next = toggleAmbient();
    setAmbientOn(next);
  };

  const handleMute = () => {
    const next = toggleMute();
    setSoundMuted(next);
  };

  const scrollTo = (id: string) => {
    playPaperClick();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Scroll Progress Bar at very top */}
      <div 
        className="story-progress-bar" 
        style={{ transform: `scaleX(${scrollProgress})` }} 
        aria-hidden="true" 
      />

      <header className="story-header">
        <div className="story-header-inner">
          {/* Left: Brand Pills */}
          <div className="story-brand-group">
            <button 
              className={`story-pill-badge ${currentChapter === 'hero' ? 'active' : ''}`}
              onClick={() => scrollTo('hero')}
            >
              <span className="story-badge-dot" />
              <span>The Yash Story</span>
            </button>

            <nav className="story-nav-links">
              <button 
                className={currentChapter === 'chapter-curiosity' ? 'active' : ''} 
                onClick={() => scrollTo('chapter-curiosity')}
              >
                Curiosity
              </button>
              <button 
                className={currentChapter === 'chapter-projects' ? 'active' : ''} 
                onClick={() => scrollTo('chapter-projects')}
              >
                Projects
              </button>
              <button 
                className={currentChapter === 'chapter-kairos' ? 'active' : ''} 
                onClick={() => scrollTo('chapter-kairos')}
              >
                Kairos
              </button>
              <button 
                className={currentChapter === 'chapter-systems' ? 'active' : ''} 
                onClick={() => scrollTo('chapter-systems')}
              >
                Systems
              </button>
              <button 
                className={currentChapter === 'chapter-epilogue' ? 'active' : ''} 
                onClick={() => scrollTo('chapter-epilogue')}
              >
                Manifesto
              </button>
            </nav>
          </div>

          {/* Right: Controls & Actions */}
          <div className="story-actions-group">
            {/* Ambient Soundscape Toggle */}
            <button
              className={`story-icon-btn ${ambientOn ? 'active' : ''}`}
              onClick={handleAmbient}
              title={ambientOn ? 'Mute ambient soundscape' : 'Play subtle ambient soundscape'}
            >
              <Music size={14} />
              <span className="story-btn-text">Ambiance</span>
              {ambientOn && <span className="story-audio-wave" />}
            </button>

            {/* Mute SFX */}
            <button
              className="story-icon-btn"
              onClick={handleMute}
              title={soundMuted ? 'Unmute sounds' : 'Mute sounds'}
            >
              {soundMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
            </button>

            {/* Theme Toggle */}
            <button
              className="story-icon-btn"
              onClick={() => {
                playPaperClick();
                onToggleTheme();
              }}
              title={theme === 'paper' ? 'Switch to Midnight Theme' : 'Switch to Paper Theme'}
            >
              {theme === 'paper' ? <Moon size={14} /> : <Sun size={14} />}
            </button>

            {/* Version Switcher */}
            <button
              className="story-version-switcher"
              onClick={() => {
                playPaperClick();
                onSwitchVersion();
              }}
              title="Switch to Retro Windows 95 version"
            >
              <span>v3 Retro</span>
              <ArrowUpRight size={13} />
            </button>
          </div>
        </div>
      </header>
    </>
  );
};
