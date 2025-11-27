import React, { useState, useEffect } from 'react';

interface ClockProps {
  onClick: () => void;
  isExpanded: boolean;
}

const Clock: React.FC<ClockProps> = ({ onClick, isExpanded }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
  };

  return (
    <div 
      onClick={onClick}
      className={`
        relative cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] select-none
        flex flex-col items-center justify-center p-12 rounded-full group
        ${isExpanded ? 'scale-75 -translate-y-[28vh]' : 'scale-100 hover:scale-105'}
      `}
    >
      {/* Layer 1: Main Ambient Glow (Breathing) */}
      <div 
        className={`
          absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full -z-20
          transition-all duration-1000 ease-in-out
          ${isExpanded 
            ? 'w-64 h-64 bg-indigo-500/10 blur-[60px] opacity-20' 
            : 'w-[400px] h-[400px] md:w-[600px] md:h-[600px] bg-indigo-600/20 blur-[100px] opacity-60 animate-pulse-slow'
          }
        `} 
      />

      {/* Layer 2: Secondary Organic Blob (Floating) - Only visible when collapsed */}
      <div 
        className={`
          absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full -z-10
          transition-all duration-1000
          ${isExpanded 
            ? 'w-0 h-0 opacity-0' 
            : 'w-[300px] h-[300px] bg-purple-500/10 blur-[80px] animate-float'
          }
        `}
      />

      {/* Layer 3: Interactive Hover Glow */}
      <div 
        className={`
          absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[40px] -z-10
          transition-all duration-500
          ${isExpanded 
            ? 'w-48 h-48 bg-white/5 opacity-0' 
            : 'w-64 h-64 bg-white/5 opacity-0 group-hover:opacity-40 scale-90 group-hover:scale-110'
          }
        `}
      />
      
      {/* Time Display */}
      <h1 className={`
        leading-none font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 drop-shadow-2xl tracking-tighter
        transition-all duration-700 relative
        ${isExpanded ? 'text-[6rem] md:text-[8rem]' : 'text-[8rem] md:text-[12rem]'}
      `}>
        {formatTime(time)}
      </h1>
      
      {/* Date Display */}
      <p className={`
        text-white/80 font-light mt-4 tracking-widest uppercase
        transition-all duration-500
        ${isExpanded ? 'text-lg md:text-xl opacity-60' : 'text-xl md:text-3xl opacity-90'}
      `}>
        {formatDate(time)}
      </p>
      
      {/* Click hint */}
      <div className={`
        absolute -bottom-12 left-0 right-0 text-center
        transition-all duration-500 delay-100
        ${isExpanded ? 'opacity-0 translate-y-4 pointer-events-none' : 'opacity-100 translate-y-0'}
      `}>
        <span className="inline-block text-white/40 text-sm font-medium animate-pulse px-4 py-1 rounded-full border border-white/5 bg-white/5 backdrop-blur-sm shadow-lg group-hover:border-white/20 group-hover:text-white/80 transition-colors">
          Click to open dashboard
        </span>
      </div>
    </div>
  );
};

export default Clock;