import React, { useState } from 'react';
import { MapPin, ArrowUpRight, Sparkles } from 'lucide-react';
import { DESTINATIONS } from '../data/toursData';

export default function DestinationsGrid({ onSelectDestination }) {
  const [filter, setFilter] = useState('all');

  const filteredDestinations = DESTINATIONS.filter((d) => {
    if (filter === 'all') return true;
    if (filter === 'sikles') return d.region === 'Sikles';
    if (filter === 'upper-mustang') return d.region === 'Upper Mustang';
    if (filter === 'lower-mustang') return d.region === 'Lower Mustang';
    return true;
  });

  return (
    <section id="destinations" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header (Matching Reference Design Heading) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Handpicked Himalayan Wonders</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-slate-900">
              Experience Our Destination
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-500 max-w-xl font-light">
              Explore the untouched glacier lakes and Gurung heritage of Sikles, alongside the ancient monasteries and windswept canyons of Mustang.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="mt-6 md:mt-0 flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Destinations' },
              { id: 'sikles', label: 'Sikles & Kapuche' },
              { id: 'upper-mustang', label: 'Upper Mustang' },
              { id: 'lower-mustang', label: 'Lower Mustang' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  filter === tab.id
                    ? 'bg-slate-950 text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Destination Cards Grid (Styled after the reference image) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 reveal-stagger">
          {filteredDestinations.map((dest) => (
            <div
              key={dest.id}
              onClick={() => onSelectDestination(dest)}
              className="group cursor-pointer rounded-2xl overflow-hidden bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Image Container with Tag Badge */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                
                {/* Elevation Badge */}
                <div className="absolute top-3 right-3 bg-slate-950/70 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                  {dest.elevation}
                </div>

                {/* Region Tag */}
                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md text-slate-900 text-[11px] font-semibold px-2.5 py-1 rounded-full shadow flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-amber-500" />
                  <span>{dest.region}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-700">
                    {dest.tag}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-amber-600 transition-colors mt-0.5">
                    {dest.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                    {dest.description}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium">
                    Typical Duration: <strong className="text-slate-700">{dest.avgDays}</strong>
                  </span>
                  <div className="w-7 h-7 rounded-full bg-slate-100 group-hover:bg-amber-500 text-slate-700 group-hover:text-slate-950 flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
