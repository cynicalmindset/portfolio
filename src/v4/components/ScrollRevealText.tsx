import React, { useEffect, useRef, useState } from 'react';

interface ScrollParagraphProps {
  children: React.ReactNode;
  className?: string;
  lead?: boolean;
}

/**
 * Paragraph that lights up to 1.0 opacity when scrolled near center of screen.
 */
export const ScrollParagraph: React.FC<ScrollParagraphProps> = ({ 
  children, 
  className = '', 
  lead = false 
}) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      {
        threshold: 0.35,
        rootMargin: '0px 0px -10% 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <p 
      ref={ref} 
      className={`story-flow-p ${lead ? 'lead' : ''} ${inView ? 'in-view' : 'out-view'} ${className}`}
    >
      {children}
    </p>
  );
};

interface MarkerProps {
  children: React.ReactNode;
}

/**
 * Animated yellow highlighter marker sweep
 */
export const Marker: React.FC<MarkerProps> = ({ children }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className={`story-marker ${active ? 'active' : ''}`}>
      {children}
    </span>
  );
};

interface SquiggleProps {
  children: React.ReactNode;
}

/**
 * Hand-drawn animated circle / squiggle wrapping around words (like inspo)
 */
export const SquiggleCircle: React.FC<SquiggleProps> = ({ children }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className={`story-squiggle-wrap ${active ? 'active' : ''}`}>
      <span className="squiggle-text">{children}</span>
      <svg 
        className="squiggle-svg" 
        viewBox="0 0 180 60" 
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path 
          d="M 12,30 C 18,10 152,4 168,26 C 176,44 32,56 12,46 C 2,36 18,14 62,8 C 110,2 165,18 162,34" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2.2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
      </svg>
    </span>
  );
};

interface CitationProps {
  label: string;
  title: string;
  text: string;
  link?: string;
}

/**
 * Floating dark citation tooltip card (inspired by download (2).jfif)
 */
export const CitationChip: React.FC<CitationProps> = ({ label, title, text, link }) => {
  const [open, setOpen] = useState(false);

  return (
    <span 
      className="story-citation-anchor" 
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onClick={() => setOpen(!open)}
    >
      <span className="citation-text">{label}</span>
      <span className="citation-badge">●</span>

      {open && (
        <span className="story-citation-popover">
          <span className="popover-title-row">
            <span className="popover-title">{title}</span>
            {link && <span className="popover-arrow">↗</span>}
          </span>
          <span className="popover-body">"{text}"</span>
        </span>
      )}
    </span>
  );
};
