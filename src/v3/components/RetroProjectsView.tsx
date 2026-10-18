import React from 'react';
import { projects } from '../../data';
import type { PostItem } from '../types';
import { playClickSound, playOpenWindowSound } from '../sound';

interface RetroProjectsViewProps {
  onSelectProject: (post: PostItem) => void;
}

export const RetroProjectsView: React.FC<RetroProjectsViewProps> = ({ onSelectProject }) => {
  return (
    <div 
      className="retro-content-container w95-box-sunken"
      style={{ 
        flexDirection: 'column', 
        overflowY: 'auto', 
        padding: '8px', 
        backgroundColor: '#c0c0c0',
        gap: '10px'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
        <span style={{ fontWeight: 'bold', fontSize: 11 }}>C:\PORTFOLIO\PROJECTS\ ({projects.length} Files)</span>
        <span style={{ fontSize: 10, color: '#444' }}>Status: ALL ACTIVE</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {projects.map((proj) => {
          const liveRow = proj.rows.find(r => r.key === 'live:');
          const srcRow = proj.rows.find(r => r.key === 'src:');

          const asPostItem: PostItem = {
            id: proj.id,
            title: `${proj.name} // ${proj.category}`,
            image: proj.thumbnail || '',
            category: proj.category,
            likes: 1250,
            date: 'OCTOBER 1998',
            caption: proj.paragraph,
            specs: proj.specs,
            externalUrl: liveRow?.link?.href || srcRow?.link?.href
          };

          return (
            <div 
              key={proj.id} 
              className="w95-box-raised" 
              style={{ padding: '8px', background: '#d4d0c8', display: 'flex', flexDirection: 'column', gap: 6 }}
            >
              {/* Project Card Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ color: '#000080', fontWeight: 'bold' }}>{proj.sym} {proj.number}</span>
                  <span style={{ fontWeight: 'bold', fontSize: 12 }}>{proj.name}</span>
                </div>
                <span 
                  style={{ 
                    fontSize: 9, 
                    fontWeight: 'bold',
                    padding: '1px 5px',
                    background: proj.status === 'LIVE' ? '#008000' : '#806000',
                    color: '#fff',
                    borderRadius: 1
                  }}
                >
                  {proj.status}
                </span>
              </div>

              {/* Thumbnail Image or Blank Placeholder */}
              {proj.thumbnail ? (
                <div 
                  className="w95-box-sunken retro-project-thumb-frame" 
                  style={{ width: '100%', height: 160, overflow: 'hidden', cursor: 'pointer', background: '#000', position: 'relative' }}
                  onClick={() => {
                    playOpenWindowSound();
                    onSelectProject(asPostItem);
                  }}
                  title="Click to inspect in Post Viewer"
                >
                  <img 
                    src={proj.thumbnail} 
                    alt={proj.name} 
                    className="retro-project-thumb-img"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              ) : (
                <div 
                  className="w95-box-sunken" 
                  style={{ 
                    width: '100%', 
                    height: 90, 
                    display: 'flex', 
                    flexDirection: 'column',
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    backgroundColor: '#11141c',
                    color: '#8b949e',
                    border: '2px solid #808080',
                    boxShadow: 'inset 1px 1px 0px #000, inset -1px -1px 0px #2a3245',
                    cursor: 'pointer',
                    gap: 4
                  }}
                  onClick={() => {
                    playOpenWindowSound();
                    onSelectProject(asPostItem);
                  }}
                  title="Click to inspect in Post Viewer"
                >
                  <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#64748b', letterSpacing: '0.5px' }}>
                    [ NO PREVIEW ATTACHED ]
                  </span>
                  <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#fbbf24', fontWeight: 'bold' }}>
                    frontend to be build later
                  </span>
                </div>
              )}

              {/* Description */}
              <div style={{ fontSize: 11, color: '#111', lineHeight: 1.35 }}>
                {proj.desc}
              </div>

              {/* Specs Grid */}
              <div 
                className="w95-box-sunken" 
                style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(2, 1fr)', 
                  gap: 4, 
                  padding: '4px 6px', 
                  background: '#e8e8e8', 
                  fontSize: 10 
                }}
              >
                {proj.specs.slice(0, 4).map(s => (
                  <div key={s.label}>
                    <strong>{s.label}:</strong> {s.value}
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6, marginTop: 2 }}>
                {liveRow?.link && (
                  <a 
                    href={liveRow.link.href} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="w95-btn"
                    onClick={() => playClickSound()}
                  >
                    Launch Live &gt;&gt;
                  </a>
                )}

                {srcRow?.link && (
                  <a 
                    href={srcRow.link.href} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="w95-btn"
                    onClick={() => playClickSound()}
                  >
                    Source Code
                  </a>
                )}

                <button 
                  className="w95-btn"
                  onClick={() => {
                    playOpenWindowSound();
                    onSelectProject(asPostItem);
                  }}
                >
                  Specs...
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
