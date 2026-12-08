import React, { useState } from 'react';
import { BUSINESS_INFO } from '../data/extras';
import { BOTANICAL_ASSETS } from '../data/assets';
import { Leaf, User, Heart, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <section id="about" className="py-16 sm:py-24 bg-[#F5F3EC]/50 border-t border-b border-[#1A3321]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Large Nursery Photograph (6 cols) */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-[#1A3321]/15 group">
              <img
                src={BOTANICAL_ASSETS.aboutNurseryGreenhouse}
                alt="Greenhouse aisle lined with healthy plants at RAMVAN NURSERY"
                className="w-full h-[420px] sm:h-[500px] object-cover transition-transform duration-700 group-hover:scale-102"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

              {/* Founder quote chip */}
              <div className="absolute bottom-6 left-6 right-6 bg-[#FBFBFA]/95 backdrop-blur-md p-4 rounded-xl border border-white/60 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#132417] text-[#93BC48] flex items-center justify-center shrink-0">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-bold text-[#132417]">
                      {BUSINESS_INFO.owner}
                    </h4>
                    <p className="text-xs text-[#496B52]">Founder & Botanical Care Specialist</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content (6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            <div className="flex items-center gap-2 mb-3 text-[#496B52] text-xs font-semibold tracking-[0.2em] uppercase">
              <span className="w-6 h-[1px] bg-[#496B52]" />
              <span>About RAMVAN NURSERY</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#132417] font-normal leading-tight tracking-tight mb-6 text-balance">
              Growing Happiness, <br />
              <span className="italic font-serif font-light text-[#264A30]">One Plant at a Time.</span>
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#1A3321]/80 font-light leading-relaxed mb-6">
              <p>
                Welcome to <strong className="font-semibold text-[#132417]">RAMVAN NURSERY</strong>, where our passion for plants inspires us to bring more greenery, freshness and natural beauty into your everyday life.
              </p>
              <p>
                Founded and personally curated by <strong className="font-semibold text-[#132417]">{BUSINESS_INFO.owner}</strong>, our nursery is dedicated to nurturing robust, naturally acclimatized indoor and outdoor varieties. We believe that plants aren’t just decor—they are living companions that purify your breath, quiet the mind, and restore tranquility.
              </p>
            </div>

            {/* Core Values Minimal Row */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#1A3321]/15 mb-6 text-xs text-[#132417]">
              <div className="flex items-center gap-2.5">
                <Leaf className="w-4 h-4 text-[#264A30] shrink-0" />
                <span>Nurtured with organic plant care</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Heart className="w-4 h-4 text-[#264A30] shrink-0" />
                <span>Personal plant guidance for every customer</span>
              </div>
            </div>

            {/* Know More Collapsible Section */}
            {showMore && (
              <div className="p-5 bg-[#FBFBFA] rounded-xl border border-[#1A3321]/10 text-xs sm:text-sm text-[#1A3321]/85 space-y-3 mb-6 animate-in fade-in duration-300">
                <h4 className="font-serif text-base font-semibold text-[#132417] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#93BC48]" />
                  <span>Our Nursery Philosophy</span>
                </h4>
                <p className="font-light leading-relaxed">
                  Every plant at RAMVAN NURSERY receives careful individual attention—from soil porosity and healthy root development to pest checks and acclimatization. Whether you are building an urban balcony garden or decorating a bedroom corner, Rajat Morvadiya provides personalized advice so your plants flourish for years to come.
                </p>
              </div>
            )}

            {/* Know More Button */}
            <div>
              <button
                onClick={() => setShowMore(!showMore)}
                className="px-6 py-3 bg-[#132417] hover:bg-[#1A3321] text-[#ECE8DC] text-xs uppercase tracking-wider font-semibold rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <span>{showMore ? 'Show Less' : 'Know More'}</span>
                {showMore ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
