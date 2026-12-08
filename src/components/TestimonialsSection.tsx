import React from 'react';
import { SAMPLE_TESTIMONIALS } from '../data/extras';
import { Quote, MessageSquareQuote } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-[#F5F3EC]/70 border-t border-b border-[#1A3321]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-[#496B52] font-semibold block mb-2">
            Customer Appreciation
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#132417] font-normal tracking-tight mb-4">
            Words From Plant Lovers
          </h2>
          <p className="text-sm text-[#1A3321]/70 font-light leading-relaxed">
            Every plant we dispatch is prepared with personal care. Here is sample customer feedback illustrating our standard of service.
          </p>
          <div className="mt-3 inline-block text-[11px] text-[#496B52] bg-[#EDF2EE] px-3 py-1 rounded-full border border-[#1A3321]/10">
            <span>Notice: Sample customer impressions — ready to be replaced with your genuine customer reviews</span>
          </div>
        </div>

        {/* Testimonials 3 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SAMPLE_TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-[#FBFBFA] p-8 rounded-2xl border border-[#1A3321]/10 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative"
            >
              <div className="mb-6">
                <Quote className="w-8 h-8 text-[#264A30]/20 mb-4" />
                <p className="font-serif text-base sm:text-lg text-[#132417] italic leading-relaxed mb-4">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#1A3321]/10 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-[#132417]">{t.author}</h4>
                  <p className="text-xs text-[#496B52] font-light">{t.city}</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase tracking-wider text-[#496B52] block font-semibold">
                    Specimen
                  </span>
                  <span className="text-xs text-[#132417] font-medium">{t.plantPurchased}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
