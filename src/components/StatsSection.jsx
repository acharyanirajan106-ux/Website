import React from 'react';
import { ShieldCheck, Award, HeartHandshake } from 'lucide-react';

export default function StatsSection() {
  const stats = [
    { value: '98%', label: 'Customer Satisfaction', desc: 'Rated 4.9/5 by 2,000+ happy domestic & foreign guests' },
    { value: '45+', label: 'Curated Routes', desc: 'Covering every sacred and hidden spot in Sikles & Mustang' },
    { value: '180+', label: 'Experienced Local Guides', desc: 'Born in Pokhara, Sikles & Mustang with certified safety skills' },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-5 reveal-left">
            <div className="relative">
              <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl relative">
                <img
                  src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop"
                  alt="Scenic Alpine Canoe on pristine lake with Himalayan reflections"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                
                {/* Floating badge inside image */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/90 backdrop-blur-md text-slate-900 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
                      <HeartHandshake className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 font-medium">Headquartered at</p>
                      <p className="text-sm font-bold text-slate-900">Pokhara Lakeside, Ward-6</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative accent dot */}
              <div className="hidden sm:block absolute -bottom-4 -left-4 w-24 h-24 bg-amber-200/40 rounded-full blur-2xl -z-10" />
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7 space-y-8 reveal-right">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-100 px-3 py-1 rounded-full">
                Why Travel With Us
              </span>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
                Traveling brings you closer to new places, people, and memories
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-light">
                Whether you seek the spiritual resonance of Muktinath’s 108 spouts, the ancient clay monasteries of Lo Manthang, or the icy blue wonder of Kapuche Glacier Lake, our Pokhara-based team ensures unmatched safety, authentic local hospitality, and hassle-free permit facilitation.
              </p>
            </div>

            {/* Metrics List (Matching Reference Image styling) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-slate-200">
              {stats.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <span className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-950">
                    {stat.value}
                  </span>
                  <h4 className="text-sm font-semibold text-slate-800">{stat.label}</h4>
                  <p className="text-xs text-slate-500 leading-normal">{stat.desc}</p>
                </div>
              ))}
            </div>

            {/* Mini Trust Bar */}
            <div className="pt-2 flex flex-wrap items-center gap-6 text-xs text-slate-500">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Govt. Registered & TAAN Member</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-600" />
                <span>Custom Nepalese & Foreigner Tiers</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
