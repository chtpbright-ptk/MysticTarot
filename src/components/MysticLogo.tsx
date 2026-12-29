import React from 'react';

interface MysticLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showGlow?: boolean;
}

export function MysticLogo({ size = 'md', className = '' }: MysticLogoProps) {
  // Dimension tokens
  const sizeMap = {
    sm: { container: 'w-8 h-8', svg: 18 },
    md: { container: 'w-11 h-11', svg: 24 },
    lg: { container: 'w-20 h-20 sm:w-24 sm:h-24', svg: 44 },
    xl: { container: 'w-24 h-24 sm:w-28 sm:h-28', svg: 52 }
  };

  const currentSize = sizeMap[size] || sizeMap.md;

  return (
    <div
      className={`relative flex items-center justify-center rounded-full transition-all duration-300 ${currentSize.container} 
        /* Light Theme: Solid Black background with crisp white logo */
        bg-zinc-950 text-white shadow-sm border border-black/10
        /* Dark Theme: Solid White background with sharp black logo */
        dark:bg-zinc-50 dark:text-zinc-950 dark:border-white/20 dark:shadow-sm
        ${className}`}
    >
      <svg
        width={currentSize.svg}
        height={currentSize.svg}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-colors duration-300"
      >
        {/* Top 4-Pointed Star of Vision */}
        <path
          d="M50 8L52.8 17.2L62 20L52.8 22.8L50 32L47.2 22.8L38 20L47.2 17.2L50 8Z"
          fill="currentColor"
        />

        {/* Left Tilted Tarot Card (-14 deg) */}
        <g transform="rotate(-14 36 60)">
          <rect
            x="20"
            y="26"
            width="32"
            height="50"
            rx="5"
            stroke="currentColor"
            strokeWidth="2.4"
            fill="none"
            opacity="0.7"
          />
          <circle cx="36" cy="51" r="3.5" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
        </g>

        {/* Right Tilted Tarot Card (+14 deg) */}
        <g transform="rotate(14 64 60)">
          <rect
            x="48"
            y="26"
            width="32"
            height="50"
            rx="5"
            stroke="currentColor"
            strokeWidth="2.4"
            fill="none"
            opacity="0.7"
          />
          <circle cx="64" cy="51" r="3.5" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
        </g>

        {/* Center Primary Card (Clean, Sharp, Minimal & Memorable) */}
        <g>
          <rect
            x="34"
            y="22"
            width="32"
            height="52"
            rx="5"
            stroke="currentColor"
            strokeWidth="2.8"
            fill="currentColor"
            fillOpacity="0.1"
          />
          <rect
            x="38"
            y="26"
            width="24"
            height="44"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.2"
            opacity="0.55"
          />

          {/* Central All-Seeing Cosmic Core */}
          <circle cx="50" cy="48" r="6.5" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M50 43V53M45 48H55"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="50" cy="48" r="1.8" fill="currentColor" />
        </g>

        {/* Supportive Lunar Arc Cradle */}
        <path
          d="M34 81C43 86.5 57 86.5 66 81C58 83.8 42 83.8 34 81Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
