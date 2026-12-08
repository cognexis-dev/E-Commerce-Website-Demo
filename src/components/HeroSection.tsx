import React from 'react';
import { Sparkles, ShieldCheck, HeartHandshake, ArrowRight, PhoneCall } from 'lucide-react';
import { BOTANICAL_ASSETS } from '../data/assets';

interface HeroSectionProps {
  onExplorePlants: () => void;
  onContactUs: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExplorePlants,
  onContactUs
}) => {
  return (
    <section id="home" className="relative overflow-hidden bg-[#F5F3EC] border-b border-[#1A3321]/10">
      {/* Background ambient texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#1A3321_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Editorial Headline & Actions (7 cols on lg) */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left">
            
            <div className="flex items-center gap-2 mb-4 text-[#496B52] text-xs font-semibold tracking-[0.2em] uppercase">
              <span className="w-6 h-[1px] bg-[#496B52]" />
              <span>Premium Indian Botanical Nursery</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#132417] font-normal leading-[1.08] tracking-tight text-balance mb-6">
              Bring Nature <span className="italic font-serif font-light text-[#264A30]">Home.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#1A3321]/80 leading-relaxed max-w-xl mb-8 font-light">
              Discover beautiful plants, transform your spaces and make every corner feel alive. Hand-nurtured healthy specimens, acclimated for Indian living spaces.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <button
                onClick={onExplorePlants}
                className="px-6 py-3.5 bg-[#132417] text-[#ECE8DC] text-xs uppercase tracking-widest font-semibold rounded-md hover:bg-[#1A3321] transition-all duration-200 flex items-center gap-2.5 shadow-sm group cursor-pointer"
              >
                <span>Explore Plants</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#93BC48] group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onContactUs}
                className="px-6 py-3.5 bg-transparent text-[#132417] hover:text-[#132417] hover:bg-[#DCE5DE]/40 text-xs uppercase tracking-widest font-semibold rounded-md border border-[#1A3321]/30 transition-all duration-200 flex items-center gap-2 cursor-pointer"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#496B52]" />
                <span>Contact Us</span>
              </button>
            </div>

            {/* Small Trust Indicators */}
            <div className="pt-6 border-t border-[#1A3321]/15 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[#EDF2EE] flex items-center justify-center shrink-0 text-[#264A30]">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-[#132417]">Botanical Range</span>
                  <span className="text-[11px] text-[#496B52]">Beautiful Plant Collection</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[#EDF2EE] flex items-center justify-center shrink-0 text-[#264A30]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-[#132417]">Root Health</span>
                  <span className="text-[11px] text-[#496B52]">Quality Plants</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[#EDF2EE] flex items-center justify-center shrink-0 text-[#264A30]">
                  <HeartHandshake className="w-3.5 h-3.5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-[#132417]">Expert Guidance</span>
                  <span className="text-[11px] text-[#496B52]">Personal Assistance</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Showcase (6 cols on lg) */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#1A3321]/15 group">
              <img
                src={BOTANICAL_ASSETS.heroLuxuryIndoorGarden}
                alt="Luxury sunlit indoor botanical living garden with Monstera, Areca Palm, and Snake Plants"
                className="w-full h-[400px] sm:h-[480px] lg:h-[520px] object-cover transition-transform duration-700 group-hover:scale-102"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              
              {/* Floating aesthetic caption */}
              <div className="absolute bottom-5 left-5 right-5 bg-[#FBFBFA]/90 backdrop-blur-md p-4 rounded-xl border border-white/60 shadow-lg flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#496B52] font-semibold">Living Atmosphere</p>
                  <p className="font-serif text-sm sm:text-base text-[#132417] font-medium">Monstera Deliciosa & Exotic Palm Living Spaces</p>
                </div>
                <span className="text-[11px] text-[#132417] font-medium border-l border-[#1A3321]/20 pl-3">
                  RAMVAN Curated
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
