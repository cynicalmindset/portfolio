import React, { useState, useEffect } from 'react';
import { InstagramWindow } from './InstagramWindow';
import { profile } from '../data';
import { 
  WindowsFlagIcon, 
  RetroDesktopComputerIcon, 
  RetroNetworkIcon, 
  RetroRecycleBinIcon, 
  RetroFolderIcon,
  RetroSpeakerIcon,
  InstagramAppIcon,
  StrawHatIcon,
  AppleRainbowIcon,
  SpaceXStarshipIcon,
  EasterEggStarIcon
} from './RetroIcons';
import { playClickSound, toggleSound, isSoundEnabled } from './sound';
import { useEasterEggs } from './useEasterEggs';
import { EasterEggsModal } from './components/EasterEggsModal';
import './v3.css';

interface RetroDesktopProps {
  onSwitchToModern?: () => void;
}

export const RetroDesktop: React.FC<RetroDesktopProps> = ({ onSwitchToModern }) => {
  const [windowMinimized, setWindowMinimized] = useState(false);
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [soundOn, setSoundOn] = useState(isSoundEnabled());
  const [useReferenceText, setUseReferenceText] = useState(false);
  const [activeIcon, setActiveIcon] = useState<string | null>('instagram');

  const { 
    activeEasterEgg, 
    openEasterEgg, 
    closeEasterEgg, 
    isPlaidActive, 
    togglePlaidMode 
  } = useEasterEggs();

  // Live system tray clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12 || 12;
      setCurrentTime(`${hours}:${minutes} ${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleStartClick = () => {
    playClickSound();
    setStartMenuOpen(prev => !prev);
  };

  const handleSoundToggle = () => {
    const next = toggleSound();
    setSoundOn(next);
  };

  const handleDesktopClick = (e: React.MouseEvent) => {
    // If click is on desktop itself, close start menu
    if ((e.target as HTMLElement).classList.contains('retro-desktop-workspace') ||
        (e.target as HTMLElement).classList.contains('retro-desktop-env')) {
      setStartMenuOpen(false);
      setActiveIcon(null);
    }
  };

  return (
    <div className="retro-desktop-env" onClick={handleDesktopClick}>
      {/* Top Header Pill for controls & mode switcher */}
      <div className="v-switcher-pill w95-box-raised">
        <button 
          className={`w95-btn ${useReferenceText ? 'pressed' : ''}`}
          onClick={() => {
            playClickSound();
            setUseReferenceText(prev => !prev);
          }}
          title="Toggle between reference mockup text & portfolio profile text"
        >
          {useReferenceText ? 'Mockup Mode' : 'Profile Mode'}
        </button>

        <button 
          className={`w95-btn ${soundOn ? 'pressed' : ''}`}
          onClick={handleSoundToggle}
          title="Toggle retro audio effects"
        >
          🔊 {soundOn ? 'Audio ON' : 'Muted'}
        </button>

        <button 
          className={`w95-btn ${isPlaidActive ? 'pressed' : ''}`}
          onClick={() => {
            playClickSound();
            togglePlaidMode();
          }}
          style={{ color: isPlaidActive ? '#b91c1c' : undefined, fontWeight: isPlaidActive ? 'bold' : 'normal' }}
          title="Toggle Elon Musk's Ludicrous Plaid Mode"
        >
          ⚡ {isPlaidActive ? 'Plaid Mode: ON' : 'Plaid Mode'}
        </button>

        {onSwitchToModern && (
          <button 
            className="w95-btn" 
            onClick={() => {
              playClickSound();
              onSwitchToModern();
            }}
            title="Switch back to modern portfolio layout"
          >
            Switch to Modern (V2)
          </button>
        )}
      </div>

      {/* Main Workspace with Desktop Icons and Instagram.exe window */}
      <div className="retro-desktop-workspace">
        {/* Desktop Shortcut Icons */}
        <div className="retro-desktop-icons">
          <button 
            className={`retro-icon-item ${activeIcon === 'computer' ? 'active' : ''}`}
            onClick={() => { playClickSound(); setActiveIcon('computer'); }}
            onDoubleClick={() => alert('Computer: Yash PC\nOS: Windows 95 OSR2\nRAM: 64MB\nStorage: 4.3GB HDD')}
          >
            <RetroDesktopComputerIcon />
            <span className="retro-icon-label">My Computer</span>
          </button>

          <button 
            className={`retro-icon-item ${activeIcon === 'network' ? 'active' : ''}`}
            onClick={() => { playClickSound(); setActiveIcon('network'); }}
            onDoubleClick={() => alert('Network Neighborhood: Connected to Workik-LAN / BLE Mesh')}
          >
            <RetroNetworkIcon />
            <span className="retro-icon-label">Network</span>
          </button>

          <button 
            className={`retro-icon-item ${activeIcon === 'recycle' ? 'active' : ''}`}
            onClick={() => { playClickSound(); setActiveIcon('recycle'); }}
            onDoubleClick={() => alert('Recycle Bin is empty.')}
          >
            <RetroRecycleBinIcon />
            <span className="retro-icon-label">Recycle Bin</span>
          </button>

          <button 
            className={`retro-icon-item ${activeIcon === 'projects' ? 'active' : ''}`}
            onClick={() => { playClickSound(); setActiveIcon('projects'); }}
            onDoubleClick={() => window.open('https://github.com/cynicalmindset', '_blank')}
          >
            <RetroFolderIcon />
            <span className="retro-icon-label">Projects</span>
          </button>

          <button 
            className={`retro-icon-item ${activeIcon === 'instagram' ? 'active' : ''}`}
            onClick={() => {
              playClickSound();
              setActiveIcon('instagram');
              setWindowMinimized(false);
            }}
            onDoubleClick={() => setWindowMinimized(false)}
          >
            <InstagramAppIcon className="retro-icon-img" />
            <span className="retro-icon-label">Instagram.exe</span>
          </button>

          {/* Secret Easter Egg Vault Desktop Icon */}
          <button 
            className={`retro-icon-item ${activeIcon === 'easter' ? 'active' : ''}`}
            onClick={() => { playClickSound(); setActiveIcon('easter'); }}
            onDoubleClick={() => openEasterEgg('codes')}
            title="Easter Eggs: Elon Musk, Steve Jobs, One Piece (Double click to open)"
          >
            <EasterEggStarIcon size={30} />
            <span className="retro-icon-label">Easter_Eggs.exe</span>
          </button>
        </div>

        {/* Centered Instagram.exe Retro Window */}
        {!windowMinimized && (
          <InstagramWindow 
            onMinimize={() => setWindowMinimized(true)}
            onClose={() => setWindowMinimized(true)}
            useReferenceText={useReferenceText}
            onOpenEasterEgg={openEasterEgg}
          />
        )}
      </div>

      {/* Start Menu Popup */}
      {startMenuOpen && (
        <div className="retro-start-menu w95-box-raised" onClick={(e) => e.stopPropagation()}>
          <div className="retro-start-sidebar">
            <span className="retro-start-brand">Windows 95</span>
          </div>
          <div className="retro-start-items">
            <div 
              className="retro-start-item"
              onClick={() => {
                playClickSound();
                setWindowMinimized(false);
                setStartMenuOpen(false);
              }}
            >
              <InstagramAppIcon style={{ width: 16, height: 16 }} />
              <span>Instagram.exe</span>
            </div>

            <div 
              className="retro-start-item"
              onClick={() => {
                playClickSound();
                window.open('https://github.com/cynicalmindset', '_blank');
                setStartMenuOpen(false);
              }}
            >
              <span>📁 GitHub Repositories</span>
            </div>

            <div 
              className="retro-start-item"
              onClick={() => {
                playClickSound();
                window.open('https://www.linkedin.com/in/yash-g-3322b9253/', '_blank');
                setStartMenuOpen(false);
              }}
            >
              <span>💼 LinkedIn Profile</span>
            </div>

            <div 
              className="retro-start-item"
              onClick={() => {
                playClickSound();
                window.open(profile.resumeUrl, '_blank');
                setStartMenuOpen(false);
              }}
            >
              <span>📄 Resume.pdf</span>
            </div>

            <div className="w95-divider-h" style={{ margin: '4px 0' }} />

            {/* Easter Eggs Start Menu Section */}
            <div 
              className="retro-start-item"
              onClick={() => {
                playClickSound();
                setStartMenuOpen(false);
                openEasterEgg('onepiece');
              }}
              title="One Piece: Monkey D. Yash Wanted Poster & Drums of Liberation"
            >
              <StrawHatIcon size={16} />
              <span>👒 One Piece (Luffy Bounty)</span>
            </div>

            <div 
              className="retro-start-item"
              onClick={() => {
                playClickSound();
                setStartMenuOpen(false);
                openEasterEgg('stevejobs');
              }}
              title="Steve Jobs: Think Different & 1984 Macintosh"
            >
              <AppleRainbowIcon size={16} />
              <span>🍎 Steve Jobs (Think Different)</span>
            </div>

            <div 
              className="retro-start-item"
              onClick={() => {
                playClickSound();
                setStartMenuOpen(false);
                openEasterEgg('elonmusk');
              }}
              title="Elon Musk: SpaceX Starship Mars Mission"
            >
              <SpaceXStarshipIcon size={16} />
              <span>🚀 Elon Musk (SpaceX Mars)</span>
            </div>

            <div 
              className="retro-start-item"
              onClick={() => {
                playClickSound();
                setStartMenuOpen(false);
                openEasterEgg('codes');
              }}
              title="View all keyboard cheat codes"
            >
              <EasterEggStarIcon size={15} />
              <span>⭐ Secret Cheat Codes</span>
            </div>

            <div className="w95-divider-h" style={{ margin: '4px 0' }} />

            {onSwitchToModern && (
              <div 
                className="retro-start-item"
                onClick={() => {
                  playClickSound();
                  setStartMenuOpen(false);
                  onSwitchToModern();
                }}
              >
                <span>🔄 Switch to Modern View</span>
              </div>
            )}

            <div 
              className="retro-start-item"
              onClick={() => {
                playClickSound();
                setStartMenuOpen(false);
                alert("It's now safe to turn off your computer.");
              }}
            >
              <span>🚪 Shut Down...</span>
            </div>
          </div>
        </div>
      )}

      {/* Windows 95 Taskbar */}
      <footer className="retro-taskbar">
        <div className="retro-taskbar-left">
          {/* Start Button */}
          <button 
            className={`w95-btn retro-start-btn ${startMenuOpen ? 'active' : ''}`}
            onClick={handleStartClick}
          >
            <WindowsFlagIcon />
            <span>Start</span>
          </button>

          {/* Active Tasks Tabs */}
          <div className="retro-taskbar-tasks">
            <button 
              className={`w95-btn retro-task-tab ${!windowMinimized ? 'pressed' : ''}`}
              onClick={() => {
                playClickSound();
                setWindowMinimized(prev => !prev);
              }}
            >
              <InstagramAppIcon style={{ width: 14, height: 14 }} />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                Instagram.exe
              </span>
            </button>
          </div>
        </div>

        {/* System Tray (Clock & Sound) */}
        <div className="retro-taskbar-tray w95-box-sunken">
          <span 
            onClick={() => { playClickSound(); openEasterEgg('codes'); }}
            style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
            title="Open Easter Egg Console"
          >
            <EasterEggStarIcon size={14} />
          </span>
          <span 
            onClick={handleSoundToggle} 
            style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }} 
            title="Toggle Sound"
          >
            <RetroSpeakerIcon />
          </span>
          <span>{currentTime || '12:00 PM'}</span>
        </div>
      </footer>

      {/* Global Easter Eggs & Inspirations Modal */}
      {activeEasterEgg && (
        <EasterEggsModal 
          initialTab={activeEasterEgg}
          onClose={closeEasterEgg}
          onTogglePlaidMode={togglePlaidMode}
          isPlaidActive={isPlaidActive}
        />
      )}
    </div>
  );
};
