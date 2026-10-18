import { useState, useEffect, useCallback } from 'react';
import { type EasterEggTab } from './components/EasterEggsModal';
import { 
  playOpenWindowSound, 
  playDrumsOfLiberation, 
  playMacStartupChime, 
  playRocketLaunchSound 
} from './sound';

const KONAMI_CODE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a'
];

export function useEasterEggs() {
  const [activeEasterEgg, setActiveEasterEgg] = useState<EasterEggTab | null>(null);
  const [isPlaidActive, setIsPlaidActive] = useState(false);

  const togglePlaidMode = useCallback(() => {
    setIsPlaidActive(prev => {
      const next = !prev;
      if (next) {
        document.body.classList.add('plaid-mode-active');
      } else {
        document.body.classList.remove('plaid-mode-active');
      }
      return next;
    });
  }, []);

  const openEasterEgg = useCallback((tab: EasterEggTab) => {
    setActiveEasterEgg(tab);
    if (tab === 'onepiece') {
      playDrumsOfLiberation();
    } else if (tab === 'stevejobs') {
      playMacStartupChime();
    } else if (tab === 'elonmusk') {
      playRocketLaunchSound();
    } else {
      playOpenWindowSound();
    }
  }, []);

  const closeEasterEgg = useCallback(() => {
    setActiveEasterEgg(null);
  }, []);

  useEffect(() => {
    let keyBuffer = '';
    let konamiIndex = 0;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if user is typing in an input or textarea
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }

      // Check Konami Code
      if (e.key.toLowerCase() === KONAMI_CODE[konamiIndex].toLowerCase()) {
        konamiIndex++;
        if (konamiIndex === KONAMI_CODE.length) {
          konamiIndex = 0;
          openEasterEgg('codes');
          return;
        }
      } else {
        konamiIndex = 0;
      }

      // Text buffer for word-based cheat codes
      if (e.key.length === 1 && /[a-zA-Z0-9]/.test(e.key)) {
        keyBuffer += e.key.toLowerCase();
        if (keyBuffer.length > 25) {
          keyBuffer = keyBuffer.slice(-25);
        }

        if (
          keyBuffer.endsWith('onepiece') || 
          keyBuffer.endsWith('luffy') || 
          keyBuffer.endsWith('gear5') ||
          keyBuffer.endsWith('nakama')
        ) {
          keyBuffer = '';
          openEasterEgg('onepiece');
        } else if (
          keyBuffer.endsWith('steve') || 
          keyBuffer.endsWith('jobs') || 
          keyBuffer.endsWith('apple') ||
          keyBuffer.endsWith('crazyones')
        ) {
          keyBuffer = '';
          openEasterEgg('stevejobs');
        } else if (
          keyBuffer.endsWith('elon') || 
          keyBuffer.endsWith('musk') || 
          keyBuffer.endsWith('spacex') || 
          keyBuffer.endsWith('starship') ||
          keyBuffer.endsWith('mars')
        ) {
          keyBuffer = '';
          openEasterEgg('elonmusk');
        } else if (keyBuffer.endsWith('plaid')) {
          keyBuffer = '';
          togglePlaidMode();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [openEasterEgg, togglePlaidMode]);

  return {
    activeEasterEgg,
    openEasterEgg,
    closeEasterEgg,
    isPlaidActive,
    togglePlaidMode
  };
}
