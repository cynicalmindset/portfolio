import React, { useState } from 'react';
import { Eye, Binary } from 'lucide-react';
import { playPaperClick } from '../storyAudio';

export const ChapterSystems: React.FC = () => {
  const [lensMode, setLensMode] = useState<'interface' | 'machinery'>('interface');

  return (
    <section id="chapter-systems" className="story-chapter-section">
      <div className="story-chapter-container">
        {/* Chapter Meta */}
        <div className="story-chapter-meta">
          <span className="story-chapter-num">CHAPTER 04</span>
          <span className="story-chapter-divider">—</span>
          <span className="story-chapter-theme">THE DUAL PERSPECTIVE</span>
        </div>

        {/* Chapter Headline */}
        <h2 className="story-chapter-title">
          I like the parts of technology most people never see.
        </h2>

        {/* Narrative Prose */}
        <div className="story-chapter-prose">
          <p>
            The interface is only one part of the story. Underneath it are processes, memory allocation, network protocols, filesystems, databases, and countless architectural decisions that determine how software really behaves under load.
          </p>

          <p>
            That's the side of computing I keep coming back to. Exploring Linux, experimenting with C++, understanding system behavior, and building command-line tools let me get closer to those fundamentals.
          </p>

          <p>
            At the same time, I deeply enjoy designing interfaces and thinking about how people interact with software. <strong>I don't see engineering and design as competing interests.</strong> One determines how something works. The other helps determine how it feels to use.
          </p>
        </div>

        {/* Interactive Dual Lens Lens Viewer */}
        <div className="story-dual-lens-card">
          <div className="dual-lens-toggle-bar">
            <button
              className={`lens-toggle-btn ${lensMode === 'interface' ? 'active' : ''}`}
              onClick={() => {
                playPaperClick();
                setLensMode('interface');
              }}
            >
              <Eye size={15} />
              <span>Lens 1: The Human Interface</span>
            </button>

            <button
              className={`lens-toggle-btn ${lensMode === 'machinery' ? 'active' : ''}`}
              onClick={() => {
                playPaperClick();
                setLensMode('machinery');
              }}
            >
              <Binary size={15} />
              <span>Lens 2: The Underlying Machinery</span>
            </button>
          </div>

          <div className="dual-lens-display">
            {lensMode === 'interface' ? (
              <div className="lens-content interface-view">
                <div className="lens-badge">DESIGN & INTERACTION</div>
                <h4 className="lens-title">How it feels to use</h4>
                <div className="lens-points">
                  <div className="lens-point-item">
                    <span className="point-dot" />
                    <div>
                      <strong>Cognitive Load Minimization:</strong> Clean typographic hierarchy and whitespace so developers never feel overwhelmed.
                    </div>
                  </div>
                  <div className="lens-point-item">
                    <span className="point-dot" />
                    <div>
                      <strong>Micro-Interactions:</strong> Tactile soundscapes, smooth inertial scrolling, and responsive hover feedback that reward exploration.
                    </div>
                  </div>
                  <div className="lens-point-item">
                    <span className="point-dot" />
                    <div>
                      <strong>Spatial Clarity:</strong> Presenting complex state in intuitive visual cards rather than endless disjointed spreadsheets.
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="lens-content machinery-view">
                <div className="lens-badge machinery">SYSTEMS & ARCHITECTURE</div>
                <h4 className="lens-title">How it actually works</h4>
                <div className="lens-points">
                  <div className="lens-point-item">
                    <span className="point-dot machinery" />
                    <div>
                      <strong>Syscalls & Kernel Boundaries:</strong> Understanding cost of context switching, thread pools, and cache invalidation.
                    </div>
                  </div>
                  <div className="lens-point-item">
                    <span className="point-dot machinery" />
                    <div>
                      <strong>Memory & Zero Allocations:</strong> Avoiding garbage collection spikes in performance-critical monitoring loops.
                    </div>
                  </div>
                  <div className="lens-point-item">
                    <span className="point-dot machinery" />
                    <div>
                      <strong>Event-Driven Protocols:</strong> BLE GATT mesh replication, asynchronous I/O multiplexing via epoll/kqueue.
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Editorial Pull Quote */}
        <blockquote className="story-pull-quote">
          <p className="quote-body">
            "The best tools make complicated things feel simple without making the underlying engineering any less interesting."
          </p>
        </blockquote>
      </div>
    </section>
  );
};
