import React, { useEffect, useRef, useState } from 'react';

interface HighlightProps {
  children: React.ReactNode;
  delay?: number;
}

/**
 * Yellow marker highlighter sweep animation that draws across text when scrolled into view.
 */
export const Highlight: React.FC<HighlightProps> = ({ children, delay = 0 }) => {
  const [isActive, setIsActive] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsActive(true), delay);
        }
      },
      { threshold: 0.6 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <span ref={ref} className={`story-hl-marker ${isActive ? 'is-active' : ''}`}>
      {children}
    </span>
  );
};

interface CircleSketchProps {
  children: React.ReactNode;
  delay?: number;
}

/**
 * Hand-drawn sketchy pencil circle animation surrounding key words (as seen in Wabi reference).
 */
export const CircleSketch: React.FC<CircleSketchProps> = ({ children, delay = 100 }) => {
  const [isActive, setIsActive] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsActive(true), delay);
        }
      },
      { threshold: 0.6 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <span ref={ref} className={`story-circle-wrapper ${isActive ? 'is-active' : ''}`}>
      <span className="circle-inner-text">{children}</span>
      <svg className="story-circle-svg" viewBox="0 0 160 56" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M 14,28 C 18,12 135,6 150,24 C 158,40 32,52 14,42 C 4,34 18,14 55,10"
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
