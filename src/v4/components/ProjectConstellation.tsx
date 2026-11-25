import React, { useState } from 'react';
import { projects, type Project } from '../../data';
import { ExternalLink } from 'lucide-react';
import { GithubIcon } from './StoryIcons';
import { playPaperClick } from '../storyAudio';

export const ProjectConstellation: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(projects[0]);

  return (
    <div className="constellation-wrapper">
      {/* Constellation Canvas & Nodes (like download.jfif) */}
      <div className="constellation-diagram">
        {/* Curved connecting SVG lines */}
        <svg className="constellation-lines" viewBox="0 0 800 480" fill="none" preserveAspectRatio="none">
          <path d="M 400 240 Q 220 160 140 100" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.25" />
          <path d="M 400 240 Q 580 160 660 110" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.25" />
          <path d="M 400 240 Q 180 290 120 380" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.25" />
          <path d="M 400 240 Q 400 380 400 420" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.25" />
          <path d="M 400 240 Q 620 320 680 390" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.25" />
          <path d="M 400 240 Q 400 90 400 50" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.25" />
        </svg>

        {/* Center Focal Point */}
        <div className="constellation-center-hub">
          <span className="hub-tag">EXPERIMENTS & ARTIFACTS</span>
          <h4 className="hub-title">Built with First Principles</h4>
          <span className="hub-hint">Select any node below to inspect</span>
        </div>

        {/* Floating Constellation Nodes */}
        <div className="constellation-nodes-grid">
          {projects.map((proj) => {
            const isSelected = selectedProject?.id === proj.id;
            return (
              <button
                key={proj.id}
                className={`constellation-card ${isSelected ? 'selected' : ''}`}
                onClick={() => {
                  playPaperClick();
                  setSelectedProject(proj);
                }}
              >
                <div className="card-barcode-art">
                  <span className="bar b1" />
                  <span className="bar b2" />
                  <span className="bar b3" />
                  <span className="bar b4" />
                  <span className="bar b5" />
                  <span className="bar b6" />
                </div>
                <div className="card-info">
                  <span className="card-category">{proj.category}</span>
                  <span className="card-name">{proj.name}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Project Dynamic Showcase (Clean, Minimal, No Code Bloat) */}
      {selectedProject && (
        <div className="constellation-detail-panel">
          <div className="detail-panel-header">
            <div>
              <span className="detail-category">{selectedProject.category}</span>
              <h3 className="detail-title">{selectedProject.name}</h3>
            </div>
            <span className="detail-status">{selectedProject.status}</span>
          </div>

          <p className="detail-desc">{selectedProject.desc}</p>
          <p className="detail-paragraph">{selectedProject.paragraph}</p>

          <div className="detail-specs-row">
            {selectedProject.specs.map((spec, sIdx) => (
              <div key={sIdx} className="detail-spec-chip">
                <span className="spec-label">{spec.label}</span>
                <span className="spec-value">{spec.value}</span>
              </div>
            ))}
          </div>

          <div className="detail-links-row">
            {selectedProject.rows.map((row, rIdx) => {
              if (row.link) {
                const isLive = row.key.includes('live');
                return (
                  <a
                    key={rIdx}
                    href={row.link.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`detail-action-btn ${isLive ? 'primary' : 'secondary'}`}
                    onClick={playPaperClick}
                  >
                    {isLive ? <ExternalLink size={13} /> : <GithubIcon size={13} />}
                    <span>{isLive ? 'Visit Live Project' : 'View Source on GitHub'}</span>
                  </a>
                );
              }
              return null;
            })}
          </div>
        </div>
      )}
    </div>
  );
};
