import { useEffect, useRef, useState } from 'react';

export interface TextSegment {
  text: string;
  className?: string;
}

interface WordsPullUpMultiStyleProps {
  segments: TextSegment[];
  className?: string;
  staggerMs?: number;
}

export function WordsPullUpMultiStyle({
  segments,
  className = '',
  staggerMs = 60,
}: WordsPullUpMultiStyleProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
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
  }, []);

  let runningIndex = 0;

  return (
    <h2 ref={containerRef} className={className}>
      {segments.map((seg, segIdx) => {
        const words = seg.text.split(' ');
        return (
          <span key={segIdx}>
            {words.map((word, wordIdx) => {
              const idx = runningIndex++;
              return (
                <span key={`${segIdx}-${wordIdx}`}>
                  <span
                    className={`word${seg.className ? ` ${seg.className}` : ''}${
                      visible ? ' visible' : ''
                    }`}
                    style={
                      visible
                        ? { animationDelay: `${(idx * staggerMs) / 1000}s` }
                        : undefined
                    }
                  >
                    {word}
                  </span>
                  {wordIdx < words.length - 1 ? ' ' : ''}
                </span>
              );
            })}
            {segIdx < segments.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </h2>
  );
}
