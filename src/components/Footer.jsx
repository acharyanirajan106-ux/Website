import React from 'react';
import { Phone, Mail, MapPin, Heart } from 'lucide-react';
import { OFFICE_INFO } from '../data/toursData';

const CURRENT_YEAR = new Date().getFullYear();

function MountainLogo({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M4 27L13.5 10L19.5 20.5L23.5 14.5L32 27H4Z" fill="currentColor" fillOpacity="0.2" />
      <path d="M4 27L13.5 10L19.5 20.5L23.5 14.5L32 27H4Z" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10.2 16L13.5 18L16.8 15.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-500 flex items-center justify-center text-slate-950 font-black">
                <MountainLogo className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                TripSathi
              </span>
            </div>
            
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Pokhara's trusted adventure & tour agency specializing in off-road 4WD expeditions and cultural treks to the ancient kingdom of Mustang and the glacial paradise of Sikles.
            </p>

            <div className="pt-2 text-[11px] text-slate-500">
              <p>{OFFICE_INFO.license}</p>
              <p className="mt-1">Member of Trekking Agencies' Association of Nepal (TAAN)</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Explore Sikles
            </h4>
            <ul className="space-y-2.5">
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">Kapuche Glacier Lake</a></li>
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">Sikles Gurung Village</a></li>
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">Kori Danda Alpine Trek</a></li>
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">Tara Hill Top Viewpoint</a></li>
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">Khumai Danda & Mt. Fishtail</a></li>
            </ul>
          </div>

          {/* Mustang Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Explore Mustang
            </h4>
            <ul className="space-y-2.5">
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">Lo Manthang Walled City</a></li>
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">Muktinath Sacred Shrine</a></li>
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">Chhoser 3,000-Yr Sky Caves</a></li>
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">Kagbeni Fortress Town</a></li>
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">Marpha Apple Village</a></li>
            </ul>
          </div>

          {/* Lakeside Hub Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Pokhara Office
            </h4>
            <ul className="space-y-2.5 text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>Lakeside-6, Pokhara, Nepal</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{OFFICE_INFO.whatsapp}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{OFFICE_INFO.email}</span>
              </li>
            </ul>

            {/* Accepted Payments */}
            <div className="pt-4">
              <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Accepted Payment Modes</p>
              <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold text-slate-300">
                <span className="bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">eSewa</span>
                <span className="bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">Khalti</span>
                <span className="bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">Fonepay</span>
                <span className="bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">Visa / MC</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-slate-500 text-[11px] gap-4">
          <p>© {CURRENT_YEAR} {OFFICE_INFO.name}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> in Pokhara, Nepal
          </p>
        </div>

      </div>
    </footer>
  );
}
