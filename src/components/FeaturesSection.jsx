import React from 'react';
import { Compass, Users, ShieldCheck, Car } from 'lucide-react';

export default function FeaturesSection() {
  const features = [
    {
      icon: Compass,
      title: 'Ease of Travel',
      description: 'Zero hassle from start to finish. We arrange door-to-door 4WD pickups from your Pokhara Lakeside hotel, permit paperwork, and luggage logistics.',
      badge: 'Seamless'
    },
    {
      icon: Users,
      title: 'Local Staff & Guides',
      description: 'Our team comprises indigenous Gurung and Mustang locals who know every hidden canyon, sacred monastery story, and scenic viewpoint.',
      badge: '100% Native'
    },
    {
      icon: ShieldCheck,
      title: 'Safe and Reliable',
      description: 'Altitude safety protocols, pulse oximeter monitoring, emergency evacuation readiness, and TAAN-certified mountain safety gear.',
      badge: 'Certified'
    },
    {
      icon: Car,
      title: '4WD Mountain Fleet',
      description: 'Rugged high-clearance Mahindra Scorpio 4x4 and Toyota Hilux vehicles maintained specifically for the off-road terrains of Sikles and Mustang.',
      badge: 'All-Terrain'
    }
  ];

  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-slate-950 rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden mb-16 reveal">
          <div className="relative z-10 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-400/20 px-3 py-1 rounded-full">
              Our Core Promise
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-4 text-white">
              Get a good travel experience
            </h3>
            <p className="mt-3 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              A good travel experience is not just about the places visited, but also the stories and friendships brought back home. Our Pokhara office is dedicated to turning every journey into a cherished lifelong memory.
            </p>
          </div>

          <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 opacity-20">
            <Compass className="w-64 h-64 text-amber-400 stroke-1" />
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 reveal-stagger">
          {features.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <div
                key={index}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-amber-200 hover:bg-white hover:shadow-xl transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-900 group-hover:bg-amber-500 text-white group-hover:text-slate-950 flex items-center justify-center transition-colors mb-4 shadow">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-base font-bold text-slate-900">{feat.title}</h4>
                  <span className="text-[10px] font-semibold text-slate-400 bg-slate-200/60 px-2 py-0.5 rounded">
                    {feat.badge}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-light">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
