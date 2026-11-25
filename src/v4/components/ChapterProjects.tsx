import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { GithubIcon } from './StoryIcons';
import { projects } from '../../data';
import { playPaperClick } from '../storyAudio';

export const ChapterProjects: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('ALL');

  const categories = ['ALL', 'Web & 3D', 'Hardware & AI', 'Protocols & Systems', 'Developer Tools'];

  const filteredProjects = selectedFilter === 'ALL'
    ? projects
    : projects.filter((p) => p.category === selectedFilter);

  return (
    <section id="chapter-projects" className="story-chapter-section">
      <div className="story-chapter-container">
        {/* Chapter Meta */}
        <div className="story-chapter-meta">
          <span className="story-chapter-num">CHAPTER 02</span>
          <span className="story-chapter-divider">—</span>
          <span className="story-chapter-theme">THE SPECIMENS</span>
        </div>

        {/* Chapter Headline */}
        <h2 className="story-chapter-title">
          From writing code to building things that matter.
        </h2>

        {/* Narrative Prose */}
        <div className="story-chapter-prose">
          <p>
            Over time, my curiosity started taking shape as actual projects. I've built mobile applications, explored product design, experimented with AI, developed developer tools, and contributed to open-source software.
          </p>

          <p>
            Each project came with a different problem to solve. Sometimes it was figuring out the right architecture. Sometimes it was making an interface feel right. Other times, it meant digging through documentation until something finally clicked.
          </p>

          <p>
            The technologies changed, but the motivation stayed the same. I like taking an idea, understanding the problem behind it, and turning it into something real.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="story-filter-pills">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`story-filter-btn ${selectedFilter === cat ? 'active' : ''}`}
              onClick={() => {
                playPaperClick();
                setSelectedFilter(cat);
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Exhibit Cards */}
        <div className="story-projects-grid">
          {filteredProjects.map((proj) => (
            <article key={proj.id} className="story-project-card">
              <div className="project-card-header">
                <div className="project-card-badge">
                  <span className="project-cat">{proj.category}</span>
                  <span className={`project-status ${proj.status.toLowerCase().replace(' ', '-')}`}>
                    {proj.status}
                  </span>
                </div>
                <span className="project-number">#{proj.number}</span>
              </div>

              {proj.thumbnail && (
                <div className="project-thumbnail-wrapper">
                  <img src={proj.thumbnail} alt={proj.name} className="project-thumb-img" loading="lazy" />
                </div>
              )}

              <h3 className="project-card-title">{proj.name}</h3>
              <p className="project-card-desc">{proj.desc}</p>
              <p className="project-card-paragraph">{proj.paragraph}</p>

              {/* Specs Pills */}
              <div className="project-card-specs">
                {proj.specs.map((spec, sIdx) => (
                  <div key={sIdx} className="project-spec-item">
                    <span className="spec-label">{spec.label}:</span>
                    <span className="spec-val">{spec.value}</span>
                  </div>
                ))}
              </div>

              {/* Action Links */}
              <div className="project-card-footer">
                {proj.rows.map((row, rIdx) => {
                  if (row.link) {
                    const isLive = row.key.includes('live');
                    return (
                      <a
                        key={rIdx}
                        href={row.link.href}
                        target="_blank"
                        rel="noreferrer"
                        className={`project-link-btn ${isLive ? 'live-btn' : 'src-btn'}`}
                        onClick={playPaperClick}
                      >
                        {isLive ? <ExternalLink size={13} /> : <GithubIcon size={13} />}
                        <span>{isLive ? 'Visit Live Demo' : 'View Source Code'}</span>
                      </a>
                    );
                  }
                  return null;
                })}
              </div>
            </article>
          ))}
        </div>

        {/* Chapter Pull Quote */}
        <blockquote className="story-pull-quote">
          <p className="quote-body">
            "Not everything needs to become a startup. Not every experiment needs an audience. Sometimes, building something just because you want to understand it is reason enough."
          </p>
        </blockquote>
      </div>
    </section>
  );
};
