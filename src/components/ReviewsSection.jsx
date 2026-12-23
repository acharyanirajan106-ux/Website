import React from 'react';
import { Star } from 'lucide-react';
import { REVIEWS } from '../data/toursData';

export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-24 bg-slate-50 border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-100 px-3 py-1 rounded-full">
            Real Stories & Experiences
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mt-3">
            Loved by Nepalese & International Travelers
          </h2>
          <p className="mt-3 text-sm text-slate-500 font-light">
            Read authentic feedback from travelers who explored Sikles, Kapuche Lake, and Upper Mustang with us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 reveal-stagger">
          {REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-7 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs text-slate-400">{rev.date}</span>
                </div>

                <p className="text-slate-700 text-sm leading-relaxed italic font-light">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-amber-400"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{rev.name}</h4>
                    <p className="text-xs text-slate-500">{rev.location}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[11px] font-medium text-amber-800 bg-amber-50 px-2.5 py-1 rounded-full">
                    {rev.tour}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
