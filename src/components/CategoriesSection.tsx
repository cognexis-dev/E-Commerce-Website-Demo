import React from 'react';
import { CATEGORIES } from '../data/categories';
import { BOTANICAL_ASSETS } from '../data/assets';
import { PlantCategory } from '../types';
import { ArrowUpRight } from 'lucide-react';

interface CategoriesSectionProps {
  onSelectCategory: (category: PlantCategory) => void;
}

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({
  onSelectCategory
}) => {
  return (
    <section id="categories" className="py-16 sm:py-24 bg-[#FBFBFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 border-b border-[#1A3321]/10 pb-6">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#496B52] font-semibold block mb-2">
              Curated Botanical Selections
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#132417] font-normal tracking-tight">
              Shop by Category
            </h2>
          </div>
          <p className="text-sm text-[#1A3321]/70 max-w-md font-light leading-relaxed">
            From low-maintenance indoor greenery to sun-drenched terrace blooms, explore our specially nurtured collections.
          </p>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.name}
              onClick={() => onSelectCategory(cat.name)}
              className="group relative bg-[#F5F3EC] rounded-xl overflow-hidden border border-[#1A3321]/10 hover:border-[#264A30]/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg cursor-pointer flex flex-col"
            >
              {/* Image Container */}
              <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-[#EDF2EE]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    // Fallback container styling
                    (e.target as HTMLImageElement).src = BOTANICAL_ASSETS.categoryMonsteraPotted;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                
                {/* Floating Top Tag */}
                <div className="absolute top-3 left-3 text-[11px] font-semibold text-[#ECE8DC] uppercase tracking-wider bg-[#132417]/80 backdrop-blur-sm px-2.5 py-1 rounded">
                  {cat.tagline}
                </div>

                {/* Arrow Icon button indicator */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm text-[#132417] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow">
                  <ArrowUpRight className="w-4 h-4 text-[#1A3321]" />
                </div>

                {/* Bottom Overlay Title on Image */}
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="font-serif text-xl text-white font-medium drop-shadow-sm">
                    {cat.name}
                  </h3>
                </div>
              </div>

              {/* Card Footer Details */}
              <div className="p-4 flex flex-col justify-between flex-1 bg-[#F5F3EC]">
                <p className="text-xs text-[#1A3321]/75 line-clamp-2 leading-relaxed mb-3 font-light">
                  {cat.description}
                </p>
                
                <div className="flex items-center justify-between text-xs text-[#496B52] pt-2 border-t border-[#1A3321]/10 font-medium">
                  <span>Explore Variety</span>
                  <span className="text-[#132417] group-hover:text-[#264A30] font-semibold flex items-center gap-1">
                    View Plants &rarr;
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
