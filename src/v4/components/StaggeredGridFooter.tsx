import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import imagesLoaded from 'imagesloaded';
import { cn } from '../../lib/utils';
import { ShareSheet } from './ShareSheet';
import { FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa';
import { ArrowUpRight, Copy, Check, Coffee } from 'lucide-react';
import { playPaperClick } from '../storyAudio';
import confetti from 'canvas-confetti';
import { InteractiveYashPfp, YashQuoteDrawer } from './InteractiveYashPfp';

import kairosImg from '../../assets/Projects/kairos.png';
import gridImg from '../../assets/Projects/grid.png';
import mikiImg from '../../assets/Projects/miki.png';
import profileImg from '../../assets/profile.png';
import wowImg from '../../assets/grid_images/wow.jfif';
import fImg from '../../assets/grid_images/f.jfif';
import heheImg from '../../assets/grid_images/hehe.jfif';
import heluImg from '../../assets/grid_images/helu.jfif';
import hsImg from '../../assets/grid_images/hs.jfif';
import jaduImg from '../../assets/grid_images/jadu.jfif';

gsap.registerPlugin(ScrollTrigger);

export interface BentoItem {
  id: number | string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  image?: string;
}

export function StaggeredGridFooter() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [chaiCount, setChaiCount] = useState(1);
  const [activeBento, setActiveBento] = useState<number>(0);
  const [showPfpQuote, setShowPfpQuote] = useState(false);

  const gridFullRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const images = [
    wowImg,
    fImg,
    heheImg,
    heluImg,
    hsImg,
    jaduImg,
    profileImg,
  ];

  const bentoItems: BentoItem[] = [
    {
      id: 1,
      title: 'Kairos',
      subtitle: 'Terminal Core',
      description: 'System Telemetry & Multi-shell daemon',
      icon: <span className="font-mono text-xs font-bold">C++</span>,
      image: kairosImg,
    },
    {
      id: 2,
      title: 'Grid 3D',
      subtitle: 'WebGL Skyline',
      description: 'GitHub procedural metropolis',
      icon: <span className="font-mono text-xs font-bold">3D</span>,
      image: gridImg,
    },
    {
      id: 3,
      title: 'Agentic AI',
      subtitle: 'Miki Orchestrator',
      description: 'Autonomous tool loops & execution',
      icon: <span className="font-mono text-xs font-bold">AI</span>,
      image: mikiImg,
    },
  ];

  const centerText = 'CURIOSITY';

  const splitText = (text: string) => {
    return text.split('').map((char, i) => (
      <span key={i} className="char inline-block" style={{ willChange: 'transform' }}>
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  };

  const handleCopyEmail = () => {
    playPaperClick();
    navigator.clipboard.writeText('yashguptaadfg@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChaiClick = (e: React.MouseEvent) => {
    playPaperClick();
    setChaiCount((prev) => prev + 1);
    confetti({
      particleCount: 22,
      spread: 50,
      origin: {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      },
      colors: ['#ffe566', '#f59e0b', '#d97706', '#ffffff'],
    });
  };

  useEffect(() => {
    const handleLoad = () => {
      setIsLoaded(true);
    };

    if (gridFullRef.current) {
      imagesLoaded(gridFullRef.current.querySelectorAll('.grid__item-img'), { background: true }, handleLoad);
    } else {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    // Text scroll trigger
    if (textRef.current) {
      const chars = textRef.current.querySelectorAll('.char');
      gsap.timeline({
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top bottom-=50',
          end: 'center center-=15%',
          scrub: 1,
        },
      }).from(chars, {
        ease: 'sine.out',
        yPercent: 200,
        autoAlpha: 0,
        stagger: {
          each: 0.04,
          from: 'center',
        },
      });
    }

    // Grid scroll trigger
    if (gridFullRef.current) {
      const gridFullItems = gridFullRef.current.querySelectorAll('.grid__item');
      const numColumns = 7;
      const middleColumnIndex = Math.floor(numColumns / 2);

      const columns: Element[][] = Array.from({ length: numColumns }, () => []);
      gridFullItems.forEach((item) => {
        const colAttr = item.getAttribute('data-col');
        const columnIndex = colAttr !== null ? parseInt(colAttr, 10) : 0;
        if (columns[columnIndex]) {
          columns[columnIndex].push(item);
        }
      });

      columns.forEach((columnItems, columnIndex) => {
        const delayFactor = Math.abs(columnIndex - middleColumnIndex) * 0.08;

        gsap.timeline({
          scrollTrigger: {
            trigger: gridFullRef.current,
            start: 'top bottom-=5%',
            end: 'center center+=15%',
            scrub: 1,
          },
        }).from(columnItems, {
          y: 40,
          autoAlpha: 0.4,
          delay: delayFactor,
          ease: 'power2.out',
        });
      });
    }
  }, [isLoaded]);

  // Mixed items for 7 columns x 3 rows (21 slots), slot 10 is the Bento group
  const mixedGridItems: (string | 'BENTO_GROUP')[] = Array.from({ length: 21 }, (_, i) => images[i % images.length]);
  mixedGridItems[10] = 'BENTO_GROUP';

  return (
    <footer className="staggered-grid-footer relative w-full pt-16 pb-12 overflow-hidden bg-[#0a0b0f] text-white">
      
      {/* 1. Large Typography Headline */}
      <section className="grid place-items-center w-full relative mb-8">
        <div
          ref={textRef}
          className="stagger-center-title uppercase font-black tracking-tighter text-[clamp(2.8rem,11vw,7.5rem)] leading-none text-white/90 select-none"
        >
          {splitText(centerText)}
        </div>
      </section>

      {/* 2. Interactive Staggered Grid with Bento Group */}
      <section className="grid place-items-center w-full relative px-4 max-w-6xl mx-auto">
        <div
          ref={gridFullRef}
          className="stagger-grid-matrix relative w-full my-6 h-[420px] md:h-[500px] grid gap-2.5 md:gap-3 grid-cols-7 grid-rows-3 overflow-hidden rounded-2xl border border-white/10 bg-black/40 p-3"
        >
          {mixedGridItems.map((item, i) => {
            if (item === 'BENTO_GROUP') {
              return (
                <div
                  key="bento-group"
                  data-col={3}
                  className="grid__item bento-container col-span-3 row-span-1 relative z-20 flex items-center justify-center gap-2 h-full w-full"
                >
                  {bentoItems.map((bentoItem, index) => {
                    const isActive = activeBento === index;
                    return (
                      <div
                        key={bentoItem.id}
                        className={cn(
                          'relative cursor-pointer overflow-hidden rounded-xl h-full transition-all duration-500 ease-out border',
                          isActive ? 'bg-zinc-900 border-amber-400/50 shadow-xl' : 'bg-zinc-950/80 border-white/10'
                        )}
                        style={{ width: isActive ? '60%' : '20%' }}
                        onMouseEnter={() => setActiveBento(index)}
                        onClick={() => setActiveBento(index)}
                      >
                        {/* Background Image */}
                        {bentoItem.image && (
                          <div className="absolute inset-0 z-0">
                            <img
                              src={bentoItem.image}
                              alt={bentoItem.title}
                              className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                          </div>
                        )}

                        {/* Content */}
                        <div className="relative z-10 w-full h-full p-2.5 flex flex-col justify-end">
                          {isActive ? (
                            <div className="transition-opacity duration-300">
                              <span className="text-[10px] font-mono text-amber-300 uppercase tracking-wider block">
                                {bentoItem.subtitle}
                              </span>
                              <h4 className="text-sm font-bold text-white leading-tight">
                                {bentoItem.title}
                              </h4>
                            </div>
                          ) : (
                            <div className="flex flex-col items-center justify-center h-full text-white/60">
                              {bentoItem.icon}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            }

            // Skip adjacent slots covered by the 3-column span
            if (i === 11 || i === 12) return null;

            if (typeof item === 'string') {
              const Icon = i % 3 === 0 ? FaGithub : i % 3 === 1 ? FaLinkedin : FaTwitter;
              const link = i % 3 === 0
                ? 'https://github.com/cynicalmindset'
                : i % 3 === 1
                ? 'https://www.linkedin.com/in/yash-g-3322b9253/'
                : 'https://x.com/allabouttyash';

              return (
                <a
                  key={`img-${i}`}
                  href={link}
                  target="_blank"
                  rel="noreferrer"
                  data-col={i % 7}
                  className="grid__item group relative z-10 rounded-xl overflow-hidden border border-white/10 bg-zinc-900/80 cursor-pointer block h-full transition-transform duration-300 hover:scale-[1.03] hover:border-amber-400/40"
                >
                  <div className="grid__item-img w-full h-full relative">
                    <img
                      src={item}
                      alt="Artifact"
                      className="w-full h-full object-cover opacity-50 group-hover:opacity-75 transition-opacity duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white/70 group-hover:text-amber-300 transition-transform group-hover:scale-110" />
                    </div>
                  </div>
                </a>
              );
            }
            return null;
          })}
        </div>
      </section>

      {/* 3. The Exact Statement Card from Screenshot */}
      <section className="w-full max-w-2xl mx-auto px-4 mt-8 mb-10 flex flex-col items-center justify-center text-center">
        <div className="clean-footer-card">
          <p className="clean-footer-statement">
            I'm Yash
            <InteractiveYashPfp
              size="md"
              suffix="."
              renderDrawerInline={false}
              isOpenControlled={showPfpQuote}
              onToggle={setShowPfpQuote}
            /> I like <span className="footer-yellow-badge">chai <span className="text-[0.8em] opacity-80">☕</span>,</span>
            <br />
            <span className="footer-yellow-badge">clean interfaces <span className="text-[0.8em] opacity-80">✨</span>,</span>
            <br />
            <span className="footer-yellow-badge">messy terminals <span className="text-[0.8em] opacity-80">💻</span>,</span> and the
            <br />
            process of turning <span className="script-accent text-[1.2em]">curiosity</span>
            <br />
            into code.
          </p>

          {/* Interactive Expandable Quote Revealed Right Below Statement */}
          <YashQuoteDrawer isOpen={showPfpQuote} />

          {/* Interactive Actions Row: Chai + VengeanceUI ShareSheet */}
          <div className="footer-actions-duo flex flex-wrap items-center justify-center gap-3">
            <button
              className="footer-chai-button"
              onClick={handleChaiClick}
              title="Click to brew more chai!"
            >
              <Coffee size={16} />
              <span>Chai Brewed: {chaiCount} ☕</span>
            </button>

            {/* VengeanceUI ShareSheet Component */}
            <ShareSheet
              title="Yash Gupta — Curious Software Engineer & Systems Explorer"
              buttonText="Share Sheet"
            />
          </div>
        </div>

        {/* 4. Connect & Colophon */}
        <div className="clean-footer-connect mt-8 w-full max-w-2xl mx-auto flex flex-col items-center justify-center">
          <div className="footer-email-pill">
            <span className="email-address">yashguptaadfg@gmail.com</span>
            <button
              className="footer-copy-btn"
              onClick={handleCopyEmail}
              title="Copy email to clipboard"
            >
              {copied ? <Check size={13} className="text-emerald" /> : <Copy size={13} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className="footer-social-row">
            <a
              href="https://github.com/cynicalmindset"
              target="_blank"
              rel="noreferrer"
              className="footer-social-link"
            >
              <FaGithub size={13} />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/yash-g-3322b9253/"
              target="_blank"
              rel="noreferrer"
              className="footer-social-link"
            >
              <FaLinkedin size={13} />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://x.com/allabouttyash"
              target="_blank"
              rel="noreferrer"
              className="footer-social-link"
            >
              <FaTwitter size={13} />
              <span>Twitter / X</span>
            </a>
            <a
              href="https://drive.google.com/file/d/1DP1VtybxaM8aiv6xY8i46d7IMbTGUc6J/view?usp=drive_link"
              target="_blank"
              rel="noreferrer"
              className="footer-social-link resume-link"
            >
              <span>Resume PDF</span>
              <ArrowUpRight size={13} />
            </a>
          </div>

          <p className="clean-footer-colophon">
            Designed with curiosity © 2026 Yash Gupta
          </p>
        </div>
      </section>

    </footer>
  );
}

export default StaggeredGridFooter;
