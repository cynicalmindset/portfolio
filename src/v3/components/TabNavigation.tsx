import React from 'react';
import type { ViewTab } from '../types';
import { GridTabIcon, RetroCraftTabIcon, PinTabIcon, RetroGithubTabIcon } from '../RetroIcons';
import { playClickSound } from '../sound';

interface TabNavigationProps {
  activeTab: ViewTab;
  onSelectTab: (tab: ViewTab) => void;
}

export const TabNavigation: React.FC<TabNavigationProps> = ({ activeTab, onSelectTab }) => {
  const handleSelect = (tab: ViewTab) => {
    playClickSound();
    onSelectTab(tab);
  };

  return (
    <div className="retro-tabs-bar">
      {/* 1. Images (auto-loaded from src/assets/grid_images) */}
      <button 
        className={`retro-tab-btn ${activeTab === 'images' ? 'active' : ''}`}
        onClick={() => handleSelect('images')}
        aria-label="1. Images Gallery"
        title="1. Images (auto-mounted from grid_images folder)"
      >
        <GridTabIcon />
      </button>

      {/* 2. Projects (Crafted builds & hardware) */}
      <button 
        className={`retro-tab-btn ${activeTab === 'projects' ? 'active' : ''}`}
        onClick={() => handleSelect('projects')}
        aria-label="2. Projects as it is"
        title="2. Projects (Grid, Miki, Ripple, Research Agent)"
      >
        <RetroCraftTabIcon />
      </button>

      {/* 3. Retro Map */}
      <button 
        className={`retro-tab-btn ${activeTab === 'location' ? 'active' : ''}`}
        onClick={() => handleSelect('location')}
        aria-label="3. Retro Location Map"
        title="3. Location Map (Jharkhand ↔ Odisha Radar)"
      >
        <PinTabIcon />
      </button>

      {/* 4. GitHub Activities */}
      <button 
        className={`retro-tab-btn ${activeTab === 'github' ? 'active' : ''}`}
        onClick={() => handleSelect('github')}
        aria-label="4. GitHub Activities"
        title="4. GitHub Activity & Contributions"
      >
        <RetroGithubTabIcon />
      </button>
    </div>
  );
};
