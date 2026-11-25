import React from 'react';

// Skeuomorphic Classic Camera App Icon (like Screenshot 1)
export const RetroCameraIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`skeuo-icon-card camera-card ${className}`} title="Classic Camera Icon">
    <div className="camera-body">
      <div className="camera-stripe" />
      <div className="camera-lens">
        <div className="lens-glass">
          <div className="lens-reflection" />
        </div>
      </div>
      <div className="camera-viewfinder" />
      <div className="camera-flash" />
    </div>
  </div>
);

// Skeuomorphic CRT TV Icon (like Screenshot 1)
export const RetroTvIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`skeuo-icon-card tv-card ${className}`} title="Classic Display">
    <div className="tv-frame">
      <div className="tv-screen">
        <div className="tv-scanlines" />
        <span className="tv-noise">CRT</span>
      </div>
      <div className="tv-knobs">
        <span className="knob" />
        <span className="knob" />
        <div className="speaker-grill" />
      </div>
    </div>
  </div>
);

// Silicon CPU System Chip (representing Systems & C++)
export const SiliconChipIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`skeuo-icon-card chip-card ${className}`} title="Silicon System Architecture">
    <div className="chip-body">
      <div className="chip-core">
        <span className="chip-label">x86_64</span>
        <span className="chip-sub">SYSTEMS</span>
      </div>
      <div className="chip-circuits" />
    </div>
  </div>
);

// Windows Classic Subscription Popup (from Screenshot 2)
export const SubscriptionDialogBox: React.FC<{ onClose?: () => void }> = ({ onClose }) => (
  <div className="retro-dialog-box floating-dialog" role="dialog" aria-label="Subscription Dialog">
    <div className="dialog-title-bar">
      <span className="dialog-title-text">Your subscription</span>
      <button className="dialog-close-btn" onClick={onClose} aria-label="Close dialog">✕</button>
    </div>
    <div className="dialog-body">
      <h5 className="dialog-headline">Can you please confirm that you wouldn't like to cancel to unsubscribe?</h5>
      <p className="dialog-sub">
        Want to stop receiving messages like this? Yeah ok well, good luck with that. We won't be of any help.
      </p>
      <div className="dialog-btn-row">
        <button className="dialog-btn primary">Don't Cancel</button>
        <button className="dialog-btn secondary">Unsubscribe</button>
      </div>
    </div>
  </div>
);

// Dark Pattern "Ready 2 Go Pro?" Card (from Screenshot 2)
export const DarkPatternModal: React.FC<{ onClose?: () => void }> = ({ onClose }) => (
  <div className="dark-pattern-card floating-dialog" role="dialog" aria-label="Upgrade Promotion">
    <button className="card-dismiss" onClick={onClose} aria-label="Dismiss">✕</button>
    <div className="ready-badge">
      <span className="ready-text">Ready</span>
      <span className="pro-text">2 Go Pro?</span>
    </div>
    <p className="dark-pattern-sub">
      Unlock Premium features because you can't use this app otherwise.
    </p>
    <div className="upgrade-btn-wrapper">
      <button className="upgrade-now-btn">Upgrade Now</button>
      <span className="urgency-tag">Only 1 left</span>
    </div>
    <span className="try-me-link">Try me</span>
  </div>
);

// "Earn Worthless Points" Banner (from Screenshot 2)
export const PointsBanner: React.FC<{ onClose?: () => void }> = ({ onClose }) => (
  <div className="points-banner-card floating-dialog" role="banner">
    <button className="banner-dismiss" onClick={onClose} aria-label="Dismiss">✕</button>
    <div className="points-content">
      <h6 className="points-title">Earn Worthless Points, Truly.</h6>
      <p className="points-desc">Pay way more per point when you set up Recurring Buy. T&Cs apply, we think.</p>
    </div>
    <div className="gold-coin-art">
      <div className="coin-disc">¢</div>
    </div>
  </div>
);
