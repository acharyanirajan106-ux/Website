import React, { useState } from 'react';
import { X, Clock, Check, AlertCircle, ShieldCheck } from 'lucide-react';

export default function PackageDetailModal({ packageData, nationality, onClose, onBookNow }) {
  const [activeTab, setActiveTab] = useState('itinerary');

  if (!packageData) return null;

  const pricingTier = nationality === 'nepali' ? packageData.pricing.nepali : packageData.pricing.foreigner;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 md:p-6 animate-fadeIn">
      <div className="relative bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Header with Hero Banner */}
        <div className="relative h-56 sm:h-72 shrink-0">
          <img
            src={packageData.coverImage}
            alt={packageData.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 text-white hover:bg-black flex items-center justify-center transition-colors z-10"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Badges and Title */}
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="bg-amber-500 text-slate-950 text-xs font-bold px-3 py-1 rounded-full">
                {packageData.badge}
              </span>
              <span className="bg-white/20 backdrop-blur-sm text-xs font-medium px-3 py-1 rounded-full">
                {packageData.region}
              </span>
              <span className="bg-white/20 backdrop-blur-sm text-xs font-medium px-3 py-1 rounded-full">
                {packageData.style}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight">
              {packageData.title}
            </h2>
          </div>
        </div>

        {/* Modal Nav Tabs */}
        <div className="flex items-center gap-6 px-6 border-b border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold">
          <button
            onClick={() => setActiveTab('itinerary')}
            className={`py-3.5 border-b-2 transition-all ${
              activeTab === 'itinerary' ? 'border-slate-950 text-slate-950' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Day-by-Day Itinerary
          </button>
          <button
            onClick={() => setActiveTab('inclusions')}
            className={`py-3.5 border-b-2 transition-all ${
              activeTab === 'inclusions' ? 'border-slate-950 text-slate-950' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Inclusions & Exclusions
          </button>
          <button
            onClick={() => setActiveTab('pricing')}
            className={`py-3.5 border-b-2 transition-all ${
              activeTab === 'pricing' ? 'border-slate-950 text-slate-950' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Pricing & Permits Details
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          
          {activeTab === 'itinerary' && (
            <div className="space-y-6">
              <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4 text-xs text-amber-900 flex items-start gap-3">
                <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong>Duration: {packageData.duration}</strong> • Departures: {packageData.departure} • Group Size: {packageData.groupSize}
                </div>
              </div>

              <div className="space-y-4">
                {packageData.itinerary.map((step) => (
                  <div
                    key={step.day}
                    className="flex gap-4 p-4 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-md transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-slate-950 text-amber-400 font-extrabold flex items-center justify-center shrink-0 text-sm shadow">
                      D{step.day}
                    </div>
                    <div className="space-y-1.5 flex-1">
                      <h4 className="text-sm font-bold text-slate-900">{step.title}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed font-light">{step.description}</p>
                      <div className="flex flex-wrap items-center gap-3 pt-2 text-[11px] text-slate-500 font-medium">
                        <span className="bg-white px-2.5 py-0.5 rounded border border-slate-200">
                          🍴 {step.meals}
                        </span>
                        <span className="bg-white px-2.5 py-0.5 rounded border border-slate-200">
                          🏡 {step.stay}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'inclusions' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-5">
                <h4 className="text-sm font-bold text-emerald-950 mb-3 flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>What is Included</span>
                </h4>
                <ul className="space-y-2.5 text-xs text-emerald-900">
                  {packageData.inclusions.map((inc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-rose-50/50 border border-rose-100 rounded-2xl p-5">
                <h4 className="text-sm font-bold text-rose-950 mb-3 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600" />
                  <span>What is Excluded</span>
                </h4>
                <ul className="space-y-2.5 text-xs text-rose-900">
                  {packageData.exclusions.map((exc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-rose-500 font-bold">✕</span>
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'pricing' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Nepali Tier Card */}
                <div className={`p-5 rounded-2xl border transition-all ${
                  nationality === 'nepali' ? 'border-amber-400 bg-amber-50/40 shadow-md ring-2 ring-amber-400/30' : 'border-slate-200 bg-slate-50'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-700">🇳🇵 Nepalese Domestic Rate</span>
                    {nationality === 'nepali' && (
                      <span className="text-[10px] bg-amber-500 text-slate-950 font-bold px-2 py-0.5 rounded">Active</span>
                    )}
                  </div>
                  <div className="text-2xl font-extrabold text-slate-900 mb-2">
                    {packageData.pricing.nepali.currencySymbol} {packageData.pricing.nepali.pricePerPerson.toLocaleString()}
                    <span className="text-xs text-slate-500 font-normal"> / person</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{packageData.pricing.nepali.note}</p>
                </div>

                {/* Foreigner Tier Card */}
                <div className={`p-5 rounded-2xl border transition-all ${
                  nationality === 'foreigner' ? 'border-amber-400 bg-amber-50/40 shadow-md ring-2 ring-amber-400/30' : 'border-slate-200 bg-slate-50'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-700">🌍 Foreigner International Rate</span>
                    {nationality === 'foreigner' && (
                      <span className="text-[10px] bg-amber-500 text-slate-950 font-bold px-2 py-0.5 rounded">Active</span>
                    )}
                  </div>
                  <div className="text-2xl font-extrabold text-slate-900 mb-2">
                    {packageData.pricing.foreigner.currencySymbol} {packageData.pricing.foreigner.pricePerPerson.toLocaleString()}
                    <span className="text-xs text-slate-500 font-normal"> / person</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{packageData.pricing.foreigner.note}</p>
                </div>

              </div>

              <div className="p-4 rounded-2xl bg-slate-100 text-xs text-slate-600 leading-relaxed flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong>Government Permit Policy:</strong> All foreign travelers to Upper Mustang require official immigration permits issued through registered agencies in Kathmandu/Pokhara. Our lakeside office processes all permits with zero waiting time upon your arrival.
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer CTA */}
        <div className="p-4 sm:p-6 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-xs text-slate-500 block">Total from</span>
            <span className="text-2xl font-black text-slate-900">
              {pricingTier.currencySymbol} {pricingTier.pricePerPerson.toLocaleString()}
              <span className="text-xs text-slate-500 font-normal"> / person</span>
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-200 transition-colors"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onBookNow(packageData);
              }}
              className="flex-1 sm:flex-none px-6 py-2.5 rounded-full bg-slate-950 hover:bg-amber-500 hover:text-slate-950 text-white text-xs font-bold shadow-lg transition-all"
            >
              Proceed to Reserve
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
