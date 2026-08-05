import React from 'react';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', iconOnly = false }) => {
  return (
    <div className={`inline-flex items-center gap-2.5 group cursor-pointer ${className}`}>
      {/* Minimalist 'S' logo with tech circuit node connections */}
      <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-[#155EEF] via-[#0A44B6] to-[#07111F] p-[2px] shadow-sm transition-transform duration-300 group-hover:scale-105">
        <div className="w-full h-full bg-[#07111F] rounded-[10px] flex items-center justify-center relative overflow-hidden">
          {/* Subtle tech background grid lines */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#155EEF_1px,transparent_1px)] [background-size:6px_6px]" />
          
          <svg
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 relative z-10 text-[#155EEF]"
          >
            {/* Tech 'S' path with nodes */}
            <path
              d="M23 9C23 6.79086 21.2091 5 19 5H13C10.2386 5 8 7.23858 8 10C8 12.7614 10.2386 15 13 15H19C21.7614 15 24 17.2386 24 20C24 22.7614 21.7614 25 19 25H12C9.79086 25 8 23.2091 8 21"
              stroke="url(#stravtech-grad)"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Connection nodes */}
            <circle cx="23" cy="9" r="2" fill="#25D366" />
            <circle cx="8" cy="21" r="2" fill="#155EEF" />
            <circle cx="16" cy="15" r="1.8" fill="#FFFFFF" />

            <defs>
              <linearGradient
                id="stravtech-grad"
                x1="8"
                y1="5"
                x2="24"
                y2="25"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#155EEF" />
                <stop offset="0.5" stopColor="#38BDF8" />
                <stop offset="1" stopColor="#FFFFFF" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {!iconOnly && (
        <span className="font-extrabold text-xl tracking-tight text-[#07111F]">
          stravtech<span className="text-[#155EEF]">.</span>
        </span>
      )}
    </div>
  );
};
