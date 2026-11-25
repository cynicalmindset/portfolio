import React, { useState } from 'react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './StoryIcons';
import { ArrowUpRight, Copy, Check, Coffee } from 'lucide-react';
import { playPaperClick } from '../storyAudio';
import confetti from 'canvas-confetti';

interface CleanFooterProps {
  // Optional callbacks or custom props
}

export const CleanFooter: React.FC<CleanFooterProps> = () => {
  const [copied, setCopied] = useState(false);
  const [chaiCount, setChaiCount] = useState(1);

  const handleCopyEmail = () => {
    playPaperClick();
    navigator.clipboard.writeText('yashguptaadfg@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChaiClick = (e: React.MouseEvent) => {
    playPaperClick();
    setChaiCount((prev) => prev + 1);
    confetti({
      particleCount: 20,
      spread: 50,
      origin: {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      },
      colors: ['#fde047', '#f59e0b', '#d97706', '#ffffff'],
    });
  };

  return (
    <footer className="clean-story-footer">
      <div className="clean-footer-container">
        
        {/* The Exact Card from User Screenshot */}
        <div className="clean-footer-card">
          <p className="clean-footer-statement">
            I'm Yash. I like <span className="footer-yellow-badge">chai,</span>
            <br />
            <span className="footer-yellow-badge">clean interfaces,</span>
            <br />
            <span className="footer-yellow-badge">messy terminals,</span> and the
            <br />
            process of turning curiosity
            <br />
            into code.
          </p>

          {/* Interactive Chai Brew Pill */}
          <div className="footer-chai-action-wrap">
            <button 
              className="footer-chai-button" 
              onClick={handleChaiClick}
              title="Click to brew more chai!"
            >
              <Coffee size={16} />
              <span>Chai Brewed: {chaiCount} ☕</span>
            </button>
          </div>
        </div>

        {/* Minimal Connect Area */}
        <div className="clean-footer-connect">
          <div className="footer-email-pill">
            <span className="email-address">yashguptaadfg@gmail.com</span>
            <button 
              className="footer-copy-btn" 
              onClick={handleCopyEmail}
              title="Copy email to clipboard"
            >
              {copied ? <Check size={13} className="text-emerald" /> : <Copy size={13} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className="footer-social-row">
            <a 
              href="https://github.com/cynicalmindset" 
              target="_blank" 
              rel="noreferrer" 
              className="footer-social-link"
            >
              <GithubIcon size={14} />
              <span>GitHub</span>
            </a>
            <a 
              href="https://www.linkedin.com/in/yash-g-3322b9253/" 
              target="_blank" 
              rel="noreferrer" 
              className="footer-social-link"
            >
              <LinkedinIcon size={14} />
              <span>LinkedIn</span>
            </a>
            <a 
              href="https://x.com/allabouttyash" 
              target="_blank" 
              rel="noreferrer" 
              className="footer-social-link"
            >
              <TwitterIcon size={14} />
              <span>Twitter / X</span>
            </a>
            <a 
              href="https://drive.google.com/file/d/1DP1VtybxaM8aiv6xY8i46d7IMbTGUc6J/view?usp=drive_link" 
              target="_blank" 
              rel="noreferrer" 
              className="footer-social-link resume-link"
            >
              <span>Resume PDF</span>
              <ArrowUpRight size={13} />
            </a>
          </div>

          <p className="clean-footer-colophon">
            Designed with curiosity © 2026 Yash Gupta
          </p>
        </div>

      </div>
    </footer>
  );
};
