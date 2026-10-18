import React, { useState, useEffect } from 'react';
import { 
  StrawHatIcon, 
  AppleRainbowIcon, 
  SpaceXStarshipIcon, 
  EasterEggStarIcon 
} from '../RetroIcons';
import { 
  playClickSound, 
  playMacStartupChime, 
  playDrumsOfLiberation, 
  playRocketLaunchSound 
} from '../sound';
import { v3Profile } from '../data';

export type EasterEggTab = 'onepiece' | 'stevejobs' | 'elonmusk' | 'codes';

interface EasterEggsModalProps {
  initialTab?: EasterEggTab;
  onClose: () => void;
  onTogglePlaidMode?: () => void;
  isPlaidActive?: boolean;
}

export const EasterEggsModal: React.FC<EasterEggsModalProps> = ({
  initialTab = 'onepiece',
  onClose,
  onTogglePlaidMode,
  isPlaidActive = false
}) => {
  const [activeTab, setActiveTab] = useState<EasterEggTab>(initialTab);
  const [gear5Active, setGear5Active] = useState(false);
  const [oneMoreThingRevealed, setOneMoreThingRevealed] = useState(false);
  const [rocketLaunching, setRocketLaunching] = useState(false);
  const [telemetryCount, setTelemetryCount] = useState(42);

  // Sync tab if triggered with a new tab
  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  // Trigger drum rhythm on gear 5
  const handleTriggerGear5 = () => {
    playDrumsOfLiberation();
    setGear5Active(true);
    setTimeout(() => setGear5Active(false), 3500);
  };

  // Trigger Mac chime on One More Thing
  const handleRevealOneMoreThing = () => {
    playMacStartupChime();
    setOneMoreThingRevealed(true);
  };

  // Trigger rocket launch
  const handleLaunchRocket = () => {
    playRocketLaunchSound();
    setRocketLaunching(true);
    setTelemetryCount(prev => prev + 1);
    setTimeout(() => setRocketLaunching(false), 2500);
  };

  // Keyboard escape listener to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div 
      className="w95-modal-overlay" 
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.65)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '12px',
        animation: 'fadeIn 0.15s ease'
      }}
    >
      <div 
        className="w95-box-raised"
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '520px',
          backgroundColor: '#c0c0c0',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '4px 4px 15px rgba(0,0,0,0.6)',
          border: '2px solid #dfdfdf',
          borderRightColor: '#404040',
          borderBottomColor: '#404040',
          overflow: 'hidden'
        }}
      >
        {/* Title Bar */}
        <div 
          style={{
            background: 'linear-gradient(90deg, #000080, #1084d0)',
            color: '#ffffff',
            padding: '3px 6px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontFamily: 'monospace',
            fontWeight: 'bold',
            fontSize: '11px',
            letterSpacing: '0.5px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <EasterEggStarIcon size={14} />
            <span>EASTER_EGGS.EXE — Inspirations &amp; Secret Vault</span>
          </div>
          <button 
            className="w95-titlebar-btn"
            onClick={() => { playClickSound(); onClose(); }}
            style={{ width: 16, height: 14, fontSize: 10, lineHeight: 1 }}
            title="Close (Esc)"
          >
            ✕
          </button>
        </div>

        {/* Tab Buttons Strip */}
        <div 
          style={{
            display: 'flex',
            backgroundColor: '#d4d0c8',
            padding: '6px 6px 0 6px',
            borderBottom: '2px solid #808080',
            gap: 4,
            overflowX: 'auto',
            scrollbarWidth: 'none'
          }}
        >
          <button
            className={`w95-btn ${activeTab === 'onepiece' ? 'pressed' : ''}`}
            onClick={() => { playClickSound(); setActiveTab('onepiece'); }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              fontSize: 10,
              padding: '3px 8px',
              fontWeight: activeTab === 'onepiece' ? 'bold' : 'normal',
              backgroundColor: activeTab === 'onepiece' ? '#b0aca4' : undefined
            }}
          >
            <StrawHatIcon size={15} />
            <span>One Piece</span>
          </button>

          <button
            className={`w95-btn ${activeTab === 'stevejobs' ? 'pressed' : ''}`}
            onClick={() => { playClickSound(); setActiveTab('stevejobs'); }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              fontSize: 10,
              padding: '3px 8px',
              fontWeight: activeTab === 'stevejobs' ? 'bold' : 'normal',
              backgroundColor: activeTab === 'stevejobs' ? '#b0aca4' : undefined
            }}
          >
            <AppleRainbowIcon size={15} />
            <span>Steve Jobs</span>
          </button>

          <button
            className={`w95-btn ${activeTab === 'elonmusk' ? 'pressed' : ''}`}
            onClick={() => { playClickSound(); setActiveTab('elonmusk'); }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              fontSize: 10,
              padding: '3px 8px',
              fontWeight: activeTab === 'elonmusk' ? 'bold' : 'normal',
              backgroundColor: activeTab === 'elonmusk' ? '#b0aca4' : undefined
            }}
          >
            <SpaceXStarshipIcon size={15} />
            <span>Elon Musk</span>
          </button>

          <button
            className={`w95-btn ${activeTab === 'codes' ? 'pressed' : ''}`}
            onClick={() => { playClickSound(); setActiveTab('codes'); }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              fontSize: 10,
              padding: '3px 8px',
              fontWeight: activeTab === 'codes' ? 'bold' : 'normal',
              backgroundColor: activeTab === 'codes' ? '#b0aca4' : undefined
            }}
          >
            <EasterEggStarIcon size={13} />
            <span>Cheat Codes</span>
          </button>
        </div>

        {/* Modal Tab Content Area */}
        <div 
          style={{
            padding: '12px',
            maxHeight: '460px',
            overflowY: 'auto',
            scrollbarWidth: 'none',
            backgroundColor: '#c0c0c0'
          }}
        >
          {/* TAB 1: ONE PIECE / LUFFY WANTED POSTER */}
          {activeTab === 'onepiece' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {/* Authentic Parchment Wanted Poster */}
              <div 
                className="w95-box-sunken"
                style={{
                  backgroundColor: '#f5e6cb',
                  color: '#422006',
                  padding: '14px 12px 10px 12px',
                  border: '2px solid #854d0e',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  position: 'relative',
                  backgroundImage: 'radial-gradient(#e5d3b3 1px, transparent 1px)',
                  backgroundSize: '8px 8px',
                  boxShadow: 'inset 0 0 15px rgba(120, 53, 15, 0.2)'
                }}
              >
                {/* Vintage Corner Tacks */}
                <span style={{ position: 'absolute', top: 4, left: 6, fontSize: 10, color: '#78350f' }}>✦</span>
                <span style={{ position: 'absolute', top: 4, right: 6, fontSize: 10, color: '#78350f' }}>✦</span>
                <span style={{ position: 'absolute', bottom: 4, left: 6, fontSize: 10, color: '#78350f' }}>✦</span>
                <span style={{ position: 'absolute', bottom: 4, right: 6, fontSize: 10, color: '#78350f' }}>✦</span>

                {/* Big WANTED Header */}
                <div 
                  style={{ 
                    fontFamily: 'Georgia, "Times New Roman", serif', 
                    fontSize: 26, 
                    fontWeight: 900, 
                    letterSpacing: '5px',
                    color: '#291404',
                    borderBottom: '2px solid #78350f',
                    paddingBottom: 2,
                    marginBottom: 8,
                    textAlign: 'center'
                  }}
                >
                  WANTED
                </div>

                {/* Avatar with Straw Hat Overlay */}
                <div 
                  style={{
                    position: 'relative',
                    width: 110,
                    height: 110,
                    border: '3px solid #78350f',
                    backgroundColor: '#1e293b',
                    overflow: 'visible',
                    marginBottom: 8,
                    boxShadow: '2px 2px 5px rgba(0,0,0,0.25)'
                  }}
                >
                  <img 
                    src={v3Profile.avatar} 
                    alt="Monkey D. Yash" 
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      filter: 'sepia(0.2) contrast(1.1)'
                    }} 
                  />

                  {/* Pixelated Straw Hat sitting atop the avatar */}
                  <div 
                    style={{
                      position: 'absolute',
                      top: -16,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))'
                    }}
                  >
                    <StrawHatIcon size={46} />
                  </div>

                  {/* Gear 5 lightning aura when triggered */}
                  {gear5Active && (
                    <div 
                      style={{
                        position: 'absolute',
                        inset: -4,
                        border: '3px solid #facc15',
                        borderRadius: 2,
                        animation: 'pulse 0.3s infinite alternate',
                        pointerEvents: 'none',
                        boxShadow: '0 0 15px #facc15, inset 0 0 10px #fef08a'
                      }}
                    />
                  )}
                </div>

                {/* DEAD OR ALIVE banner */}
                <div 
                  style={{
                    fontFamily: 'Impact, Arial Black, sans-serif',
                    fontSize: 14,
                    letterSpacing: '3px',
                    color: '#7f1d1d',
                    marginBottom: 3
                  }}
                >
                  DEAD OR ALIVE
                </div>

                {/* Name */}
                <div 
                  style={{
                    fontFamily: 'Georgia, serif',
                    fontSize: 20,
                    fontWeight: 'bold',
                    letterSpacing: '2px',
                    color: '#1c1917',
                    textTransform: 'uppercase',
                    textAlign: 'center',
                    marginBottom: 4
                  }}
                >
                  MONKEY D. YASH
                </div>

                {/* Bounty Amount */}
                <div 
                  style={{
                    fontFamily: 'Courier New, monospace',
                    fontSize: 18,
                    fontWeight: 900,
                    color: '#78350f',
                    letterSpacing: '1px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    background: '#ede1ca',
                    padding: '2px 10px',
                    border: '1px dashed #a16207',
                    marginBottom: 8
                  }}
                >
                  <span>฿</span>
                  <span>3,000,000,000 —</span>
                </div>

                {/* Marine Stamp Footer */}
                <div 
                  style={{
                    fontSize: 7.5,
                    color: '#78350f',
                    textAlign: 'center',
                    letterSpacing: '0.4px',
                    fontFamily: 'monospace',
                    textTransform: 'uppercase',
                    lineHeight: 1.2
                  }}
                >
                  MARINE HQ CERTIFIED PIRATE KING ARCHITECT • WORLD NO. 1 FREE DEVELOPER
                </div>
              </div>

              {/* Quotes & Interactive Drums */}
              <div 
                className="w95-box-sunken"
                style={{
                  backgroundColor: '#ffffff',
                  padding: '8px 10px',
                  fontSize: 10.5,
                  lineHeight: 1.45,
                  color: '#1f2937',
                  border: '1px solid #808080'
                }}
              >
                <div style={{ fontWeight: 'bold', color: '#b91c1c', marginBottom: 2 }}>
                  💬 Eiichiro Oda / Monkey D. Luffy:
                </div>
                <em>
                  &quot;I don&apos;t want to conquer anything. I just think the guy with the most freedom in the whole ocean is the Pirate King!&quot;
                </em>
                <div style={{ marginTop: 4, color: '#4b5563', fontSize: 10 }}>
                  — <em>One Piece</em> (Sabaody Archipelago)
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
                <button 
                  className={`w95-btn ${gear5Active ? 'pressed' : ''}`}
                  onClick={handleTriggerGear5}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 5,
                    fontSize: 10.5,
                    padding: '4px 10px',
                    fontWeight: 'bold',
                    color: '#713f12'
                  }}
                >
                  🥁 {gear5Active ? 'Drums of Liberation Echoing!' : 'Hear Drums of Liberation (Gear 5)'}
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: STEVE JOBS / 1984 MACINTOSH & THINK DIFFERENT */}
          {activeTab === 'stevejobs' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {/* Classic Beige Mac Window */}
              <div 
                className="w95-box-sunken"
                style={{
                  backgroundColor: '#f1efe7',
                  color: '#1c1917',
                  padding: '14px',
                  border: '2px solid #808080',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10
                }}
              >
                {/* Top: Rainbow Apple & hello. cursive */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <AppleRainbowIcon size={26} />
                    <span style={{ fontFamily: 'Georgia, serif', fontSize: 14, fontWeight: 'bold' }}>
                      Think Different.
                    </span>
                  </div>
                  <span 
                    style={{ 
                      fontFamily: '"Brush Script MT", cursive, Georgia, serif', 
                      fontSize: 26, 
                      color: '#000080',
                      letterSpacing: '0.5px' 
                    }}
                  >
                    hello.
                  </span>
                </div>

                {/* The Crazy Ones Anthem */}
                <div 
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #cbd5e1',
                    padding: '10px',
                    fontFamily: 'Georgia, "Times New Roman", serif',
                    fontSize: 11,
                    lineHeight: 1.55,
                    color: '#1e293b'
                  }}
                >
                  <p style={{ margin: '0 0 6px 0', fontWeight: 'bold', color: '#0f172a' }}>
                    &quot;Here&apos;s to the crazy ones. The misfits. The rebels. The troublemakers. The round pegs in the square holes. The ones who see things differently.&quot;
                  </p>
                  <p style={{ margin: '0 0 6px 0' }}>
                    &quot;They&apos;re not fond of rules. And they have no respect for the status quo. You can quote them, disagree with them, glorify or vilify them. About the only thing you can&apos;t do is ignore them. Because they change things. They push the human race forward.&quot;
                  </p>
                  <div style={{ fontStyle: 'italic', color: '#64748b', fontSize: 10 }}>
                    — Steve Jobs (Apple &apos;Think Different&apos;, 1997)
                  </div>
                </div>

                {/* Stanford Commencement Quote */}
                <div 
                  style={{
                    backgroundColor: '#f8fafc',
                    border: '1px solid #94a3b8',
                    padding: '8px 10px',
                    fontSize: 10.5,
                    lineHeight: 1.45,
                    color: '#334155'
                  }}
                >
                  <strong style={{ color: '#000080' }}>&quot;Stay Hungry. Stay Foolish.&quot;</strong>
                  <div style={{ marginTop: 2, color: '#475569', fontSize: 9.5 }}>
                    &quot;Your work is going to fill a large part of your life, and the only way to be truly satisfied is to do what you believe is great work.&quot;
                  </div>
                </div>

                {/* One More Thing... Interactive Reveal */}
                {oneMoreThingRevealed ? (
                  <div 
                    className="w95-box-raised"
                    style={{
                      backgroundColor: '#eff6ff',
                      padding: '8px 10px',
                      border: '1px solid #3b82f6',
                      fontSize: 10.5,
                      lineHeight: 1.45,
                      animation: 'fadeIn 0.2s ease'
                    }}
                  >
                    <span style={{ fontWeight: 'bold', color: '#1d4ed8' }}>🍎 ONE MORE THING:</span>
                    <p style={{ margin: '4px 0 0 0', color: '#1e3a8a' }}>
                      &quot;Design is not just what it looks like and feels like. <strong>Design is how it works.</strong>&quot;
                    </p>
                  </div>
                ) : (
                  <button 
                    className="w95-btn"
                    onClick={handleRevealOneMoreThing}
                    style={{
                      alignSelf: 'center',
                      fontSize: 10.5,
                      padding: '4px 12px',
                      fontWeight: 'bold',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4
                    }}
                  >
                    <AppleRainbowIcon size={14} />
                    <span>Click for &quot;One More Thing...&quot;</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: ELON MUSK / SPACEX STARSHIP MARS CONSOLE */}
          {activeTab === 'elonmusk' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {/* Retro Command Console Screen */}
              <div 
                className="w95-box-sunken"
                style={{
                  backgroundColor: '#ffffff',
                  color: '#0f172a',
                  padding: '12px',
                  fontFamily: 'Consolas, Monaco, "Courier New", monospace',
                  fontSize: 10.5,
                  lineHeight: 1.5,
                  border: '1px solid #808080',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  position: 'relative'
                }}
              >
                {/* Header Line */}
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#000080', borderBottom: '1px solid #cbd5e1', paddingBottom: 4, fontWeight: 'bold' }}>
                  <span>[SPACEX STARSHIP FLIGHT TELEMETRY]</span>
                  <span style={{ color: '#15803d' }}>T+{telemetryCount}:00 NOMINAL</span>
                </div>

                {/* ASCII Starship Rocket */}
                <pre 
                  style={{
                    color: rocketLaunching ? '#ea580c' : '#0369a1',
                    margin: 0,
                    fontSize: 8.5,
                    lineHeight: 1.15,
                    textAlign: 'center',
                    fontFamily: 'monospace',
                    fontWeight: 'bold',
                    transition: 'color 0.2s ease'
                  }}
                >
{`         /\\
        /  \\        MISSION: OCCUPY MARS
       |====|       DESTINATION: OLYMPUS MONS
       |  S |       PAYLOAD: GRID 3D & KAIROS
       |  T |       APOGEE: 240 KM
       |  A |       VELOCITY: 27,850 KM/H
       |  R |       RAPTOR CH4/LOX: 33/33 HOT
      /|====|\\
     /_|====|_\\
       ${rocketLaunching ? '🔥🔥🔥🔥🔥' : ' (RAPTORS)'}`}
                </pre>

                {/* First Principles Quote */}
                <div style={{ color: '#1e293b', background: '#f8fafc', padding: '6px 8px', borderLeft: '3px solid #d97706', border: '1px solid #e2e8f0', borderLeftWidth: 3 }}>
                  <div style={{ color: '#b45309', fontWeight: 'bold' }}>⚡ FIRST PRINCIPLES THINKING:</div>
                  <div style={{ fontStyle: 'italic', marginTop: 2 }}>
                    &quot;Boil things down to their most fundamental truths and reason up from there, as opposed to reasoning by analogy.&quot;
                  </div>
                  <div style={{ marginTop: 4, color: '#64748b', fontSize: 9.5 }}>
                    &quot;When something is important enough, you do it even if the odds are not in your favor.&quot; — Elon Musk
                  </div>
                </div>

                {/* Control Actions */}
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center', marginTop: 4 }}>
                  <button 
                    className={`w95-btn ${rocketLaunching ? 'pressed' : ''}`}
                    onClick={handleLaunchRocket}
                    style={{
                      fontSize: 10,
                      padding: '3px 8px',
                      fontWeight: 'bold',
                      color: '#000080'
                    }}
                  >
                    🚀 {rocketLaunching ? 'Raptors Firing!' : 'Test Fire 33 Raptors'}
                  </button>

                  {onTogglePlaidMode && (
                    <button 
                      className={`w95-btn ${isPlaidActive ? 'pressed' : ''}`}
                      onClick={() => {
                        playClickSound();
                        onTogglePlaidMode();
                      }}
                      style={{
                        fontSize: 10,
                        padding: '3px 8px',
                        fontWeight: 'bold',
                        color: isPlaidActive ? '#dc2626' : '#7c3aed'
                      }}
                    >
                      ⚡ {isPlaidActive ? 'Plaid Mode: ACTIVE' : 'Engage Plaid Mode'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SECRET CHEAT CODES GUIDE */}
          {activeTab === 'codes' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div 
                className="w95-box-sunken"
                style={{
                  backgroundColor: '#ffffff',
                  padding: '10px',
                  fontSize: 10.5,
                  lineHeight: 1.5,
                  color: '#111827'
                }}
              >
                <div style={{ fontWeight: 'bold', color: '#000080', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                  <EasterEggStarIcon size={14} />
                  <span>KEYBOARD CHEAT CODES (TYPE ANYWHERE):</span>
                </div>

                <table style={{ width: '100%', fontSize: 10, borderCollapse: 'collapse', marginTop: 4 }}>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                      <td style={{ padding: '3px 0', fontFamily: 'monospace', fontWeight: 'bold', color: '#b91c1c' }}>onepiece</td>
                      <td style={{ padding: '3px 0', color: '#4b5563' }}>Unlocks Monkey D. Yash Wanted Poster &amp; Gear 5</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                      <td style={{ padding: '3px 0', fontFamily: 'monospace', fontWeight: 'bold', color: '#15803d' }}>steve</td>
                      <td style={{ padding: '3px 0', color: '#4b5563' }}>1984 Macintosh &apos;hello.&apos; &amp; Think Different</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                      <td style={{ padding: '3px 0', fontFamily: 'monospace', fontWeight: 'bold', color: '#0284c7' }}>elon</td>
                      <td style={{ padding: '3px 0', color: '#4b5563' }}>SpaceX Starship Telemetry &amp; Mars Mission</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                      <td style={{ padding: '3px 0', fontFamily: 'monospace', fontWeight: 'bold', color: '#7c3aed' }}>↑ ↑ ↓ ↓ ← → ← → B A</td>
                      <td style={{ padding: '3px 0', color: '#4b5563' }}>Konami Code — Launches Master Secret Console</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '3px 0', fontFamily: 'monospace', fontWeight: 'bold', color: '#ca8a04' }}>Click PFP 5 times</td>
                      <td style={{ padding: '3px 0', color: '#4b5563' }}>Unlocks Straw Hat pirate transformation</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div 
                style={{
                  fontSize: 10,
                  color: '#475569',
                  textAlign: 'center',
                  fontStyle: 'italic',
                  padding: '2px 0'
                }}
              >
                Inspirations: Eiichiro Oda (One Piece), Steve Jobs (Apple / NeXT), Elon Musk (SpaceX / Tesla)
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div 
          style={{
            padding: '6px 12px 10px 12px',
            backgroundColor: '#c0c0c0',
            borderTop: '1px solid #ffffff',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <span style={{ fontSize: 9.5, color: '#555', fontFamily: 'monospace' }}>
            [ESC] to dismiss
          </span>
          <button 
            className="w95-btn"
            onClick={() => { playClickSound(); onClose(); }}
            style={{ fontSize: 10.5, padding: '3px 14px', fontWeight: 'bold' }}
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
};
