import React, { useState, useMemo } from 'react';
import { profile, projects } from '../../data';
import { playClickSound } from '../sound';
import { 
  LogoGithub, 
  LogoLinkedIn, 
  LogoPdf, 
  LogoX, 
  LogoLeetCode, 
  LogoCodeforces, 
  LogoGmail 
} from '../RetroIcons';

interface SearchViewProps {
  onSelectProject?: (project: unknown) => void;
}

interface ProfileLink {
  id: string;
  name: string;
  handle: string;
  category: 'social' | 'code' | 'work' | 'document';
  tag: string;
  url: string;
  badge: string;
  desc: string;
}

const PROFILE_LINKS: ProfileLink[] = [
  {
    id: 'github',
    name: 'GitHub Repositories',
    handle: `@${profile.githubHandle}`,
    category: 'code',
    tag: 'GH',
    url: profile.githubUrl,
    badge: 'Open Source',
    desc: 'Public repositories, Grid 3D, Miki companion, Ripple mesh, and contributions.'
  },
  {
    id: 'linkedin',
    name: 'LinkedIn Profile',
    handle: profile.linkedinLabel,
    category: 'work',
    tag: 'IN',
    url: profile.linkedinUrl,
    badge: 'Network',
    desc: 'Work experience, Frontend SDE at Workik, education at KIIT, and endorsements.'
  },
  {
    id: 'resume',
    name: 'Resume / CV (PDF)',
    handle: 'Yash_Gupta_Resume.pdf',
    category: 'document',
    tag: 'PDF',
    url: profile.resumeUrl,
    badge: 'Document',
    desc: 'Systems engineering background, technical stack, and internship credentials.'
  },
  {
    id: 'twitter',
    name: 'Twitter / X',
    handle: profile.twitterHandle,
    category: 'social',
    tag: 'X',
    url: profile.twitterUrl,
    badge: 'Broadcast',
    desc: 'Building in public, AI agent experiments, and engineering discussions.'
  },
  {
    id: 'leetcode',
    name: 'LeetCode Profile',
    handle: profile.leetcodeHandle,
    category: 'code',
    tag: 'LC',
    url: profile.leetcodeUrl,
    badge: 'Algorithms',
    desc: 'Problem solving, competitive algorithms, and data structures practice.'
  },
  {
    id: 'codeforces',
    name: 'Codeforces',
    handle: profile.codeforcesHandle,
    category: 'code',
    tag: 'CF',
    url: profile.codeforcesUrl,
    badge: 'Contests',
    desc: 'Rated contests, dynamic programming, graph theory, and mathematical problem solving.'
  },
  {
    id: 'email',
    name: 'Gmail Contact',
    handle: profile.email,
    category: 'social',
    tag: 'MAIL',
    url: `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${encodeURIComponent('Collaboration / Opportunity')}`,
    badge: 'Direct Mail',
    desc: 'Direct email channel for engineering opportunities, internships, and partnerships.'
  }
];

const SKILLS_LIST = [
  'TypeScript', 'Python', 'C++', 'Kotlin', 'SQL', 'React', 'Three.js / R3F',
  'Rapier 3D', 'Node.js', 'Next.js', 'ESP32', 'Bluetooth LE', 'Distributed Protocols', 'Linux'
];

const renderProfileLogo = (id: string, fallbackTag: string) => {
  switch (id) {
    case 'github':
      return <LogoGithub size={18} />;
    case 'linkedin':
      return <LogoLinkedIn size={18} />;
    case 'resume':
      return <LogoPdf size={18} />;
    case 'twitter':
      return <LogoX size={18} />;
    case 'leetcode':
      return <LogoLeetCode size={18} />;
    case 'codeforces':
      return <LogoCodeforces size={18} />;
    case 'email':
      return <LogoGmail size={18} />;
    default:
      return <span>{fallbackTag}</span>;
  }
};

export const SearchView: React.FC<SearchViewProps> = () => {
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'profiles' | 'projects' | 'skills'>('all');

  const filteredProfiles = useMemo(() => {
    if (filterType === 'projects' || filterType === 'skills') return [];
    if (!query.trim()) return PROFILE_LINKS;
    const q = query.toLowerCase();
    return PROFILE_LINKS.filter(p => 
      p.name.toLowerCase().includes(q) ||
      p.handle.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.badge.toLowerCase().includes(q)
    );
  }, [query, filterType]);

  const filteredProjects = useMemo(() => {
    if (filterType === 'profiles' || filterType === 'skills') return [];
    if (!query.trim() && filterType !== 'projects') return [];
    const q = query.toLowerCase();
    return projects.filter(p => 
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q)
    );
  }, [query, filterType]);

  const filteredSkills = useMemo(() => {
    if (filterType === 'profiles' || filterType === 'projects') return [];
    if (!query.trim() && filterType !== 'skills') return [];
    const q = query.toLowerCase();
    return SKILLS_LIST.filter(s => s.toLowerCase().includes(q));
  }, [query, filterType]);

  const handleCopy = (text: string) => {
    playClickSound();
    navigator.clipboard.writeText(text);
    alert(`Copied "${text}" to clipboard.`);
  };

  return (
    <div 
      className="retro-content-container w95-box-sunken"
      style={{
        flexDirection: 'column',
        overflowY: 'auto',
        padding: '8px',
        backgroundColor: '#c0c0c0',
        gap: '8px'
      }}
    >
      {/* Search Input Bar (Zero Emojis) */}
      <div className="w95-box-raised" style={{ padding: '6px', background: '#d4d0c8', display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontWeight: 'bold', fontSize: 11 }}>FIND:</span>
          <input 
            type="text"
            className="w95-box-sunken"
            style={{ 
              flex: 1, 
              padding: '4px 6px', 
              fontSize: 11, 
              fontFamily: 'monospace',
              outline: 'none'
            }}
            placeholder="Type profile, project, or skill name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          {query && (
            <button 
              className="w95-btn" 
              style={{ padding: '2px 6px', fontSize: 10 }}
              onClick={() => { playClickSound(); setQuery(''); }}
            >
              Clear
            </button>
          )}
        </div>

        {/* Filter Buttons */}
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          {(['all', 'profiles', 'projects', 'skills'] as const).map(f => (
            <button 
              key={f}
              className={`w95-btn ${filterType === f ? 'pressed' : ''}`}
              style={{ fontSize: 9, padding: '2px 8px', textTransform: 'capitalize' }}
              onClick={() => { playClickSound(); setFilterType(f); }}
            >
              {f === 'all' ? 'All Results' : f}
            </button>
          ))}
        </div>
      </div>

      {/* Profiles & Accounts Section */}
      {filteredProfiles.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ fontSize: 11, fontWeight: 'bold', color: '#111', display: 'flex', justifyContent: 'space-between' }}>
            <span>PROFILES & CHANNELS ({filteredProfiles.length})</span>
            <span style={{ fontSize: 10, color: '#444' }}>Direct Links</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {filteredProfiles.map(link => (
              <div 
                key={link.id}
                className="w95-box-raised"
                style={{ 
                  padding: '6px 8px', 
                  background: '#dfdfdf',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                  <div 
                    className="w95-box-sunken" 
                    style={{ 
                      width: 32, 
                      height: 28, 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      background: '#fff',
                      flexShrink: 0
                    }}
                    title={link.name}
                  >
                    {renderProfileLogo(link.id, link.tag)}
                  </div>

                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontWeight: 'bold', fontSize: 11, whiteSpace: 'nowrap' }}>
                        {link.name}
                      </span>
                      <span style={{ fontSize: 8, padding: '1px 4px', background: '#000080', color: '#fff' }}>
                        {link.badge}
                      </span>
                    </div>
                    <div style={{ fontSize: 10, color: '#000080', fontWeight: 'bold', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {link.handle}
                    </div>
                    <div style={{ fontSize: 9, color: '#444', marginTop: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {link.desc}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
                  <button 
                    className="w95-btn"
                    style={{ padding: '2px 5px', fontSize: 9 }}
                    onClick={() => handleCopy(link.url)}
                    title="Copy URL"
                  >
                    Copy
                  </button>
                  <a 
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="w95-btn"
                    style={{ padding: '2px 6px', fontSize: 9, fontWeight: 'bold', textDecoration: 'none' }}
                    onClick={() => playClickSound()}
                  >
                    Open &gt;&gt;
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects Results */}
      {filteredProjects.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 2 }}>
          <div style={{ fontSize: 11, fontWeight: 'bold', color: '#111' }}>
            MATCHING PROJECTS ({filteredProjects.length})
          </div>
          {filteredProjects.map(proj => (
            <div key={proj.id} className="w95-box-raised" style={{ padding: 6, background: '#dfdfdf' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 'bold', fontSize: 11 }}>[{proj.number}] {proj.name}</span>
                <span style={{ fontSize: 9, color: '#000080' }}>{proj.category}</span>
              </div>
              <div style={{ fontSize: 10, color: '#333', marginTop: 2 }}>{proj.desc}</div>
            </div>
          ))}
        </div>
      )}

      {/* Skills Results */}
      {filteredSkills.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 2 }}>
          <div style={{ fontSize: 11, fontWeight: 'bold', color: '#111' }}>
            TECHNICAL SKILLS
          </div>
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            {filteredSkills.map(s => (
              <span key={s} className="w95-box-raised" style={{ padding: '2px 6px', fontSize: 10, background: '#fff' }}>
                {s}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
