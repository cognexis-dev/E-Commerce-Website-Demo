import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, Menu, X, Leaf, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/extras';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  activeSection?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenSearch
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Plants', href: '#plants' },
    { name: 'Collections', href: '#collections' },
    { name: 'Plant Care', href: '#care' },
    { name: 'About Us', href: '#about' },
    { name: 'Contact', href: '#contact' }
  ];

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FBFBFA]/95 backdrop-blur-md shadow-sm border-b border-[#1A3321]/10 py-3.5'
            : 'bg-[#FBFBFA] border-b border-[#1A3321]/5 py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-6">
            
            {/* Zone 1: Brand Wordmark with botanical icon */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#home');
              }}
              className="flex items-center gap-2.5 text-[#132417] group whitespace-nowrap shrink-0"
            >
              <div className="w-8 h-8 rounded-full bg-[#1A3321] text-[#93BC48] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <Leaf className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#132417]">
                  RAMVAN
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#496B52] -mt-1 font-semibold">
                  Nursery
                </span>
              </div>
            </a>

            {/* Zone 2: Navigation Links */}
            <nav className="hidden lg:flex items-center gap-7 text-[13px] font-medium tracking-wide uppercase text-[#1A3321]/80">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="hover:text-[#132417] transition-colors relative py-1 hover:underline underline-offset-8 decoration-[#93BC48] decoration-2"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Zone 3: Actions (Search, Cart, Direct Call, Mobile toggle) */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={onOpenSearch}
                aria-label="Search plants"
                className="p-2 text-[#1A3321] hover:text-[#93BC48] rounded-full hover:bg-[#EDF2EE] transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenCart}
                aria-label="Open cart"
                className="relative p-2 text-[#1A3321] hover:text-[#93BC48] rounded-full hover:bg-[#EDF2EE] transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#1A3321] text-[#93BC48] text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center border border-white">
                    {cartCount}
                  </span>
                )}
              </button>

              <a
                href={BUSINESS_INFO.telUrl}
                className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#132417] bg-[#EDF2EE] hover:bg-[#DCE5DE] border border-[#1A3321]/15 rounded-md transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#264A30]" />
                <span>Call Nursery</span>
              </a>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                className="lg:hidden p-2 text-[#1A3321] hover:bg-[#EDF2EE] rounded-md transition-colors"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-full bg-[#FBFBFA] border-b border-[#1A3321]/15 shadow-xl transition-all duration-300">
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="text-base font-serif font-medium text-[#132417] hover:text-[#264A30] py-2 border-b border-[#1A3321]/5"
                >
                  {link.name}
                </a>
              ))}
              
              <div className="pt-4 flex flex-col gap-3">
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 bg-[#132417] text-[#ECE8DC] rounded-lg text-xs font-medium uppercase tracking-wider"
                >
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={BUSINESS_INFO.telUrl}
                  className="flex items-center justify-center gap-2 py-3 bg-[#EDF2EE] text-[#132417] rounded-lg text-xs font-medium uppercase tracking-wider border border-[#1A3321]/10"
                >
                  <Phone className="w-3.5 h-3.5 text-[#264A30]" />
                  <span>Call: {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
