import React, { useEffect, useState } from 'react';

// Pre-compute star positions outside the component to avoid impure calls during render
const STARS = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  width:  (((i * 7919 + 13) % 20) / 10 + 1).toFixed(1) + 'px',
  height: (((i * 6271 + 17) % 20) / 10 + 1).toFixed(1) + 'px',
  left:   ((i * 3331 + 7)  % 100) + '%',
  top:    ((i * 4441 + 11) % 60)  + '%',
  animationDelay: (((i * 2237 + 3) % 20) / 10).toFixed(1) + 's',
  opacity: (((i * 1973 + 5) % 50) / 100 + 0.2).toFixed(2),
}));

function MountainLogo({ className = 'w-16 h-16' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M4 50L22 14L33 33L40 22L60 50H4Z" fill="rgba(251,191,36,0.15)" />
      <path d="M4 50L22 14L33 33L40 22L60 50H4Z" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Snow cap */}
      <path d="M22 14L18 22L22 20L26 22L22 14Z" fill="#FBBF24" />
      <path d="M40 22L37 29L40 27L43 29L40 22Z" fill="#FBBF24" />
      {/* Ridge detail */}
      <path d="M15 32L22 28L29 31" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" />
    </svg>
  );
}

export default function SplashScreen({ onFinish }) {
  const [phase, setPhase] = useState('enter'); // enter → hold → exit

  useEffect(() => {
    // After logo finishes entering, hold briefly then exit
    const holdTimer = setTimeout(() => setPhase('exit'), 2600);
    // Notify parent after exit animation completes
    const doneTimer = setTimeout(() => onFinish(), 3200);
    return () => {
      clearTimeout(holdTimer);
      clearTimeout(doneTimer);
    };
  }, [onFinish]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden transition-opacity duration-500 ease-in-out ${
        phase === 'exit' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)' }}
    >
      {/* Animated Mountain Silhouette Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Far mountains */}
        <svg
          className="absolute bottom-0 left-0 right-0 w-full splash-mountains-far"
          viewBox="0 0 1440 320" preserveAspectRatio="none"
          fill="none" xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 320L80 240L200 180L320 220L440 150L560 190L680 120L800 170L920 100L1040 160L1160 90L1280 140L1360 200L1440 160V320H0Z"
            fill="rgba(255,255,255,0.03)"
          />
        </svg>
        {/* Near mountains */}
        <svg
          className="absolute bottom-0 left-0 right-0 w-full splash-mountains-near"
          viewBox="0 0 1440 300" preserveAspectRatio="none"
          fill="none" xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 300L120 200L280 240L400 160L560 220L700 130L860 190L1000 110L1160 170L1300 210L1440 150V300H0Z"
            fill="rgba(255,255,255,0.05)"
          />
        </svg>
        {/* Stars / particles */}
        {STARS.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white splash-star"
            style={{
              width: star.width,
              height: star.height,
              left: star.left,
              top: star.top,
              animationDelay: star.animationDelay,
              opacity: star.opacity,
            }}
          />
        ))}
      </div>

      {/* Amber glow behind logo */}
      <div className="absolute w-56 h-56 rounded-full splash-glow" />

      {/* Main content */}
      <div className="relative flex flex-col items-center gap-5 splash-content">
        {/* Logo ring */}
        <div className="relative">
          <div className="w-24 h-24 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center backdrop-blur-sm splash-logo-ring">
            <MountainLogo className="w-14 h-14" />
          </div>
          {/* Rotating ring */}
          <div className="absolute inset-[-6px] rounded-[18px] border-2 border-dashed border-amber-500/20 splash-rotate" />
        </div>

        {/* Brand name */}
        <div className="text-center splash-text">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Trip<span className="text-amber-400">Sathi</span>
          </h1>
          <p className="mt-1.5 text-sm text-slate-400 tracking-widest uppercase font-medium">
            Pokhara · Sikles · Mustang
          </p>
        </div>

        {/* Tagline */}
        <p className="text-xs text-slate-500 font-medium tracking-wide splash-tagline">
          Your Gateway to Himalayan Adventures
        </p>

        {/* Loading bar */}
        <div className="mt-4 w-40 h-0.5 bg-white/10 rounded-full overflow-hidden">
          <div className="h-full bg-amber-400 rounded-full splash-bar" />
        </div>
      </div>
    </div>
  );
}
