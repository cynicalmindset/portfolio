import React, { useState } from 'react';
import { 
  Mail, 
  FileText, 
  Check, 
  Copy, 
  Coffee, 
  ArrowUpRight 
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './StoryIcons';
import { profile } from '../../data';
import { playPaperClick } from '../storyAudio';
import confetti from 'canvas-confetti';

interface ChapterEpilogueProps {
  onSwitchVersion: () => void;
}

export const ChapterEpilogue: React.FC<ChapterEpilogueProps> = ({ onSwitchVersion }) => {
  const [copied, setCopied] = useState(false);
  const [chaiCount, setChaiCount] = useState(1);

  const handleCopyEmail = () => {
    playPaperClick();
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const handleChaiClick = (e: React.MouseEvent) => {
    playPaperClick();
    setChaiCount((prev) => prev + 1);

    // Subtle tea-leaf confetti burst
    confetti({
      particleCount: 15,
      spread: 45,
      origin: {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      },
      colors: ['#d97706', '#92400e', '#fef3c7', '#78350f'],
    });
  };

  return (
    <section id="chapter-epilogue" className="story-chapter-section story-epilogue-section">
      <div className="story-chapter-container">
        {/* Chapter Meta */}
        <div className="story-chapter-meta">
          <span className="story-chapter-num">CHAPTER 07</span>
          <span className="story-chapter-divider">—</span>
          <span className="story-chapter-theme">THE MANIFESTO</span>
        </div>

        {/* Chapter Headline */}
        <h2 className="story-chapter-title">
          This is what building looks like to me.
        </h2>

        {/* Narrative Prose */}
        <div className="story-chapter-prose">
          <p>
            Not a perfectly planned journey. Not a straight line from learning a language to mastering an entire field.
          </p>

          <p>
            It's a collection of ideas, experiments, mistakes, late-night debugging sessions, and little moments when something finally makes sense.
          </p>

          <p>
            Some projects become products. Some remain experiments. Some teach lessons that only become obvious much later. <em>All of them are part of the process.</em>
          </p>

          <p>
            I'm a computer science student who enjoys understanding how technology works, designing useful experiences, and building things that challenge what I know. I don't have every answer, and I don't need to.
          </p>

          <p>
            There's always another system to understand, another problem worth solving, and another idea waiting to be tested.
          </p>
        </div>

        {/* The Signature Punchline Card */}
        <div className="story-punchline-card">
          <div className="punchline-tea-interaction" onClick={handleChaiClick} title="Click to brew more chai!">
            <div className="tea-cup-icon">
              <Coffee size={24} />
              <span className="tea-steam-anim">~</span>
            </div>
            <span className="tea-count-badge">Chai brewed: {chaiCount} ☕</span>
          </div>

          <h3 className="punchline-bold-text">
            I'm Yash. I like chai, clean interfaces, messy terminals, and the process of turning curiosity into code.
          </h3>

          <div className="punchline-closing-note">
            <p className="closing-italic">
              "I see something interesting, wonder how it works, and eventually try to build it myself."
            </p>
            <p className="closing-end">
              And that's a pretty good place to start.
            </p>
          </div>

          {/* Authentic signature */}
          <div className="story-signature-box">
            <span className="signature-font">Yash Gupta</span>
            <span className="signature-date">2026 • Jharkhand ↔ Odisha, IN</span>
          </div>
        </div>

        {/* Connect & Collab Hub */}
        <div className="story-connect-hub">
          <div className="connect-header">
            <h4 className="connect-title">Let's build something curious together.</h4>
            <p className="connect-subtitle">
              Currently open to Software Engineering Internships, AI / Distributed Systems collaborations, and product conversations.
            </p>
          </div>

          {/* Email Copy Box */}
          <div className="story-email-box">
            <span className="email-label">PRIMARY INBOX:</span>
            <span className="email-address">{profile.email}</span>
            <button className="email-copy-btn" onClick={handleCopyEmail}>
              {copied ? <Check size={14} className="copied-icon" /> : <Copy size={14} />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Email'}</span>
            </button>
            <a href={`mailto:${profile.email}`} className="email-open-btn" onClick={playPaperClick}>
              <Mail size={14} />
              <span>Send Email</span>
            </a>
          </div>

          {/* Social Links Row */}
          <div className="story-social-links">
            <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="social-pill" onClick={playPaperClick}>
              <GithubIcon size={14} />
              <span>GitHub</span>
              <ArrowUpRight size={12} />
            </a>

            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="social-pill" onClick={playPaperClick}>
              <LinkedinIcon size={14} />
              <span>LinkedIn</span>
              <ArrowUpRight size={12} />
            </a>

            <a href={profile.twitterUrl} target="_blank" rel="noreferrer" className="social-pill" onClick={playPaperClick}>
              <TwitterIcon size={14} />
              <span>Twitter / X</span>
              <ArrowUpRight size={12} />
            </a>

            <a href={profile.driveResumeUrl} target="_blank" rel="noreferrer" className="social-pill resume-pill" onClick={playPaperClick}>
              <FileText size={14} />
              <span>Resume PDF</span>
              <ArrowUpRight size={12} />
            </a>
          </div>

          {/* Switch to nostalgic v3 Windows 95 button */}
          <div className="story-v3-retro-invite">
            <p>Prefer nostalgic retro computing?</p>
            <button className="retro-switch-btn" onClick={onSwitchVersion}>
              <span>Launch v3: Windows 95 Instagram.exe</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>

        {/* Footer */}
        <footer className="story-footer">
          <p>© 2026 Yash Gupta. Designed with curiosity, craft, and clean typography.</p>
        </footer>
      </div>
    </section>
  );
};
