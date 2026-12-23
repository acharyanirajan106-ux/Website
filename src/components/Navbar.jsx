import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { OFFICE_INFO } from '../data/toursData';

function MountainLogo({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M4 27L13.5 10L19.5 20.5L23.5 14.5L32 27H4Z" fill="currentColor" fillOpacity="0.2" />
      <path d="M4 27L13.5 10L19.5 20.5L23.5 14.5L32 27H4Z" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10.2 16L13.5 18L16.8 15.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Navbar({ nationality, setNationality, onOpenBooking }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Destinations', href: '#destinations' },
    { label: 'Tour Packages', href: '#packages' },
    { label: 'Why Us', href: '#features' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/90 backdrop-blur-md shadow-lg py-3'
          : 'bg-gradient-to-b from-black/70 via-black/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6">
          
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-slate-950 shadow-md group-hover:scale-105 transition-transform">
              <MountainLogo className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white">
                TripSathi
              </span>
              <p className="text-[10px] text-slate-300 font-medium tracking-wide whitespace-nowrap">Pokhara • Sikles • Mustang</p>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center space-x-5 xl:space-x-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-slate-200 hover:text-amber-400 transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs & Nationality Switcher */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4 shrink-0 pl-2">
            
            {/* Currency / Nationality Toggle */}
            <div className="flex items-center bg-white/10 backdrop-blur-sm p-1 rounded-full border border-white/20 text-xs font-medium text-white shrink-0">
              <button
                onClick={() => setNationality('nepali')}
                className={`px-2.5 xl:px-3 py-1.5 rounded-full transition-all flex items-center gap-1.5 whitespace-nowrap ${
                  nationality === 'nepali'
                    ? 'bg-amber-500 text-slate-950 font-semibold shadow'
                    : 'text-slate-300 hover:text-white'
                }`}
                title="Special domestic rates in Nepalese Rupee (NPR)"
              >
                <span>🇳🇵</span> Nepalese (रु)
              </button>
              <button
                onClick={() => setNationality('foreigner')}
                className={`px-2.5 xl:px-3 py-1.5 rounded-full transition-all flex items-center gap-1.5 whitespace-nowrap ${
                  nationality === 'foreigner'
                    ? 'bg-amber-500 text-slate-950 font-semibold shadow'
                    : 'text-slate-300 hover:text-white'
                }`}
                title="International traveler packages with permits in USD ($)"
              >
                <span>🌍</span> Foreigner ($)
              </button>
            </div>

            {/* Lakeside Direct Call */}
            <a
              href={`tel:${OFFICE_INFO.whatsapp}`}
              className="hidden xl:flex text-xs text-slate-300 hover:text-amber-400 transition-colors items-center gap-1.5 px-1 whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>Pokhara Hub</span>
            </a>

            {/* Primary Reserve Button */}
            <button
              onClick={() => onOpenBooking(null)}
              className="bg-white hover:bg-amber-400 text-slate-950 hover:text-slate-950 font-semibold text-sm px-5 py-2.5 rounded-full shadow-lg transition-all duration-200 transform hover:scale-105 whitespace-nowrap"
            >
              Reserve Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setNationality(nationality === 'nepali' ? 'foreigner' : 'nepali')}
              className="bg-white/15 text-white text-xs px-2.5 py-1.5 rounded-full border border-white/20 flex items-center gap-1"
            >
              {nationality === 'nepali' ? '🇳🇵 NPR' : '🌍 USD'}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 focus:outline-none"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-950/95 backdrop-blur-xl border-b border-white/10 px-6 py-6 transition-all duration-300">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-200 hover:text-amber-400 py-1"
              >
                {link.label}
              </a>
            ))}

            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
              <p className="text-xs text-slate-400">Select Travel Tier & Currency:</p>
              <div className="grid grid-cols-2 gap-2 bg-white/5 p-1 rounded-xl">
                <button
                  onClick={() => {
                    setNationality('nepali');
                  }}
                  className={`py-2 text-xs font-medium rounded-lg text-center ${
                    nationality === 'nepali' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-300'
                  }`}
                >
                  🇳🇵 Nepalese (रु)
                </button>
                <button
                  onClick={() => {
                    setNationality('foreigner');
                  }}
                  className={`py-2 text-xs font-medium rounded-lg text-center ${
                    nationality === 'foreigner' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-300'
                  }`}
                >
                  🌍 Foreigner ($)
                </button>
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking(null);
                }}
                className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-3 rounded-full text-center mt-2"
              >
                Book Your Expedition
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
