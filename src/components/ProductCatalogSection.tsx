import React, { useState, useMemo } from 'react';
import { Plant, PlantCategory } from '../types';
import { PLANTS } from '../data/plants';
import { BOTANICAL_ASSETS } from '../data/assets';
import { Search, SlidersHorizontal, Sun, Droplets, Wind, Plus, Eye, Check } from 'lucide-react';

interface ProductCatalogSectionProps {
  selectedCategory: PlantCategory | 'All';
  onSelectCategory: (cat: PlantCategory | 'All') => void;
  onViewDetails: (plant: Plant) => void;
  onAddToCart: (plant: Plant) => void;
  cartPlantIds: string[];
}

export const ProductCatalogSection: React.FC<ProductCatalogSectionProps> = ({
  selectedCategory,
  onSelectCategory,
  onViewDetails,
  onAddToCart,
  cartPlantIds
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'bestseller' | 'price-asc' | 'price-desc' | 'name'>('bestseller');
  const [filterLight, setFilterLight] = useState<string>('All');
  const [addedPlantId, setAddedPlantId] = useState<string | null>(null);

  const categories: (PlantCategory | 'All')[] = [
    'All',
    'Indoor Plants',
    'Air Purifying Plants',
    'Succulents & Cactus',
    'Flowering Plants',
    'Hanging Plants',
    'Outdoor Plants',
    'Fruit Plants',
    'Gardening Accessories'
  ];

  const filteredPlants = useMemo(() => {
    return PLANTS.filter((p) => {
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.botanicalName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesLight =
        filterLight === 'All' || p.sunlight.toLowerCase().includes(filterLight.toLowerCase());
      return matchesCategory && matchesSearch && matchesLight;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      // default: bestseller priority
      if (a.bestseller && !b.bestseller) return -1;
      if (!a.bestseller && b.bestseller) return 1;
      return 0;
    });
  }, [selectedCategory, searchQuery, filterLight, sortBy]);

  const handleAddWithFeedback = (plant: Plant) => {
    onAddToCart(plant);
    setAddedPlantId(plant.id);
    setTimeout(() => {
      setAddedPlantId(null);
    }, 1200);
  };

  return (
    <section id="plants" className="py-16 sm:py-24 bg-[#F5F3EC]/60 border-t border-b border-[#1A3321]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.2em] text-[#496B52] font-semibold block mb-2">
            RAMVAN Signature Selection
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#132417] font-normal tracking-tight mb-4">
            Bestselling Plants
          </h2>
          <p className="text-sm sm:text-base text-[#1A3321]/75 font-light leading-relaxed">
            Acclimatized, healthy potted specimens ready to thrive in your rooms and balconies.
            Prices shown are demo prices until finalized by the nursery owner.
          </p>
          <div className="mt-3 inline-flex items-center gap-2 text-[11px] text-[#496B52] bg-[#EDF2EE] px-3 py-1 rounded-full border border-[#1A3321]/10">
            <span>Notice: Demo pricing for display — personalized quotes confirmed via WhatsApp or Phone</span>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-[#FBFBFA] p-4 sm:p-5 rounded-2xl border border-[#1A3321]/10 shadow-sm mb-10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#496B52] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by plant name (e.g. Monstera, Fiddle, Snake)..."
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-[#F5F3EC] border border-[#1A3321]/15 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#264A30] text-[#132417] placeholder:text-[#1A3321]/40"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#1A3321]/50 hover:text-[#132417]"
              >
                Clear
              </button>
            )}
          </div>

          {/* Quick Filter Controls */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Sunlight dropdown */}
            <div className="flex items-center gap-2 text-xs text-[#1A3321]/80">
              <Sun className="w-3.5 h-3.5 text-[#496B52]" />
              <select
                value={filterLight}
                onChange={(e) => setFilterLight(e.target.value)}
                className="bg-[#F5F3EC] border border-[#1A3321]/15 rounded-lg py-2 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#264A30] text-[#132417]"
              >
                <option value="All">All Sunlight Levels</option>
                <option value="Bright Indirect">Bright Indirect</option>
                <option value="Low">Low to Medium</option>
                <option value="Direct">Direct Sunshine</option>
              </select>
            </div>

            {/* Sort dropdown */}
            <div className="flex items-center gap-2 text-xs text-[#1A3321]/80">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#496B52]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-[#F5F3EC] border border-[#1A3321]/15 rounded-lg py-2 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#264A30] text-[#132417]"
              >
                <option value="bestseller">Popular / Bestseller</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Alphabetical</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Horizontal Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-lg whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#132417] text-[#ECE8DC] shadow-sm'
                    : 'bg-[#FBFBFA] text-[#1A3321]/80 hover:bg-[#EDF2EE] border border-[#1A3321]/10'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredPlants.length === 0 ? (
          <div className="text-center py-16 bg-[#FBFBFA] rounded-2xl border border-dashed border-[#1A3321]/20">
            <p className="font-serif text-xl text-[#132417] mb-2">No plants matched your criteria</p>
            <p className="text-xs text-[#1A3321]/60 mb-4">Try clearing filters or search terms</p>
            <button
              onClick={() => {
                onSelectCategory('All');
                setSearchQuery('');
                setFilterLight('All');
              }}
              className="px-4 py-2 bg-[#132417] text-white text-xs rounded-md"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {filteredPlants.map((plant) => {
              const isAdded = addedPlantId === plant.id;
              const inCart = cartPlantIds.includes(plant.id);

              return (
                <div
                  key={plant.id}
                  className="group bg-[#FBFBFA] rounded-2xl overflow-hidden border border-[#1A3321]/10 hover:border-[#264A30]/30 transition-all duration-300 hover:shadow-xl flex flex-col justify-between"
                >
                  {/* Top Image Box */}
                  <div className="relative h-64 sm:h-68 w-full overflow-hidden bg-[#EDF2EE]">
                    <img
                      src={plant.image}
                      alt={plant.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = BOTANICAL_ASSETS.categoryMonsteraPotted;
                      }}
                    />

                    {/* Gradient shade */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                    {/* Bestseller Badge */}
                    {plant.bestseller && (
                      <span className="absolute top-3 left-3 text-[10px] font-semibold tracking-wider uppercase bg-[#132417] text-[#93BC48] px-2.5 py-1 rounded shadow-sm">
                        Bestseller
                      </span>
                    )}

                    {/* Quick View Details Overlay Button */}
                    <button
                      onClick={() => onViewDetails(plant)}
                      aria-label={`View details for ${plant.name}`}
                      className="absolute bottom-3 left-3 right-3 py-2.5 bg-white/90 backdrop-blur-md text-[#132417] hover:bg-white text-xs font-semibold rounded-lg shadow-md transition-all duration-200 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#264A30]" />
                      <span>View Details</span>
                    </button>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex flex-col flex-1 justify-between">
                    <div>
                      {/* Category & Botanical name */}
                      <div className="flex items-center justify-between text-[11px] text-[#496B52] mb-1 font-medium">
                        <span>{plant.category}</span>
                        <span className="italic truncate max-w-[130px]">{plant.botanicalName}</span>
                      </div>

                      {/* Plant Title */}
                      <h3
                        onClick={() => onViewDetails(plant)}
                        className="font-serif text-lg sm:text-xl text-[#132417] font-medium hover:text-[#264A30] cursor-pointer transition-colors leading-tight mb-2"
                      >
                        {plant.name}
                      </h3>

                      {/* Short Description */}
                      <p className="text-xs text-[#1A3321]/70 line-clamp-2 leading-relaxed mb-4 font-light">
                        {plant.description}
                      </p>

                      {/* Botanical Specs Indicators */}
                      <div className="grid grid-cols-2 gap-2 text-[11px] text-[#496B52] bg-[#F5F3EC] p-2.5 rounded-lg mb-4">
                        <div className="flex items-center gap-1.5 truncate">
                          <Sun className="w-3.5 h-3.5 shrink-0 text-[#264A30]" />
                          <span className="truncate">{plant.sunlight.split(' ')[0]} Sun</span>
                        </div>
                        <div className="flex items-center gap-1.5 truncate">
                          <Droplets className="w-3.5 h-3.5 shrink-0 text-[#264A30]" />
                          <span className="truncate">{plant.watering.split('(')[0]}</span>
                        </div>
                        {plant.airPurifying && (
                          <div className="flex items-center gap-1.5 truncate col-span-2 text-[#264A30] font-medium">
                            <Wind className="w-3.5 h-3.5 shrink-0" />
                            <span>NASA Air Purifying Specimen</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Price & Add to Cart Action */}
                    <div className="pt-3 border-t border-[#1A3321]/10 flex items-center justify-between gap-2">
                      <div className="flex flex-col">
                        <div className="flex items-baseline gap-2">
                          <span className="font-serif text-xl font-bold text-[#132417] tabular-nums">
                            ₹{plant.price.toLocaleString('en-IN')}
                          </span>
                          {plant.originalPrice && (
                            <span className="text-xs text-[#1A3321]/40 line-through tabular-nums">
                              ₹{plant.originalPrice.toLocaleString('en-IN')}
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-[#496B52]">Demo Price</span>
                      </div>

                      <button
                        onClick={() => handleAddWithFeedback(plant)}
                        aria-label={`Add ${plant.name} to cart`}
                        className={`px-3.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 transition-all duration-200 cursor-pointer ${
                          isAdded
                            ? 'bg-[#93BC48] text-[#132417]'
                            : inCart
                            ? 'bg-[#EDF2EE] text-[#132417] hover:bg-[#DCE5DE] border border-[#1A3321]/15'
                            : 'bg-[#132417] text-[#ECE8DC] hover:bg-[#1A3321]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>{inCart ? 'Add More' : 'Add to Cart'}</span>
                          </>
                        )}
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
