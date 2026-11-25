import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import profileImg from '../../assets/profile.png';
import { playPaperClick } from '../storyAudio';

export interface YashQuoteDrawerProps {
  isOpen: boolean;
  quote?: string;
  source?: string;
  className?: string;
}

export const YashQuoteDrawer: React.FC<YashQuoteDrawerProps> = ({
  isOpen,
  quote = "Curiosity didn't kill the cat. It just gave him a terminal, too much chai, and a thousand open browser tabs.",
  source = 'Yash Gupta // Personal Memo',
  className = '',
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0, scale: 0.96, y: -6 }}
          animate={{ opacity: 1, height: 'auto', scale: 1, y: 0 }}
          exit={{ opacity: 0, height: 0, scale: 0.96, y: -6 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className={`overflow-hidden w-full my-4 block select-none ${className}`}
        >
          <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/10 dark:bg-amber-500/15 border border-amber-400/40 text-neutral-800 dark:text-amber-100 backdrop-blur-md max-w-lg mx-auto text-center shadow-2xl relative">
            <div className="text-3xl text-amber-500/60 dark:text-amber-400/60 leading-none mb-1 font-serif">“</div>
            <p className="font-editorial italic text-base sm:text-lg text-neutral-900 dark:text-amber-100 leading-relaxed px-2">
              {quote}
            </p>
            <div className="flex items-center justify-center gap-2 mt-2.5">
              <span className="h-px w-6 bg-amber-500/30 dark:bg-amber-400/30" />
              <span className="text-[11px] font-mono text-amber-600 dark:text-amber-400/90 tracking-wider uppercase font-semibold">
                — {source}
              </span>
              <span className="h-px w-6 bg-amber-500/30 dark:bg-amber-400/30" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export interface InteractiveYashPfpProps {
  size?: 'sm' | 'md' | 'lg';
  quote?: string;
  source?: string;
  className?: string;
  suffix?: string;
  renderDrawerInline?: boolean;
  isOpenControlled?: boolean;
  onToggle?: (isOpen: boolean) => void;
}

/**
 * Interactive Small Yash PFP with Pulse Indicator & Expandable Quote Memo Drawer
 * Inspired by tactile editorial design and personal developer portfolio easter eggs.
 */
export const InteractiveYashPfp: React.FC<InteractiveYashPfpProps> = ({
  size = 'sm',
  quote,
  source,
  className = '',
  suffix = '',
  renderDrawerInline = true,
  isOpenControlled,
  onToggle,
}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = isOpenControlled !== undefined ? isOpenControlled : internalOpen;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    playPaperClick();
    const nextState = !isOpen;
    if (isOpenControlled === undefined) {
      setInternalOpen(nextState);
    }
    if (onToggle) {
      onToggle(nextState);
    }

    if (nextState) {
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      confetti({
        particleCount: 24,
        spread: 60,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
        colors: ['#fbbf24', '#f59e0b', '#38bdf8', '#ffffff'],
      });
    }
  };

  const imgSizeClass =
    size === 'sm'
      ? 'w-7 h-7 sm:w-8 sm:h-8'
      : size === 'md'
      ? 'w-8 h-8 sm:w-10 sm:h-10'
      : 'w-11 h-11 sm:w-12 sm:h-12';

  return (
    <span className={`inline-yash-pfp-container inline-block align-middle ${className}`}>
      {/* Small Circular Interactive Yash Avatar */}
      <span className="inline-flex items-center align-middle">
        <button
          type="button"
          onClick={handleClick}
          className="inline-flex items-center justify-center p-0.5 rounded-full ring-2 ring-amber-400/80 hover:ring-amber-300 transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer relative group bg-neutral-900 shadow-md ml-1.5 mr-1 align-middle focus:outline-none focus:ring-amber-400"
          title="Click to reveal a thought from Yash"
          aria-label="Toggle Yash's quote memo"
          aria-expanded={isOpen}
        >
          <img
            src={profileImg}
            alt="Yash Gupta"
            className={`${imgSizeClass} rounded-full object-cover pointer-events-none select-none`}
          />
          {/* Subtle pulsing live indicator */}
          <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5 pointer-events-none">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500 border border-black/40" />
          </span>
        </button>
        {suffix && (
          <span className="align-middle text-inherit select-none font-normal">
            {suffix}
          </span>
        )}
      </span>

      {/* Expandable Quote Drawer Right Below (When inline) */}
      {renderDrawerInline && (
        <YashQuoteDrawer isOpen={isOpen} quote={quote} source={source} />
      )}
    </span>
  );
};

export default InteractiveYashPfp;
