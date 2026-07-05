import React from 'react';

export function AbstractBg() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      {/* Violet orb top-left */}
      <div
        className="absolute -top-[30%] -left-[15%] w-[700px] h-[700px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 65%)' }}
      />
      {/* Violet orb bottom-right */}
      <div
        className="absolute -bottom-[20%] -right-[10%] w-[500px] h-[500px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.08) 0%, transparent 65%)' }}
      />
      {/* Center faint glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] rounded-full"
        style={{ background: 'radial-gradient(ellipse, rgba(109,40,217,0.04) 0%, transparent 70%)' }}
      />

      {/* Subtle dot grid */}
      <svg
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        style={{ opacity: 0.18 }}
      >
        <defs>
          <pattern id="dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.8" fill="rgba(167,139,250,0.5)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" />
      </svg>

      {/* Diagonal accent lines — top right */}
      <svg
        className="absolute top-0 right-0 w-[480px] h-[480px]"
        viewBox="0 0 480 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ opacity: 0.04 }}
      >
        {[0, 60, 120, 180, 240, 300].map((offset, i) => (
          <line
            key={i}
            x1={480 - offset}
            y1="0"
            x2="480"
            y2={offset}
            stroke="white"
            strokeWidth="1"
          />
        ))}
        {[0, 60, 120, 180, 240, 300].map((offset, i) => (
          <line
            key={`b${i}`}
            x1="0"
            y1={offset}
            x2={480 - offset}
            y2="480"
            stroke="white"
            strokeWidth="1"
          />
        ))}
      </svg>

      {/* Geometric circle outline — bottom left */}
      <svg
        className="absolute bottom-[5%] left-[3%] w-[280px] h-[280px]"
        viewBox="0 0 280 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ opacity: 0.05 }}
      >
        <circle cx="140" cy="140" r="130" stroke="rgba(167,139,250,1)" strokeWidth="1" />
        <circle cx="140" cy="140" r="90" stroke="rgba(167,139,250,1)" strokeWidth="0.7" />
        <circle cx="140" cy="140" r="50" stroke="rgba(167,139,250,1)" strokeWidth="0.5" />
      </svg>

      {/* Small geometric square accent — top center-right */}
      <svg
        className="absolute top-[12%] right-[18%] w-[120px] h-[120px]"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ opacity: 0.06, transform: 'rotate(30deg)' }}
      >
        <rect x="10" y="10" width="100" height="100" stroke="rgba(167,139,250,1)" strokeWidth="1" rx="8" />
        <rect x="30" y="30" width="60" height="60" stroke="rgba(167,139,250,1)" strokeWidth="0.7" rx="4" />
      </svg>

      {/* Horizontal rule lines — subtle */}
      <svg
        className="absolute top-[45%] left-0 w-full h-[200px]"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ opacity: 0.025 }}
      >
        <line x1="0" y1="40" x2="1440" y2="40" stroke="white" strokeWidth="1" />
        <line x1="0" y1="100" x2="1440" y2="100" stroke="white" strokeWidth="0.7" />
        <line x1="0" y1="160" x2="1440" y2="160" stroke="white" strokeWidth="1" />
      </svg>
    </div>
  );
}
