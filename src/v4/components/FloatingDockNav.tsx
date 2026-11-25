import React, { useState } from 'react';
import { playPaperClick } from '../storyAudio';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode, SiCodeforces, SiX } from 'react-icons/si';
import { Mail, FileText, Volume2, VolumeX, Compass, Share2 } from 'lucide-react';
import { ShareSheet } from './ShareSheet';

interface FloatingDockNavProps {
  soundMuted: boolean;
  onToggleSound: () => void;
  onNavigate: (sectionId: string) => void;
  visible?: boolean;
}

interface DockItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  href?: string;
  onClick?: () => void;
  external?: boolean;
  active?: boolean;
}

export const FloatingDockNav: React.FC<FloatingDockNavProps> = ({
  soundMuted,
  onToggleSound,
  onNavigate,
  visible = true,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const chapters = [
    { id: 'hero', label: 'Origin' },
    { id: 'college', label: 'College' },
    { id: 'building', label: 'Learning to Building' },
    { id: 'projects', label: 'The Work & Projects' },
    { id: 'bookshelf', label: 'The Bookshelf' },
    { id: 'rabbit-holes', label: 'Rabbit Holes' },
    { id: 'serious', label: 'The Serious Bit' },
    { id: 'footer', label: 'Who Am I?' },
  ];

  const handleSelectChapter = (id: string) => {
    playPaperClick();
    setMenuOpen(false);
    onNavigate(id);
  };

  const socialItems: (DockItem & { shortcut?: string })[] = [
    {
      id: 'github',
      label: 'GitHub',
      shortcut: 'GH',
      icon: <FaGithub size={16} />,
      href: 'https://github.com/cynicalmindset',
      external: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      shortcut: 'IN',
      icon: <FaLinkedin size={16} />,
      href: 'https://www.linkedin.com/in/yash-g-3322b9253/',
      external: true,
    },
    {
      id: 'twitter',
      label: 'X',
      shortcut: 'TW',
      icon: <SiX size={14} />,
      href: 'https://x.com/allabouttyash',
      external: true,
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      shortcut: 'LC',
      icon: <SiLeetcode size={15} />,
      href: 'https://leetcode.com/u/https_yash/',
      external: true,
    },
    {
      id: 'codeforces',
      label: 'Codeforces',
      shortcut: 'CF',
      icon: <SiCodeforces size={15} />,
      href: 'https://codeforces.com/profile/ihatecodingbtw',
      external: true,
    },
    {
      id: 'email',
      label: 'Email',
      shortcut: 'MAIL',
      icon: <Mail size={15} />,
      href: 'mailto:yashguptaadfg@gmail.com',
      external: true,
    },
    {
      id: 'resume',
      label: 'Resume',
      shortcut: 'PDF',
      icon: <FileText size={15} />,
      href: 'https://drive.google.com/file/d/1DP1VtybxaM8aiv6xY8i46d7IMbTGUc6J/view?usp=drive_link',
      external: true,
    },
  ];

  return (
    <div className={`dock-nav-fixed-container ${visible ? 'nav-visible' : 'nav-hidden'}`}>
      <nav className="dock-toolbar-pill" aria-label="Quick Actions & Socials">
        
        {/* Story Navigator */}
        <div className="dock-item-wrapper">
          <button
            className={`dock-icon-btn ${menuOpen ? 'active' : ''}`}
            onClick={() => {
              playPaperClick();
              setMenuOpen(!menuOpen);
            }}
            onMouseEnter={() => setHoveredId('chapters')}
            onMouseLeave={() => setHoveredId(null)}
            aria-label="Story Chapters"
          >
            <Compass size={17} />
          </button>
          {hoveredId === 'chapters' && (
            <div className="dock-tooltip">
              <span>CHAPTERS (C)</span>
            </div>
          )}
        </div>

        {/* Section Divider */}
        <div className="dock-divider" />

        {/* Social Links Group */}
        {socialItems.map((item) => (
          <div key={item.id} className="dock-item-wrapper">
            <a
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="dock-icon-btn"
              onClick={() => playPaperClick()}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              aria-label={item.label}
            >
              {item.icon}
            </a>
            {hoveredId === item.id && (
              <div className="dock-tooltip">
                <span>{item.label.toUpperCase()}{item.shortcut ? ` (${item.shortcut})` : ''}</span>
              </div>
            )}
          </div>
        ))}

        {/* Section Divider */}
        <div className="dock-divider" />

        {/* Share Sheet Action */}
        <div className="dock-item-wrapper">
          <button
            className="dock-icon-btn"
            onClick={() => {
              playPaperClick();
              setShareOpen(true);
            }}
            onMouseEnter={() => setHoveredId('share')}
            onMouseLeave={() => setHoveredId(null)}
            aria-label="Share Story"
          >
            <Share2 size={16} />
          </button>
          {hoveredId === 'share' && (
            <div className="dock-tooltip">
              <span>SHARE (S)</span>
            </div>
          )}
        </div>

        {/* Sound Toggle */}
        <div className="dock-item-wrapper">
          <button
            className="dock-icon-btn"
            onClick={() => {
              playPaperClick();
              onToggleSound();
            }}
            onMouseEnter={() => setHoveredId('sound')}
            onMouseLeave={() => setHoveredId(null)}
            aria-label={soundMuted ? 'Unmute Audio' : 'Mute Audio'}
          >
            {soundMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          {hoveredId === 'sound' && (
            <div className="dock-tooltip">
              <span>SOUND ({soundMuted ? 'OFF' : 'ON'})</span>
            </div>
          )}
        </div>


      </nav>

      {/* Chapters Dropdown when Compass icon is clicked */}
      {menuOpen && (
        <div className="dock-chapters-dropdown">
          <div className="dropdown-header">
            <span className="dropdown-title">STORY CHAPTERS</span>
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

      {/* Controlled ShareSheet Dialog when Share button in dock is triggered */}
      {shareOpen && (
        <ShareSheet
          initialOpen={true}
          onShare={() => setShareOpen(false)}
        />
      )}
    </div>
  );
};

export default FloatingDockNav;
