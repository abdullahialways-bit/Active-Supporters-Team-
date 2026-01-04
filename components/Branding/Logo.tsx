
import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showMotto?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = '', size = 'md', showMotto = false }) => {
  const dimensions = {
    sm: 'w-8 h-8',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-40 h-40'
  };

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      <div className={`${dimensions[size]} relative rounded-full bg-black flex items-center justify-center border-2 border-white shadow-lg overflow-hidden`}>
        {/* Outer Ring */}
        <div className="absolute inset-1 border border-white/40 rounded-full"></div>
        
        {/* AS Monogram and Handshake Stylization */}
        <svg viewBox="0 0 100 100" className="w-full h-full p-2">
          {/* AS Monogram */}
          <text 
            x="50%" 
            y="45%" 
            textAnchor="middle" 
            fill="white" 
            style={{ 
              fontFamily: 'serif', 
              fontSize: '42px', 
              fontWeight: 'bold',
              fontStyle: 'italic'
            }}
          >
            AS
          </text>
          
          {/* Handshake Icon */}
          <path 
            d="M30 65 Q40 55 50 65 Q60 75 70 65" 
            stroke="white" 
            strokeWidth="3" 
            fill="none" 
            strokeLinecap="round"
          />
          <path 
            d="M35 70 Q45 60 55 70 Q65 80 75 70" 
            stroke="white" 
            strokeWidth="2" 
            fill="none" 
            strokeLinecap="round"
            opacity="0.6"
          />
        </svg>

        {/* Text Overlay (Circular path simulated) */}
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-full rounded-full border border-white/10"></div>
        </div>
      </div>
      
      {showMotto && (
        <div className="text-center">
          <p className="text-[10px] md:text-xs font-black tracking-[0.2em] text-slate-500 uppercase">
            Fighting for Democracy
          </p>
        </div>
      )}
    </div>
  );
};

export default Logo;
