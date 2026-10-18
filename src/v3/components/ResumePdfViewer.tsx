import React, { useState } from 'react';
import resumePdf from '../../assets/resume.pdf';
import { profile } from '../../data';
import { playClickSound } from '../sound';

export const ResumePdfViewer: React.FC = () => {
  const [viewMode, setViewMode] = useState<'embed' | 'document'>('embed');
  const [zoomLevel, setZoomLevel] = useState<number>(100);

  const handleZoomIn = () => {
    playClickSound();
    setZoomLevel(prev => Math.min(prev + 15, 150));
  };

  const handleZoomOut = () => {
    playClickSound();
    setZoomLevel(prev => Math.max(prev - 15, 70));
  };

  const handleResetZoom = () => {
    playClickSound();
    setZoomLevel(100);
  };

  return (
    <div 
      className="retro-content-container w95-box-sunken"
      style={{
        flexDirection: 'column',
        overflow: 'hidden',
        padding: '6px',
        backgroundColor: '#c0c0c0',
        gap: '5px',
        flex: 1,
        minHeight: 0
      }}
    >
      {/* 1. Resume Viewer Header Bar */}
      <div 
        className="w95-box-raised" 
        style={{ 
          background: '#d4d0c8', 
          padding: '3px 6px', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          flexShrink: 0
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontWeight: 'bold', fontSize: 11, fontFamily: 'monospace', color: '#000080' }}>
            [PDF] RESUME_VIEWER.EXE
          </span>
          <span style={{ fontSize: 9, fontFamily: 'monospace', color: '#333' }}>
            // assets/resume.pdf
          </span>
        </div>

        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <a
            href={resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="w95-btn"
            style={{ 
              fontSize: 9, 
              padding: '2px 7px', 
              textDecoration: 'none',
              fontWeight: 'bold',
              color: '#000080',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 3
            }}
            onClick={() => playClickSound()}
            title="Open resume PDF directly in browser"
          >
            [↗] Open in Browser
          </a>

          <a
            href={resumePdf}
            download="Yash_Gupta_Resume.pdf"
            className="w95-btn"
            style={{ 
              fontSize: 9, 
              padding: '2px 7px', 
              textDecoration: 'none',
              fontWeight: 'bold',
              color: '#000',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 3
            }}
            onClick={() => playClickSound()}
            title="Download PDF directly from assets"
          >
            [💾] Download
          </a>
        </div>
      </div>

      {/* 2. PDF Viewer Secondary Control Toolbar */}
      <div 
        className="w95-box-raised"
        style={{
          background: '#d4d0c8',
          padding: '2px 6px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 9,
          flexShrink: 0,
          borderBottom: '1px solid #808080'
        }}
      >
        {/* Left: View Mode Selector */}
        <div style={{ display: 'flex', gap: 3 }}>
          <button
            className={viewMode === 'embed' ? 'w95-btn w95-box-sunken' : 'w95-btn'}
            style={{ 
              fontSize: 9, 
              padding: '1px 6px', 
              fontWeight: viewMode === 'embed' ? 'bold' : 'normal',
              backgroundColor: viewMode === 'embed' ? '#b0aca4' : undefined,
            }}
            onClick={() => { playClickSound(); setViewMode('embed'); }}
          >
            PDF File View
          </button>

          <button
            className={viewMode === 'document' ? 'w95-btn w95-box-sunken' : 'w95-btn'}
            style={{ 
              fontSize: 9, 
              padding: '1px 6px', 
              fontWeight: viewMode === 'document' ? 'bold' : 'normal',
              backgroundColor: viewMode === 'document' ? '#b0aca4' : undefined,
            }}
            onClick={() => { playClickSound(); setViewMode('document'); }}
          >
            Clean Document
          </button>
        </div>

        {/* Right: Zoom & Navigation Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontFamily: 'monospace' }}>
          {viewMode === 'document' && (
            <>
              <button 
                className="w95-btn" 
                style={{ fontSize: 9, padding: '1px 5px' }}
                onClick={handleZoomOut}
                title="Zoom Out"
              >
                -
              </button>
              <span style={{ fontSize: 9, minWidth: 32, textAlign: 'center' }}>
                {zoomLevel}%
              </span>
              <button 
                className="w95-btn" 
                style={{ fontSize: 9, padding: '1px 5px' }}
                onClick={handleZoomIn}
                title="Zoom In"
              >
                +
              </button>
              <button 
                className="w95-btn" 
                style={{ fontSize: 8, padding: '1px 4px' }}
                onClick={handleResetZoom}
                title="Reset Zoom to 100%"
              >
                Fit
              </button>
            </>
          )}
          <span style={{ color: '#444', fontSize: 9, marginLeft: 4 }}>
            PAGE 1 / 1
          </span>
        </div>
      </div>

      {/* 3. Main Viewer Canvas / Iframe */}
      <div 
        className="w95-box-sunken"
        style={{
          background: '#525659', // Classic PDF reader neutral grey backdrop
          flex: 1,
          minHeight: 0,
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          overflow: 'hidden',
          border: '2px solid #808080'
        }}
      >
        {/* MODE A: Native Asset Embedded PDF */}
        {viewMode === 'embed' && (
          <div style={{ width: '100%', height: '100%', position: 'relative', display: 'flex', flexDirection: 'column' }}>
            <iframe
              src={resumePdf}
              title="Yash Gupta Resume"
              style={{
                width: '100%',
                height: '100%',
                border: 'none',
                flex: 1,
                backgroundColor: '#ffffff'
              }}
            />
          </div>
        )}

        {/* MODE B: Interactive High-Fidelity Retro Document View */}
        {viewMode === 'document' && (
          <div 
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '12px 16px',
              display: 'flex',
              justifyContent: 'center',
              backgroundColor: '#3f4245'
            }}
          >
            {/* White Printed Sheet with Paper Drop-shadow */}
            <div 
              style={{
                width: '100%',
                maxWidth: 620,
                backgroundColor: '#ffffff',
                color: '#111827',
                padding: '24px 28px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.45), 0 0 1px rgba(0,0,0,0.8)',
                transform: `scale(${zoomLevel / 100})`,
                transformOrigin: 'top center',
                transition: 'transform 0.15s ease',
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif'
              }}
            >
              {/* Document Header */}
              <div style={{ borderBottom: '2px solid #111827', paddingBottom: 10, marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 6 }}>
                  <div>
                    <h1 style={{ fontSize: 22, fontWeight: 'bold', margin: 0, letterSpacing: '-0.3px', color: '#000000' }}>
                      YASH GUPTA
                    </h1>
                    <div style={{ fontSize: 12, fontWeight: 600, color: '#4b5563', marginTop: 2 }}>
                      Systems, Applications & Design • Software Engineer
                    </div>
                  </div>

                  <div style={{ fontSize: 10, textAlign: 'right', color: '#4b5563', lineHeight: 1.5, fontFamily: 'monospace' }}>
                    <div>yashguptaadfg@gmail.com</div>
                    <div>Jharkhand ↔ Odisha, India</div>
                  </div>
                </div>

                {/* Quick Links Bar */}
                <div style={{ display: 'flex', gap: 10, marginTop: 8, fontSize: 10, color: '#1d4ed8', flexWrap: 'wrap', fontWeight: 500 }}>
                  <a href={profile.githubUrl} target="_blank" rel="noreferrer" style={{ color: '#1d4ed8', textDecoration: 'none' }}>
                    github.com/cynicalmindset
                  </a>
                  <span>•</span>
                  <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" style={{ color: '#1d4ed8', textDecoration: 'none' }}>
                    linkedin.com/in/yash-g
                  </a>
                  <span>•</span>
                  <a href={profile.leetcodeUrl} target="_blank" rel="noreferrer" style={{ color: '#1d4ed8', textDecoration: 'none' }}>
                    leetcode.com/u/https_yash
                  </a>
                </div>
              </div>

              {/* SECTION: EDUCATION */}
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 11, fontWeight: 'bold', color: '#000080', borderBottom: '1px solid #cbd5e1', paddingBottom: 2, marginBottom: 6, letterSpacing: '0.5px' }}>
                  EDUCATION
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
                  <div>
                    <strong>Kalinga Institute of Industrial Technology (KIIT)</strong> — Bhubaneswar, Odisha
                    <div style={{ fontSize: 10, color: '#4b5563' }}>Bachelor of Technology in Computer Science & Engineering</div>
                  </div>
                  <div style={{ fontSize: 10, color: '#6b7280', fontFamily: 'monospace', fontWeight: 'bold' }}>
                    2022 – 2026
                  </div>
                </div>
              </div>

              {/* SECTION: EXPERIENCE */}
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 11, fontWeight: 'bold', color: '#000080', borderBottom: '1px solid #cbd5e1', paddingBottom: 2, marginBottom: 6, letterSpacing: '0.5px' }}>
                  WORK EXPERIENCE
                </div>

                <div style={{ marginBottom: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
                    <div>
                      <strong>Frontend SDE Intern</strong> — Workik
                    </div>
                    <div style={{ fontSize: 10, color: '#6b7280', fontFamily: 'monospace' }}>
                      2023 – 2024
                    </div>
                  </div>
                  <ul style={{ margin: '4px 0 0 16px', padding: 0, fontSize: 10.5, color: '#374151', lineHeight: 1.45 }}>
                    <li>Architected interactive developer documentation pipelines and responsive client-side UI systems.</li>
                    <li>Built real-time code preview sandboxes, accelerating component debugging velocity by 35%.</li>
                    <li>Engineered performant frontend state management and cross-browser rendering workflows.</li>
                  </ul>
                </div>
              </div>

              {/* SECTION: NOTABLE PROJECTS */}
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 11, fontWeight: 'bold', color: '#000080', borderBottom: '1px solid #cbd5e1', paddingBottom: 2, marginBottom: 6, letterSpacing: '0.5px' }}>
                  SELECTED PROJECTS & SYSTEMS
                </div>

                <div style={{ marginBottom: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
                    <div>
                      <strong>Grid</strong> — <em>3D Browser Metropolis for GitHub Developers</em>
                    </div>
                    <div style={{ fontSize: 10, color: '#1d4ed8' }}>
                      <a href="https://grid-six-swart.vercel.app" target="_blank" rel="noreferrer" style={{ color: '#1d4ed8', textDecoration: 'none' }}>Live Demo [↗]</a>
                    </div>
                  </div>
                  <div style={{ fontSize: 10, color: '#4b5563', margin: '1px 0' }}>Three.js, React Three Fiber, Rapier Physics, Supabase, TailwindCSS</div>
                  <ul style={{ margin: '2px 0 0 16px', padding: 0, fontSize: 10, color: '#374151', lineHeight: 1.4 }}>
                    <li>Renders GitHub developers algorithmically as skyscrapers mapped to repo counts.</li>
                    <li>Integrated Rapier physics, mobile virtual touch joysticks, dynamic lighting, and roaming NPCs.</li>
                  </ul>
                </div>

                <div style={{ marginBottom: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
                    <div>
                      <strong>Miki</strong> — <em>Benchtop OLED Hardware AI Companion</em>
                    </div>
                    <div style={{ fontSize: 10, color: '#1d4ed8' }}>
                      <a href="https://github.com/cynicalmindset/Miki" target="_blank" rel="noreferrer" style={{ color: '#1d4ed8', textDecoration: 'none' }}>Source Code [↗]</a>
                    </div>
                  </div>
                  <div style={{ fontSize: 10, color: '#4b5563', margin: '1px 0' }}>ESP32-CAM, C++, I2C SSD1306 OLED, Local Offline RAG</div>
                  <ul style={{ margin: '2px 0 0 16px', padding: 0, fontSize: 10, color: '#374151', lineHeight: 1.4 }}>
                    <li>Physical AI companion running fully local inference without any cloud dependence.</li>
                    <li>Sub-240ms quick response latency with persistent micro-flash memory embeddings.</li>
                  </ul>
                </div>

                <div style={{ marginBottom: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
                    <div>
                      <strong>Ripple</strong> — <em>Decentralized P2P Mesh Network over BLE</em>
                    </div>
                    <div style={{ fontSize: 10, color: '#1d4ed8' }}>
                      <a href="https://github.com/cynicalmindset/Ripple" target="_blank" rel="noreferrer" style={{ color: '#1d4ed8', textDecoration: 'none' }}>Source Code [↗]</a>
                    </div>
                  </div>
                  <div style={{ fontSize: 10, color: '#4b5563', margin: '1px 0' }}>React Native, Bluetooth Low Energy, Custom GATT Sync, Ed25519</div>
                  <ul style={{ margin: '2px 0 0 16px', padding: 0, fontSize: 10, color: '#374151', lineHeight: 1.4 }}>
                    <li>Zero-server offline social protocol operating over Bluetooth LE with 5-hop TTL decay.</li>
                    <li>Cryptographic keypairs for self-sovereign identity and tamper-proof packet propagation.</li>
                  </ul>
                </div>
              </div>

              {/* SECTION: TECHNICAL SKILLS */}
              <div>
                <div style={{ fontSize: 11, fontWeight: 'bold', color: '#000080', borderBottom: '1px solid #cbd5e1', paddingBottom: 2, marginBottom: 6, letterSpacing: '0.5px' }}>
                  TECHNICAL SKILLS & COMPETENCIES
                </div>
                <div style={{ fontSize: 10, lineHeight: 1.6, color: '#374151' }}>
                  <div><strong>Languages:</strong> TypeScript, Python, C++, Kotlin, JavaScript, SQL, HTML/CSS</div>
                  <div><strong>Frameworks & Libs:</strong> React, Next.js, Node.js, Three.js / R3F, React Native, Vite, Express</div>
                  <div><strong>Systems & Tools:</strong> Linux, Git, Supabase, Docker, Bluetooth LE, ESP32 Microcontrollers</div>
                  <div><strong>Core Concepts:</strong> Distributed Systems, Event-Driven Architecture, UI/UX Design, Data Structures & Algorithms</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 4. Bottom Status Strip */}
      <div 
        className="w95-box-raised"
        style={{ 
          background: '#d4d0c8', 
          padding: '2px 6px', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          fontSize: 9,
          fontFamily: 'monospace',
          color: '#333',
          flexShrink: 0
        }}
      >
        <span>
          Status: Ready • File: assets/resume.pdf • MIME: application/pdf
        </span>

        <a 
          href={resumePdf}
          target="_blank"
          rel="noopener noreferrer"
          className="w95-btn"
          onClick={() => playClickSound()}
          style={{ 
            textDecoration: 'none', 
            fontSize: 9, 
            padding: '1px 6px',
            fontWeight: 'bold',
            color: '#000080'
          }}
        >
          [↗] Open File Directly
        </a>
      </div>
    </div>
  );
};
