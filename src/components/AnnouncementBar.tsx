import React, { useState } from 'react';
import { Sparkles, MessageCircle, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/extras';

export const AnnouncementBar: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-[#132417] text-[#ECE8DC] text-xs py-2.5 px-4 transition-all duration-300 relative z-50 border-b border-[#264A30]/50">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex-1 flex items-center justify-center gap-2 text-center tracking-wider uppercase font-medium text-[11px] sm:text-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#93BC48] shrink-0" />
          <span>BRING NATURE CLOSER TO YOUR HOME | WELCOME TO RAMVAN NURSERY</span>
        </div>
        
        <div className="hidden md:flex items-center gap-4 shrink-0 text-[11px]">
          <a
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[#ECE8DC]/90 hover:text-[#93BC48] transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#93BC48]" />
            <span>WhatsApp Care: {BUSINESS_INFO.phoneDisplay}</span>
          </a>
          <button
            onClick={() => setIsVisible(false)}
            className="p-1 hover:text-white transition-colors"
            aria-label="Dismiss banner"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
