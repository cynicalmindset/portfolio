import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { playPaperClick } from '../storyAudio';

interface PeacefulBirdProps {
  className?: string;
}

/**
 * Peaceful Bird in Calm Flight Illustration
 * A minimalist, serene line-art swallow/crane gliding peacefully across the editorial canvas.
 * Evokes tranquility, wonder, and mindful curiosity.
 */
export const PeacefulBirdIllustration: React.FC<PeacefulBirdProps> = ({ className = '' }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`peaceful-bird-container relative flex flex-col items-center justify-center select-none ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => playPaperClick()}
      role="img"
      aria-label="Peaceful bird gliding serenely"
      title="Peaceful curiosity"
    >
      <motion.div
        animate={{
          y: isHovered ? [-8, 2, -8] : [-4, 4, -4],
          rotate: isHovered ? [-1, 1.5, -1] : [-0.5, 0.8, -0.5],
        }}
        transition={{
          duration: isHovered ? 4 : 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative flex items-center justify-center cursor-pointer group"
      >
        {/* Soft Serene Sun / Aura behind the bird */}
        <div 
          className="absolute -top-3 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-amber-400/15 dark:bg-amber-400/10 blur-xl pointer-events-none transition-all duration-700 group-hover:scale-125 group-hover:bg-amber-400/25"
          aria-hidden="true"
        />

        {/* Minimalist Line-Art Bird SVG */}
        <svg
          width="110"
          height="68"
          viewBox="0 0 110 68"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-20 h-12 sm:w-24 sm:h-14 transition-transform duration-500 group-hover:scale-105"
        >
          {/* Gentle Wind / Air Stream Line */}
          <path
            d="M 6 46 Q 30 42 50 48 T 94 40"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="2 3"
            className="text-amber-500/35 dark:text-amber-300/30"
          />

          {/* Left Wing - Gracefully outstretched */}
          <path
            d="M 52 34 C 44 26 26 14 10 16 C 24 22 36 29 48 37 Z"
            fill="currentColor"
            className="text-neutral-700/85 dark:text-neutral-200/90 transition-colors"
          />
          {/* Left Wing accent line */}
          <path
            d="M 12 17 C 26 21 40 28 50 36"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            className="text-amber-500/70 dark:text-amber-300/80"
          />

          {/* Right Wing - Soaring high and back */}
          <path
            d="M 56 32 C 64 20 82 8 98 10 C 86 18 72 26 58 35 Z"
            fill="currentColor"
            className="text-neutral-800 dark:text-neutral-100 transition-colors"
          />
          {/* Right Wing feather highlight line */}
          <path
            d="M 96 11 C 82 17 68 25 58 34"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            className="text-amber-500/70 dark:text-amber-300/80"
          />

          {/* Bird Body & Beak - Streamlined & Peaceful */}
          <path
            d="M 46 36 C 50 33 56 33 60 35 C 57 39 52 42 47 43 C 44 41 43 38 46 36 Z"
            fill="currentColor"
            className="text-neutral-900 dark:text-white"
          />

          {/* Head & delicate beak pointing forward */}
          <path
            d="M 59 34.5 C 62 34 65 35 68 36 C 64 37 61 37 59 36 Z"
            fill="#d97706"
            className="dark:fill-amber-400"
          />

          {/* Forked Swallow Tail - Elegant and light */}
          <path
            d="M 46 41 C 41 47 34 54 28 58 C 34 52 39 47 43 42 Z"
            fill="currentColor"
            className="text-neutral-600/80 dark:text-neutral-300/80"
          />
          <path
            d="M 45 42 C 40 49 33 56 27 61 C 33 54 38 48 43 43 Z"
            fill="currentColor"
            className="text-neutral-500/70 dark:text-neutral-400/70"
          />

          {/* Delicate Eye Dot */}
          <circle cx="58.5" cy="35" r="0.9" fill="#f59e0b" className="dark:fill-amber-300" />
        </svg>

        {/* Small floating feather / breeze whisper note */}
        <motion.div
          animate={{
            opacity: [0.3, 0.7, 0.3],
            x: [0, 4, 0],
            y: [0, -3, 0],
          }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-3 -top-1 pointer-events-none"
        >
          <span className="text-[10px] text-amber-500/60 dark:text-amber-300/60 font-serif select-none">
            ✦
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default PeacefulBirdIllustration;
