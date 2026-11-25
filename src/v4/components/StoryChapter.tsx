import React from 'react';

export interface StoryChapterData {
  index: string;
  title: string;
  date?: string;
  subtitle?: string;
  paragraphs: string[];
  emphasized?: string;
}

interface StoryChapterProps {
  chapter: StoryChapterData;
  isLast?: boolean;
}

export const StoryChapter: React.FC<StoryChapterProps> = ({ chapter, isLast = false }) => {
  return (
    <article className={`py-8 sm:py-10 ${isLast ? '' : 'border-b border-white/[0.06] dark:border-white/[0.06] border-neutral-200'}`}>
      {/* Chapter Meta: Index & Date/Subtitle */}
      <div className="flex items-baseline justify-between mb-2">
        <span className="font-mono text-xs sm:text-[13px] text-[#FFB800] tracking-wider uppercase font-semibold">
          Chapter {chapter.index}
        </span>
        {chapter.date && (
          <span className="font-mono text-xs text-[#92908C] dark:text-[#92908C]">
            {chapter.date}
          </span>
        )}
      </div>

      {/* Chapter Title */}
      <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 dark:text-[#F0EDE7] tracking-tight mb-1">
        {chapter.title}
      </h3>

      {chapter.subtitle && (
        <span className="block text-xs sm:text-[13px] font-mono text-[#92908C] mb-3">
          {chapter.subtitle}
        </span>
      )}

      {/* Chapter Paragraphs */}
      <div className="mt-3 space-y-3.5 text-[15px] sm:text-[15.5px] leading-relaxed text-neutral-600 dark:text-[#92908C] font-sans">
        {chapter.paragraphs.map((para, i) => (
          <p key={i} className="leading-relaxed">
            {para}
          </p>
        ))}

        {/* Emphasized Pull Quote / Sentence */}
        {chapter.emphasized && (
          <div className="pt-2">
            <blockquote className="pl-3.5 border-l-2 border-[#FFB800] text-neutral-800 dark:text-[#F0EDE7] font-medium italic text-[15.5px]">
              “{chapter.emphasized}”
            </blockquote>
          </div>
        )}
      </div>
    </article>
  );
};
