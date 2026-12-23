import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Calendar, Users, MapPin, Compass, Car, Home, CheckCircle2 } from 'lucide-react';
import { DESTINATIONS } from '../data/toursData';

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2000&auto=format&fit=crop',
    alt: 'Annapurna Himalayas & Kapuche Glacier Valley in Sikles',
    caption: 'Kapuche Glacier Valley, Sikles • 2,450m'
  },
  {
    image: 'https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?q=80&w=2000&auto=format&fit=crop',
    alt: 'Ancient Himalayan Cliffs and Canyons of Upper Mustang',
    caption: 'Lo Manthang & Chhoser, Upper Mustang • 3,840m'
  },
  {
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2000&auto=format&fit=crop',
    alt: 'Starlit Himalayan Peaks above Muktinath and Lower Mustang',
    caption: 'Muktinath & Dhaulagiri Range, Mustang • 3,710m'
  }
];

export default function HeroSection({ nationality, setNationality, onReserveSubmit, onExploreClick }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeTab, setActiveTab] = useState('tour');
  const [selectedDestination, setSelectedDestination] = useState('kapuche-lake');
  const [checkInDate, setCheckInDate] = useState('2026-12-05');
  const [checkOutDate, setCheckOutDate] = useState('2026-12-08');
  const [guestsCount, setGuestsCount] = useState(2);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleReserve = (e) => {
    e.preventDefault();
    const dest = DESTINATIONS.find((d) => d.id === selectedDestination) || DESTINATIONS[0];
    onReserveSubmit({
      tab: activeTab,
      destination: dest.name,
      region: dest.region,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      guests: guestsCount,
      nationality: nationality
    });
  };

  return (
    <section id="home" className="relative min-h-[95vh] lg:min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background Image Carousel with Dark Vignette Gradient */}
      <div className="absolute inset-0 z-0">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.caption}
            src={slide.image}
            alt={slide.alt}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-1000 ease-out ${
              idx === activeSlide ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
            }`}
          />
        ))}
        {/* Multilayer gradient for perfect contrast and reference styling */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/60 to-slate-950/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline and Call-To-Action (Matching Reference Image) */}
          <div className="lg:col-span-7 text-white space-y-6">
            
            {/* Location Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs text-amber-300 font-medium">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              Pokhara's Premier Sikles & Mustang Expedition Specialists
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.08]">
              Let’s find your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-amber-200">
                next adventure
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-200 max-w-xl font-normal leading-relaxed">
              From the crystal glacial waters of Kapuche in Sikles to the mystical ancient walled kingdom of Lo Manthang in Mustang. Custom-tailored packages with private 4WD jeeps, homestays, and local certified guides.
            </p>

            {/* Reference-Styled Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={onExploreClick}
                className="group flex items-center bg-white text-slate-950 pl-6 pr-2 py-2 rounded-full font-semibold text-sm hover:bg-amber-400 transition-all duration-300 shadow-xl"
              >
                <span>Take a tour</span>
                <div className="w-9 h-9 rounded-full bg-slate-950 text-white ml-3 flex items-center justify-center group-hover:bg-slate-900 group-hover:rotate-45 transition-transform duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </button>

              {/* Quick Nationality Indicator */}
              <div className="text-xs text-slate-300 bg-black/40 backdrop-blur-sm px-4 py-2.5 rounded-full border border-white/10">
                Pricing active: <strong className="text-amber-400">{nationality === 'nepali' ? '🇳🇵 Nepalese (NPR रु)' : '🌍 Foreigner (USD $)'}</strong>
              </div>
            </div>

            {/* Quick trust metrics */}
            <div className="pt-4 flex items-center gap-6 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Instant Booking & Permits</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Pokhara Lakeside Office</span>
              </div>
            </div>

          </div>

          {/* Right Column: Floating Reservation Widget (Exact Match to Reference Image) */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-100 text-slate-800">
              
              {/* Top Tabs */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-5">
                <button
                  type="button"
                  onClick={() => setActiveTab('tour')}
                  className={`flex items-center gap-1.5 text-xs sm:text-sm font-semibold pb-2 border-b-2 transition-all ${
                    activeTab === 'tour'
                      ? 'border-slate-950 text-slate-950'
                      : 'border-transparent text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <Compass className="w-4 h-4 text-amber-500" />
                  <span>Tour Package</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('jeep')}
                  className={`flex items-center gap-1.5 text-xs sm:text-sm font-semibold pb-2 border-b-2 transition-all ${
                    activeTab === 'jeep'
                      ? 'border-slate-950 text-slate-950'
                      : 'border-transparent text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <Car className="w-4 h-4 text-sky-500" />
                  <span>4WD Jeep</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('hotel')}
                  className={`flex items-center gap-1.5 text-xs sm:text-sm font-semibold pb-2 border-b-2 transition-all ${
                    activeTab === 'hotel'
                      ? 'border-slate-950 text-slate-950'
                      : 'border-transparent text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <Home className="w-4 h-4 text-emerald-500" />
                  <span>Homestays</span>
                </button>
              </div>

              {/* Booking Form */}
              <form onSubmit={handleReserve} className="space-y-4">
                
                {/* Destination Dropdown */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Destination
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <select
                      value={selectedDestination}
                      onChange={(e) => setSelectedDestination(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-8 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white transition-all appearance-none cursor-pointer"
                    >
                      <optgroup label="Sikles Region">
                        <option value="kapuche-lake">Kapuche Glacier Lake (2,450m) - Sikles</option>
                        <option value="sikles-village">Sikles Traditional Gurung Village</option>
                        <option value="kori-danda">Kori Danda Alpine Meadow (3,800m)</option>
                        <option value="khumai-danda">Khumai Danda & Mt. Fishtail View</option>
                      </optgroup>
                      <optgroup label="Mustang Region">
                        <option value="lo-manthang">Lo Manthang Walled Kingdom - Upper Mustang</option>
                        <option value="muktinath-temple">Muktinath Sacred Temple (3,710m)</option>
                        <option value="chhoser-caves">Chhoser Sky Caves & Ghar Gumba</option>
                        <option value="marpha-kagbeni">Marpha Apple Village & Kagbeni</option>
                      </optgroup>
                    </select>
                  </div>
                </div>

                {/* Check In / Check Out Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Check In / Start
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                      <input
                        type="date"
                        value={checkInDate}
                        onChange={(e) => setCheckInDate(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-9 pr-2 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Check Out / End
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                      <input
                        type="date"
                        value={checkOutDate}
                        onChange={(e) => setCheckOutDate(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-9 pr-2 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Guests and Nationality Toggle */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                      Guests & Travelers
                    </label>
                    <span className="text-[11px] text-amber-600 font-medium">
                      {nationality === 'nepali' ? 'Nepali ID rates' : 'Foreign passport permits'}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl p-2.5">
                    <Users className="w-4 h-4 text-slate-400 ml-1" />
                    
                    <div className="flex-1 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-800">
                        {guestsCount} {guestsCount === 1 ? 'Person' : 'People'}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setGuestsCount(Math.max(1, guestsCount - 1))}
                          className="w-6 h-6 rounded-lg bg-white border border-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs hover:bg-slate-100"
                        >
                          -
                        </button>
                        <span className="w-5 text-center text-xs font-bold">{guestsCount}</span>
                        <button
                          type="button"
                          onClick={() => setGuestsCount(Math.min(15, guestsCount + 1))}
                          className="w-6 h-6 rounded-lg bg-white border border-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs hover:bg-slate-100"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Nationality Switch within Widget */}
                    <div className="border-l border-slate-200 pl-2.5 flex items-center gap-1 text-[11px]">
                      <button
                        type="button"
                        onClick={() => setNationality('nepali')}
                        className={`px-2 py-1 rounded font-medium ${
                          nationality === 'nepali' ? 'bg-amber-100 text-amber-900 font-bold' : 'text-slate-500'
                        }`}
                      >
                        🇳🇵 Nep
                      </button>
                      <button
                        type="button"
                        onClick={() => setNationality('foreigner')}
                        className={`px-2 py-1 rounded font-medium ${
                          nationality === 'foreigner' ? 'bg-slate-800 text-white font-bold' : 'text-slate-500'
                        }`}
                      >
                        🌍 Int
                      </button>
                    </div>
                  </div>
                </div>

                {/* Big Reserve Button (Matching Reference Image) */}
                <button
                  type="submit"
                  className="w-full bg-slate-950 hover:bg-amber-500 hover:text-slate-950 text-white font-semibold py-3.5 rounded-full text-sm shadow-xl transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-2 mt-2"
                >
                  <span>Reserve</span>
                </button>

              </form>

              {/* Guarantee footer */}
              <div className="mt-3.5 text-center">
                <p className="text-[11px] text-slate-400">
                  🔒 No advance commitment required • Instant WhatsApp confirmation
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Interactive Bottom Carousel Indicator & Location Caption */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-[11px] text-slate-300/90 font-medium tracking-wide flex items-center gap-1.5 bg-black/35 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10">
          <MapPin className="w-3 h-3 text-amber-400" />
          {HERO_SLIDES[activeSlide].caption}
        </span>
        <div className="flex items-center gap-2">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.caption}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Show ${slide.caption}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === activeSlide ? 'w-12 bg-amber-400' : 'w-3 bg-white/35 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
