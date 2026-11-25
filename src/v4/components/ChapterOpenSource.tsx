import React from 'react';
import { GitPullRequest, Code2, Users } from 'lucide-react';

export const ChapterOpenSource: React.FC = () => {
  return (
    <section id="chapter-opensource" className="story-chapter-section">
      <div className="story-chapter-container">
        {/* Chapter Meta */}
        <div className="story-chapter-meta">
          <span className="story-chapter-num">CHAPTER 05 & 06</span>
          <span className="story-chapter-divider">—</span>
          <span className="story-chapter-theme">THE COMMONS & THE CRAFT</span>
        </div>

        {/* Chapter Headline */}
        <h2 className="story-chapter-title">
          Open source changed how I think about building.
        </h2>

        {/* Narrative Prose */}
        <div className="story-chapter-prose">
          <p>
            Working with existing codebases is a different challenge from starting a project from scratch. You have to understand architectural decisions made by people you've never met, navigate unfamiliar repository patterns, communicate your ideas, and make changes that fit into something much larger than your own work.
          </p>

          <p>
            Through open-source contributions, I've learned to appreciate the invisible work that goes into maintaining software long after its first release.
          </p>
        </div>

        {/* Open Source Principles Grid */}
        <div className="story-oss-grid">
          <div className="story-oss-card">
            <GitPullRequest size={20} className="oss-card-icon" />
            <h4>Empathy for Maintainers</h4>
            <p>Clear commit messages, isolated PR scopes, reproducible test cases, and respecting repository conventions.</p>
          </div>

          <div className="story-oss-card">
            <Code2 size={20} className="oss-card-icon" />
            <h4>Code as Communication</h4>
            <p>Writing code that can be read like a book by developers six months from now without head-scratching.</p>
          </div>

          <div className="story-oss-card">
            <Users size={20} className="oss-card-icon" />
            <h4>Software as Trust</h4>
            <p>When someone uses your library or tool, they are trusting your engineering decisions with their time.</p>
          </div>
        </div>

        {/* Editorial Pull Quote */}
        <blockquote className="story-pull-quote">
          <p className="quote-body">
            "Code isn't just something you write and move on from. It's something other people have to understand, use, improve, and trust."
          </p>
        </blockquote>

        {/* The Intersection Section (Chapter 06) */}
        <div className="story-intersection-block">
          <h3 className="intersection-title">
            Somewhere between systems and interfaces, I'm finding my thing.
          </h3>

          <p className="intersection-desc">
            I'm drawn to problems that make me curious enough to keep digging. That might mean exploring a system-level concept, experimenting with AI, designing a product interface, or building a tool that saves someone a little time.
          </p>

          <p className="intersection-desc">
            My interests don't always fit neatly into one category, and I don't think they need to. Computer science is broad enough to reward curiosity in unexpected directions. I'd rather explore those connections than limit myself to a single definition of what a developer should be.
          </p>

          {/* Graphical Intersection Pill Badges */}
          <div className="story-tags-cluster">
            <span className="story-tag">Full-Stack Systems</span>
            <span className="story-tag">Applied AI & Agents</span>
            <span className="story-tag">P2P Protocols</span>
            <span className="story-tag">Linux Internals</span>
            <span className="story-tag">UI/UX Design</span>
            <span className="story-tag">Developer Tooling</span>
          </div>
        </div>
      </div>
    </section>
  );
};
