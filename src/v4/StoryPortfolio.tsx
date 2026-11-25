import React, { useState } from 'react';
import { Sun, Moon, Copy, Check, FileText, BookOpen, Layers } from 'lucide-react';
import { FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa';
import confetti from 'canvas-confetti';
import { playPaperClick } from './storyAudio';
import { JaceProjectRow } from './components/JaceProjectRow';
import type { JaceProject } from './components/JaceProjectRow';
import { StoryChapter } from './components/StoryChapter';
import type { StoryChapterData } from './components/StoryChapter';
import { JaceBookshelfRow } from './components/JaceBookshelfRow';
import { Bookshelf } from './components/Bookshelf';
import type { Book } from './components/Bookshelf';
import { InteractiveYashPfp, YashQuoteDrawer } from './components/InteractiveYashPfp';

import kairosImg from '../assets/Projects/kairos.png';
import gridImg from '../assets/Projects/grid.png';
import mikiImg from '../assets/Projects/miki.png';
import profileImg from '../assets/profile.png';
import resumePdf from '../assets/resume.pdf';

// ============================================================================
// DATA: Selected Work (5 Core Projects Requested)
// ============================================================================
const PROJECTS: JaceProject[] = [
  {
    id: 'kairos',
    title: 'Kairos',
    subtitle: 'Terminal Developer Environment & System Telemetry Daemon.',
    date: '2026',
    category: 'Systems & Protocols',
    description: 'Terminal-first collaboration, system telemetry, and session multiplexing built for lean machines. Unifies real-time communication, CPU/memory profiling, and raw PTY stream multiplexing directly in the CLI.',
    image: kairosImg,
    tags: ['C++', 'Linux PTY', 'WebSockets', 'Telemetry', 'CLI'],
    github: 'https://github.com/cynicalmindset/kairos',
    highlights: [
      'Low-latency C++ daemon with asynchronous event loops and raw PTY multiplexing.',
      'Runs comfortably on machines with as little as 512MB RAM without Electron overhead.',
    ],
  },
  {
    id: 'genkai',
    title: 'Genkai',
    subtitle: 'Developer-focused project benchmarking and performance analysis tool.',
    date: '2025',
    category: 'Benchmarking & Profiling',
    description: 'Developer-focused project benchmarking and performance analysis tool designed to measure latency distributions, process memory footprints, and bottleneck regressions before production deployment.',
    image: gridImg,
    tags: ['Go', 'TypeScript', 'eBPF', 'Metrics', 'Benchmarking'],
    github: 'https://github.com/cynicalmindset',
    highlights: [
      'High-resolution microsecond timer hooks and live memory variance monitoring.',
      'Headless CI profiling reports and interactive CLI summary charts.',
    ],
  },
  {
    id: 'grid-3d',
    title: 'Grid 3D',
    subtitle: 'Procedural WebGL metropolis generated from Git activity.',
    date: '2025',
    category: 'Graphics & WebGL',
    description: 'Procedurally generated 3D architectural city where every skyscraper, skyscraper height, and lighting tier mirrors the cadence of open-source git commits.',
    image: gridImg,
    tags: ['Three.js', 'WebGL', 'GLSL Shaders', 'TypeScript', 'React'],
    github: 'https://github.com/cynicalmindset',
    highlights: [
      'Custom procedural mesh generation with dynamic vertex buffer batching.',
      'Atmospheric volumetric bloom, tilt-shift camera controls, and smooth orbit physics.',
    ],
  },
  {
    id: 'miki',
    title: 'Miki AI',
    subtitle: 'Autonomous tool-calling agent and execution orchestrator.',
    date: '2025',
    category: 'AI & Automation',
    description: 'Lightweight agentic execution loop capable of parsing complex natural language directives into multi-step tool calls, terminal validations, and structured outputs.',
    image: mikiImg,
    tags: ['TypeScript', 'Gemini API', 'Tool Calling', 'Node.js'],
    github: 'https://github.com/cynicalmindset',
    highlights: [
      'Autonomous fallback routing and reflection loop on unexpected execution errors.',
      'Zero external weight framework with pure typed MCP interfaces.',
    ],
  },
  {
    id: 'mlsa-community',
    title: 'MLSA Community',
    subtitle: 'Cross-platform community platform for Microsoft Learn Student Ambassadors.',
    date: '2024',
    category: 'Mobile & Community',
    description: 'Full-stack cross-platform application connecting hundreds of student developers, chapter events, and technical workshops across campus.',
    image: kairosImg,
    tags: ['React Native', 'Tailwind', 'Node.js', 'PostgreSQL'],
    github: 'https://github.com/cynicalmindset',
    highlights: [
      'Delivered smooth 60fps animations, offline-first sync, and push notifications.',
      'Built in public with peer design reviews and user-first prototyping.',
    ],
  },
];

// ============================================================================
// DATA: Chronological Story Chapters (The Story)
// ============================================================================
const CHAPTERS: StoryChapterData[] = [
  {
    index: '01',
    date: '2023–2027',
    title: 'The college chapter',
    paragraphs: [
      'B.Tech CSE (AI & ML) at KIIT.',
      'College has been lectures, deadlines, questionable sleep schedules, and a lot of figuring things out on my own.',
      "The most interesting lessons, though, haven't always been in the syllabus. They've come from trying things I didn't know how to do, breaking them, and slowly understanding why.",
    ],
  },
  {
    index: '02',
    subtitle: 'Microsoft Learn Student Ambassadors',
    title: 'From learning to building',
    paragraphs: [
      'As a Technical Executive at MLSA, I got the opportunity to build a mobile app for the community.',
      "It made me think beyond whether the code worked. How should it feel? Would someone understand the interface? Would the thing I'd built actually be useful?",
      "That's when I started seeing software as more than code. It's something people interact with, depend on, and experience.",
    ],
    emphasized: 'Building started feeling bigger than just coding.',
  },
  {
    index: '03',
    title: 'Learning beyond the syllabus',
    paragraphs: [
      'Internships, open source, and side projects introduced me to a different kind of learning.',
      'Unfamiliar codebases. Bugs that made no sense. Features that looked simple until I tried building them.',
      "I've learned that writing code is only one part of the job. Understanding existing systems, making trade-offs, and knowing why something works matter just as much.",
      "I'm still learning all of it. That's the point.",
    ],
  },
  {
    index: '04',
    title: 'Naturally, more rabbit holes',
    paragraphs: [
      "React Native led to systems programming. AI led to questions about what's happening underneath. Linux led to spending time in terminals when I probably should've been sleeping.",
      "I've worked on developer tools, experimented with AI agents, and started projects simply because I wanted to know if I could make them work.",
      "I don't have one neat category for everything I enjoy.",
      "I'm interested in the whole picture — from the interface someone touches to the system doing the work behind it.",
    ],
  },
  {
    index: '05',
    title: 'The serious bit',
    paragraphs: [
      "It's easy to feel behind when everyone online seems to be shipping faster, building bigger things, or figuring life out before you.",
      "I'm learning to stop treating someone else's progress as a measurement of my own.",
      "I'd rather understand what I'm building than rush to show that I've built something. I'd rather get genuinely better than spend all my time looking accomplished.",
      "There's still a long way to go. I'm okay with that.",
    ],
    emphasized: "I'd rather get genuinely better than spend all my time looking accomplished.",
  },
];

// ============================================================================
// DATA: 12 Mental Model Books (Bookshelf)
// ============================================================================
const BOOKS_DATA: Book[] = [
  {
    id: '48-laws-of-power',
    title: 'The 48 Laws of Power',
    author: 'Robert Greene',
    shelf: 'philosophy',
    category: 'Strategy & Power Dynamics',
    color: '#262626',
    width: 44,
    height: 240,
    takeaway: 'Power dynamics operate silently in every room. Emotional self-control, discretion, and understanding human motives isn\'t malice — it\'s survival.',
    quote: 'Never outshine the master. Conceal your intentions. Always say less than necessary.',
  },
  {
    id: 'art-of-war',
    title: 'The Art of War',
    author: 'Sun Tzu',
    shelf: 'philosophy',
    category: 'Classical Strategy',
    color: '#991b1b',
    width: 32,
    height: 220,
    takeaway: 'The supreme art of war is to subdue the enemy without fighting. Mastery is won through foresight, perception, and choosing battles wisely.',
    quote: 'In the midst of chaos, there is also opportunity.',
  },
  {
    id: 'art-of-seduction',
    title: 'The Art of Seduction',
    author: 'Robert Greene',
    shelf: 'philosophy',
    category: 'Psychology & Charisma',
    color: '#581c87',
    width: 40,
    height: 235,
    takeaway: 'Seduction is the ultimate soft power — the psychological craft of entering someone else\'s mind and orchestrating anticipation.',
    quote: 'Charm is the ability to make someone forget their doubts.',
  },
  {
    id: 'metamorphosis',
    title: 'Metamorphosis',
    author: 'Franz Kafka',
    shelf: 'philosophy',
    category: 'Existential Alienation',
    color: '#292524',
    width: 28,
    height: 205,
    takeaway: 'Gregor Samsa waking up as an insect exposes how conditional human acceptance is once someone ceases to be economically useful.',
    quote: 'I cannot make anyone understand what is happening inside me.',
  },
  {
    id: 'the-stranger',
    title: 'The Stranger',
    author: 'Albert Camus',
    shelf: 'philosophy',
    category: 'Absurdism & Honesty',
    color: '#047857',
    width: 26,
    height: 195,
    takeaway: 'Meursault refuses to perform fabricated remorse for society, confronting the gentle indifference of the universe with radical honesty.',
    quote: 'I opened myself to the gentle indifference of the world.',
  },
  {
    id: 'courage-to-be-disliked',
    title: 'The Courage to Be Disliked',
    author: 'I. Kishimi & F. Koga',
    shelf: 'philosophy',
    category: 'Adlerian Psychology',
    color: '#1e3a8a',
    width: 34,
    height: 225,
    takeaway: 'The separation of tasks: what other people think of you is their task, not yours. Real freedom requires having inner peace.',
    quote: 'The courage to be happy also includes the courage to be disliked.',
  },
  {
    id: 'thinking-clearly',
    title: 'The Art of Thinking Clearly',
    author: 'Rolf Dobelli',
    shelf: 'behavior',
    category: 'Cognitive Biases',
    color: '#d97706',
    width: 32,
    height: 216,
    takeaway: 'A systematic catalog of cognitive traps. Better decisions come from eliminating thinking errors rather than chasing genius.',
    quote: 'Eliminate thinking errors, and wisdom and happiness will follow naturally.',
  },
  {
    id: 'surrounded-by-idiots',
    title: 'Surrounded by Idiots',
    author: 'Thomas Erikson',
    shelf: 'behavior',
    category: 'Behavioral Psychology',
    color: '#dc2626',
    width: 30,
    height: 210,
    takeaway: 'People wire differently across personality types. Communication always happens on the listener\'s terms, not yours.',
    quote: 'Communication happens on the listener\'s terms, not yours.',
  },
  {
    id: 'subtle-art',
    title: 'The Subtle Art of Not Giving a F*ck',
    author: 'Mark Manson',
    shelf: 'behavior',
    category: 'Practical Stoicism',
    color: '#ea580c',
    width: 32,
    height: 214,
    takeaway: 'You have a limited amount of care to invest. The key to freedom is choosing what problems are genuinely worth struggling for.',
    quote: 'Who you are is defined by what you’re willing to struggle for.',
  },
  {
    id: 'as-good-as-dead',
    title: 'As Good as Dead',
    author: 'Holly Jackson',
    shelf: 'behavior',
    category: 'Psychological Thriller',
    color: '#450a0a',
    width: 36,
    height: 228,
    takeaway: 'The harrowing psychological cost of obsession and morality pushed to its extreme boundary.',
    quote: 'Who will look for you when you’re the one who disappears?',
  },
  {
    id: 'rich-dad-poor-dad',
    title: 'Rich Dad Poor Dad',
    author: 'Robert Kiyosaki',
    shelf: 'philosophy',
    category: 'Financial Psychology',
    color: '#7e22ce',
    width: 32,
    height: 210,
    takeaway: 'The crucial distinction between acquiring genuine income-producing assets versus accumulating liabilities you mistakenly believe are wealth.',
    quote: 'Don\'t work for money; make money work for you.',
  },
  {
    id: 'good-girl-bad-blood',
    title: 'Good Girl, Bad Blood',
    author: 'Holly Jackson',
    shelf: 'behavior',
    category: 'Mystery & Crime Thriller',
    color: '#0f766e',
    width: 34,
    height: 218,
    takeaway: 'Uncovering dark town secrets and probing the ethics of true crime podcasting when official channels refuse to act.',
    quote: 'Real justice doesn\'t always wait for permission.',
  },
];

export interface StoryPortfolioProps {
  onSwitchVersion?: () => void;
}

export const StoryPortfolio: React.FC<StoryPortfolioProps> = ({ onSwitchVersion }) => {
  const [isDark, setIsDark] = useState(true);
  const [copied, setCopied] = useState(false);
  const [showBookshelfVisual, setShowBookshelfVisual] = useState(false);
  const [showPfpQuote, setShowPfpQuote] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.stopPropagation();
    playPaperClick();
    navigator.clipboard.writeText('yashguptaadfg@gmail.com');
    setCopied(true);
    confetti({
      particleCount: 22,
      spread: 50,
      origin: {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      },
      colors: ['#FFB800', '#F0EDE7', '#ffffff'],
    });
    setTimeout(() => setCopied(false), 2200);
  };

  const toggleTheme = () => {
    playPaperClick();
    setIsDark(!isDark);
  };

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-300 font-sans ${
        isDark ? 'dark bg-[#141312] text-[#F0EDE7]' : 'bg-[#FBF9F5] text-[#1C1B18]'
      }`}
    >
      {/* Centered Editorial Column: Maximum Width ~720px */}
      <div className="max-w-[720px] mx-auto px-6 py-14 sm:py-20">

        {/* ========================================================
            1. MINIMAL HEADER
            ======================================================== */}
        <header className="flex items-center justify-between pb-8 border-b border-neutral-200/80 dark:border-white/[0.08]">
          {/* Yash Signature Logo + Small Avatar + Peaceful Bird */}
          <div className="flex items-center gap-2.5">
            <span className="font-handwriting text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-[#F0EDE7] select-none">
              Yash
            </span>

            {/* Small Existing Avatar */}
            <InteractiveYashPfp
              size="sm"
              renderDrawerInline={false}
              isOpenControlled={showPfpQuote}
              onToggle={setShowPfpQuote}
            />

            {/* Peaceful Minimalist Flying Bird Illustration */}
            <button
              type="button"
              aria-label="Peaceful Bird"
              onClick={() => {
                playPaperClick();
                confetti({
                  particleCount: 16,
                  spread: 45,
                  origin: { x: 0.35, y: 0.1 },
                  colors: ['#FFB800', '#38bdf8', '#ffffff'],
                });
              }}
              className="p-1 rounded-md text-neutral-400 dark:text-[#92908C] hover:text-[#FFB800] hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 7c-3 1-5.5 3-7 5.5-1-3.5-3.5-5-7-6 2 3 3.5 5 5 7-3 .5-6 1.5-8.5 3.5 3.5-.5 7-1.5 9.5-3 1.5 2.5 4 4.5 7 5.5-2-3-2.5-5.5-2-9 1-.5 2-1.5 3-3.5z" />
              </svg>
            </button>
          </div>

          {/* Right Meta & Subtle Controls */}
          <div className="flex items-center gap-3">
            <span className="text-[12px] font-mono text-neutral-500 dark:text-[#92908C] flex items-center gap-1.5">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Updated 2026
            </span>

            {onSwitchVersion && (
              <button
                onClick={onSwitchVersion}
                className="text-[11px] font-mono px-2 py-1 rounded-md border border-neutral-200 dark:border-white/10 hover:bg-neutral-100 dark:hover:bg-white/5 text-neutral-500 dark:text-[#92908C] transition-colors cursor-pointer"
                title="Switch to Canvas / V3 terminal edition"
              >
                v3
              </button>
            )}

            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-lg border border-neutral-200 dark:border-white/10 hover:bg-neutral-100 dark:hover:bg-white/5 text-neutral-600 dark:text-[#92908C] transition-colors cursor-pointer"
              title="Toggle theme"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          </div>
        </header>

        {/* Expandable Quote Drawer when PFP is clicked */}
        <YashQuoteDrawer isOpen={showPfpQuote} />

        {/* ========================================================
            2. INTRODUCTORY HERO
            ======================================================== */}
        <section className="pt-12 sm:pt-14 pb-12 sm:pb-14 border-b border-neutral-200/80 dark:border-white/[0.08]">
          <h1 className="text-[23px] sm:text-[27px] font-semibold text-neutral-900 dark:text-[#F0EDE7] tracking-tight leading-snug">
            I don't just want to use technology.{' '}
            <span className="text-[#FFB800]">
              I want to understand it.
            </span>
          </h1>

          <div className="mt-5 space-y-4 text-[15px] sm:text-[16px] text-neutral-600 dark:text-[#92908C] leading-relaxed font-sans max-w-[640px]">
            <p>
              It started with a simple question: how does all of this actually work?
            </p>
            <p>
              The apps, the systems, the things happening behind a screen. I wanted to know what made them tick, and eventually, how to build something myself.
            </p>
            <p>
              One question led to another. Then another. Somewhere along the way, curiosity became the thing I kept coming back to.
            </p>
          </div>
        </section>

        {/* ========================================================
            3. MY STORY — CHRONOLOGICAL CHAPTERS
            ======================================================== */}
        <section className="pt-12 sm:pt-14 pb-12 sm:pb-14 border-b border-neutral-200/80 dark:border-white/[0.08]">
          <div className="flex items-baseline justify-between mb-2">
            <h2 className="font-serif italic text-2xl sm:text-3xl text-neutral-900 dark:text-[#F0EDE7] font-normal">
              the story
            </h2>
            <span className="text-[12px] font-mono text-neutral-400 dark:text-[#92908C]">
              Chronological Chapters
            </span>
          </div>

          <div>
            {CHAPTERS.map((ch, idx) => (
              <StoryChapter
                key={ch.index}
                chapter={ch}
                isLast={idx === CHAPTERS.length - 1}
              />
            ))}
          </div>
        </section>

        {/* ========================================================
            4. SELECTED WORK
            ======================================================== */}
        <section className="pt-12 sm:pt-14 pb-12 sm:pb-14 border-b border-neutral-200/80 dark:border-white/[0.08]">
          <div className="flex items-baseline justify-between mb-4">
            <h2 className="font-serif italic text-2xl sm:text-3xl text-neutral-900 dark:text-[#F0EDE7] font-normal">
              work
            </h2>
            <span className="text-[12px] font-mono text-neutral-400 dark:text-[#92908C]">
              Selected systems & tools
            </span>
          </div>

          <div className="space-y-1">
            {PROJECTS.map((project) => (
              <JaceProjectRow key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* ========================================================
            5. BOOKSHELF / MENTAL MODELS
            ======================================================== */}
        <section className="pt-12 sm:pt-14 pb-12 sm:pb-14 border-b border-neutral-200/80 dark:border-white/[0.08]">
          <div className="flex items-baseline justify-between mb-3">
            <div className="flex items-baseline gap-2.5">
              <h2 className="font-serif italic text-2xl sm:text-3xl text-neutral-900 dark:text-[#F0EDE7] font-normal">
                shelf
              </h2>
              <span className="text-[11px] font-mono text-[#FFB800] uppercase tracking-wider font-semibold">
                12 mental models
              </span>
            </div>

            {/* Toggle Bookshelf View / List View */}
            <button
              onClick={() => {
                playPaperClick();
                setShowBookshelfVisual(!showBookshelfVisual);
              }}
              className="inline-flex items-center gap-1.5 text-[12px] font-mono text-neutral-500 hover:text-[#FFB800] dark:text-[#92908C] dark:hover:text-[#FFB800] transition-colors cursor-pointer"
            >
              {showBookshelfVisual ? (
                <>
                  <Layers className="w-3.5 h-3.5" />
                  <span>List View</span>
                </>
              ) : (
                <>
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Spine View</span>
                </>
              )}
            </button>
          </div>

          <p className="text-[14px] text-neutral-500 dark:text-[#92908C] mb-5 leading-relaxed font-sans max-w-[620px]">
            Not about technology. It's about human nature, power dynamics, absurdism, and the irrational flaws of how we think and behave.
          </p>

          {/* Conditional View: Tactile Bookshelf or Clean List */}
          {showBookshelfVisual ? (
            <div className="my-6 pt-4 pb-6 overflow-hidden rounded-2xl bg-neutral-100 dark:bg-black/30 border border-neutral-200 dark:border-white/10">
              <Bookshelf />
            </div>
          ) : (
            <div className="space-y-0.5">
              {BOOKS_DATA.map((book, index) => (
                <JaceBookshelfRow key={book.id} book={book} index={index} />
              ))}
            </div>
          )}
        </section>

        {/* ========================================================
            6. ABOUT ME
            ======================================================== */}
        <section className="pt-12 sm:pt-14 pb-12 sm:pb-14 border-b border-neutral-200/80 dark:border-white/[0.08]">
          <h2 className="font-serif italic text-2xl sm:text-3xl text-neutral-900 dark:text-[#F0EDE7] font-normal mb-5">
            who
          </h2>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={profileImg}
                alt="Yash Gupta"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover border border-neutral-300 dark:border-white/15"
              />
              <div>
                <span className="font-sans font-semibold text-[17px] text-neutral-900 dark:text-[#F0EDE7]">
                  Yash Gupta
                </span>
                <span className="block text-[13px] text-neutral-500 dark:text-[#92908C] font-sans">
                  Computer science student, developer, chai enthusiast.
                </span>
              </div>
            </div>

            <div className="space-y-3 text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-600 dark:text-[#92908C] font-sans pt-1 max-w-[620px]">
              <p>
                I'm Yash. A computer science student at KIIT exploring the intersection of systems programming and expressive interfaces.
              </p>
              <p>
                I like clean interfaces, messy terminals, and ideas that begin with 'what if?'
              </p>
              <p>
                I build things, break them, learn something, and usually find another thing to get curious about.
              </p>
              <p className="font-medium text-neutral-900 dark:text-[#F0EDE7] pt-2 text-[15.5px]">
                “I'm not here because I've figured it all out. I'm here to see how far I can go by figuring it out.”
              </p>
            </div>
          </div>
        </section>

        {/* ========================================================
            7. CONTACT AND FOOTER
            ======================================================== */}
        <footer className="pt-12 sm:pt-14 pb-10">
          <div className="flex items-baseline justify-between mb-5">
            <h2 className="font-serif italic text-2xl sm:text-3xl text-neutral-900 dark:text-[#F0EDE7] font-normal">
              connect
            </h2>
            <span className="text-[12px] font-mono text-neutral-400 dark:text-[#92908C]">
              Get in touch
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 px-4 rounded-xl bg-neutral-100/70 dark:bg-white/[0.03] border border-neutral-200/80 dark:border-white/[0.08]">
            <span className="font-mono text-xs sm:text-[13px] text-neutral-700 dark:text-[#F0EDE7]">
              yashguptaadfg@gmail.com
            </span>
            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 dark:bg-[#F0EDE7] text-white dark:text-neutral-900 text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer self-start sm:self-auto"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>

          {/* Socials & Resume Links */}
          <div className="flex flex-wrap items-center gap-4 pt-6 text-[13px] font-sans text-neutral-500 dark:text-[#92908C]">
            <a
              href="https://github.com/cynicalmindset"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-neutral-900 dark:hover:text-[#F0EDE7] transition-colors"
            >
              <FaGithub className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href="https://x.com/allabouttyash"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-neutral-900 dark:hover:text-[#F0EDE7] transition-colors"
            >
              <FaTwitter className="w-3.5 h-3.5" />
              <span>Twitter</span>
            </a>
            <a
              href="https://www.linkedin.com/in/yash-g-3322b9253/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-neutral-900 dark:hover:text-[#F0EDE7] transition-colors"
            >
              <FaLinkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={resumePdf}
              download="Yash_Gupta_Resume.pdf"
              className="inline-flex items-center gap-1.5 hover:text-[#FFB800] dark:hover:text-[#FFB800] transition-colors ml-auto"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume PDF</span>
            </a>
          </div>

          <div className="pt-10 text-[11px] font-mono text-neutral-400 dark:text-neutral-600 text-center sm:text-left">
            Crafted with curiosity © 2026 Yash Gupta
          </div>
        </footer>

      </div>
    </div>
  );
};

export default StoryPortfolio;
