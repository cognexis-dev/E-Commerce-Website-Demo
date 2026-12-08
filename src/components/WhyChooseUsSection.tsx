import React from 'react';
import { ShieldCheck, Sparkles, HeartHandshake, Headphones } from 'lucide-react';

export const WhyChooseUsSection: React.FC = () => {
  const features = [
    {
      icon: ShieldCheck,
      title: 'Quality Plants',
      description: 'Hand-inspected for vigorous root structures, healthy glossy foliage, and complete freedom from pests before leaving our nursery.'
    },
    {
      icon: Sparkles,
      title: 'Beautiful Collections',
      description: 'Thoughtfully curated varieties ranging from sculptural statement fiddle figs to air-purifying bedside greens and rare succulents.'
    },
    {
      icon: HeartHandshake,
      title: 'Friendly Guidance',
      description: 'Direct care recommendations tailored specifically to Indian climates, balcony orientations, and seasonal watering patterns.'
    },
    {
      icon: Headphones,
      title: 'Customer Support',
      description: 'Dedicated post-care guidance via WhatsApp and phone call by Rajat Morvadiya to answer all your repotting and watering questions.'
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#FBFBFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-[#496B52] font-semibold block mb-2">
            The RAMVAN Distinction
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#132417] font-normal tracking-tight mb-4">
            Why Choose Us
          </h2>
          <p className="text-sm text-[#1A3321]/70 font-light leading-relaxed">
            Every green specimen is nurtured with genuine botanical care and devotion, bringing vitality directly to your doorstep.
          </p>
        </div>

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="bg-[#F5F3EC] p-8 rounded-2xl border border-[#1A3321]/10 hover:border-[#264A30]/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#132417] text-[#93BC48] flex items-center justify-center mb-6 shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <span className="text-[11px] font-mono text-[#496B52] uppercase tracking-wider block mb-2">
                    0{idx + 1}. Distinction
                  </span>

                  <h3 className="font-serif text-xl text-[#132417] font-semibold mb-3">
                    {feat.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#1A3321]/75 font-light leading-relaxed">
                    {feat.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#1A3321]/10 flex items-center text-[11px] text-[#496B52] font-medium">
                  <span>RAMVAN Guaranteed Care</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
