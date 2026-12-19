import { useEffect, useRef, useState } from 'react';

interface WordsPullUpProps {
  text: string;
  className?: string;
  staggerMs?: number;
  immediate?: boolean;
}

export function WordsPullUp({
  text,
  className = '',
  staggerMs = 60,
  immediate = false,
}: WordsPullUpProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) {
      setVisible(true);
      return;
    }
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  const words = text.split(' ');

  return (
    <span ref={containerRef} className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          <span
            className={`word${visible ? ' visible' : ''}`}
            style={
              visible
                ? { animationDelay: `${(i * staggerMs) / 1000}s` }
                : undefined
            }
          >
            {word}
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
}
