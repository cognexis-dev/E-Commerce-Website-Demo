import React, { useState } from 'react';
import { Plant } from '../types';
import { BUSINESS_INFO } from '../data/extras';
import { BOTANICAL_ASSETS } from '../data/assets';
import { X, Sun, Droplets, Wind, ShieldCheck, Heart, MessageCircle, ShoppingBag, Plus, Minus, Check } from 'lucide-react';

interface ProductDetailsModalProps {
  plant: Plant | null;
  onClose: () => void;
  onAddToCart: (plant: Plant, quantity: number) => void;
}

export const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({
  plant,
  onClose,
  onAddToCart
}) => {
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  if (!plant) return null;

  const handleAdd = () => {
    onAddToCart(plant, quantity);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
    }, 1500);
  };

  const whatsappInquiryUrl = `${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(
    `Hello Rajat Morvadiya (RAMVAN NURSERY), I would like to inquire about the ${plant.name} (${plant.botanicalName}) priced at ₹${plant.price}. Could you please share more details regarding current availability and pot delivery?`
  )}`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      
      <div
        className="relative bg-[#FBFBFA] rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#1A3321]/15 my-8 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-[#132417] flex items-center justify-center shadow-md transition-all cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="overflow-y-auto p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Left: Plant Photo */}
            <div className="md:col-span-5 relative rounded-xl overflow-hidden bg-[#EDF2EE] border border-[#1A3321]/10">
              <img
                src={plant.image}
                alt={plant.name}
                className="w-full h-72 sm:h-80 md:h-96 object-cover"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = BOTANICAL_ASSETS.categoryMonsteraPotted;
                }}
              />
              {plant.bestseller && (
                <span className="absolute top-3 left-3 text-[10px] uppercase tracking-wider font-semibold bg-[#132417] text-[#93BC48] px-2.5 py-1 rounded">
                  Bestseller Specimen
                </span>
              )}
            </div>

            {/* Right: Botanical Specifications & Actions */}
            <div className="md:col-span-7 flex flex-col">
              
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#496B52] font-semibold mb-1">
                <span>{plant.category}</span>
                <span>•</span>
                <span className="italic normal-case">{plant.botanicalName}</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl text-[#132417] font-semibold mb-2">
                {plant.name}
              </h2>

              {/* Price display with demo indicator */}
              <div className="flex items-baseline gap-3 mb-4">
                <span className="font-serif text-2xl font-bold text-[#132417] tabular-nums">
                  ₹{plant.price.toLocaleString('en-IN')}
                </span>
                {plant.originalPrice && (
                  <span className="text-sm text-[#1A3321]/40 line-through tabular-nums">
                    ₹{plant.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
                <span className="text-xs text-[#496B52] bg-[#EDF2EE] px-2 py-0.5 rounded">
                  Demo Price
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#1A3321]/80 leading-relaxed font-light mb-6">
                {plant.longDescription || plant.description}
              </p>

              {/* Specification Grid */}
              <div className="grid grid-cols-2 gap-3 p-4 bg-[#F5F3EC] rounded-xl border border-[#1A3321]/10 mb-6 text-xs text-[#132417]">
                <div className="flex items-start gap-2">
                  <Sun className="w-4 h-4 text-[#264A30] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-[11px] text-[#496B52] uppercase">Sunlight</span>
                    <span>{plant.sunlight}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Droplets className="w-4 h-4 text-[#264A30] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-[11px] text-[#496B52] uppercase">Watering</span>
                    <span>{plant.watering}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#264A30] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-[11px] text-[#496B52] uppercase">Difficulty</span>
                    <span>{plant.difficulty}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Wind className="w-4 h-4 text-[#264A30] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-[11px] text-[#496B52] uppercase">Air Clean</span>
                    <span>{plant.airPurifying ? 'NASA Certified Filter' : 'Standard Foliage'}</span>
                  </div>
                </div>

                <div className="col-span-2 pt-2 border-t border-[#1A3321]/10 flex items-center justify-between text-[11px] text-[#496B52]">
                  <span><strong>Ideal Placement:</strong> {plant.idealFor}</span>
                  <span><strong>Pot Size:</strong> {plant.potSize}</span>
                </div>
              </div>

              {/* Quantity Stepper & Add to Cart */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-4">
                <div className="flex items-center justify-between border border-[#1A3321]/20 rounded-lg bg-white px-3 py-2 w-32 shrink-0">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    aria-label="Decrease quantity"
                    className="p-1 hover:text-[#264A30] text-[#132417] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-semibold text-sm text-[#132417] tabular-nums">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    aria-label="Increase quantity"
                    className="p-1 hover:text-[#264A30] text-[#132417] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  onClick={handleAdd}
                  className={`flex-1 py-3 px-6 rounded-lg text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    justAdded
                      ? 'bg-[#93BC48] text-[#132417]'
                      : 'bg-[#132417] text-[#ECE8DC] hover:bg-[#1A3321]'
                  }`}
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added {quantity} to Cart</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 text-[#93BC48]" />
                      <span>Add to Cart (₹{(plant.price * quantity).toLocaleString('en-IN')})</span>
                    </>
                  )}
                </button>
              </div>

              {/* Direct WhatsApp Enquiry Button */}
              <a
                href={whatsappInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-6 rounded-lg text-xs font-semibold uppercase tracking-wider bg-[#EDF2EE] hover:bg-[#DCE5DE] text-[#132417] border border-[#1A3321]/15 flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#264A30]" />
                <span>Inquire directly on WhatsApp with Rajat</span>
              </a>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
