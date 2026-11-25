import React, { useEffect, useRef, useState, useMemo } from 'react';
import { InteractiveYashPfp } from './InteractiveYashPfp';

interface WordToken {
  id: string;
  text: string;
  node?: React.ReactNode;
  isHighlight?: boolean;
  isSquiggle?: boolean;
  isScript?: boolean;
  isUnderline?: boolean;
}

interface WordRevealProps {
  text: string;
  highlights?: string[];
  squiggles?: string[];
  scripts?: string[];
  underlines?: string[];
  className?: string;
  lead?: boolean;
  as?: 'p' | 'h1' | 'h2' | 'h3' | 'div';
}

/**
 * Editorial Word-by-Word scroll reveal.
 * As the user scrolls, words illuminate from ghosted/dimmed (0.18) to crisp (1.0).
 * Supports inline design tokens:
 *  - [[pfp:yash]] -> Interactive small Yash avatar that opens quote drawer
 *  - [[script:word]] -> Cursive handwriting accent (Inspo: 'hospitality')
 *  - [[pill:label|icon]] -> Inline miniature badge (Inspo: Samara ADUs)
 *  - [[pill:label|team]] -> Inline overlapping team avatars (Inspo: 'Tool that helps teams')
 *  - [[pill:label|warm|icon]] / [[pill:label|amber|icon]] / [[pill:label|mono|icon]]
 *  - [[arrow]] / [[arrow:up]] -> Hand-drawn doodle arrow (Inspo: 'fast ⤴ growing')
 *  - [[window:text]] -> Mini browser/terminal window badge
 *  - [[underline:text]] -> Hand-drawn underline stroke
 */
export const WordReveal: React.FC<WordRevealProps> = ({
  text,
  highlights = [],
  squiggles = [],
  scripts = [],
  underlines = [],
  className = '',
  lead = false,
  as: Component = 'p',
}) => {
  const containerRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Parse text into tokens (words and inline UI components)
  const tokens = useMemo(() => {
    // Regex splits on [[...]] or whitespace
    const rawTokens = text.trim().split(/(\[\[.+?\]\]|\s+)/).filter((s) => s && s.trim().length > 0);
    const parsed: WordToken[] = [];
    const cleanStr = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

    const highlightWords = new Set(highlights.map(cleanStr));
    const squiggleWords = new Set(squiggles.map(cleanStr));
    const scriptWords = new Set(scripts.map(cleanStr));
    const underlineWords = new Set(underlines.map(cleanStr));

    for (let i = 0; i < rawTokens.length; i++) {
      const raw = rawTokens[i];

      // Check if this is an inline bracket token: [[type:...]]
      if (raw.startsWith('[[') && raw.endsWith(']]')) {
        const inner = raw.slice(2, -2).trim();

        if (inner.startsWith('pfp:yash') || inner.startsWith('avatar:yash')) {
          // Check if next token is a punctuation mark like '.' or ','
          const nextRaw = rawTokens[i + 1];
          let suffix = '';
          if (nextRaw && /^[.,!?:;]$/.test(nextRaw)) {
            suffix = nextRaw;
            i++; // consume the punctuation so it anchors directly to the avatar
          }
          parsed.push({
            id: `${i}-pfp`,
            text: '',
            node: <InteractiveYashPfp size="sm" suffix={suffix} />,
          });
          continue;
        }

        if (inner.startsWith('script:')) {
          const val = inner.slice(7);
          parsed.push({
            id: `${i}-script-${val}`,
            text: val,
            node: <span className="script-accent">{val}</span>,
          });
          continue;
        }

        if (inner === 'arrow' || inner === 'arrow:up-right') {
          parsed.push({
            id: `${i}-arrow`,
            text: '',
            node: <span className="inline-hand-arrow" aria-hidden="true">⤴</span>,
          });
          continue;
        }

        if (inner === 'arrow:up') {
          parsed.push({
            id: `${i}-arrow-up`,
            text: '',
            node: <span className="inline-hand-arrow" aria-hidden="true">↗</span>,
          });
          continue;
        }

        if (inner.startsWith('window:')) {
          const val = inner.slice(7);
          parsed.push({
            id: `${i}-win-${val}`,
            text: val,
            node: (
              <span className="inline-mini-window">
                <span className="win-dot" />
                <span>{val}</span>
              </span>
            ),
          });
          continue;
        }

        if (inner.startsWith('underline:')) {
          const val = inner.slice(10);
          parsed.push({
            id: `${i}-und-${val}`,
            text: val,
            node: <span className="hand-underline">{val}</span>,
          });
          continue;
        }

        if (inner.startsWith('pill:')) {
          const parts = inner.slice(5).split('|');
          const label = parts[0];
          const second = parts[1] || '';
          const third = parts[2] || '';

          if (second === 'team') {
            // Overlapping team avatars (Inspo 3)
            parsed.push({
              id: `${i}-pill-team-${label}`,
              text: label,
              node: (
                <span className="inline-story-pill">
                  <span className="inline-avatar-stack">
                    <span className="mini-avatar-circle bg-blue-500 text-white">M</span>
                    <span className="mini-avatar-circle bg-amber-500 text-white">L</span>
                    <span className="mini-avatar-circle bg-emerald-500 text-white">S</span>
                  </span>
                  <span>{label}</span>
                </span>
              ),
            });
            continue;
          }

          let colorClass = '';
          let icon = second;
          if (second === 'warm' || second === 'amber' || second === 'mono') {
            colorClass = `inline-pill-${second}`;
            icon = third || '';
          }

          parsed.push({
            id: `${i}-pill-${label}`,
            text: label,
            node: (
              <span className={`inline-story-pill ${colorClass}`}>
                {icon && <span className="inline-icon-badge">{icon}</span>}
                <span>{label}</span>
              </span>
            ),
          });
          continue;
        }
      }

      // Normal text word
      const cleaned = cleanStr(raw);
      const isH = highlightWords.has(cleaned);
      const isS = squiggleWords.has(cleaned);
      const isSc = scriptWords.has(cleaned);
      const isU = underlineWords.has(cleaned);

      parsed.push({
        id: `${i}-${raw}`,
        text: raw,
        isHighlight: isH,
        isSquiggle: isS,
        isScript: isSc,
        isUnderline: isU,
      });
    }

    return parsed;
  }, [text, highlights, squiggles, scripts, underlines]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let rafId: number;

    const calculateProgress = () => {
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Reveal starts when top of container is at 88% of viewport
      // Fully revealed when element reaches 42% of viewport
      const startY = windowHeight * 0.88;
      const endY = windowHeight * 0.42;

      const raw = (startY - rect.top) / (startY - endY);
      const clamped = Math.min(1, Math.max(0, raw));
      setScrollProgress(clamped);
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(calculateProgress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    calculateProgress();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const total = tokens.length;

  return (
    <Component
      ref={containerRef as any}
      className={`word-reveal-container ${lead ? 'lead-reveal' : ''} ${className}`}
    >
      {tokens.map((token, index) => {
        // Individual word window
        const start = index / total;
        const end = (index + 0.9) / total;
        const wordRatio = Math.min(1, Math.max(0, (scrollProgress - start) / (end - start)));
        const isRevealed = wordRatio >= 0.7;

        return (
          <span
            key={token.id}
            className={`word-token ${isRevealed ? 'word-active' : 'word-dimmed'} ${
              token.isHighlight && isRevealed ? 'word-highlighted' : ''
            } ${token.isSquiggle && isRevealed ? 'word-squiggly' : ''} ${
              token.isScript ? 'script-accent' : ''
            } ${token.isUnderline ? 'hand-underline' : ''}`}
            style={{
              opacity: token.node ? 1 : 0.18 + 0.82 * wordRatio,
              transform: `translateY(${Math.max(0, (1 - wordRatio) * 3)}px)`,
              display: 'inline-block',
              verticalAlign: 'baseline',
            }}
          >
            {token.node ? token.node : token.text}
            {index < total - 1 && !/^[.,!?:;]/.test(tokens[index + 1]?.text || '') ? ' ' : ''}
          </span>
        );
      })}
    </Component>
  );
};
