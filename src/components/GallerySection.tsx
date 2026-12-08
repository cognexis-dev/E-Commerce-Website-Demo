import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/extras';
import { BOTANICAL_ASSETS } from '../data/assets';
import { GalleryItem } from '../types';
import { Maximize2, X, Sparkles } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [activeTag, setActiveTag] = useState<string>('All');
  const [zoomItem, setZoomItem] = useState<GalleryItem | null>(null);

  const tags = ['All', 'Indoor', 'Nursery', 'Exotic', 'Outdoor'];

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (activeTag === 'All') return true;
    return item.tag === activeTag;
  });

  return (
    <section className="py-16 sm:py-24 bg-[#FBFBFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-[#1A3321]/10 pb-6">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#496B52] font-semibold block mb-2">
              Visual Sanctuary
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#132417] font-normal tracking-tight">
              Nursery Gallery
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer ${
                  activeTag === tag
                    ? 'bg-[#132417] text-[#ECE8DC]'
                    : 'bg-[#F5F3EC] text-[#1A3321]/70 hover:bg-[#EDF2EE]'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setZoomItem(item)}
              className="group relative rounded-2xl overflow-hidden bg-[#EDF2EE] border border-[#1A3321]/10 shadow-sm cursor-pointer aspect-4/3"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = BOTANICAL_ASSETS.categoryMonsteraPotted;
                }}
              />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm text-[#132417] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] uppercase tracking-widest text-[#93BC48] font-semibold block mb-1">
                  {item.tag} Perspective
                </span>
                <h3 className="font-serif text-lg font-medium leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-white/80 font-light line-clamp-1 mt-0.5">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {zoomItem && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setZoomItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#132417] rounded-2xl overflow-hidden shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setZoomItem(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="max-h-[75vh] w-full bg-black flex items-center justify-center">
              <img
                src={zoomItem.image}
                alt={zoomItem.title}
                className="max-h-[75vh] w-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-6 bg-[#132417] text-[#ECE8DC] flex items-center justify-between">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#93BC48] font-semibold block">
                  {zoomItem.tag}
                </span>
                <h3 className="font-serif text-xl font-medium">{zoomItem.title}</h3>
                <p className="text-xs text-[#ECE8DC]/70 font-light mt-1">{zoomItem.subtitle}</p>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#ECE8DC]/60">
                <Sparkles className="w-3.5 h-3.5 text-[#93BC48]" />
                <span>RAMVAN NURSERY</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
