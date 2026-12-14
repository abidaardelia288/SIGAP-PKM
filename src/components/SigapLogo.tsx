import React from 'react';

interface SigapLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export const SigapLogo: React.FC<SigapLogoProps> = ({ size = 'md', showText = true }) => {
  const iconDim = size === 'sm' ? 34 : size === 'lg' ? 52 : 42;

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Friendly shield base */}
        <path
          d="M32 4L56 13.5V30.5C56 44.8 45.6 56.4 32 60C18.4 56.4 8 44.8 8 30.5V13.5L32 4Z"
          fill="#173D69"
          stroke="#55C6B0"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Inner warm glow ring */}
        <path
          d="M32 10L50 17.2V30.2C50 41.2 42 50.2 32 53.4C22 50.2 14 41.2 14 30.2V17.2L32 10Z"
          fill="#1E4B80"
        />
        {/* Caring heart / helping hands motif */}
        <path
          d="M32 42.5C32 42.5 21 35.4 21 27.6C21 24.1 23.8 21.5 27.1 21.5C29.2 21.5 31 22.6 32 24.3C33 22.6 34.8 21.5 36.9 21.5C40.2 21.5 43 24.1 43 27.6C43 35.4 32 42.5 32 42.5Z"
          fill="#FFD166"
        />
        {/* Accent spark dot */}
        <circle cx="44" cy="18" r="3.5" fill="#55C6B0" />
      </svg>
      {showText && (
        <span
          className={`font-display font-extrabold tracking-tight text-[#173D69] whitespace-nowrap ${
            size === 'sm' ? 'text-xl' : size === 'lg' ? 'text-3xl' : 'text-2xl'
          }`}
        >
          SIGAP
        </span>
      )}
    </div>
  );
};
