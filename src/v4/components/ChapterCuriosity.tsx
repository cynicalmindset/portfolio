import React, { useState } from 'react';
import { ArrowRight, Code, Database, Server, Terminal, Cpu } from 'lucide-react';
import { playPaperClick } from '../storyAudio';

const RABBIT_HOLE_STEPS = [
  {
    id: 'web',
    title: 'Web Development',
    icon: <Code size={16} />,
    note: 'Started with HTML, CSS, React, and DOM rendering. Creating buttons that did things was magical.',
  },
  {
    id: 'backend',
    title: 'Backend Systems',
    icon: <Server size={16} />,
    note: 'Realized interfaces need brains. Built Express APIs, authentication flows, REST endpoints, and workers.',
  },
  {
    id: 'databases',
    title: 'Databases & State',
    icon: <Database size={16} />,
    note: 'Discovered SQL, indexing, distributed caching, and how data persists reliably without corruption.',
  },
  {
    id: 'linux',
    title: 'Linux & Internals',
    icon: <Terminal size={16} />,
    note: 'Ditched the GUI comfort zone. Explored shell scripting, daemon processes, permissions, and syscalls.',
  },
  {
    id: 'systems',
    title: 'Systems & Tooling',
    icon: <Cpu size={16} />,
    note: 'C++, memory layouts, CPU thread profiling, Bluetooth LE protocols, and developer CLI tools.',
  },
];

export const ChapterCuriosity: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="chapter-curiosity" className="story-chapter-section">
      <div className="story-chapter-container">
        {/* Chapter Index Pill */}
        <div className="story-chapter-meta">
          <span className="story-chapter-num">CHAPTER 01</span>
          <span className="story-chapter-divider">—</span>
          <span className="story-chapter-theme">THE DESCENT</span>
        </div>

        {/* Chapter Headline */}
        <h2 className="story-chapter-title">
          Curiosity has a funny way of getting out of hand.
        </h2>

        {/* Narrative Paragraphs */}
        <div className="story-chapter-prose">
          <p>
            One project led to another. Web development introduced me to backend systems. Backend systems led me to databases, Linux, system programming, and eventually the internals of the tools I used every day.
          </p>

          <p>
            Every answer came with ten new questions. There were bugs that made no sense, builds that refused to work, and plenty of moments where the solution was embarrassingly simple.
          </p>

          <p>
            But that's the thing about building. You learn things you probably wouldn't have understood by just watching someone else do them.
          </p>
        </div>

        {/* Interactive Rabbit Hole Timeline */}
        <div className="story-rabbit-hole-card">
          <div className="story-card-label">
            <span>THE CURIOSITY CHAIN // CLICK EACH STEP</span>
          </div>

          <div className="story-chain-steps">
            {RABBIT_HOLE_STEPS.map((step, idx) => (
              <React.Fragment key={step.id}>
                <button
                  className={`story-step-btn ${activeStep === idx ? 'active' : ''}`}
                  onClick={() => {
                    playPaperClick();
                    setActiveStep(idx);
                  }}
                >
                  <span className="step-icon">{step.icon}</span>
                  <span className="step-title">{step.title}</span>
                </button>
                {idx < RABBIT_HOLE_STEPS.length - 1 && (
                  <ArrowRight size={14} className="step-arrow" />
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="story-step-detail">
            <span className="step-detail-tag">STAGE 0{activeStep + 1} OF 05</span>
            <p className="step-detail-text">{RABBIT_HOLE_STEPS[activeStep].note}</p>
          </div>
        </div>

        {/* Editorial Pull Quote */}
        <blockquote className="story-pull-quote">
          <p className="quote-body">
            "I'd rather break something trying to understand it than never find out how it works."
          </p>
        </blockquote>
      </div>
    </section>
  );
};
