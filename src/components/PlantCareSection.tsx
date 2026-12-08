import React, { useState } from 'react';
import { PLANT_CARE_GUIDES } from '../data/extras';
import { Droplets, Sun, Layers, Scissors, X, BookOpen, CheckCircle2 } from 'lucide-react';

export const PlantCareSection: React.FC = () => {
  const [selectedGuideId, setSelectedGuideId] = useState<string | null>(null);

  const iconMap: Record<string, React.ElementType> = {
    Droplets,
    Sun,
    Layers,
    Scissors
  };

  const activeGuide = PLANT_CARE_GUIDES.find((g) => g.id === selectedGuideId);

  return (
    <section id="care" className="py-16 sm:py-24 bg-[#132417] text-[#ECE8DC] relative overflow-hidden">
      {/* Subtle organic background pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#ECE8DC_1px,transparent_1px)] [background-size:20px_20px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-[#93BC48] font-semibold block mb-2">
            Botanical Stewardship
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#ECE8DC] font-normal tracking-tight mb-4">
            Every Plant Deserves the Right Care.
          </h2>
          <p className="text-sm sm:text-base text-[#ECE8DC]/70 font-light leading-relaxed">
            Simple botanical principles to help your indoor and outdoor plants flourish through every season in India.
          </p>
        </div>

        {/* 4 Informational Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-12">
          {PLANT_CARE_GUIDES.map((guide) => {
            const Icon = iconMap[guide.iconName] || Droplets;
            return (
              <div
                key={guide.id}
                className="bg-[#1A3321]/80 backdrop-blur-sm p-6 sm:p-7 rounded-2xl border border-[#264A30] hover:border-[#93BC48]/50 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#264A30] text-[#93BC48] flex items-center justify-center mb-5 shadow-inner">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="font-serif text-xl font-medium text-[#ECE8DC] mb-3">
                    {guide.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#ECE8DC]/75 font-light leading-relaxed mb-6">
                    {guide.shortTip}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#264A30]">
                  <button
                    onClick={() => setSelectedGuideId(guide.id)}
                    className="text-xs uppercase tracking-wider font-semibold text-[#93BC48] hover:text-[#A3C955] flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Read In-Depth Guide &rarr;</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Primary Read Full Guide Button */}
        <div className="text-center">
          <button
            onClick={() => setSelectedGuideId('watering')}
            className="px-6 py-3.5 bg-[#93BC48] hover:bg-[#A3C955] text-[#132417] text-xs uppercase tracking-widest font-bold rounded-lg transition-colors inline-flex items-center gap-2 shadow-lg cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-[#132417]" />
            <span>Open Comprehensive Plant Care Guide</span>
          </button>
        </div>

      </div>

      {/* In-Depth Care Guide Modal */}
      {activeGuide && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
          <div
            className="relative bg-[#FBFBFA] text-[#132417] rounded-2xl max-w-2xl w-full p-6 sm:p-8 overflow-hidden shadow-2xl border border-[#1A3321]/20 my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedGuideId(null)}
              aria-label="Close guide modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#EDF2EE] hover:bg-[#DCE5DE] text-[#132417] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#496B52] mb-2">
              <BookOpen className="w-4 h-4 text-[#264A30]" />
              <span>RAMVAN Care Protocol</span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#132417] mb-3">
              {activeGuide.title}
            </h3>

            <p className="text-sm text-[#1A3321]/80 font-light mb-6 pb-4 border-b border-[#1A3321]/10">
              {activeGuide.shortTip}
            </p>

            {/* List of Detailed Botanical Points */}
            <div className="space-y-3.5 mb-8">
              {activeGuide.fullDetails.map((point, index) => (
                <div key={index} className="flex items-start gap-3 text-xs sm:text-sm text-[#1A3321]/85">
                  <CheckCircle2 className="w-4 h-4 text-[#264A30] shrink-0 mt-0.5" />
                  <span className="font-light leading-relaxed">{point}</span>
                </div>
              ))}
            </div>

            {/* Modal Bottom Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#1A3321]/10">
              <div className="flex items-center gap-1.5 overflow-x-auto">
                {PLANT_CARE_GUIDES.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setSelectedGuideId(g.id)}
                    className={`px-3 py-1.5 text-xs rounded-md transition-colors cursor-pointer ${
                      selectedGuideId === g.id
                        ? 'bg-[#132417] text-[#ECE8DC]'
                        : 'bg-[#EDF2EE] text-[#132417] hover:bg-[#DCE5DE]'
                    }`}
                  >
                    {g.title.split(' ')[0]}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setSelectedGuideId(null)}
                className="px-4 py-2 text-xs font-semibold text-[#132417] hover:underline"
              >
                Close Guide
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
