// Panda Mascot Component
// Adult proportions, purple shorts, purple headband with orange checkmark

import React from 'react';

const PandaMascot = ({ 
  size = 'medium',
  animated = true,
  showCheckmark = false,
  className = ''
}) => {
  const sizeStyles = {
    small: { width: 60, height: 60 },
    medium: { width: 120, height: 120 },
    large: { width: 180, height: 180 },
  };

  const { width, height } = sizeStyles[size] || sizeStyles.medium;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 200 200"
      className={`panda-mascot ${animated ? 'panda-animated' : ''} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Purple gradient for headband and shorts */}
        <linearGradient id="purpleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9B7FE6" />
          <stop offset="50%" stopColor="#7B5CFF" />
          <stop offset="100%" stopColor="#5B3CE6" />
        </linearGradient>
        
        {/* Orange gradient for checkmark */}
        <linearGradient id="orangeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFB07A" />
          <stop offset="100%" stopColor="#FF8C42" />
        </linearGradient>
      </defs>

      {/* Ears */}
      <circle cx="50" cy="55" r="22" fill="#404040" />
      <circle cx="150" cy="55" r="22" fill="#404040" />
      <circle cx="50" cy="55" r="12" fill="#262626" />
      <circle cx="150" cy="55" r="12" fill="#262626" />

      {/* Head */}
      <ellipse cx="100" cy="90" rx="75" ry="65" fill="#FAFAFA" />

      {/* Eye patches */}
      <ellipse cx="65" cy="85" rx="22" ry="28" fill="#404040" />
      <ellipse cx="135" cy="85" rx="22" ry="28" fill="#404040" />

      {/* Eyes */}
      <circle cx="68" cy="82" r="10" fill="#FAFAFA" />
      <circle cx="132" cy="82" r="10" fill="#FAFAFA" />
      <circle cx="70" cy="80" r="6" fill="#171717" />
      <circle cx="134" cy="80" r="6" fill="#171717" />
      <circle cx="72" cy="78" r="2" fill="#FAFAFA" />
      <circle cx="136" cy="78" r="2" fill="#FAFAFA" />

      {/* Nose */}
      <ellipse cx="100" cy="105" rx="12" ry="8" fill="#404040" />
      <ellipse cx="100" cy="103" rx="6" ry="4" fill="#525252" />

      {/* Mouth */}
      <path 
        d="M 85 120 Q 100 130 115 120" 
        stroke="#404040" 
        strokeWidth="3" 
        fill="none" 
        strokeLinecap="round"
      />

      {/* Headband */}
      <path 
        d="M 28 60 Q 100 30 172 60" 
        stroke="url(#purpleGradient)" 
        strokeWidth="10" 
        fill="none" 
        strokeLinecap="round"
      />

      {/* Headband knot */}
      <circle cx="28" cy="60" r="8" fill="url(#purpleGradient)" />
      <circle cx="172" cy="60" r="8" fill="url(#purpleGradient)" />

      {/* Optional Checkmark on headband */}
      {showCheckmark && (
        <g transform="translate(100, 45)">
          <circle cx="0" cy="0" r="15" fill="#7B5CFF" />
          <path 
            d="M -6 0 L -2 4 L 6 -4" 
            stroke="url(#orangeGradient)" 
            strokeWidth="4" 
            fill="none" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* Body - adult proportions (larger than head) */}
      <ellipse cx="100" cy="160" rx="55" ry="45" fill="#FAFAFA" />

      {/* Belly */}
      <ellipse cx="100" cy="165" rx="35" ry="30" fill="#F5F5F5" />

      {/* Arms */}
      <ellipse cx="45" cy="150" rx="20" ry="30" fill="#404040" />
      <ellipse cx="155" cy="150" rx="20" ry="30" fill="#404040" />

      {/* Legs */}
      <ellipse cx="70" cy="195" rx="18" ry="12" fill="#404040" />
      <ellipse cx="130" cy="195" rx="18" ry="12" fill="#404040" />

      {/* Purple Shorts */}
      <path 
        d="M 55 175 
           Q 55 155 70 150 
           L 130 150 
           Q 145 155 145 175 
           Q 145 190 130 190 
           L 70 190 
           Q 55 190 55 175 Z" 
        fill="url(#purpleGradient)"
      />
      
      {/* Shorts waistband */}
      <path 
        d="M 55 175 Q 100 165 145 175" 
        stroke="#5B3CE6" 
        strokeWidth="4" 
        fill="none"
      />

      {/* Cheeks - blush */}
      <ellipse cx="45" cy="105" rx="10" ry="6" fill="#FECACA" opacity="0.5" />
      <ellipse cx="155" cy="105" rx="10" ry="6" fill="#FECACA" opacity="0.5" />
    </svg>
  );
};

export default PandaMascot;
