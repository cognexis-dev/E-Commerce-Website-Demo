import React, { useState, useEffect } from 'react';
import { Plant, PlantCategory, CartItem } from './types';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CategoriesSection } from './components/CategoriesSection';
import { ProductCatalogSection } from './components/ProductCatalogSection';
import { FeaturedBanner } from './components/FeaturedBanner';
import { AboutSection } from './components/AboutSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { PlantCareSection } from './components/PlantCareSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { InstagramSection } from './components/InstagramSection';
import { ContactSection } from './components/ContactSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { ProductDetailsModal } from './components/ProductDetailsModal';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { Check, ShoppingBag } from 'lucide-react';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<PlantCategory | 'All'>('All');
  const [activeModalPlant, setActiveModalPlant] = useState<Plant | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Cart operations
  const handleAddToCart = (plant: Plant, quantity: number = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.plant.id === plant.id);
      if (existing) {
        return prev.map((item) =>
          item.plant.id === plant.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { plant, quantity }];
    });

    // Toast feedback
    setToastMessage(`Added ${quantity > 1 ? `${quantity}x ` : ''}${plant.name} to bag`);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  const handleUpdateQuantity = (plantId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(plantId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.plant.id === plantId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveFromCart = (plantId: string) => {
    setCartItems((prev) => prev.filter((item) => item.plant.id !== plantId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleCategorySelect = (category: PlantCategory | 'All') => {
    setSelectedCategory(category);
    const plantsElem = document.querySelector('#plants');
    if (plantsElem) {
      plantsElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToSection = (id: string) => {
    const elem = document.querySelector(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FBFBFA] text-[#1D2B20] flex flex-col font-sans">
      
      {/* 1. Announcement Bar */}
      <AnnouncementBar />

      {/* 2. Navigation Bar */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      <main className="flex-1">
        {/* 3. Hero Section */}
        <HeroSection
          onExplorePlants={() => scrollToSection('#plants')}
          onContactUs={() => scrollToSection('#contact')}
        />

        {/* 4. Shop by Category */}
        <CategoriesSection onSelectCategory={handleCategorySelect} />

        {/* 5. Bestselling Plants */}
        <ProductCatalogSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onViewDetails={(plant) => setActiveModalPlant(plant)}
          onAddToCart={(plant) => handleAddToCart(plant, 1)}
          cartPlantIds={cartItems.map((item) => item.plant.id)}
        />

        {/* 6. Featured Collection Banner */}
        <FeaturedBanner
          onExploreCollection={() => {
            setSelectedCategory('Air Purifying Plants');
            scrollToSection('#plants');
          }}
        />

        {/* 7. About RAMVAN NURSERY */}
        <AboutSection />

        {/* 8. Why Choose Us */}
        <WhyChooseUsSection />

        {/* 9. Plant Care Section */}
        <PlantCareSection />

        {/* 10. Gallery */}
        <GallerySection />

        {/* 11. Customer Testimonials */}
        <TestimonialsSection />

        {/* 12. Instagram Section */}
        <InstagramSection />

        {/* 13. Contact Section */}
        <ContactSection />

        {/* 14. Final CTA */}
        <FinalCtaSection onExplorePlants={() => scrollToSection('#plants')} />
      </main>

      {/* 15. Footer */}
      <Footer onSelectCategory={handleCategorySelect} />

      {/* Modals & Overlays */}
      <ProductDetailsModal
        plant={activeModalPlant}
        onClose={() => setActiveModalPlant(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectPlant={(plant) => setActiveModalPlant(plant)}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#132417] text-[#ECE8DC] px-4 py-3 rounded-xl shadow-2xl border border-[#264A30] flex items-center gap-3 animate-in slide-in-from-bottom-3 duration-200">
          <div className="w-6 h-6 rounded-full bg-[#93BC48] text-[#132417] flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-medium">{toastMessage}</span>
          <button
            onClick={() => setIsCartOpen(true)}
            className="ml-2 text-xs text-[#93BC48] hover:underline font-semibold flex items-center gap-1"
          >
            <ShoppingBag className="w-3 h-3" />
            <span>View Bag</span>
          </button>
        </div>
      )}

    </div>
  );
}
