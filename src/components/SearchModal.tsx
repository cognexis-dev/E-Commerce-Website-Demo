import React, { useState, useMemo } from 'react';
import { PLANTS } from '../data/plants';
import { BOTANICAL_ASSETS } from '../data/assets';
import { Plant } from '../types';
import { Search, X, ArrowRight, Sun, Droplets } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPlant: (plant: Plant) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectPlant
}) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (!query.trim()) return PLANTS.slice(0, 5); // popular quick picks
    const q = query.toLowerCase();
    return PLANTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.botanicalName.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.idealFor.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center p-4 sm:pt-20 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-[#FBFBFA] rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#1A3321]/20 my-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Box */}
        <div className="p-4 sm:p-5 border-b border-[#1A3321]/10 flex items-center gap-3 bg-[#F5F3EC]">
          <Search className="w-5 h-5 text-[#264A30] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search plants, botanical names, air purifiers, or categories..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#132417] placeholder:text-[#1A3321]/40 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs text-[#1A3321]/50 hover:text-[#132417]"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            aria-label="Close search"
            className="p-1 hover:bg-[#EDF2EE] rounded-md text-[#132417]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Results List */}
        <div className="p-4 sm:p-6 max-h-[60vh] overflow-y-auto space-y-3">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#496B52] font-semibold mb-2">
            <span>{query ? `Found ${results.length} Plants` : 'Suggested Botanical Varieties'}</span>
            <span>Click to view details</span>
          </div>

          {results.length === 0 ? (
            <div className="py-12 text-center text-[#1A3321]/60">
              <p className="font-serif text-lg text-[#132417] mb-1">No botanical specimens found</p>
              <p className="text-xs">Try searching for "Monstera", "Palm", "Ficus", or "Succulent".</p>
            </div>
          ) : (
            results.map((plant) => (
              <div
                key={plant.id}
                onClick={() => {
                  onSelectPlant(plant);
                  onClose();
                }}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-[#F5F3EC] transition-colors cursor-pointer border border-transparent hover:border-[#1A3321]/10 group"
              >
                <img
                  src={plant.image}
                  alt={plant.name}
                  className="w-14 h-14 rounded-lg object-cover bg-[#EDF2EE] shrink-0"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = BOTANICAL_ASSETS.categoryMonsteraPotted;
                  }}
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-serif text-base font-medium text-[#132417] group-hover:text-[#264A30] truncate">
                      {plant.name}
                    </h4>
                    <span className="text-[10px] text-[#496B52] italic truncate">
                      {plant.botanicalName}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-[#1A3321]/70 mt-1">
                    <span className="truncate">{plant.category}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Sun className="w-3 h-3 text-[#264A30]" />
                      {plant.sunlight.split(' ')[0]}
                    </span>
                  </div>
                </div>

                <div className="text-right shrink-0 flex items-center gap-3">
                  <div className="flex flex-col items-end">
                    <span className="font-serif text-base font-bold text-[#132417] tabular-nums">
                      ₹{plant.price}
                    </span>
                    <span className="text-[9px] text-[#496B52]">Demo</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#1A3321]/30 group-hover:text-[#264A30] group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
