import React from 'react';
import { InstagramAppIcon } from '../RetroIcons';
import { playClickSound } from '../sound';

interface TitleBarProps {
  title?: string;
  isMaximized: boolean;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  onClose: () => void;
  onStartDrag?: (e: React.MouseEvent) => void;
}

export const TitleBar: React.FC<TitleBarProps> = ({
  title = "Instagram.exe",
  isMaximized,
  onMinimize,
  onToggleMaximize,
  onClose,
  onStartDrag
}) => {
  return (
    <div 
      className="w95-titlebar"
      onMouseDown={onStartDrag}
    >
      <div className="w95-titlebar-left">
        <InstagramAppIcon />
        <span className="w95-titlebar-text">{title}</span>
      </div>

      <div className="w95-titlebar-controls" onMouseDown={(e) => e.stopPropagation()}>
        <button 
          className="w95-titlebar-btn" 
          aria-label="Minimize" 
          onClick={() => {
            playClickSound();
            onMinimize();
          }}
        >
          _
        </button>
        <button 
          className="w95-titlebar-btn" 
          aria-label={isMaximized ? "Restore" : "Maximize"} 
          onClick={() => {
            playClickSound();
            onToggleMaximize();
          }}
        >
          {isMaximized ? '❐' : '□'}
        </button>
        <button 
          className="w95-titlebar-btn" 
          aria-label="Close" 
          onClick={() => {
            playClickSound();
            onClose();
          }}
        >
          ✕
        </button>
      </div>
    </div>
  );
};
