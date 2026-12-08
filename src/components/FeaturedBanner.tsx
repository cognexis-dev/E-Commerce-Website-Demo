import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { BOTANICAL_ASSETS } from '../data/assets';

interface FeaturedBannerProps {
  onExploreCollection: () => void;
}

export const FeaturedBanner: React.FC<FeaturedBannerProps> = ({
  onExploreCollection
}) => {
  return (
    <section id="collections" className="py-12 sm:py-20 bg-[#FBFBFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#1A3321]/15 group">
          {/* Panoramic Image */}
          <div className="relative h-[380px] sm:h-[460px] lg:h-[500px] w-full">
            <img
              src={BOTANICAL_ASSETS.featuredCollectionBotanical}
              alt="Curated greenhouse collection of lush tropical foliage"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-103"
              referrerPolicy="no-referrer"
            />
            {/* Measured contrast scrim */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
          </div>

          {/* Banner Editorial Overlay */}
          <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-12 lg:px-16 max-w-2xl text-left">
            
            <div className="flex items-center gap-2 mb-3 text-[#93BC48] text-xs font-semibold tracking-[0.25em] uppercase">
              <Sparkles className="w-4 h-4" />
              <span>Curated Botanical Suite</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#ECE8DC] font-normal leading-tight tracking-tight mb-4 text-balance">
              Green Living. <br />
              <span className="italic font-serif font-light text-[#93BC48]">Beautiful Living.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#ECE8DC]/85 max-w-lg mb-8 font-light leading-relaxed">
              Bring home the beauty of nature with our carefully selected collection of plants. Handpicked for robust root health, lush foliage, and enduring vitality.
            </p>

            <div>
              <button
                onClick={onExploreCollection}
                className="px-7 py-3.5 bg-[#93BC48] hover:bg-[#A3C955] text-[#132417] text-xs uppercase tracking-widest font-bold rounded-lg transition-all duration-200 inline-flex items-center gap-2.5 shadow-lg group cursor-pointer"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#132417] group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
