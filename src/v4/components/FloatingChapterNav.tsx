import React, { useState } from 'react';
import { BookOpen, ChevronUp, ChevronDown } from 'lucide-react';
import { playPaperClick } from '../storyAudio';

interface FloatingChapterNavProps {
  currentChapterId: string;
}

const CHAPTERS = [
  { id: 'hero', label: 'Prologue: Many Years Ago', short: 'Prologue' },
  { id: 'chapter-curiosity', label: '01: The Descent', short: '01. Curiosity' },
  { id: 'chapter-projects', label: '02: The Specimens', short: '02. Projects' },
  { id: 'chapter-kairos', label: '03: System Spotlight', short: '03. Kairos' },
  { id: 'chapter-systems', label: '04: The Dual Lens', short: '04. Systems' },
  { id: 'chapter-opensource', label: '05: The Commons', short: '05. Open Source' },
  { id: 'chapter-epilogue', label: '07: The Manifesto', short: '07. Manifesto' },
];

export const FloatingChapterNav: React.FC<FloatingChapterNavProps> = ({ currentChapterId }) => {
  const [isOpen, setIsOpen] = useState(false);

  const activeChapter = CHAPTERS.find((c) => c.id === currentChapterId) || CHAPTERS[0];

  const scrollTo = (id: string) => {
    playPaperClick();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <div className="story-floating-nav">
      {isOpen && (
        <div className="floating-nav-popover">
          <div className="nav-popover-header">
            <span>TABLE OF CHAPTERS</span>
          </div>
          <div className="nav-popover-list">
            {CHAPTERS.map((chap) => {
              const isCurrent = chap.id === currentChapterId;
              return (
                <button
                  key={chap.id}
                  className={`nav-popover-item ${isCurrent ? 'active' : ''}`}
                  onClick={() => scrollTo(chap.id)}
                >
                  <span className="item-dot" />
                  <span className="item-label">{chap.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <button
        className="floating-nav-pill"
        onClick={() => {
          playPaperClick();
          setIsOpen((prev) => !prev);
        }}
        title="View Table of Contents"
      >
        <BookOpen size={14} className="nav-pill-icon" />
        <span className="nav-pill-text">{activeChapter.short}</span>
        {isOpen ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
      </button>
    </div>
  );
};
