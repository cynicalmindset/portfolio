import React, { useState, useEffect } from 'react';
import { Terminal, Cpu, Activity, RefreshCw } from 'lucide-react';
import { GithubIcon } from './StoryIcons';
import { playPaperClick } from '../storyAudio';

export const ChapterKairos: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'monitor' | 'threads' | 'efficiency'>('monitor');
  const [cpuUsage, setCpuUsage] = useState(14.2);
  const [memUsage, setMemUsage] = useState(182);

  // Live fluctuating telemetry simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setCpuUsage(+(12 + Math.random() * 8).toFixed(1));
      setMemUsage(Math.floor(175 + Math.random() * 15));
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="chapter-kairos" className="story-chapter-section story-highlight-section">
      <div className="story-chapter-container">
        {/* Chapter Meta */}
        <div className="story-chapter-meta">
          <span className="story-chapter-num">CHAPTER 03</span>
          <span className="story-chapter-divider">—</span>
          <span className="story-chapter-theme">SYSTEM SPOTLIGHT</span>
        </div>

        {/* Chapter Headline */}
        <h2 className="story-chapter-title">
          Kairos — making more out of the tools we already have.
        </h2>

        {/* Narrative Prose */}
        <div className="story-chapter-prose">
          <p>
            What began as an exploration of terminal-based collaboration grew into a broader experiment in developer tooling. Kairos brings together the idea of working directly from the terminal with tools for collaboration and system monitoring.
          </p>

          <p>
            The motivation is simple: <strong>developers shouldn't need a separate bloated application for every little thing.</strong> Whether it's communicating with other developers or understanding CPU and memory usage, there's value in bringing useful functionality closer to where the work happens.
          </p>

          <p>
            There's also a deeper problem I'm interested in: <em>making software more practical for people working on limited hardware.</em> Not everyone has a powerful machine, and good tooling shouldn't assume they do.
          </p>
        </div>

        {/* Interactive Kairos Terminal Simulator Widget */}
        <div className="story-terminal-simulator">
          <div className="terminal-sim-header">
            <div className="terminal-dots">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
            </div>
            <div className="terminal-sim-title">
              <Terminal size={13} />
              <span>kairos-core // telemetry engine (C++)</span>
            </div>
            <a
              href="https://github.com/cynicalmindset/Kairos"
              target="_blank"
              rel="noreferrer"
              className="terminal-src-link"
              onClick={playPaperClick}
            >
              <GithubIcon size={12} />
              <span>cynicalmindset/Kairos</span>
            </a>
          </div>

          <div className="terminal-tabs-bar">
            <button
              className={`term-tab ${activeTab === 'monitor' ? 'active' : ''}`}
              onClick={() => {
                playPaperClick();
                setActiveTab('monitor');
              }}
            >
              <Activity size={13} />
              <span>Process Telemetry</span>
            </button>
            <button
              className={`term-tab ${activeTab === 'threads' ? 'active' : ''}`}
              onClick={() => {
                playPaperClick();
                setActiveTab('threads');
              }}
            >
              <Cpu size={13} />
              <span>Thread Profiler</span>
            </button>
            <button
              className={`term-tab ${activeTab === 'efficiency' ? 'active' : ''}`}
              onClick={() => {
                playPaperClick();
                setActiveTab('efficiency');
              }}
            >
              <RefreshCw size={13} />
              <span>Low-Hardware Optimization</span>
            </button>
          </div>

          <div className="terminal-sim-body">
            {activeTab === 'monitor' && (
              <div className="terminal-code-block">
                <p className="code-line prompt">$ kairos telemetry --daemon --live</p>
                <p className="code-line info">[KAIROS ENGINE] Initialized zero-overhead syscall probe on Linux x86_64</p>
                <p className="code-line success">✓ CPU Core Allocation: 4/4 threads pinned</p>
                <p className="code-line stat">
                  → System CPU Utilization: <strong className="glow-green">{cpuUsage}%</strong> (Optimal &lt; 25%)
                </p>
                <p className="code-line stat">
                  → Resident Memory Footprint: <strong className="glow-cyan">{memUsage} MB</strong> (Target &lt; 256MB)
                </p>
                <p className="code-line log">[0.02ms] Thread-pool scheduler dispatched 12 background tasks</p>
                <p className="code-line log">[0.05ms] Zero UI bloat — pure terminal stream with zero electron overhead</p>
              </div>
            )}

            {activeTab === 'threads' && (
              <div className="terminal-code-block">
                <p className="code-line prompt">$ kairos threads --inspect --verbose</p>
                <p className="code-line info">THREAD_ID | STATE      | PRIORITY | CYCLES/SEC | LATENCY</p>
                <p className="code-line">th_001    | RUNNING    | HIGH     | 4.2 GHz    | 0.08ms</p>
                <p className="code-line">th_002    | ASYNC_IO   | NORMAL   | 2.8 GHz    | 0.12ms</p>
                <p className="code-line">th_003    | BACKGROUND | LOW      | 1.1 GHz    | 0.35ms</p>
                <p className="code-line success">✓ No deadlocks detected across 32 concurrent mutex locks</p>
              </div>
            )}

            {activeTab === 'efficiency' && (
              <div className="terminal-code-block">
                <p className="code-line prompt">$ kairos benchmark --compare-electron</p>
                <p className="code-line warning">BENCHMARK: Typical Dev GUI App vs Kairos CLI Engine</p>
                <p className="code-line">Memory: Standard GUI = 850 MB | Kairos = 14 MB (60x lighter)</p>
                <p className="code-line">Cold Boot: Standard GUI = 2.4s   | Kairos = 18ms (130x faster)</p>
                <p className="code-line success">★ Designed for developers running on constrained laptops & budget VPS</p>
              </div>
            )}
          </div>
        </div>

        {/* Editorial Pull Quote */}
        <blockquote className="story-pull-quote">
          <p className="quote-body">
            "I find it interesting when a small engineering decision can make an entire workflow simpler."
          </p>
        </blockquote>
      </div>
    </section>
  );
};
