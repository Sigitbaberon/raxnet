
import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = 'h-12 w-auto' }) => {
  return (
    <div className="flex items-center space-x-3">
      <svg
        className={className}
        viewBox="0 0 50 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Raxnet Logo"
      >
        <defs>
          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#10b981', stopOpacity: 1 }} />
          </linearGradient>
          <linearGradient id="grad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#2dd4bf', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#60a5fa', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        <path
          d="M25 5C13.95 5 5 13.95 5 25C5 36.05 13.95 45 25 45C36.05 45 45 36.05 45 25C45 13.95 36.05 5 25 5Z"
          stroke="url(#grad1)"
          strokeWidth="4"
        />
        <path
          d="M15 25C15 19.477 19.477 15 25 15C30.523 15 35 19.477 35 25C35 30.523 30.523 35 25 35"
          stroke="url(#grad2)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="2 6"
        />
        <circle cx="25" cy="25" r="3" fill="white" />
      </svg>
      <span className="text-3xl font-bold text-white tracking-wider">Raxnet</span>
    </div>
  );
};
