'use client'

import React, { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useOutsideClick } from '@/hooks/use-outside-click'
import { X, ArrowUpRight, Terminal, Globe, Sparkles, Cpu } from 'lucide-react'
import { GithubIcon } from './StoryIcons'
import { playPaperClick } from '../storyAudio'
import kairosImg from '../../assets/Projects/kairos.png'
import gridImg from '../../assets/Projects/grid.png'
import mikiImg from '../../assets/Projects/miki.png'

export interface BentoItem {
  id: string | number
  title: string
  subtitle?: string
  category?: string
  description?: string
  content: React.ReactNode
  icon?: React.ReactNode
  image?: string
  link?: string
  github?: string
  className?: string
}

export interface BentoGridProps {
  items?: BentoItem[]
}

const DEFAULT_ITEMS: BentoItem[] = [
  {
    id: 'kairos',
    title: 'Kairos',
    subtitle: 'Terminal Developer Environment',
    category: 'Protocols & Systems',
    description: 'Terminal-first collaboration, system telemetry, and session multiplexing built for lean machines.',
    image: kairosImg,
    link: 'https://github.com/cynicalmindset/kairos',
    github: 'https://github.com/cynicalmindset/kairos',
    icon: <Terminal className="w-5 h-5" />,
    content: (
      <div className="space-y-3.5 text-left w-full">
        <p className="leading-relaxed text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
          What started as terminal-based pair programming evolved into a complete developer command center. 
          Kairos unifies real-time communication, CPU/memory profiling, and shell session multiplexing directly inside the terminal.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="p-3 rounded-xl bg-neutral-100 dark:bg-white/[0.04] border border-neutral-200/80 dark:border-white/10">
            <span className="block text-[11px] font-mono text-amber-600 dark:text-amber-400 font-semibold mb-0.5">CORE ARCHITECTURE</span>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-normal">Low-latency C++ daemon with asynchronous event loops and raw PTY stream multiplexing.</p>
          </div>
          <div className="p-3 rounded-xl bg-neutral-100 dark:bg-white/[0.04] border border-neutral-200/80 dark:border-white/10">
            <span className="block text-[11px] font-mono text-amber-600 dark:text-amber-400 font-semibold mb-0.5">RESOURCE EFFICIENCY</span>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-normal">Runs comfortably on machines with as little as 512MB RAM without Electron overhead.</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 pt-1 pb-3">
          {['C++', 'Linux PTY', 'WebSockets', 'Telemetry'].map((tag) => (
            <span key={tag} className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-neutral-200/70 dark:bg-white/10 text-neutral-800 dark:text-neutral-200 border border-neutral-300/50 dark:border-white/5">
              {tag}
            </span>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'grid',
    title: 'Grid',
    subtitle: '3D Procedural GitHub City',
    category: 'Web & 3D Physics',
    description: 'GitHub developers rendered as a living, navigable 3D cyber-skyline with real-time lighting.',
    image: gridImg,
    link: 'https://github.com/cynicalmindset/grid',
    github: 'https://github.com/cynicalmindset/grid',
    icon: <Globe className="w-5 h-5" />,
    content: (
      <div className="space-y-3.5 text-left w-full">
        <p className="leading-relaxed text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
          Every GitHub contributor is algorithmically manifested as an architectural skyscraper.
          Building dimensions, textures, and heights are mapped directly from commit volume and repository stats.
        </p>
        <div className="p-3 rounded-xl bg-neutral-100 dark:bg-white/[0.04] border border-neutral-200/80 dark:border-white/10">
          <span className="block text-[11px] font-mono text-blue-500 font-semibold mb-0.5">GRAPHICS & SHADERS</span>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-normal">
            Custom Three.js GLSL shaders, camera lerping, WASD street-level physics, and dynamic neon bloom.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5 pt-1 pb-3">
          {['React Three Fiber', 'Three.js', 'GLSL'].map((tag) => (
            <span key={tag} className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-neutral-200/70 dark:bg-white/10 text-neutral-800 dark:text-neutral-200 border border-neutral-300/50 dark:border-white/5">
              {tag}
            </span>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'miki',
    title: 'Miki',
    subtitle: 'Autonomous AI Orchestrator',
    category: 'Agentic AI & Tools',
    description: 'Visual agent canvas for autonomous reasoning loops, tool chaining, and multi-model execution.',
    image: mikiImg,
    link: 'https://github.com/cynicalmindset',
    github: 'https://github.com/cynicalmindset',
    icon: <Sparkles className="w-5 h-5" />,
    content: (
      <div className="space-y-3.5 text-left w-full">
        <p className="leading-relaxed text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
          A node-based orchestration environment for LLM agents. Connect tools, external API schemas, 
          and memory contexts with live feedback loops and sandboxed execution.
        </p>
        <div className="p-3 rounded-xl bg-neutral-100 dark:bg-white/[0.04] border border-neutral-200/80 dark:border-white/10">
          <span className="block text-[11px] font-mono text-emerald-500 font-semibold mb-0.5">AGENTIC WORKFLOWS</span>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-normal">
            Autonomous self-correction cycles, function calling validations, and streaming token graphs.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5 pt-1 pb-3">
          {['TypeScript', 'OpenAI / Gemini', 'Streaming Agents'].map((tag) => (
            <span key={tag} className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-neutral-200/70 dark:bg-white/10 text-neutral-800 dark:text-neutral-200 border border-neutral-300/50 dark:border-white/5">
              {tag}
            </span>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'workik',
    title: 'Workik Systems',
    subtitle: 'Production Developer Tools',
    category: 'Production Systems',
    description: 'Production frontend architectures powering AI code completion and developer workflows.',
    link: 'https://workik.com',
    icon: <Cpu className="w-5 h-5" />,
    content: (
      <div className="space-y-3.5 text-left w-full">
        <p className="leading-relaxed text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
          Built production web applications and agentic frontend tools during tenure at Workik.
          Engineered context-aware code editors, multi-model chat streaming, and zero-latency AST syntax tree highlighters.
        </p>
        <div className="p-3 rounded-xl bg-neutral-100 dark:bg-white/[0.04] border border-neutral-200/80 dark:border-white/10">
          <span className="block text-[11px] font-mono text-purple-500 font-semibold mb-0.5">STREAMING PERFORMANCE</span>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-normal">
            Smooth 60fps chunk rendering even during massive multi-thousand line LLM code stream events.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5 pt-1 pb-3">
          {['Next.js', 'Monaco Editor', 'WebWorkers'].map((tag) => (
            <span key={tag} className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-neutral-200/70 dark:bg-white/10 text-neutral-800 dark:text-neutral-200 border border-neutral-300/50 dark:border-white/5">
              {tag}
            </span>
          ))}
        </div>
      </div>
    ),
  },
]

export default function ExpandableBentoGrid({ items = DEFAULT_ITEMS }: BentoGridProps) {
  const [active, setActive] = useState<BentoItem | null>(null)
  const ref = useRef<HTMLDivElement>(null)
  const id = useId()

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setActive(null)
      }
    }

    if (active) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [active])

  useOutsideClick(ref, () => setActive(null))

  return (
    <div className="w-full my-8">
      {/* Expanded Modal & Backdrop Portaled to Body for Flawless Stacking */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {active && (
            <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => {
                  playPaperClick()
                  setActive(null)
                }}
                className="fixed inset-0 bg-black/75 backdrop-blur-md h-full w-full z-0 cursor-pointer"
              />

              {/* Modal Card Container */}
              <div className="relative z-10 w-full max-w-[520px] my-auto">
                {/* Main Card Content */}
                <motion.div
                  layoutId={`card-${active.title}-${id}`}
                  ref={ref}
                  className="w-full max-h-[90vh] flex flex-col bg-white dark:bg-[#12131a] rounded-3xl overflow-hidden shadow-2xl border border-neutral-200/90 dark:border-white/10 relative"
                >
                  {/* Floating Close Button inside top-right of the card */}
                  <button
                    onClick={() => {
                      playPaperClick()
                      setActive(null)
                    }}
                    className="absolute top-3.5 right-3.5 z-30 flex items-center justify-center bg-black/60 hover:bg-black/90 text-white rounded-full h-8 w-8 shadow-lg backdrop-blur-md border border-white/20 cursor-pointer transition-all hover:scale-105 active:scale-95"
                    aria-label="Close modal"
                  >
                    <X className="h-4 w-4" />
                  </button>

                  {/* Hero Cover Image / Visual Header */}
                  <motion.div layoutId={`image-${active.title}-${id}`} className="relative shrink-0 overflow-hidden">
                    <div className="w-full h-32 sm:h-36 bg-neutral-950 flex items-center justify-center overflow-hidden relative">
                      {active.image ? (
                        <img
                          src={active.image}
                          alt={active.title}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-amber-500/10 via-neutral-900 to-blue-500/10 flex items-center justify-center text-amber-500">
                          <div className="scale-150">{active.icon}</div>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                    </div>
                  </motion.div>

                  {/* Header Row: Title & Action Buttons */}
                  <div className="flex justify-between items-center px-6 py-3.5 border-b border-neutral-100 dark:border-white/10 gap-3 shrink-0">
                    <div className="text-left min-w-0">
                      {active.category && (
                        <span className="inline-block text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/20 mb-1">
                          {active.category}
                        </span>
                      )}
                      <motion.h3
                        layoutId={`title-${active.title}-${id}`}
                        className="font-bold text-neutral-900 dark:text-white text-lg sm:text-xl truncate"
                      >
                        {active.title}
                      </motion.h3>
                      <motion.p
                        layoutId={`description-${active.title}-${id}`}
                        className="text-neutral-500 dark:text-neutral-400 text-xs sm:text-sm mt-0.5 truncate"
                      >
                        {active.subtitle || active.description}
                      </motion.p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {active.github && (
                        <a
                          href={active.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-full font-medium bg-neutral-100 dark:bg-white/10 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-200 dark:hover:bg-white/20 transition-colors border border-neutral-200 dark:border-white/10"
                        >
                          <GithubIcon size={12} />
                          <span>Code</span>
                        </a>
                      )}
                      {active.link && (
                        <motion.a
                          layoutId={`button-${active.title}-${id}`}
                          href={active.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 text-xs rounded-full font-bold bg-amber-400 hover:bg-amber-300 text-neutral-950 transition-colors shadow-sm"
                        >
                          <span>Visit</span>
                          <ArrowUpRight size={13} />
                        </motion.a>
                      )}
                    </div>
                  </div>

                  {/* Scrollable Body Content */}
                  <div 
                    className="px-6 pt-3.5 pb-8 overflow-y-auto flex-1 min-h-0 overscroll-contain"
                    style={{ paddingBottom: '44px' }}
                  >
                    <div className="text-neutral-600 dark:text-neutral-300 text-xs sm:text-sm leading-relaxed pb-4">
                      {active.content}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* Grid of Bento Cards */}
      <ul className="max-w-4xl mx-auto w-full gap-3 sm:gap-4 grid grid-cols-1 sm:grid-cols-2 items-stretch list-none p-0 m-0">
        {items.map((item) => (
          <motion.div
            layoutId={`card-${item.title}-${id}`}
            key={item.id}
            data-bento-card={item.id}
            onClick={() => {
              playPaperClick()
              setActive(item)
            }}
            className="p-4 flex flex-col justify-between rounded-2xl cursor-pointer bg-white/80 dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.08] border border-neutral-200/90 dark:border-white/10 transition-all duration-300 shadow-sm hover:shadow-md group text-left"
          >
            <div className="flex gap-4 items-start">
              <motion.div layoutId={`image-${item.title}-${id}`} className="shrink-0">
                <div className="h-12 w-12 rounded-xl bg-amber-500/15 dark:bg-amber-400/10 flex items-center justify-center text-amber-700 dark:text-amber-400 border border-amber-500/30 dark:border-amber-500/20 group-hover:scale-105 transition-transform">
                  {item.icon}
                </div>
              </motion.div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <motion.h3
                    layoutId={`title-${item.title}-${id}`}
                    className="font-bold text-neutral-900 dark:text-white text-base group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors truncate"
                  >
                    {item.title}
                  </motion.h3>
                  <ArrowUpRight size={14} className="text-neutral-400 group-hover:text-neutral-600 dark:group-hover:text-white transition-colors shrink-0" />
                </div>
                <motion.p
                  layoutId={`description-${item.title}-${id}`}
                  className="text-neutral-600 dark:text-neutral-400 text-xs mt-1 line-clamp-2"
                >
                  {item.subtitle || item.description}
                </motion.p>
              </div>
            </div>
          </motion.div>
        ))}
      </ul>
    </div>
  )
}

export { ExpandableBentoGrid }
