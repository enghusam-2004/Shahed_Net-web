import React, { useState } from "react";

export default function ThreeDLogo({ size = 120 }: { size?: number }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    setTilt({
      x: (y / (box.height / 2)) * -20,
      y: (x / (box.width / 2)) * 20,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
      className="relative flex items-center justify-center transition-all duration-300 ease-out cursor-pointer"
      style={{
        width: size,
        height: size,
        perspective: "600px",
        transformStyle: "preserve-3d",
      }}
    >
      <div
        className="w-full h-full relative rounded-3xl bg-slate-900/60 border border-slate-800/80 p-2.5 flex items-center justify-center transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: "preserve-3d",
          boxShadow: isHovered
            ? "0 20px 40px -15px rgba(99, 102, 241, 0.47)"
            : "0 10px 20px -10px rgba(0, 0, 0, 0.5)",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-violet-600/10 to-cyan-500/10 rounded-3xl opacity-60 pointer-events-none" />

        <svg
          viewBox="0 0 500 500"
          className="w-full h-full filter drop-shadow-[0_10px_25px_rgba(78,84,200,0.45)]"
          style={{ transform: "translateZ(40px)" }}
        >
          <defs>
            <linearGradient id="purpleRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4c5aa6" />
              <stop offset="100%" stopColor="#6b66c5" />
            </linearGradient>
            <linearGradient id="tealRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#36b5b3" />
              <stop offset="100%" stopColor="#47cfc8" />
            </linearGradient>
            <linearGradient id="bottomCrescentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4f46e5" />
              <stop offset="100%" stopColor="#3b32a0" />
            </linearGradient>
          </defs>

          {/* Core White Circular Badge Card */}
          <circle cx="250" cy="250" r="230" fill="#ffffff" />

          {/* S/H Interlocking Logo Mark */}
          <g transform="translate(0, -5)">
            {/* Subtle Drop Shadows of the shapes */}
            <path
              d="M 230,225 C 190,225 155,190 155,145 C 155,95 200,60 260,60 C 325,60 345,100 345,140 C 345,170 320,190 290,190"
              fill="none"
              stroke="rgba(0, 0, 0, 0.08)"
              strokeWidth="42"
              strokeLinecap="round"
              transform="translate(2, 4)"
            />
            <path
              d="M 270,155 C 310,155 345,190 345,235 C 345,285 300,320 240,320 C 175,320 155,280 155,240 C 155,210 180,190 210,190"
              fill="none"
              stroke="rgba(0, 0, 0, 0.08)"
              strokeWidth="42"
              strokeLinecap="round"
              transform="translate(2, 4)"
            />

            {/* Main Gradient Colored Ribbons */}
            <path
              d="M 230,225 C 190,225 155,190 155,145 C 155,95 200,60 260,60 C 325,60 345,100 345,140 C 345,170 320,190 290,190"
              fill="none"
              stroke="url(#purpleRibbon)"
              strokeWidth="42"
              strokeLinecap="round"
            />
            <path
              d="M 270,155 C 310,155 345,190 345,235 C 345,285 300,320 240,320 C 175,320 155,280 155,240 C 155,210 180,190 210,190"
              fill="none"
              stroke="url(#tealRibbon)"
              strokeWidth="42"
              strokeLinecap="round"
            />
            
            {/* White separator highlights for 3D interlocking look */}
            <circle cx="230" cy="225" r="3" fill="#ffffff" opacity="0.3" />
            <circle cx="270" cy="155" r="3" fill="#ffffff" opacity="0.3" />
          </g>

          {/* SHAHED bold logo text */}
          <text
            x="250"
            y="350"
            fontFamily="'Space Grotesk', 'Inter', sans-serif"
            fontWeight="900"
            fontSize="54"
            letterSpacing="0.06em"
            fill="#4a55a6"
            textAnchor="middle"
          >
            SHAHED
          </text>

          {/* Subtitle brand description */}
          <text
            x="250"
            y="375"
            fontFamily="'Inter', sans-serif"
            fontWeight="bold"
            fontSize="13"
            letterSpacing="0.06em"
            fill="#36b5b3"
            textAnchor="middle"
          >
            INTERNET SERVICES & SECURITY SOLUTIONS
          </text>

          {/* Bottom crescent banner details */}
          <path
            d="M 80,405 A 230,230 0 0,0 420,405 Z"
            fill="url(#bottomCrescentGrad)"
          />

          {/* Phone call text */}
          <text
            x="160"
            y="446"
            fontFamily="'JetBrains Mono', 'Fira Code', monospace"
            fontWeight="800"
            fontSize="18"
            fill="#ffffff"
            textAnchor="middle"
            letterSpacing="0.02em"
          >
            056.600.6067
          </text>

          {/* Center customer support robot speech balloon */}
          <g id="avatarBalloon" transform="translate(238, 427)">
            <rect x="0" y="0" width="24" height="20" rx="6" fill="#ffffff" />
            <polygon points="10,20 14,20 12,24" fill="#ffffff" />
            <circle cx="7" cy="8" r="2" fill="#3b32a0" />
            <circle cx="17" cy="8" r="2" fill="#3b32a0" />
            <path d="M 10,13 Q 12,15 14,13" fill="none" stroke="#3b32a0" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="-1" cy="10" r="2" fill="#ffffff" />
            <circle cx="25" cy="10" r="2" fill="#ffffff" />
            <path d="M -1,10 Q 12,-2 25,10" fill="none" stroke="#ffffff" strokeWidth="1.5" />
          </g>

          {/* Technical support label right side inside crescent */}
          <text
            x="345"
            y="437"
            fontFamily="'Inter', sans-serif"
            fontSize="11"
            fontWeight="bold"
            fill="#ffffff"
            textAnchor="middle"
          >
            الدعم الفني
          </text>
          <text
            x="345"
            y="449"
            fontFamily="'Inter', sans-serif"
            fontSize="8"
            fontWeight="bold"
            fill="#93c5fd"
            textAnchor="middle"
            letterSpacing="0.02em"
          >
            Technical Support
          </text>
        </svg>

        <div
          className="absolute -bottom-2 w-2/3 h-1 bg-black/40 blur-sm rounded-full"
          style={{
            transform: "translateZ(10px)",
            opacity: isHovered ? 0.8 : 0.4,
          }}
        />
      </div>
    </div>
  );
}
