import React, { useState } from 'react';
import { 
  Compass, Clock, Star, CheckCircle, Info 
} from 'lucide-react';
import { TOUR_PACKAGES } from '../data/toursData';

export default function PackagesSection({ nationality, setNationality, onSelectPackage, onBookPackage }) {
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedStyle, setSelectedStyle] = useState('all');

  const filteredPackages = TOUR_PACKAGES.filter((pkg) => {
    if (selectedRegion !== 'all' && pkg.region !== selectedRegion) return false;
    if (selectedStyle !== 'all') {
      if (selectedStyle === 'jeep' && !pkg.style.toLowerCase().includes('jeep')) return false;
      if (selectedStyle === 'trek' && !pkg.style.toLowerCase().includes('trek')) return false;
      if (selectedStyle === 'heli' && !pkg.style.toLowerCase().includes('heli')) return false;
    }
    return true;
  });

  return (
    <section id="packages" className="py-24 bg-slate-50 border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-100/80 px-3.5 py-1 rounded-full mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>Curated Pokhara Departures</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900">
            Tour & Travel Packages
          </h2>
          <p className="mt-4 text-base text-slate-600 font-light leading-relaxed">
            Tailored adventures for both domestic Nepalese travelers and international explorers. All packages depart directly from Pokhara Lakeside with 4WD transport, registered guides, and warm local stays.
          </p>

          {/* Dedicated Nationality / Pricing Tier Selector */}
          <div className="mt-8 inline-flex items-center p-1.5 rounded-2xl bg-white border border-slate-200 shadow-md">
            <button
              onClick={() => setNationality('nepali')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                nationality === 'nepali'
                  ? 'bg-amber-500 text-slate-950 shadow'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <span className="text-base">🇳🇵</span>
              <span>Nepalese Domestic Packages (NPR रु)</span>
            </button>
            <button
              onClick={() => setNationality('foreigner')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                nationality === 'foreigner'
                  ? 'bg-amber-500 text-slate-950 shadow'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <span className="text-base">🌍</span>
              <span>Foreigner / International (USD $)</span>
            </button>
          </div>

          {/* Explanatory Tier Callout */}
          <div className="mt-3 text-xs text-slate-500 flex items-center justify-center gap-2">
            <Info className="w-4 h-4 text-amber-500" />
            {nationality === 'nepali' ? (
              <span>Nepalese domestic rates include all transport, homestays, meals & guide (No expensive foreign permits required).</span>
            ) : (
              <span>International packages include mandatory ACAP permits, TIMS, and Upper Mustang Restricted Area Permit ($500 USD).</span>
            )}
          </div>
        </div>

        {/* Filters Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm">
          {/* Region Tabs */}
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'All Regions' },
              { id: 'Sikles', label: 'Sikles & Kapuche' },
              { id: 'Upper Mustang', label: 'Upper Mustang (Lo Manthang)' },
              { id: 'Lower Mustang', label: 'Lower Mustang (Muktinath)' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedRegion(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedRegion === tab.id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Style Tabs */}
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-400 font-medium mr-1 hidden sm:inline">Style:</span>
            {[
              { id: 'all', label: 'All' },
              { id: 'jeep', label: '4WD Jeep' },
              { id: 'trek', label: 'Trek & Homestay' },
              { id: 'heli', label: 'Helicopter' },
            ].map((st) => (
              <button
                key={st.id}
                onClick={() => setSelectedStyle(st.id)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                  selectedStyle === st.id
                    ? 'bg-amber-100 text-amber-900 font-bold'
                    : 'text-slate-500 hover:bg-slate-100'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        {/* Packages Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredPackages.map((pkg) => {
            const pricingTier = nationality === 'nepali' ? pkg.pricing.nepali : pkg.pricing.foreigner;

            return (
              <div
                key={pkg.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col md:flex-row group"
              >
                {/* Package Image Column */}
                <div className="md:w-5/12 relative overflow-hidden bg-slate-900 min-h-[240px] md:min-h-full">
                  <img
                    src={pkg.coverImage}
                    alt={pkg.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-950/70 via-transparent to-transparent" />
                  
                  {/* Top Badge */}
                  <div className="absolute top-4 left-4 bg-amber-500 text-slate-950 text-xs font-bold px-3 py-1 rounded-full shadow">
                    {pkg.badge}
                  </div>

                  {/* Difficulty & Region at Bottom */}
                  <div className="absolute bottom-4 left-4 right-4 text-white text-xs">
                    <p className="font-semibold text-amber-300">{pkg.region}</p>
                    <p className="text-[11px] text-slate-300 font-light">{pkg.style}</p>
                  </div>
                </div>

                {/* Package Info Column */}
                <div className="md:w-7/12 p-6 flex flex-col justify-between">
                  <div>
                    {/* Header: Duration & Rating */}
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                      <div className="flex items-center gap-1.5 font-medium text-slate-700">
                        <Clock className="w-3.5 h-3.5 text-amber-500" />
                        <span>{pkg.duration}</span>
                      </div>
                      <div className="flex items-center gap-1 text-amber-500 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{pkg.rating}</span>
                        <span className="text-slate-400 font-normal">({pkg.reviewsCount})</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-amber-600 transition-colors leading-snug">
                      {pkg.title}
                    </h3>

                    {/* Summary */}
                    <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                      {pkg.summary}
                    </p>

                    {/* Key Highlights */}
                    <div className="mt-3 space-y-1.5">
                      {pkg.highlights.slice(0, 3).map((hl, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-xs text-slate-600">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pricing and Action Buttons */}
                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <div className="flex items-baseline justify-between mb-3">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-semibold tracking-wider block">
                          {nationality === 'nepali' ? 'Nepali Domestic Price' : 'International Price (All Permits)'}
                        </span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-2xl font-extrabold text-slate-900">
                            {pricingTier.currencySymbol}{' '}
                            {pricingTier.pricePerPerson.toLocaleString()}
                          </span>
                          <span className="text-xs text-slate-500 font-normal">/ person</span>
                        </div>
                      </div>

                      <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                        Available Today
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => onSelectPackage(pkg)}
                        className="py-2.5 px-3 rounded-xl border border-slate-300 hover:border-slate-900 text-slate-700 hover:text-slate-950 font-semibold text-xs text-center transition-colors"
                      >
                        View Itinerary
                      </button>
                      <button
                        onClick={() => onBookPackage(pkg)}
                        className="py-2.5 px-3 rounded-xl bg-slate-950 hover:bg-amber-500 hover:text-slate-950 text-white font-semibold text-xs text-center shadow transition-all"
                      >
                        Book Package
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
