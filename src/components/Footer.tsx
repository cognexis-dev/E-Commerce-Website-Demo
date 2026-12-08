import React from 'react';
import { BUSINESS_INFO } from '../data/extras';
import { Leaf, Instagram, Phone, Mail, MessageCircle, ArrowUp } from 'lucide-react';
import { PlantCategory } from '../types';

interface FooterProps {
  onSelectCategory: (cat: PlantCategory) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categories: PlantCategory[] = [
    'Indoor Plants',
    'Outdoor Plants',
    'Succulents & Cactus',
    'Flowering Plants',
    'Air Purifying Plants',
    'Hanging Plants',
    'Fruit Plants',
    'Gardening Accessories'
  ];

  return (
    <footer className="bg-[#132417] text-[#ECE8DC] pt-16 pb-12 border-t border-[#264A30]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#264A30]">
          
          {/* Brand & Mission (4 cols) */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-full bg-[#1A3321] text-[#93BC48] flex items-center justify-center border border-[#93BC48]/30">
                <Leaf className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-tight text-white">
                  RAMVAN
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#93BC48] -mt-1 font-semibold">
                  Nursery
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#ECE8DC]/75 font-light leading-relaxed mb-6 max-w-sm">
              Dedicated to bringing nature closer to your home. Premium acclimatized plants, natural air purifiers, and artisan planters nurtured under the personal guidance of Rajat Morvadiya.
            </p>

            <div className="flex items-center gap-3">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile"
                className="w-9 h-9 rounded-full bg-[#1A3321] hover:bg-[#264A30] text-[#ECE8DC] hover:text-[#93BC48] flex items-center justify-center transition-colors border border-[#264A30]"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Chat"
                className="w-9 h-9 rounded-full bg-[#1A3321] hover:bg-[#264A30] text-[#ECE8DC] hover:text-[#93BC48] flex items-center justify-center transition-colors border border-[#264A30]"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={BUSINESS_INFO.telUrl}
                aria-label="Phone Call"
                className="w-9 h-9 rounded-full bg-[#1A3321] hover:bg-[#264A30] text-[#ECE8DC] hover:text-[#93BC48] flex items-center justify-center transition-colors border border-[#264A30]"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={BUSINESS_INFO.mailUrl}
                aria-label="Email"
                className="w-9 h-9 rounded-full bg-[#1A3321] hover:bg-[#264A30] text-[#ECE8DC] hover:text-[#93BC48] flex items-center justify-center transition-colors border border-[#264A30]"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#93BC48] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs text-[#ECE8DC]/80 font-light">
              <li>
                <a href="#home" className="hover:text-white transition-colors">Home</a>
              </li>
              <li>
                <a href="#plants" className="hover:text-white transition-colors">Bestselling Plants</a>
              </li>
              <li>
                <a href="#categories" className="hover:text-white transition-colors">Categories</a>
              </li>
              <li>
                <a href="#collections" className="hover:text-white transition-colors">Featured Collection</a>
              </li>
              <li>
                <a href="#care" className="hover:text-white transition-colors">Plant Care Guide</a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">About Us</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">Contact Nursery</a>
              </li>
            </ul>
          </div>

          {/* Plant Categories (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#93BC48] mb-4">
              Plant Categories
            </h4>
            <div className="grid grid-cols-1 gap-2 text-xs text-[#ECE8DC]/80 font-light">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    onSelectCategory(cat);
                    const el = document.querySelector('#plants');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-left hover:text-white transition-colors cursor-pointer"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Details (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#93BC48] mb-4">
              Nursery Contact
            </h4>
            <div className="space-y-3 text-xs text-[#ECE8DC]/80 font-light">
              <div>
                <span className="text-[10px] uppercase text-[#93BC48] block font-semibold">Founder & Owner</span>
                <span className="text-white font-medium">{BUSINESS_INFO.owner}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-[#93BC48] block font-semibold">Phone & WhatsApp</span>
                <a href={BUSINESS_INFO.telUrl} className="hover:text-white transition-colors">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
              <div>
                <span className="text-[10px] uppercase text-[#93BC48] block font-semibold">Email Enquiries</span>
                <a href={BUSINESS_INFO.mailUrl} className="hover:text-white transition-colors">
                  {BUSINESS_INFO.email}
                </a>
              </div>
              <div>
                <span className="text-[10px] uppercase text-[#93BC48] block font-semibold">Instagram</span>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#93BC48] hover:underline"
                >
                  {BUSINESS_INFO.instagram}
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#ECE8DC]/60 font-light">
          <div>
            <span>© 2026 {BUSINESS_INFO.nurseryName}. All Rights Reserved.</span>
            <span className="mx-2">·</span>
            <span>Website designed with care.</span>
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex items-center gap-1.5 text-xs text-[#ECE8DC]/70 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#93BC48]" />
          </button>
        </div>

      </div>
    </footer>
  );
};
