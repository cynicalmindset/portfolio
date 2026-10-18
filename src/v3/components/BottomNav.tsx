import React from 'react';
import type { BottomNavTab } from '../types';
import { 
  RetroGithubIcon, 
  RetroSearchIcon, 
  RetroResumeIcon, 
  RetroBriefcaseIcon 
} from '../RetroIcons';
import { playClickSound } from '../sound';

interface BottomNavProps {
  activeNav: BottomNavTab;
  onSelectNav: (nav: BottomNavTab) => void;
  onResumeClick?: () => void;
  onHeartClick?: () => void;
  onExperienceClick?: () => void;
  onSearchClick?: () => void;
  onHomeClick?: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeNav = 'profile',
  onSelectNav,
  onResumeClick,
  onHeartClick,
  onExperienceClick,
  onSearchClick,
  onHomeClick,
}) => {
  const handleClick = (nav: BottomNavTab) => {
    playClickSound();

    if (nav === 'home' && onHomeClick) onHomeClick();
    if (nav === 'search' && onSearchClick) onSearchClick();
    if (nav === 'resume' && onResumeClick) onResumeClick();
    if ((nav === 'activity' || nav === 'experience')) {
      if (onExperienceClick) onExperienceClick();
      else if (onHeartClick) onHeartClick();
    }

    onSelectNav(nav);
  };

  return (
    <div className="retro-bottom-nav">
      <button 
        className={`retro-bnav-btn ${activeNav === 'home' ? 'active' : ''}`}
        onClick={() => handleClick('home')}
        aria-label="GitHub Feed"
        title="GitHub / Open Source Activity Feed"
      >
        <RetroGithubIcon />
      </button>

      <button 
        className={`retro-bnav-btn ${activeNav === 'search' ? 'active' : ''}`}
        onClick={() => handleClick('search')}
        aria-label="Search"
        title="Search"
      >
        <RetroSearchIcon />
      </button>

      <button 
        className={`retro-bnav-btn ${activeNav === 'resume' ? 'active' : ''}`}
        onClick={() => handleClick('resume')}
        aria-label="Resume / CV PDF Viewer"
        title="Resume.pdf Viewer"
      >
        <RetroResumeIcon />
      </button>

      <button 
        className={`retro-bnav-btn ${activeNav === 'activity' || activeNav === 'experience' ? 'active' : ''}`}
        onClick={() => handleClick('activity')}
        aria-label="Experience"
        title="Experience (Workik, Systems, KIIT)"
      >
        <RetroBriefcaseIcon />
      </button>

      <button 
        className={`retro-bnav-btn ${activeNav === 'profile' ? 'active' : ''}`}
        onClick={() => handleClick('profile')}
        aria-label="Profile"
        title="Profile"
      >
        <img 
          src="/profile.png" 
          alt="Profile" 
          style={{ 
            width: 18, 
            height: 18, 
            borderRadius: '50%', 
            objectFit: 'cover',
            border: activeNav === 'profile' ? '1.5px solid #000' : '1px solid #777'
          }} 
        />
      </button>
    </div>
  );
};
