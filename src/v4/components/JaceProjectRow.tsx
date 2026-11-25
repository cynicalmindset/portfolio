import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { playPaperClick } from '../storyAudio';

export interface JaceProject {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  link?: string;
  github?: string;
  highlights?: string[];
}

interface JaceProjectRowProps {
  project: JaceProject;
}

export const JaceProjectRow: React.FC<JaceProjectRowProps> = ({ project }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    playPaperClick();
    setIsOpen(true);
  };

  return (
    <>
      <div
        onClick={handleClick}
        className="group relative flex items-center justify-between py-3.5 px-3 -mx-3 rounded-xl cursor-pointer transition-colors duration-200 hover:bg-white/[0.04] dark:hover:bg-white/[0.04]"
        role="button"
        tabIndex={0}
        aria-label={`View details for ${project.title}`}
      >
        {/* Left: Jace's Signature Tactile Stacked Cards Thumbnail */}
        <div className="flex items-center gap-4">
          <div className="relative w-12 h-9 flex-shrink-0">
            {/* Bottom Card - Tilted Left */}
            <div className="absolute inset-0 rounded-md bg-neutral-300/40 dark:bg-white/10 -rotate-6 border border-neutral-400/20 dark:border-white/10 transition-transform duration-300 group-hover:-rotate-12 group-hover:-translate-x-1" />
            {/* Middle Card - Tilted Right */}
            <div className="absolute inset-0 rounded-md bg-neutral-200/60 dark:bg-white/15 rotate-3 border border-neutral-400/30 dark:border-white/15 transition-transform duration-300 group-hover:rotate-6 group-hover:translate-x-1" />
            {/* Top Card - Shows image thumbnail */}
            <div className="absolute inset-0 rounded-md overflow-hidden bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-white/20 shadow-sm transition-transform duration-300 group-hover:scale-105">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover select-none pointer-events-none"
              />
            </div>
          </div>

          {/* Project Title & Subtitle */}
          <div className="flex flex-col">
            <span className="font-sans font-medium text-[15px] text-neutral-900 dark:text-neutral-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
              {project.title}
            </span>
            <span className="font-sans text-[13px] text-neutral-500 dark:text-neutral-400 line-clamp-1">
              {project.subtitle}
            </span>
          </div>
        </div>

        {/* Right: Date and Subtle Indicator */}
        <div className="flex items-center gap-2">
          <span className="font-mono text-[13px] text-neutral-400 dark:text-neutral-500">
            {project.date}
          </span>
          <ArrowUpRight className="w-4 h-4 text-neutral-400 dark:text-neutral-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
        </div>
      </div>

      {/* Clean Modal for Project Details */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Dialog Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-lg rounded-2xl bg-[#faf8f5] dark:bg-[#181716] border border-neutral-200 dark:border-white/10 shadow-2xl overflow-hidden z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-neutral-200/60 dark:bg-white/10 text-neutral-600 dark:text-neutral-300 hover:scale-105 active:scale-95 transition-all z-20 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Cover Image */}
              <div className="w-full h-48 sm:h-56 overflow-hidden bg-neutral-900 border-b border-neutral-200 dark:border-white/10">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content Body */}
              <div className="p-6 space-y-4">
                <div>
                  <span className="text-[11px] font-mono tracking-wider text-amber-600 dark:text-amber-400 font-semibold uppercase">
                    {project.category} • {project.date}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold font-sans text-neutral-900 dark:text-white mt-1">
                    {project.title}
                  </h3>
                  <p className="text-sm font-sans text-neutral-600 dark:text-neutral-300 mt-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {project.highlights && project.highlights.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    {project.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-300">
                        <span className="text-amber-500 mt-0.5">•</span>
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-neutral-200/60 dark:bg-white/5 text-neutral-700 dark:text-neutral-300 border border-neutral-300/50 dark:border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 pt-3 border-t border-neutral-200 dark:border-white/10">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-sans text-xs font-semibold hover:opacity-90 transition-opacity"
                    >
                      <FaGithub className="w-3.5 h-3.5" />
                      <span>Source Code</span>
                    </a>
                  )}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-4 py-2 rounded-lg border border-neutral-300 dark:border-white/15 text-neutral-800 dark:text-neutral-200 font-sans text-xs font-medium hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors"
                    >
                      <span>Live Preview</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default JaceProjectRow;
