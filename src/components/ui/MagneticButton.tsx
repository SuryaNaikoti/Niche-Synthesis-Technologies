import React, { useRef, useState } from 'react';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  children: React.ReactNode;
  className?: string;
}

export function MagneticButton({
  variant = 'primary',
  children,
  className = '',
  onMouseMove,
  onMouseLeave,
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced && ref.current && window.matchMedia('(pointer: fine)').matches) {
      const rect = ref.current.getBoundingClientRect();
      const x = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
      const y = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
      setOffset({ x: Math.max(-7, Math.min(7, x)), y: Math.max(-6, Math.min(6, y)) });
    }
    onMouseMove?.(e);
  };

  const handleLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    setOffset({ x: 0, y: 0 });
    onMouseLeave?.(e);
  };

  const base =
    'inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#48DFFF]';

  const variants: Record<string, string> = {
    primary: 'bg-[#2864FF] text-white hover:bg-[#1f54df] px-6 py-3',
    secondary:
      'bg-[#14171D] text-[#F4F5F7] border border-white/15 hover:border-[#48DFFF]/60 hover:text-white px-6 py-3',
    ghost: 'text-[#9298A5] hover:text-[#F4F5F7] px-3 py-2',
  };

  return (
    <button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1), background-color 200ms, border-color 200ms, color 200ms'
            : 'background-color 200ms, border-color 200ms, color 200ms',
      }}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
