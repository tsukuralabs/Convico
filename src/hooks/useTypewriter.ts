import { useEffect, useState } from 'react';

/**
 * Types out text character-by-character for in-scene narrative dialogue.
 * Resets cleanly whenever `text` changes and respects prefers-reduced-motion.
 */
export function useTypewriter(text: string, speedMs = 26, startDelayMs = 240) {
  const [displayed, setDisplayed] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayed(text);
      setIsTyping(false);
      return;
    }

    setDisplayed('');
    setIsTyping(true);

    let index = 0;
    let intervalId: number | undefined;

    const startTimer = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        index += 1;
        setDisplayed(text.slice(0, index));
        if (index >= text.length) {
          setIsTyping(false);
          if (intervalId) window.clearInterval(intervalId);
        }
      }, speedMs);
    }, startDelayMs);

    return () => {
      window.clearTimeout(startTimer);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [text, speedMs, startDelayMs]);

  return { displayed, isTyping };
}
