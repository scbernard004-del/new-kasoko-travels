
import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "h-12", showText = true }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Kasoko Travels SVG Logo */}
      <svg 
        viewBox="0 0 100 100" 
        className="h-full w-auto drop-shadow-sm" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Circle Background */}
        <circle cx="50" cy="50" r="48" fill="white" />
        
        {/* Africa/Tanzania stylized map shape */}
        <path 
          d="M45 25C47 23 55 22 60 25C65 28 68 35 68 45C68 55 60 65 55 75C50 85 45 80 40 70C35 60 30 55 32 45C34 35 40 30 45 25Z" 
          fill="#e69b13" 
        />
        
        {/* Wildlife head silhouette */}
        <path 
          d="M48 35C50 32 54 32 56 35L58 45H46L48 35Z" 
          fill="#435128" 
        />
        <circle cx="50" cy="40" r="2" fill="white" />

        {/* Brand Accent Bar */}
        <rect x="30" y="78" width="15" height="4" fill="#834213" />
        <rect x="45" y="78" width="15" height="4" fill="#e69b13" />
        <rect x="60" y="78" width="10" height="4" fill="#435128" />
      </svg>
      
      {showText && (
        <div className="flex flex-col -space-y-1">
          <span className="font-serif text-xl md:text-2xl font-bold text-gray-800 dark:text-white uppercase tracking-tighter">
            Kasoko
          </span>
          <span className="font-sans text-[10px] md:text-[12px] font-bold text-brand-600 dark:text-brand-500 uppercase tracking-[0.2em]">
            Travels
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
