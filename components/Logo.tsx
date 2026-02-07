
import React from 'react';

const Logo: React.FC<{ className?: string, isDark?: boolean }> = ({ className = "h-8 w-8", isDark = false }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 100 100" className="h-full w-auto fill-none" xmlns="http://www.w3.org/2000/svg">
        <rect width="100" height="100" rx="24" className={isDark ? "fill-slate-800" : "fill-slate-900"} />
        <path d="M30 70V30H70" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M30 50H60" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="70" cy="30" r="8" className="fill-indigo-500" />
        <path d="M45 70V55" stroke="#6366f1" strokeWidth="6" strokeLinecap="round" />
        <path d="M60 70V40" stroke="#6366f1" strokeWidth="6" strokeLinecap="round" />
      </svg>
      <span className={`text-xl font-bold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
        FitTrack <span className="text-indigo-500">PRO</span>
      </span>
    </div>
  );
};

export default Logo;
