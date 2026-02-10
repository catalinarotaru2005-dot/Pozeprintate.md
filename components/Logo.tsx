
import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const Logo: React.FC<LogoProps> = ({ className = '', showText = true, size = 'md' }) => {
  const sizes = {
    sm: { box: 'w-8 h-8', text: 'text-lg' },
    md: { box: 'w-10 h-10', text: 'text-xl' },
    lg: { box: 'w-14 h-14', text: 'text-3xl' },
  };

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <div className={`${sizes[size].box} relative flex-shrink-0`}>
        {/* SVG Recreating the PM Monogram from the image */}
        <svg 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Square Frame */}
          <rect x="5" y="20" width="60" height="60" stroke="white" strokeWidth="2" fill="none" />
          
          {/* Monogram P */}
          <text 
            x="15" 
            y="65" 
            fill="white" 
            style={{ font: 'bold 60px Inter, sans-serif' }}
          >
            P
          </text>
          
          {/* Monogram M (overlapping with purple accent) */}
          <text 
            x="40" 
            y="85" 
            fill="#a855f7" 
            style={{ font: 'bold 60px Inter, sans-serif' }}
            className="drop-shadow-lg"
          >
            M
          </text>
        </svg>
      </div>
      
      {showText && (
        <span className={`${sizes[size].text} font-extrabold tracking-tighter text-white uppercase`}>
          POZEPRINTATE<span className="text-purple-500">.MD</span>
        </span>
      )}
    </div>
  );
};

export default Logo;
