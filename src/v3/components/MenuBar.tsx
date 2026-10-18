import React, { useState, useEffect, useRef } from 'react';
import { playClickSound, toggleSound, isSoundEnabled } from '../sound';

interface MenuBarProps {
  onSelectTab: (tab: 'grid' | 'list' | 'places' | 'tagged') => void;
  onOpenAbout: () => void;
  onToggleMaximize: () => void;
  onClose: () => void;
  onOpenEasterEgg?: (tab: 'onepiece' | 'stevejobs' | 'elonmusk' | 'codes') => void;
}

export const MenuBar: React.FC<MenuBarProps> = ({
  onSelectTab,
  onOpenAbout,
  onToggleMaximize,
  onClose,
  onOpenEasterEgg,
}) => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [soundOn, setSoundOn] = useState(isSoundEnabled());
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMenuClick = (menu: string) => {
    playClickSound();
    setActiveMenu(prev => prev === menu ? null : menu);
  };

  const handleSoundToggle = () => {
    const updated = toggleSound();
    setSoundOn(updated);
    setActiveMenu(null);
  };

  return (
    <div className="w95-menubar" ref={menuRef}>
      {/* File */}
      <div style={{ position: 'relative' }}>
        <button 
          className={`w95-menu-item ${activeMenu === 'file' ? 'active' : ''}`}
          onClick={() => handleMenuClick('file')}
        >
          <u>F</u>ile
        </button>
        {activeMenu === 'file' && (
          <div className="w95-menu-dropdown w95-box-raised">
            <div className="w95-menu-drop-row" onClick={() => { playClickSound(); setActiveMenu(null); alert('Connecting to WinSock 2.0 network...'); }}>
              <span>New Post...</span>
              <span style={{ color: '#888' }}>Ctrl+N</span>
            </div>
            <div className="w95-menu-drop-row" onClick={() => { playClickSound(); setActiveMenu(null); window.open('https://github.com/cynicalmindset', '_blank'); }}>
              <span>Open GitHub...</span>
            </div>
            <div className="w95-menu-drop-row" onClick={() => { playClickSound(); setActiveMenu(null); window.print(); }}>
              <span><u>P</u>rint...</span>
              <span style={{ color: '#888' }}>Ctrl+P</span>
            </div>
            <div className="w95-menu-drop-sep" />
            <div className="w95-menu-drop-row" onClick={() => { playClickSound(); setActiveMenu(null); onClose(); }}>
              <span>E<u>x</u>it</span>
            </div>
          </div>
        )}
      </div>

      {/* Edit */}
      <div style={{ position: 'relative' }}>
        <button 
          className={`w95-menu-item ${activeMenu === 'edit' ? 'active' : ''}`}
          onClick={() => handleMenuClick('edit')}
        >
          <u>E</u>dit
        </button>
        {activeMenu === 'edit' && (
          <div className="w95-menu-dropdown w95-box-raised">
            <div className="w95-menu-drop-row" onClick={() => { playClickSound(); setActiveMenu(null); }}>
              <span><u>U</u>ndo</span>
              <span style={{ color: '#888' }}>Ctrl+Z</span>
            </div>
            <div className="w95-menu-drop-sep" />
            <div className="w95-menu-drop-row" onClick={() => { playClickSound(); setActiveMenu(null); }}>
              <span>Cu<u>t</u></span>
              <span style={{ color: '#888' }}>Ctrl+X</span>
            </div>
            <div className="w95-menu-drop-row" onClick={() => { playClickSound(); setActiveMenu(null); navigator.clipboard.writeText(window.location.href); alert('Profile link copied to Windows Clipboard!'); }}>
              <span><u>C</u>opy Link</span>
              <span style={{ color: '#888' }}>Ctrl+C</span>
            </div>
            <div className="w95-menu-drop-row" onClick={() => { playClickSound(); setActiveMenu(null); }}>
              <span><u>P</u>aste</span>
              <span style={{ color: '#888' }}>Ctrl+V</span>
            </div>
            <div className="w95-menu-drop-sep" />
            <div className="w95-menu-drop-row" onClick={() => { playClickSound(); setActiveMenu(null); }}>
              <span>Select <u>A</u>ll</span>
              <span style={{ color: '#888' }}>Ctrl+A</span>
            </div>
          </div>
        )}
      </div>

      {/* View */}
      <div style={{ position: 'relative' }}>
        <button 
          className={`w95-menu-item ${activeMenu === 'view' ? 'active' : ''}`}
          onClick={() => handleMenuClick('view')}
        >
          <u>V</u>iew
        </button>
        {activeMenu === 'view' && (
          <div className="w95-menu-dropdown w95-box-raised">
            <div className="w95-menu-drop-row" onClick={() => { playClickSound(); onSelectTab('grid'); setActiveMenu(null); }}>
              <span>• <u>G</u>rid View</span>
            </div>
            <div className="w95-menu-drop-row" onClick={() => { playClickSound(); onSelectTab('list'); setActiveMenu(null); }}>
              <span>  <u>F</u>eed List</span>
            </div>
            <div className="w95-menu-drop-row" onClick={() => { playClickSound(); onSelectTab('places'); setActiveMenu(null); }}>
              <span>  <u>L</u>ocation Map</span>
            </div>
            <div className="w95-menu-drop-sep" />
            <div className="w95-menu-drop-row" onClick={() => { playClickSound(); onToggleMaximize(); setActiveMenu(null); }}>
              <span>Toggle <u>F</u>ull Window</span>
              <span style={{ color: '#888' }}>F11</span>
            </div>
          </div>
        )}
      </div>

      {/* Options */}
      <div style={{ position: 'relative' }}>
        <button 
          className={`w95-menu-item ${activeMenu === 'options' ? 'active' : ''}`}
          onClick={() => handleMenuClick('options')}
        >
          <u>O</u>ptions
        </button>
        {activeMenu === 'options' && (
          <div className="w95-menu-dropdown w95-box-raised">
            <div className="w95-menu-drop-row" onClick={handleSoundToggle}>
              <span>{soundOn ? '✓' : ' '} <u>S</u>ound Effects</span>
            </div>
            <div className="w95-menu-drop-row" onClick={() => { playClickSound(); setActiveMenu(null); alert('Auto-refresh 56k dial-up timer set to 60s.'); }}>
              <span>✓ <u>A</u>uto-refresh (Dialup)</span>
            </div>
          </div>
        )}
      </div>

      {/* Help */}
      <div style={{ position: 'relative' }}>
        <button 
          className={`w95-menu-item ${activeMenu === 'help' ? 'active' : ''}`}
          onClick={() => handleMenuClick('help')}
        >
          <u>H</u>elp
        </button>
        {activeMenu === 'help' && (
          <div className="w95-menu-dropdown w95-box-raised">
            <div className="w95-menu-drop-row" onClick={() => { playClickSound(); setActiveMenu(null); alert('Instagram.exe - Windows 95 Edition\nDeveloped for high performance 386/486/Pentium PCs.\nScroll with the classic scrollbar or click any picture to inspect details.'); }}>
              <span><u>H</u>elp Topics</span>
              <span style={{ color: '#888' }}>F1</span>
            </div>
            <div className="w95-menu-drop-row" onClick={() => { playClickSound(); onOpenEasterEgg?.('codes'); setActiveMenu(null); }}>
              <span>⭐ <u>E</u>aster Eggs &amp; Inspirations...</span>
            </div>
            <div className="w95-menu-drop-sep" />
            <div className="w95-menu-drop-row" onClick={() => { playClickSound(); onOpenAbout(); setActiveMenu(null); }}>
              <span><u>A</u>bout Instagram.exe...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
