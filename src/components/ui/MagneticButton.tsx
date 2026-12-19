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
      const x = (e.clientX - (rect.left + rect.width / 2)) * 0.12;
      const y = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
      setOffset({ x: Math.max(-6, Math.min(6, x)), y: Math.max(-5, Math.min(5, y)) });
    }
    onMouseMove?.(e);
  };

  const handleLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    setOffset({ x: 0, y: 0 });
    onMouseLeave?.(e);
  };

  const base =
    'inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 text-sm font-semibold tracking-[0.01em] transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3563E9]';

  const variants: Record<string, string> = {
    primary: 'bg-[#3563E9] text-white hover:bg-[#2952C9] px-6 py-3.5 rounded-[4px]',
    secondary:
      'bg-transparent text-[#20252D] border border-[#20252D]/20 hover:border-[#3563E9] hover:text-[#3563E9] px-6 py-3.5 rounded-[4px]',
    ghost: 'text-[#565E6B] hover:text-[#20252D] px-3 py-2',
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
            ? 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1), background-color 200ms, border-color 200ms, color 200ms'
            : 'background-color 200ms, border-color 200ms, color 200ms',
      }}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
