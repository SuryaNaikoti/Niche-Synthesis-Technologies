import { useEffect, useRef, useState } from 'react';

interface AnimatedLetterProps {
  text: string;
  className?: string;
}

/**
 * Character-by-character scroll-linked opacity reveal matching prisma-landing.html,
 * grouped by word so lines wrap cleanly at word boundaries across all viewports.
 */
export function AnimatedLetter({ text, className = '' }: AnimatedLetterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [litCount, setLitCount] = useState(0);
  const totalChars = text.length;

  useEffect(() => {
    const update = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const windowH = window.innerHeight;
      const start = windowH * 0.8;
      const end = windowH * 0.2;
      const progress = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
      setLitCount(Math.ceil(progress * totalChars));
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [totalChars]);

  const words = text.split(' ');
  let runningIdx = 0;

  return (
    <div ref={containerRef} className={className}>
      {words.map((word, wIdx) => {
        const wordChars = word.split('').map((char, cIdx) => {
          const idx = runningIdx++;
          return (
            <span key={`${wIdx}-${cIdx}`} className={`char${idx < litCount ? ' lit' : ''}`}>
              {char}
            </span>
          );
        });
        const spaceIdx = runningIdx++;
        return (
          <span key={wIdx}>
            <span className="inline-block whitespace-nowrap">{wordChars}</span>
            {wIdx < words.length - 1 && (
              <span className={`char${spaceIdx < litCount ? ' lit' : ''}`}> </span>
            )}
          </span>
        );
      })}
    </div>
  );
}
