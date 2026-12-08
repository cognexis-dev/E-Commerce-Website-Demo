import React from 'react';
import { ArrowRight, Leaf } from 'lucide-react';
import { BOTANICAL_ASSETS } from '../data/assets';

interface FinalCtaSectionProps {
  onExplorePlants: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({
  onExplorePlants
}) => {
  return (
    <section className="relative overflow-hidden bg-[#0C1A10] text-[#ECE8DC] py-20 sm:py-28">
      {/* Background Tropical Foliage */}
      <div className="absolute inset-0">
        <img
          src={BOTANICAL_ASSETS.finalCtaTropicalFoliage}
          alt="Lush tropical monstera and palm foliage"
          className="w-full h-full object-cover opacity-35"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C1A10] via-[#0C1A10]/70 to-[#0C1A10]/90" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#93BC48] font-semibold mb-4 bg-[#1A3321]/80 px-4 py-1.5 rounded-full border border-[#264A30]">
          <Leaf className="w-3.5 h-3.5 text-[#93BC48]" />
          <span>RAMVAN NURSERY Botanical Invitation</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#ECE8DC] font-normal tracking-tight mb-6 text-balance">
          Let’s Make Your World Greener.
        </h2>

        <p className="text-base sm:text-lg text-[#ECE8DC]/80 max-w-2xl mx-auto font-light leading-relaxed mb-10">
          Discover your favourite plants and bring home a little more happiness. Nurtured with love, ready to transform your living spaces.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onExplorePlants}
            className="px-8 py-4 bg-[#93BC48] hover:bg-[#A3C955] text-[#132417] text-xs uppercase tracking-widest font-bold rounded-xl transition-all duration-200 inline-flex items-center gap-2.5 shadow-2xl group cursor-pointer"
          >
            <span>Explore Plants</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};
