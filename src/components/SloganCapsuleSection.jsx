import React from 'react';

export default function SloganCapsuleSection() {
  return (
    <section className="py-20 bg-white border-b border-slate-100 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center reveal">
        
        {/* Iconic Heading with Inline Image Capsules from Reference */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-slate-900 leading-[1.3] sm:leading-[1.4]">
          <span>Take the step and explore</span>{' '}
          <span className="inline-block align-middle mx-1.5 sm:mx-2.5 my-1 w-20 sm:w-28 md:w-36 h-9 sm:h-12 md:h-14 rounded-full overflow-hidden shadow-md ring-2 ring-slate-100 group">
            <img
              src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=400&auto=format&fit=crop"
              alt="Kapuche Glacier Lake Sikles"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-125"
            />
          </span>{' '}
          <span>the</span>
          <br className="hidden sm:inline" />
          <span>Himalayas</span>{' '}
          <span className="inline-block align-middle mx-1.5 sm:mx-2.5 my-1 w-20 sm:w-28 md:w-36 h-9 sm:h-12 md:h-14 rounded-full overflow-hidden shadow-md ring-2 ring-slate-100 group">
            <img
              src="https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?q=80&w=400&auto=format&fit=crop"
              alt="Ancient Kingdom of Mustang"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-125"
            />
          </span>{' '}
          <span>waiting for you.</span>
        </h2>

        {/* Subtext from reference design */}
        <p className="mt-6 text-sm sm:text-base text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
          Traveling changes you. You see untouched ancient places, meet welcoming Himalayan communities in Sikles and Mustang, and become a whole new version of yourself.
        </p>

      </div>
    </section>
  );
}
