import React, { useState } from 'react';
import { playClickSound } from '../sound';
import { profile } from '../../data';

export type ExperienceCategory = 'all' | 'work' | 'systems' | 'education';

export interface ExperienceItem {
  id: string;
  category: 'work' | 'systems' | 'education';
  badge: string;
  badgeBg: string;
  badgeColor: string;
  badgeBorder: string;
  role: string;
  company: string;
  location: string;
  period: string;
  tag?: string;
  description: string;
  highlights: string[];
  skills: string[];
  link?: string;
  linkLabel?: string;
}

const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-workik',
    category: 'work',
    badge: '[WORK]',
    badgeBg: '#0e4429',
    badgeColor: '#39d353',
    badgeBorder: '#006d32',
    role: 'Frontend SDE Intern',
    company: 'Workik',
    location: 'Remote',
    period: 'Sep 2023 – Feb 2024',
    tag: 'INTERNSHIP',
    description: 'AI-assisted developer productivity & code generation platform.',
    highlights: [
      'Architected interactive developer documentation pipelines and responsive client-side UI systems using Next.js & React.',
      'Built real-time code preview sandboxes, accelerating component debugging velocity by 35%.',
      'Engineered performant frontend state management and cross-browser rendering workflows.'
    ],
    skills: ['React', 'Next.js', 'TypeScript', 'TailwindCSS', 'REST APIs', 'Vite', 'State Mgmt'],
    link: profile.linkedinUrl,
    linkLabel: 'Inspect [↗]'
  },
  {
    id: 'exp-verilator',
    category: 'systems',
    badge: '[PR MERGED]',
    badgeBg: '#000080',
    badgeColor: '#ffffff',
    badgeBorder: '#1e3a8a',
    role: 'Core Systems Contributor',
    company: 'verilator / verilator',
    location: 'Global / GitHub Upstream',
    period: 'Oct 2024',
    tag: 'PR #8730',
    description: 'Fastest open-source C++ Verilog/SystemVerilog simulator.',
    highlights: [
      'Authored and merged upstream PR #8730 into official Verilator core C++ codebase.',
      'Implemented bounded queue insert maxsize overflow validation and AST lint parser error handling.',
      'Hardened memory safety & simulation stability for Verilog hardware compilation suites.'
    ],
    skills: ['C++', 'Verilog', 'AST Parsers', 'Compiler Tooling', 'CI/CD Regression'],
    link: 'https://github.com/verilator/verilator/pull/8730',
    linkLabel: 'View PR [↗]'
  },
  {
    id: 'exp-systems',
    category: 'systems',
    badge: '[SYSTEMS]',
    badgeBg: '#2e1065',
    badgeColor: '#d8b4fe',
    badgeBorder: '#581c87',
    role: 'Systems & Protocol Architect',
    company: 'Grid • Miki • Ripple',
    location: 'Open Source',
    period: '2024 – Present',
    tag: 'PRODUCTION',
    description: '3D browser worlds, embedded hardware AI, and decentralized mesh protocols.',
    highlights: [
      'Grid: Interactive 3D browser metropolis rendering GitHub developers algorithmically as skyscrapers with Rapier physics and virtual joystick controls.',
      'Miki: Benchtop companion on ESP32-CAM + SSD1306 OLED running fully local offline RAG with sub-240ms inference latency.',
      'Ripple: Decentralized P2P mesh network protocol over BLE with 5-hop TTL decay and Ed25519 cryptographic keypairs.'
    ],
    skills: ['Three.js', 'React Three Fiber', 'ESP32 / C++', 'BLE', 'Local RAG', 'Rapier Physics'],
    link: profile.githubUrl,
    linkLabel: 'Inspect [↗]'
  },
  {
    id: 'exp-kiit',
    category: 'education',
    badge: '[ACADEMIC]',
    badgeBg: '#451a03',
    badgeColor: '#fbbf24',
    badgeBorder: '#78350f',
    role: 'B.Tech in Computer Science & Engineering',
    company: 'Kalinga Institute of Industrial Technology (KIIT)',
    location: 'Bhubaneswar, Odisha, IN',
    period: '2022 – 2026',
    tag: 'BACHELOR OF TECH',
    description: 'Undergraduate study in Computer Science & Engineering.',
    highlights: [
      'Core coursework: Data Structures & Algorithms, Operating Systems, Computer Networks, DBMS, and Object-Oriented Programming (C++/Java).',
      'Specializing in distributed systems, developer tooling, and applied machine learning architectures.',
      'Active open-source developer and systems benchmark experimenter.'
    ],
    skills: ['Data Structures', 'Operating Systems', 'Computer Networks', 'DBMS', 'C++', 'Java'],
    link: 'https://kiit.ac.in',
    linkLabel: 'KIIT [↗]'
  },
  {
    id: 'exp-algo',
    category: 'education',
    badge: '[ALGORITHMS]',
    badgeBg: '#042f2e',
    badgeColor: '#2dd4bf',
    badgeBorder: '#115e59',
    role: 'Competitive Programming & Problem Solving',
    company: 'LeetCode & Codeforces',
    location: 'Online',
    period: '2022 – Present',
    tag: '300+ SOLVED',
    description: 'Advanced data structures, dynamic programming, and algorithmic design.',
    highlights: [
      'Solved 300+ problems on LeetCode (@https_yash) spanning Dynamic Programming, Graph Traversals, Trees, and Trie data structures.',
      'Active contest participant on Codeforces (@ihatecodingbtw), sharpening rapid problem synthesis.',
      'Deep focus on memory locality, cache-conscious structures, and asymptotic Big-O runtime optimization.'
    ],
    skills: ['C++', 'Dynamic Programming', 'Graph Theory', 'Trees & Tries', 'Algorithm Design'],
    link: profile.leetcodeUrl,
    linkLabel: 'LeetCode [↗]'
  }
];

interface ExperienceViewProps {
  onNavigateToResume?: () => void;
}

export const ExperienceView: React.FC<ExperienceViewProps> = ({ onNavigateToResume }) => {
  const [activeFilter, setActiveFilter] = useState<ExperienceCategory>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'exp-workik': true,
    'exp-verilator': true,
    'exp-systems': true,
    'exp-kiit': true,
    'exp-algo': true
  });

  const handleFilterClick = (filter: ExperienceCategory) => {
    playClickSound();
    setActiveFilter(filter);
  };

  const toggleExpand = (id: string) => {
    playClickSound();
    setExpandedIds(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const filteredItems = EXPERIENCES.filter(item => {
    if (activeFilter === 'all') return true;
    return item.category === activeFilter;
  });

  const workCount = EXPERIENCES.filter(i => i.category === 'work').length;
  const sysCount = EXPERIENCES.filter(i => i.category === 'systems').length;
  const eduCount = EXPERIENCES.filter(i => i.category === 'education').length;

  return (
    <div 
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        padding: '6px 8px',
        backgroundColor: '#d4d0c8',
        boxSizing: 'border-box',
        gap: 6,
        overflow: 'hidden'
      }}
    >
      {/* 1. Header Bar: Title, Badge, and Action Buttons */}
      <div 
        className="w95-box-raised"
        style={{ 
          background: '#d4d0c8', 
          padding: '4px 6px', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          flexShrink: 0
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontWeight: 'bold', fontSize: 11, fontFamily: 'monospace', color: '#000080' }}>
            [EXP] WORK EXPERIENCE & CAREER
          </span>
          <span 
            style={{ 
              background: '#006d32', 
              color: '#fff', 
              fontSize: 8, 
              fontWeight: 'bold', 
              padding: '1px 5px', 
              fontFamily: 'monospace',
              letterSpacing: '0.4px'
            }}
          >
            VERIFIED LOG
          </span>
        </div>

        <div style={{ display: 'flex', gap: 4 }}>
          {onNavigateToResume && (
            <button 
              className="w95-btn" 
              style={{ fontSize: 9, padding: '2px 6px', fontWeight: 'bold', color: '#000080' }}
              onClick={() => {
                playClickSound();
                onNavigateToResume();
              }}
              title="Open Resume PDF viewer"
            >
              📄 Resume.pdf
            </button>
          )}

          <a 
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="w95-btn" 
            style={{ fontSize: 9, padding: '2px 6px', textDecoration: 'none', color: '#000' }}
            onClick={() => playClickSound()}
            title="Open LinkedIn Profile"
          >
            LinkedIn [↗]
          </a>
        </div>
      </div>

      {/* 2. Career Stream Ticker Banner (Retro Console Midnight Inset) */}
      <div 
        className="w95-box-sunken"
        style={{
          background: '#11141c',
          padding: '5px 8px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexShrink: 0,
          border: '2px solid #808080',
          boxShadow: 'inset 1px 1px 0px #000, inset -1px -1px 0px #2a3245'
        }}
      >
        <div>
          <div style={{ fontSize: 9, color: '#8b949e', fontFamily: 'monospace', fontWeight: 'bold' }}>
            CAREER & SYSTEMS LOG // @{profile.handle}
          </div>
          <div style={{ fontSize: 11, fontWeight: 'bold', color: '#39d353', fontFamily: 'monospace', marginTop: 1 }}>
            Ex Frontend SDE @ Workik • KIIT CSE • Systems & AI
          </div>
        </div>

        <div style={{ textAlign: 'right', fontSize: 9, color: '#94a3b8', fontFamily: 'monospace' }}>
          <div>STATUS: <span style={{ color: '#38bdf8' }}>Available for Roles</span></div>
          <div>FOCUS: <span style={{ color: '#fbbf24' }}>Full-Stack & Systems</span></div>
        </div>
      </div>

      {/* 3. Filter Buttons Bar (Windows 95 Inset/Raised Buttons) */}
      <div 
        style={{ 
          display: 'flex', 
          gap: 4, 
          flexShrink: 0,
          background: '#d4d0c8',
          padding: '2px 4px',
          borderBottom: '1px solid #808080',
          overflowX: 'auto'
        }}
      >
        <button
          className={activeFilter === 'all' ? 'w95-btn w95-box-sunken' : 'w95-btn'}
          style={{ 
            fontSize: 9, 
            padding: '2px 7px',
            fontWeight: activeFilter === 'all' ? 'bold' : 'normal',
            backgroundColor: activeFilter === 'all' ? '#b0aca4' : undefined,
            whiteSpace: 'nowrap'
          }}
          onClick={() => handleFilterClick('all')}
        >
          All Experience ({EXPERIENCES.length})
        </button>

        <button
          className={activeFilter === 'work' ? 'w95-btn w95-box-sunken' : 'w95-btn'}
          style={{ 
            fontSize: 9, 
            padding: '2px 7px',
            fontWeight: activeFilter === 'work' ? 'bold' : 'normal',
            backgroundColor: activeFilter === 'work' ? '#b0aca4' : undefined,
            color: activeFilter === 'work' ? '#000080' : undefined,
            whiteSpace: 'nowrap'
          }}
          onClick={() => handleFilterClick('work')}
        >
          Work & Internships ({workCount})
        </button>

        <button
          className={activeFilter === 'systems' ? 'w95-btn w95-box-sunken' : 'w95-btn'}
          style={{ 
            fontSize: 9, 
            padding: '2px 7px',
            fontWeight: activeFilter === 'systems' ? 'bold' : 'normal',
            backgroundColor: activeFilter === 'systems' ? '#b0aca4' : undefined,
            color: activeFilter === 'systems' ? '#000080' : undefined,
            whiteSpace: 'nowrap'
          }}
          onClick={() => handleFilterClick('systems')}
        >
          Open Source & Systems ({sysCount})
        </button>

        <button
          className={activeFilter === 'education' ? 'w95-btn w95-box-sunken' : 'w95-btn'}
          style={{ 
            fontSize: 9, 
            padding: '2px 7px',
            fontWeight: activeFilter === 'education' ? 'bold' : 'normal',
            backgroundColor: activeFilter === 'education' ? '#b0aca4' : undefined,
            color: activeFilter === 'education' ? '#000080' : undefined,
            whiteSpace: 'nowrap'
          }}
          onClick={() => handleFilterClick('education')}
        >
          Education & Academics ({eduCount})
        </button>
      </div>

      {/* 4. Experience Cards Feed */}
      <div 
        style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: 6,
          flex: 1,
          overflowY: 'auto',
          paddingRight: 2
        }}
      >
        {filteredItems.map(item => {
          const isExpanded = expandedIds[item.id] !== false;
          return (
            <div 
              key={item.id}
              className="w95-box-raised"
              onClick={() => toggleExpand(item.id)}
              style={{ 
                padding: '7px 9px', 
                background: '#e6e4df',
                display: 'flex',
                flexDirection: 'column',
                gap: 5,
                cursor: 'pointer',
                borderLeft: `3px solid ${item.badgeBorder}`
              }}
            >
              {/* Top Row: Badge, Role, Company, Period, Link Button */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 6 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6, flex: 1, minWidth: 0 }}>
                  {/* Badge */}
                  <span 
                    style={{ 
                      fontSize: 8, 
                      fontFamily: 'monospace', 
                      fontWeight: 'bold', 
                      padding: '2px 4px', 
                      backgroundColor: item.badgeBg, 
                      color: item.badgeColor, 
                      border: `1px solid ${item.badgeBorder}`,
                      letterSpacing: '0.4px',
                      flexShrink: 0,
                      marginTop: 1
                    }}
                  >
                    {item.badge}
                  </span>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                      <span style={{ fontWeight: 'bold', fontSize: 11, color: '#000' }}>
                        {item.role}
                      </span>
                      <span style={{ fontSize: 10, color: '#000080', fontWeight: 'bold' }}>
                        @ {item.company}
                      </span>
                      {item.tag && (
                        <span 
                          style={{ 
                            fontSize: 7.5, 
                            fontFamily: 'monospace', 
                            backgroundColor: '#fff', 
                            color: '#334155', 
                            padding: '1px 3px', 
                            border: '1px solid #94a3b8' 
                          }}
                        >
                          {item.tag}
                        </span>
                      )}
                    </div>

                    <div style={{ fontSize: 9, color: '#555', marginTop: 1, fontFamily: 'monospace' }}>
                      <span>{item.period}</span> • <span>{item.location}</span>
                    </div>
                  </div>
                </div>

                {/* Inspect Link Button */}
                {item.link && (
                  <a 
                    href={item.link} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="w95-btn"
                    style={{ 
                      fontSize: 9, 
                      padding: '2px 6px', 
                      textDecoration: 'none',
                      whiteSpace: 'nowrap',
                      fontWeight: 'bold',
                      color: '#000',
                      flexShrink: 0
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      playClickSound();
                    }}
                  >
                    {item.linkLabel || 'Inspect [↗]'}
                  </a>
                )}
              </div>

              {/* Description */}
              <div style={{ fontSize: 9.5, color: '#333', lineHeight: 1.35 }}>
                {item.description}
              </div>

              {/* Expanded Highlights / Key Deliverables */}
              {isExpanded && (
                <div style={{ borderTop: '1px dashed #a0a0a0', paddingTop: 4, marginTop: 1 }}>
                  <ul style={{ margin: '0 0 0 14px', padding: 0, fontSize: 9, color: '#222', lineHeight: 1.45 }}>
                    {item.highlights.map((h, i) => (
                      <li key={i} style={{ marginBottom: 2 }}>{h}</li>
                    ))}
                  </ul>

                  {/* Skills / Tech Chips */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3, marginTop: 5 }}>
                    {item.skills.map(skill => (
                      <span 
                        key={skill}
                        className="w95-box-sunken"
                        style={{ 
                          fontSize: 8, 
                          fontFamily: 'monospace', 
                          padding: '1px 4px', 
                          backgroundColor: '#f1f0eb',
                          color: '#1e293b'
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 5. Bottom Status Strip */}
      <div 
        className="w95-box-raised"
        style={{ 
          background: '#d4d0c8', 
          padding: '3px 6px', 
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
          Showing {filteredItems.length} records • Verified Career Log
        </span>

        <div style={{ display: 'flex', gap: 4 }}>
          {onNavigateToResume && (
            <button
              className="w95-btn"
              onClick={() => {
                playClickSound();
                onNavigateToResume();
              }}
              style={{ 
                fontSize: 9, 
                padding: '1px 6px', 
                fontWeight: 'bold', 
                color: '#000080' 
              }}
            >
              📄 Full Resume
            </button>
          )}

          <a 
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="w95-btn"
            onClick={() => playClickSound()}
            style={{ 
              textDecoration: 'none', 
              fontSize: 9, 
              padding: '1px 6px', 
              fontWeight: 'bold', 
              color: '#000' 
            }}
          >
            [↗] Open LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
};
