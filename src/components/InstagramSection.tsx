import React from 'react';
import { BUSINESS_INFO } from '../data/extras';
import { BOTANICAL_ASSETS } from '../data/assets';
import { Instagram, ArrowUpRight, Heart } from 'lucide-react';

export const InstagramSection: React.FC = () => {
  const instaPosts = [
    {
      id: 'ig-1',
      image: BOTANICAL_ASSETS.categoryMonsteraPotted,
      caption: 'Freshly repotted Monstera Deliciosa specimens ready for bright indirect living rooms.'
    },
    {
      id: 'ig-2',
      image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bf6?auto=format&fit=crop&w=600&q=80',
      caption: 'Architectural snake plants soaking in gentle ambient morning light.'
    },
    {
      id: 'ig-3',
      image: BOTANICAL_ASSETS.aboutNurseryGreenhouse,
      caption: 'Morning rounds in our plant nursery greenhouse with Rajat.'
    },
    {
      id: 'ig-4',
      image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&w=600&q=80',
      caption: 'Golden Pothos trails cascading from artisan terracotta wall planters.'
    },
    {
      id: 'ig-5',
      image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=600&q=80',
      caption: 'Fiddle Leaf Fig care tip: gentle wipe downs with damp cloth ensure maximum photosynthesis.'
    },
    {
      id: 'ig-6',
      image: BOTANICAL_ASSETS.finalCtaTropicalFoliage,
      caption: 'Lush tropical textures after a gentle evening foliar hydration session.'
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#FBFBFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#496B52] font-semibold mb-2">
            <Instagram className="w-4 h-4 text-[#264A30]" />
            <span>Botanical Feed</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#132417] font-normal tracking-tight mb-4">
            Stay Connected With Nature.
          </h2>

          <p className="text-sm sm:text-base text-[#1A3321]/75 font-light leading-relaxed mb-6">
            Follow <strong className="font-semibold text-[#132417]">{BUSINESS_INFO.nurseryName}</strong> on Instagram for beautiful plants, fresh arrivals and gardening inspiration.
          </p>

          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#132417] hover:bg-[#1A3321] text-[#ECE8DC] text-xs uppercase tracking-widest font-semibold rounded-lg shadow-sm transition-all duration-200 group"
          >
            <Instagram className="w-4 h-4 text-[#93BC48]" />
            <span>Follow Us on Instagram ({BUSINESS_INFO.instagram})</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* 6 Grid Instagram Showcase */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {instaPosts.map((post) => (
            <a
              key={post.id}
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-xl overflow-hidden aspect-square bg-[#EDF2EE] border border-[#1A3321]/10 block"
            >
              <img
                src={post.image}
                alt={post.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = BOTANICAL_ASSETS.categoryMonsteraPotted;
                }}
              />
              {/* Instagram Hover Veil */}
              <div className="absolute inset-0 bg-[#132417]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-3 text-center text-white">
                <Instagram className="w-6 h-6 text-[#93BC48] mb-2" />
                <p className="text-[10px] text-white/90 line-clamp-3 font-light leading-snug">
                  {post.caption}
                </p>
                <span className="text-[9px] uppercase tracking-wider text-[#93BC48] font-bold mt-2 flex items-center gap-1">
                  View Post &rarr;
                </span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};
