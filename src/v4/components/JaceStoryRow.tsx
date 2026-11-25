import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { playPaperClick } from '../storyAudio';

export interface JaceStoryItem {
  id: string;
  title: string;
  meta: string;
  date: string;
  lead: string;
  body: string;
  quote?: string;
  thumbnail?: string;
}

interface JaceStoryRowProps {
  item: JaceStoryItem;
}

export const JaceStoryRow: React.FC<JaceStoryRowProps> = ({ item }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggle = () => {
    playPaperClick();
    setIsExpanded((prev) => !prev);
  };

  return (
    <div className="border-b border-neutral-200/60 dark:border-white/[0.06] last:border-b-0 py-3.5">
      <div
        onClick={handleToggle}
        className="group flex items-center justify-between py-1 px-3 -mx-3 rounded-xl cursor-pointer transition-colors duration-200 hover:bg-white/[0.04] dark:hover:bg-white/[0.04]"
        role="button"
        tabIndex={0}
        aria-expanded={isExpanded}
        aria-label={`Toggle story for ${item.title}`}
      >
        {/* Left: Thumbnail & Title */}
        <div className="flex items-center gap-3.5">
          {item.thumbnail && (
            <div className="w-10 h-7 rounded-md overflow-hidden bg-neutral-200 dark:bg-neutral-800 border border-neutral-300/60 dark:border-white/10 flex-shrink-0">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-full h-full object-cover select-none pointer-events-none"
              />
            </div>
          )}
          <div className="flex flex-col">
            <span className="font-sans font-medium text-[15px] text-neutral-900 dark:text-neutral-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
              {item.title}
            </span>
            <span className="font-sans text-[12px] text-neutral-500 dark:text-neutral-400">
              {item.meta}
            </span>
          </div>
        </div>

        {/* Right: Date and Chevron */}
        <div className="flex items-center gap-2">
          <span className="font-mono text-[13px] text-neutral-400 dark:text-neutral-500">
            {item.date}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-neutral-400 dark:text-neutral-500 transition-transform duration-200 ${
              isExpanded ? 'rotate-180 text-amber-500' : ''
            }`}
          />
        </div>
      </div>

      {/* Expandable Story Body */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-3 pb-2 px-3 space-y-3 text-[14px] leading-relaxed text-neutral-600 dark:text-neutral-300 font-sans">
              <p className="font-medium text-neutral-800 dark:text-neutral-200">
                {item.lead}
              </p>
              <p className="text-neutral-600 dark:text-neutral-400">
                {item.body}
              </p>
              {item.quote && (
                <div className="p-3.5 rounded-xl bg-amber-500/10 dark:bg-amber-500/[0.08] border border-amber-500/20 text-neutral-800 dark:text-amber-100 italic font-serif text-[15px] relative">
                  <span className="block not-italic text-[11px] font-mono text-amber-600 dark:text-amber-400 font-semibold mb-1 uppercase tracking-wider">
                    KEY TAKEAWAY
                  </span>
                  “{item.quote}”
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default JaceStoryRow;
