import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { playPaperClick } from '../storyAudio';
import type { Book } from './Bookshelf';

interface JaceBookshelfRowProps {
  book: Book;
  index: number;
}

export const JaceBookshelfRow: React.FC<JaceBookshelfRowProps> = ({ book, index }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    playPaperClick();
    setIsOpen((prev) => !prev);
  };

  return (
    <div className="border-b border-neutral-200/50 dark:border-white/[0.05] last:border-b-0 py-3">
      <div
        onClick={handleToggle}
        className="group flex items-center justify-between py-1 px-3 -mx-3 rounded-xl cursor-pointer transition-colors duration-200 hover:bg-white/[0.04] dark:hover:bg-white/[0.04]"
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
      >
        {/* Left: Book Number Spine Color Dot & Title */}
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] text-neutral-400 dark:text-neutral-500 w-5">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div
            className="w-2.5 h-2.5 rounded-full flex-shrink-0"
            style={{ backgroundColor: book.color }}
          />
          <span className="font-sans font-medium text-[14.5px] text-neutral-900 dark:text-neutral-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
            {book.title}
          </span>
        </div>

        {/* Right: Author & Chevron */}
        <div className="flex items-center gap-3">
          <span className="font-sans text-[13px] text-neutral-500 dark:text-neutral-400">
            {book.author}
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-neutral-400 dark:text-neutral-500 transition-transform duration-200 ${
              isOpen ? 'rotate-180 text-amber-500' : ''
            }`}
          />
        </div>
      </div>

      {/* Expandable Takeaway & Quote */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-2.5 pb-2 px-3 pl-11 space-y-2 text-[13px] text-neutral-600 dark:text-neutral-300 font-sans">
              <p className="leading-relaxed">
                <span className="text-amber-600 dark:text-amber-400 font-semibold font-mono text-[11px] tracking-wide uppercase mr-1.5">
                  Core Takeaway:
                </span>
                {book.takeaway}
              </p>
              {book.quote && (
                <p className="italic font-serif text-[14px] text-neutral-700 dark:text-amber-100/90 pl-3 border-l-2 border-amber-500/40">
                  “{book.quote}”
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default JaceBookshelfRow;
