import React from 'react';

// Authentic pixelated & retro SVG icons for Windows 95 Instagram.exe

export function InstagramAppIcon({ className = "w95-app-icon", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="igGrad" cx="30%" cy="100%" r="120%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="10%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="70%" stopColor="#d6249f" />
          <stop offset="100%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="16" height="16" rx="3.5" fill="url(#igGrad)" />
      <rect x="2" y="2" width="12" height="12" rx="3" stroke="#ffffff" strokeWidth="1.2" fill="none" />
      <circle cx="8" cy="8" r="2.8" stroke="#ffffff" strokeWidth="1.2" fill="none" />
      <circle cx="11.5" cy="4.5" r="0.8" fill="#ffffff" />
    </svg>
  );
}

export function GridTabIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: 'pixelated' }}>
      <rect x="2" y="2" width="3" height="3" fill="#000" />
      <rect x="7.5" y="2" width="3" height="3" fill="#000" />
      <rect x="13" y="2" width="3" height="3" fill="#000" />
      <rect x="2" y="7.5" width="3" height="3" fill="#000" />
      <rect x="7.5" y="7.5" width="3" height="3" fill="#000" />
      <rect x="13" y="7.5" width="3" height="3" fill="#000" />
      <rect x="2" y="13" width="3" height="3" fill="#000" />
      <rect x="7.5" y="13" width="3" height="3" fill="#000" />
      <rect x="13" y="13" width="3" height="3" fill="#000" />
    </svg>
  );
}

export function RetroCraftTabIcon({ className = "retro-tab-icon" }: { className?: string }) {
  return (
    <svg 
      className={className} 
      width="18" 
      height="18" 
      viewBox="0 0 18 18" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      style={{ imageRendering: 'pixelated' }}
    >
      {/* Authentic Pixelated Crafting & Maker Tools (Crossed Hammer & Spanner) */}
      {/* 1. Hammer (Angled top-left to bottom-right) */}
      <rect x="2" y="4" width="4" height="2.5" fill="#000000" />
      <rect x="1" y="3" width="2" height="2.5" fill="#000000" />
      <rect x="3" y="2" width="2.5" height="4" fill="#000000" />
      <path d="M4.5 5.5L14.5 15.5" stroke="#000000" strokeWidth="2" strokeLinecap="square" />
      
      {/* 2. Crafting Wrench (Angled top-right to bottom-left) */}
      <path d="M12 2H16V6H14V4H12V2Z" fill="#000000" />
      <rect x="15" y="2" width="1.5" height="4" fill="#000000" />
      <rect x="12" y="1.5" width="4" height="1.5" fill="#000000" />
      <rect x="10.5" y="3.5" width="2" height="2" fill="#000000" />
      <path d="M12.5 5.5L2.5 15.5" stroke="#000000" strokeWidth="2" strokeLinecap="square" />
      
      {/* Tool Grips / Base */}
      <rect x="13.5" y="13.5" width="2.5" height="2.5" fill="#000000" />
      <rect x="1.5" y="13.5" width="2.5" height="2.5" fill="#000000" />
    </svg>
  );
}

export const ListTabIcon = RetroCraftTabIcon;

export function PinTabIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9 2C6.2 2 4 4.2 4 7C4 11 9 16 9 16C9 16 14 11 14 7C14 4.2 11.8 2 9 2ZM9 9C7.9 9 7 8.1 7 7C7 5.9 7.9 5 9 5C10.1 5 11 5.9 11 7C11 8.1 10.1 9 9 9Z" fill="#000" />
    </svg>
  );
}

export function TaggedTabIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="14" height="14" rx="2" stroke="#000" strokeWidth="1.5" fill="none" />
      <circle cx="9" cy="6" r="2" fill="#000" />
      <path d="M5 13C5 10.5 7 9.5 9 9.5C11 9.5 13 10.5 13 13" stroke="#000" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function RetroGithubTabIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: 'pixelated' }}>
      <path fillRule="evenodd" clipRule="evenodd" d="M9 1.5C4.86 1.5 1.5 4.86 1.5 9C1.5 12.32 3.65 15.13 6.63 16.12C7 16.2 7.15 15.96 7.15 15.77C7.15 15.6 7.14 15.02 7.14 14.39C5.29 14.79 4.75 13.9 4.6 13.48C4.52 13.27 4.15 12.6 3.83 12.42C3.56 12.27 3.18 11.92 3.82 11.91C4.42 11.9 4.85 12.46 4.99 12.69C5.68 13.85 6.78 13.53 7.22 13.33C7.29 12.83 7.49 12.49 7.71 12.29C5.97 12.09 4.15 11.42 4.15 8.42C4.15 7.57 4.45 6.87 4.95 6.32C4.87 6.12 4.6 5.32 5.03 4.25C5.03 4.25 5.68 4.04 7.15 5.04C7.77 4.87 8.43 4.78 9.09 4.78C9.75 4.78 10.41 4.87 11.03 5.04C12.5 4.03 13.15 4.25 13.15 4.25C13.58 5.32 13.31 6.12 13.23 6.32C13.73 6.87 14.03 7.56 14.03 8.42C14.03 11.43 12.2 12.09 10.46 12.29C10.74 12.53 10.99 13 10.99 13.73C10.99 14.79 10.98 15.64 10.98 15.77C10.98 15.96 11.13 16.21 11.5 16.12C14.48 15.13 16.63 12.31 16.63 9C16.63 4.86 13.27 1.5 9 1.5Z" fill="#000000" />
    </svg>
  );
}

export function RetroHomeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: 'pixelated' }}>
      <path d="M10 2L2 9H5V17H9V12H11V17H15V9H18L10 2Z" fill="#000" />
    </svg>
  );
}

export function RetroSearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="8" cy="8" r="5" stroke="#000" strokeWidth="2" fill="none" />
      <line x1="12" y1="12" x2="17" y2="17" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function RetroResumeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: 'pixelated' }}>
      {/* Paper page with folded corner */}
      <path d="M4 2H12L16 6V18H4V2Z" fill="#ffffff" stroke="#000000" strokeWidth="1.2" />
      <path d="M12 2V6H16" fill="#c0c0c0" stroke="#000000" strokeWidth="1" />
      {/* Red PDF banner */}
      <rect x="5" y="8" width="10" height="4" fill="#b91c1c" />
      <text x="5.5" y="11.2" fill="#ffffff" fontSize="3.3" fontWeight="bold" fontFamily="monospace">PDF</text>
      {/* Document text lines */}
      <line x1="6" y1="14" x2="14" y2="14" stroke="#000000" strokeWidth="1" />
      <line x1="6" y1="16" x2="11" y2="16" stroke="#000000" strokeWidth="1" />
    </svg>
  );
}

export function RetroPdfIcon() {
  return <RetroResumeIcon />;
}

export function RetroCameraIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 4L5.5 6H3C2.45 6 2 6.45 2 7V16C2 16.55 2.45 17 3 17H17C17.55 17 18 16.55 18 16V7C18 6.45 17.55 6 17 6H14.5L13 4H7Z" fill="#000" />
      <circle cx="10" cy="11.5" r="3.5" fill="#fff" />
      <circle cx="10" cy="11.5" r="2" fill="#000" />
      <circle cx="15" cy="8.5" r="0.8" fill="#fff" />
    </svg>
  );
}

export function RetroHeartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 16.5L8.7 15.3C4.1 11.1 1 8.3 1 4.9C1 2.2 3.1 0.1 5.8 0.1C7.3 0.1 8.8 0.8 10 2C11.2 0.8 12.7 0.1 14.2 0.1C16.9 0.1 19 2.2 19 4.9C19 8.3 15.9 11.1 11.3 15.3L10 16.5Z" fill="#000" />
    </svg>
  );
}

export function RetroProfileIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="10" cy="6" r="3.5" fill="#000" />
      <path d="M3.5 17C3.5 13 6.5 11.5 10 11.5C13.5 11.5 16.5 13 16.5 17" fill="#000" />
    </svg>
  );
}

export function WindowsFlagIcon() {
  return (
    <svg className="retro-start-flag" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1 2.5L7 1.5V7.5H1V2.5Z" fill="#F25022" />
      <path d="M8.5 1.2L15 0.5V7.5H8.5V1.2Z" fill="#7FBA00" />
      <path d="M1 8.5H7V14.5L1 13.5V8.5Z" fill="#00A4EF" />
      <path d="M8.5 8.5H15V15.5L8.5 14.8V8.5Z" fill="#FFB900" />
    </svg>
  );
}

export function RetroDesktopComputerIcon() {
  return (
    <svg className="retro-icon-img" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="3" width="28" height="20" rx="1" fill="#c0c0c0" stroke="#000" strokeWidth="1.5" />
      <rect x="5" y="6" width="22" height="14" fill="#008080" stroke="#808080" />
      <path d="M12 23H20V26H12V23Z" fill="#808080" stroke="#000" />
      <path d="M7 26H25V29H7V26Z" fill="#c0c0c0" stroke="#000" strokeWidth="1.5" />
    </svg>
  );
}

export function RetroNetworkIcon() {
  return (
    <svg className="retro-icon-img" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="4" width="14" height="11" fill="#c0c0c0" stroke="#000" strokeWidth="1.5" />
      <rect x="5" y="6" width="10" height="7" fill="#000080" />
      <rect x="15" y="15" width="14" height="11" fill="#c0c0c0" stroke="#000" strokeWidth="1.5" />
      <rect x="17" y="17" width="10" height="7" fill="#000080" />
      <path d="M10 15V22H15" stroke="#000" strokeWidth="2" />
    </svg>
  );
}

export function RetroRecycleBinIcon() {
  return (
    <svg className="retro-icon-img" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 9L9 28H23L25 9H7Z" fill="#c0c0c0" stroke="#000" strokeWidth="1.5" />
      <line x1="5" y1="9" x2="27" y2="9" stroke="#000" strokeWidth="2" />
      <path d="M12 9V6H20V9" stroke="#000" strokeWidth="1.5" fill="#c0c0c0" />
      <line x1="12" y1="13" x2="13" y2="24" stroke="#008080" strokeWidth="1.5" />
      <line x1="16" y1="13" x2="16" y2="24" stroke="#008080" strokeWidth="1.5" />
      <line x1="20" y1="13" x2="19" y2="24" stroke="#008080" strokeWidth="1.5" />
    </svg>
  );
}

export function RetroFolderIcon() {
  return (
    <svg className="retro-icon-img" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 7C2 5.9 2.9 5 4 5H12L15 9H28C29.1 9 30 9.9 30 11V25C30 26.1 29.1 27 28 27H4C2.9 27 2 26.1 2 25V7Z" fill="#fcd34d" stroke="#b45309" strokeWidth="1.5" />
    </svg>
  );
}

export function RetroSpeakerIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 5H5L8 2V12L5 9H2V5Z" fill="#000" />
      <path d="M10 4C11 5.5 11 8.5 10 10" stroke="#000" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M12 2C13.5 4.5 13.5 9.5 12 12" stroke="#000" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function PixelMousePointer() {
  return (
    <svg className="retro-pixel-pointer-accent" viewBox="0 0 12 19" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 0V16L3.5 12.5L6.5 18.5L8.5 17.5L5.5 11.5H10.5L0 0Z" fill="#ffffff" stroke="#000000" strokeWidth="1" />
    </svg>
  );
}

// ==========================================
// OPEN SOURCE ORG BRAND & COMMUNITY SVG ICONS
// ==========================================

export function VerilatorIcon({ size = 22, style }: { size?: number; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={style}>
      {/* IC Silicon Chip & Pins */}
      {/* Top Pins */}
      <line x1="7" y1="2" x2="7" y2="5" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="10" y1="2" x2="10" y2="5" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="14" y1="2" x2="14" y2="5" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="17" y1="2" x2="17" y2="5" stroke="#94a3b8" strokeWidth="1.3" />
      {/* Bottom Pins */}
      <line x1="7" y1="19" x2="7" y2="22" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="10" y1="19" x2="10" y2="22" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="14" y1="19" x2="14" y2="22" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="17" y1="19" x2="17" y2="22" stroke="#94a3b8" strokeWidth="1.3" />
      {/* Left Pins */}
      <line x1="2" y1="7" x2="5" y2="7" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="2" y1="10" x2="5" y2="10" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="2" y1="14" x2="5" y2="14" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="2" y1="17" x2="5" y2="17" stroke="#94a3b8" strokeWidth="1.3" />
      {/* Right Pins */}
      <line x1="19" y1="7" x2="22" y2="7" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="19" y1="10" x2="22" y2="10" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="19" y1="14" x2="22" y2="14" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="19" y1="17" x2="22" y2="17" stroke="#94a3b8" strokeWidth="1.3" />
      {/* Chip Body */}
      <rect x="4.5" y="4.5" width="15" height="15" rx="2" fill="#0284c7" stroke="#38bdf8" strokeWidth="1.2" />
      {/* Chip Corner Notch */}
      <circle cx="7" cy="7" r="0.9" fill="#0369a1" stroke="#38bdf8" strokeWidth="0.5" />
      {/* Stylized 'V' Logic Circuit Die */}
      <path d="M8 8.5L12 16L16 8.5" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="11.5" r="1.2" fill="#38bdf8" />
    </svg>
  );
}

export function CircuitVerseIcon({ size = 22, style }: { size?: number; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={style}>
      {/* Digital Logic Gate (OR / AND Gate Schematic) */}
      {/* Input Wires */}
      <path d="M2 7.5H7.5" stroke="#fb923c" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M2 16.5H7.5" stroke="#fb923c" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="2.5" cy="7.5" r="1.5" fill="#ea580c" />
      <circle cx="2.5" cy="16.5" r="1.5" fill="#ea580c" />
      {/* Gate Body */}
      <path 
        d="M6.5 4.5H11C15 4.5 18 7.5 18 12C18 16.5 15 19.5 11 19.5H6.5C8 16 8 8 6.5 4.5Z" 
        fill="#ea580c" 
        stroke="#fed7aa" 
        strokeWidth="1.2" 
      />
      {/* Output Wire & Glowing Node */}
      <path d="M18 12H22" stroke="#fdba74" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="21.5" cy="12" r="1.6" fill="#fef08a" stroke="#ea580c" strokeWidth="0.8" />
      {/* Inner Logic Circuit Curve */}
      <path d="M10 8.5C11.5 9.8 12.5 10.8 12.5 12C12.5 13.2 11.5 14.2 10 15.5" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function BeekeeperIcon({ size = 22, style }: { size?: number; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={style}>
      {/* Antennae */}
      <path d="M10 4.5L8.5 2M14 4.5L15.5 2" stroke="#f59e0b" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="8" cy="1.8" r="1" fill="#f59e0b" />
      <circle cx="16" cy="1.8" r="1" fill="#f59e0b" />
      {/* Wings */}
      <ellipse cx="6" cy="9.5" rx="3.5" ry="2.2" transform="rotate(-30 6 9.5)" fill="#bfdbfe" opacity="0.85" stroke="#60a5fa" strokeWidth="0.6" />
      <ellipse cx="18" cy="9.5" rx="3.5" ry="2.2" transform="rotate(30 18 9.5)" fill="#bfdbfe" opacity="0.85" stroke="#60a5fa" strokeWidth="0.6" />
      {/* Honey Bee & Database Body */}
      <rect x="7" y="4.5" width="10" height="15" rx="5" fill="#f59e0b" stroke="#d97706" strokeWidth="1" />
      {/* Database Stripes */}
      <rect x="7" y="8" width="10" height="2.2" fill="#1e293b" />
      <rect x="7" y="12.5" width="10" height="2.2" fill="#1e293b" />
      {/* Eyes */}
      <circle cx="9.5" cy="6.5" r="1" fill="#0f172a" />
      <circle cx="14.5" cy="6.5" r="1" fill="#0f172a" />
      {/* Stinger */}
      <polygon points="12,22 10.5,19.5 13.5,19.5" fill="#1e293b" />
    </svg>
  );
}

export function GodotIcon({ size = 22, style }: { size?: number; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={style}>
      {/* Godot Robot Head Top Antennae & Crown */}
      <path d="M8 5L7 3M16 5L17 3M12 4.5V2" stroke="#478cbf" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="7" cy="2.5" r="0.9" fill="#ffffff" />
      <circle cx="17" cy="2.5" r="0.9" fill="#ffffff" />
      <circle cx="12" cy="1.6" r="0.9" fill="#ffffff" />
      {/* Cog Gears Ears */}
      <rect x="2" y="9.5" width="2" height="4" rx="0.5" fill="#478cbf" />
      <rect x="20" y="9.5" width="2" height="4" rx="0.5" fill="#478cbf" />
      {/* Blue Robot Head */}
      <rect x="3.5" y="5" width="17" height="14" rx="3.5" fill="#478cbf" stroke="#ffffff" strokeWidth="1" />
      {/* Wide Robot Eyes */}
      <circle cx="8" cy="10.5" r="2.4" fill="#ffffff" />
      <circle cx="8" cy="10.5" r="1.2" fill="#0f172a" />
      <circle cx="16" cy="10.5" r="2.4" fill="#ffffff" />
      <circle cx="16" cy="10.5" r="1.2" fill="#0f172a" />
      {/* Mouth Bar */}
      <path d="M8 15.5H16" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
      <rect x="11.2" y="14.8" width="1.6" height="1.4" fill="#478cbf" />
    </svg>
  );
}

export function SystemDesignIcon({ size = 22, style }: { size?: number; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={style}>
      {/* Distributed Architecture: Gateway -> Nodes -> Database Cluster */}
      {/* Top Gateway Node */}
      <rect x="8" y="2.5" width="8" height="4.5" rx="1" fill="#059669" stroke="#6ee7b7" strokeWidth="1" />
      <circle cx="10" cy="4.7" r="0.7" fill="#ffffff" />
      <circle cx="12" cy="4.7" r="0.7" fill="#ffffff" />
      {/* Network Links */}
      <path d="M12 7V9.5M12 9.5H5.5V11.5M12 9.5H18.5V11.5" stroke="#34d399" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      {/* Worker Compute Instances */}
      <rect x="3" y="11.5" width="6" height="4" rx="0.8" fill="#047857" stroke="#6ee7b7" strokeWidth="0.8" />
      <rect x="15" y="11.5" width="6" height="4" rx="0.8" fill="#047857" stroke="#6ee7b7" strokeWidth="0.8" />
      {/* Bottom DB Links */}
      <path d="M6 15.5V17.5H12M18 15.5V17.5H12M12 17.5V18.5" stroke="#34d399" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      {/* Database Cylinder Stack */}
      <path d="M8.5 18C8.5 17.2 10.1 16.5 12 16.5C13.9 16.5 15.5 17.2 15.5 18V21.5C15.5 22.3 13.9 23 12 23C10.1 23 8.5 22.3 8.5 21.5V18Z" fill="#065f46" stroke="#6ee7b7" strokeWidth="0.9" />
      <ellipse cx="12" cy="18" rx="3.5" ry="1.2" fill="#10b981" />
    </svg>
  );
}

export function RocketChatIcon({ size = 22, style }: { size?: number; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={style}>
      {/* Speech bubble with tail */}
      <path 
        d="M12 3C6.8 3 2.5 6.8 2.5 11.5C2.5 14.2 4 16.6 6.3 18L5.5 21.5L9.6 19.6C10.4 19.9 11.2 20 12 20C17.2 20 21.5 16.2 21.5 11.5C21.5 6.8 17.2 3 12 3Z" 
        fill="#dc2626" 
        stroke="#fecaca" 
        strokeWidth="1.1" 
      />
      {/* 3 Circular Communication Signal Dots */}
      <circle cx="7.5" cy="11.5" r="1.6" fill="#ffffff" />
      <circle cx="12" cy="11.5" r="1.6" fill="#ffffff" />
      <circle cx="16.5" cy="11.5" r="1.6" fill="#ffffff" />
    </svg>
  );
}

export function KairosIcon({ size = 22, style }: { size?: number; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={style}>
      {/* Terminal Screen / Telemetry Window */}
      <rect x="2.5" y="3.5" width="19" height="17" rx="2" fill="#09090b" stroke="#8b5cf6" strokeWidth="1.3" />
      {/* Title Bar */}
      <rect x="2.5" y="3.5" width="19" height="4" fill="#6d28d9" />
      <circle cx="5.2" cy="5.5" r="0.9" fill="#f43f5e" />
      <circle cx="7.8" cy="5.5" r="0.9" fill="#facc15" />
      <circle cx="10.4" cy="5.5" r="0.9" fill="#22c55e" />
      {/* Terminal Prompt >_ */}
      <path d="M5 11L7.5 13L5 15" stroke="#a78bfa" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      {/* Realtime CPU Load Pulse Wave */}
      <path d="M9.5 14H11.5L13 9.5L15 17.5L17 11.5L18.5 14H20" stroke="#00f0ff" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Grid3DIcon({ size = 22, style }: { size?: number; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={style}>
      {/* Isometric 3D Cyber Voxel Cube & City Grid */}
      {/* Top Face */}
      <path d="M12 2.8L19.5 7L12 11.2L4.5 7L12 2.8Z" fill="#14b8a6" stroke="#5eead4" strokeWidth="0.9" />
      {/* Left Face */}
      <path d="M4.5 7L12 11.2V20.2L4.5 16V7Z" fill="#0f766e" stroke="#5eead4" strokeWidth="0.9" />
      {/* Right Face */}
      <path d="M12 11.2L19.5 7V16L12 20.2V11.2Z" fill="#115e59" stroke="#5eead4" strokeWidth="0.9" />
      {/* Matrix Wireframe Gridlines */}
      <line x1="8.2" y1="4.9" x2="15.8" y2="9.1" stroke="#ccfbf1" strokeWidth="0.7" opacity="0.8" />
      <line x1="8.2" y1="9.1" x2="8.2" y2="18.1" stroke="#ccfbf1" strokeWidth="0.7" opacity="0.8" />
      <line x1="15.8" y1="9.1" x2="15.8" y2="18.1" stroke="#ccfbf1" strokeWidth="0.7" opacity="0.8" />
    </svg>
  );
}

// Master Org Icon Switcher
export function OrgIcon({ orgId, size = 22, style }: { orgId: string; size?: number; style?: React.CSSProperties }) {
  switch (orgId) {
    case 'verilator':
      return <VerilatorIcon size={size} style={style} />;
    case 'circuitverse':
      return <CircuitVerseIcon size={size} style={style} />;
    case 'beekeeper':
      return <BeekeeperIcon size={size} style={style} />;
    case 'godot':
      return <GodotIcon size={size} style={style} />;
    case 'system-design':
      return <SystemDesignIcon size={size} style={style} />;
    case 'rocket-chat':
      return <RocketChatIcon size={size} style={style} />;
    case 'kairos':
      return <KairosIcon size={size} style={style} />;
    case 'grid':
      return <Grid3DIcon size={size} style={style} />;
    default:
      return null;
  }
}

// Git Activity Micro Icons
export function GitMergeIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 3.5V12.5M5 7C7 7 11 8 11 11" stroke="#4ade80" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="5" cy="3.5" r="2" fill="#4ade80" />
      <circle cx="5" cy="12.5" r="2" fill="#4ade80" />
      <circle cx="11" cy="11.5" r="2" fill="#4ade80" />
    </svg>
  );
}

export function GitPullRequestIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 3.5V12.5M11 7.5V12.5" stroke="#c084fc" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="5" cy="3.5" r="2" fill="#c084fc" />
      <circle cx="5" cy="12.5" r="2" fill="#c084fc" />
      <circle cx="11" cy="12.5" r="2" fill="#c084fc" />
    </svg>
  );
}

export function GitIssueIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="8" cy="8" r="6" stroke="#facc15" strokeWidth="1.8" fill="none" />
      <circle cx="8" cy="8" r="2" fill="#facc15" />
    </svg>
  );
}

// ==========================================
// EASTER EGG INSPIRATION ICONS
// ==========================================

export function StrawHatIcon({ size = 24, style }: { size?: number; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={style}>
      {/* Straw Hat Crown */}
      <path d="M5.5 14C5.5 8 7.5 6 12 6C16.5 6 18.5 8 18.5 14H5.5Z" fill="#facc15" stroke="#ca8a04" strokeWidth="1" />
      {/* Crimson Red Ribbon Band */}
      <path d="M5.5 12C7.5 11.2 10 10.8 12 10.8C14 10.8 16.5 11.2 18.5 12V14H5.5V12Z" fill="#dc2626" />
      {/* Straw Hat Brim */}
      <ellipse cx="12" cy="15.5" rx="10.5" ry="3.5" fill="#eab308" stroke="#ca8a04" strokeWidth="1" />
      {/* Cross stitch / texture accents */}
      <line x1="10" y1="8" x2="14" y2="8" stroke="#ca8a04" strokeWidth="0.8" />
    </svg>
  );
}

export function AppleRainbowIcon({ size = 24, style }: { size?: number; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={style}>
      {/* Leaf */}
      <path d="M12.5 3C13.5 4 14.5 4.5 16 4C16 5.5 15 6.5 13.5 6.5C12.5 6.5 12 5.5 12.5 3Z" fill="#65a30d" />
      {/* Rainbow Apple with Bite */}
      <mask id="appleBiteMask">
        <rect width="24" height="24" fill="white" />
        {/* Bite circle */}
        <circle cx="18" cy="12.5" r="3.2" fill="black" />
      </mask>
      <g mask="url(#appleBiteMask)">
        {/* Rainbow stripes */}
        <path d="M7 8C7 5.5 9 5.5 10.5 5.5C12 5.5 13 6 13.5 6C14 6 15 5.5 16.5 5.5C18 5.5 20 6.5 20 9C20 9.5 19.8 10 19.8 10H4.2C4.2 9 5 8 7 8Z" fill="#65a30d" />
        <rect x="4" y="9.5" width="16" height="2" fill="#eab308" />
        <rect x="4" y="11.5" width="16" height="2" fill="#ea580c" />
        <rect x="4" y="13.5" width="16" height="2" fill="#dc2626" />
        <rect x="4" y="15.5" width="16" height="2" fill="#9333ea" />
        <path d="M4.5 17.5H19.5C19 20 16.5 22 15 22C13.8 22 13 21.2 12 21.2C11 21.2 10.2 22 9 22C7.5 22 5 20 4.5 17.5Z" fill="#2563eb" />
      </g>
    </svg>
  );
}

export function SpaceXStarshipIcon({ size = 24, style }: { size?: number; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={style}>
      {/* Rocket Flame */}
      <path d="M10 18L12 23L14 18H10Z" fill="#f97316" />
      <path d="M11 18L12 21L13 18H11Z" fill="#fef08a" />
      {/* Body Flaps */}
      <polygon points="6,15 9,13 9,18 6,18" fill="#64748b" />
      <polygon points="18,15 15,13 15,18 18,18" fill="#64748b" />
      {/* Forward Canards */}
      <polygon points="8,8 10,7 10,9" fill="#94a3b8" />
      <polygon points="16,8 14,7 14,9" fill="#94a3b8" />
      {/* Stainless Steel Fuselage */}
      <path d="M10 7C10 4 11 2 12 2C13 2 14 4 14 7V18H10V7Z" fill="#e2e8f0" stroke="#475569" strokeWidth="0.8" />
      {/* Black Heat Shield Tiles on Left Side */}
      <path d="M10 7C10 4 11 2 12 2V18H10V7Z" fill="#1e293b" />
      {/* Nose cone tip highlight */}
      <circle cx="12" cy="3" r="0.6" fill="#ffffff" />
    </svg>
  );
}

export function EasterEggStarIcon({ size = 20, style }: { size?: number; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" style={style}>
      <polygon points="10,1 12.8,6.8 19,7.7 14.5,12.1 15.6,18.3 10,15.3 4.4,18.3 5.5,12.1 1,7.7 7.2,6.8" fill="#facc15" stroke="#b45309" strokeWidth="1" />
      <polygon points="10,4 11.5,7.8 15.5,8.4 12.5,11.3 13.2,15.3 10,13.4" fill="#fef08a" />
    </svg>
  );
}


