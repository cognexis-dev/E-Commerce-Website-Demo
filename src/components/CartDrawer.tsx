import React, { useState } from 'react';
import { CartItem } from '../types';
import { BUSINESS_INFO } from '../data/extras';
import { BOTANICAL_ASSETS } from '../data/assets';
import { X, Trash2, Plus, Minus, ShoppingBag, MessageCircle, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (plantId: string, quantity: number) => void;
  onRemoveItem: (plantId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) => {
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('');
  const [deliveryNotes, setDeliveryNotes] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.plant.price * item.quantity, 0);

  const handleWhatsAppCheckout = () => {
    if (items.length === 0) return;

    let message = `Hello Rajat Morvadiya (RAMVAN NURSERY),\nI would like to order the following plants from your nursery:\n\n`;
    items.forEach((item, index) => {
      message += `${index + 1}. ${item.plant.name} x ${item.quantity} (₹${item.plant.price * item.quantity})\n`;
    });
    message += `\nEstimated Demo Total: ₹${subtotal.toLocaleString('en-IN')}\n`;
    if (customerName) message += `Customer Name: ${customerName}\n`;
    if (customerPhone) message += `Phone: ${customerPhone}\n`;
    if (customerCity) message += `City/Location: ${customerCity}\n`;
    message += `\nPlease let me know about current availability and dispatch details.`;

    window.open(`${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleConfirmDemoOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) {
      alert('Please enter your name and phone number to complete the inquiry.');
      return;
    }
    setOrderPlaced(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FBFBFA] shadow-2xl flex flex-col border-l border-[#1A3321]/15">
          
          {/* Drawer Header */}
          <div className="p-5 border-b border-[#1A3321]/10 flex items-center justify-between bg-[#F5F3EC]">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-[#264A30]" />
              <h3 className="font-serif text-lg font-bold text-[#132417]">
                Your Botanical Bag
              </h3>
              <span className="text-xs bg-[#132417] text-[#93BC48] font-bold px-2 py-0.5 rounded-full">
                {items.reduce((sum, i) => sum + i.quantity, 0)}
              </span>
            </div>

            <button
              onClick={onClose}
              aria-label="Close cart"
              className="p-1.5 rounded-md hover:bg-[#EDF2EE] text-[#132417] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body Items */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="py-20 text-center flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-[#EDF2EE] flex items-center justify-center text-[#264A30] mb-4">
                  <ShoppingBag className="w-7 h-7" />
                </div>
                <h4 className="font-serif text-xl font-medium text-[#132417] mb-2">
                  Your bag is empty
                </h4>
                <p className="text-xs text-[#1A3321]/60 max-w-xs mb-6 font-light">
                  Explore our bestselling plants and add green freshness to your home.
                </p>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 bg-[#132417] text-white text-xs font-semibold uppercase tracking-wider rounded-lg"
                >
                  Start Exploring
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.plant.id}
                  className="flex gap-4 p-3.5 bg-white rounded-xl border border-[#1A3321]/10 shadow-sm"
                >
                  <img
                    src={item.plant.image}
                    alt={item.plant.name}
                    className="w-18 h-18 object-cover rounded-lg bg-[#EDF2EE] shrink-0"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = BOTANICAL_ASSETS.categoryMonsteraPotted;
                    }}
                  />

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-serif text-sm font-semibold text-[#132417] leading-tight">
                          {item.plant.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(item.plant.id)}
                          aria-label={`Remove ${item.plant.name}`}
                          className="text-[#1A3321]/40 hover:text-red-600 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-[10px] text-[#496B52] italic">{item.plant.category}</span>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-2 border border-[#1A3321]/15 rounded px-2 py-0.5 bg-[#F5F3EC]">
                        <button
                          onClick={() => onUpdateQuantity(item.plant.id, item.quantity - 1)}
                          className="text-xs hover:text-[#264A30] cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-semibold tabular-nums">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.plant.id, item.quantity + 1)}
                          className="text-xs hover:text-[#264A30] cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-xs font-bold text-[#132417] tabular-nums">
                        ₹{(item.plant.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer Summary */}
          {items.length > 0 && (
            <div className="p-5 border-t border-[#1A3321]/10 bg-[#F5F3EC] space-y-4">
              
              <div className="space-y-1.5 text-xs text-[#1A3321]/80">
                <div className="flex items-center justify-between">
                  <span>Subtotal ({items.length} unique plants)</span>
                  <span className="font-bold text-[#132417] text-sm tabular-nums">
                    ₹{subtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-[#496B52]">
                  <span>Priced as demo estimate</span>
                  <span>Direct Nursery Pricing</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2">
                <button
                  onClick={handleWhatsAppCheckout}
                  className="w-full py-3.5 bg-[#264A30] hover:bg-[#1D3423] text-white rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
                >
                  <MessageCircle className="w-4 h-4 text-[#93BC48]" />
                  <span>Order Directly via WhatsApp</span>
                </button>

                <button
                  onClick={() => setShowCheckoutModal(true)}
                  className="w-full py-3 bg-[#132417] hover:bg-[#1A3321] text-[#ECE8DC] rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Request Nursery Quote</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#93BC48]" />
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-[10px] text-[#496B52]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Orders personally reviewed & dispatched by Rajat Morvadiya</span>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Demo Order Modal */}
      {showCheckoutModal && (
        <div
          className="fixed inset-0 z-60 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowCheckoutModal(false)}
        >
          <div
            className="bg-[#FBFBFA] rounded-2xl max-w-lg w-full p-6 sm:p-8 border border-[#1A3321]/20 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => {
                setShowCheckoutModal(false);
                setOrderPlaced(false);
              }}
              className="absolute top-4 right-4 text-[#132417] hover:text-black cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {orderPlaced ? (
              <div className="text-center py-6 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#264A30] mx-auto" />
                <h4 className="font-serif text-2xl font-bold text-[#132417]">Enquiry Dispatched</h4>
                <p className="text-xs sm:text-sm text-[#1A3321]/80 font-light leading-relaxed">
                  Thank you, <strong>{customerName}</strong>! Your plant list estimated at <strong>₹{subtotal.toLocaleString('en-IN')}</strong> has been drafted. Rajat Morvadiya will connect with you via {customerPhone} to verify plant health and finalize order logistics.
                </p>
                <div className="pt-3 flex flex-col gap-2">
                  <button
                    onClick={handleWhatsAppCheckout}
                    className="w-full py-3 bg-[#264A30] text-white rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 text-[#93BC48]" />
                    <span>Send Order Spec to WhatsApp Now</span>
                  </button>
                  <button
                    onClick={() => {
                      onClearCart();
                      setShowCheckoutModal(false);
                      setOrderPlaced(false);
                      onClose();
                    }}
                    className="py-2 text-xs text-[#496B52] hover:underline"
                  >
                    Close & Reset Cart
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConfirmDemoOrder} className="space-y-4">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#496B52] font-semibold block">
                    Nursery Inquiry
                  </span>
                  <h4 className="font-serif text-xl sm:text-2xl font-bold text-[#132417]">
                    Plant Order Request
                  </h4>
                  <p className="text-xs text-[#1A3321]/70 font-light mt-1">
                    Provide your contact info so we can verify plant availability before finalizing.
                  </p>
                </div>

                <div className="p-3 bg-[#F5F3EC] rounded-xl text-xs text-[#132417] space-y-1">
                  <div className="flex justify-between font-semibold">
                    <span>Total Demo Amount:</span>
                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <p className="text-[11px] text-[#496B52]">
                    *Prices are sample demo estimates until confirmed by nursery owner.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#132417] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2.5 bg-[#F5F3EC] border border-[#1A3321]/15 rounded-lg text-xs sm:text-sm text-[#132417]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#132417] mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+91 99999 99999"
                      className="w-full px-3.5 py-2.5 bg-[#F5F3EC] border border-[#1A3321]/15 rounded-lg text-xs sm:text-sm text-[#132417]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#132417] mb-1">
                      City / Area
                    </label>
                    <input
                      type="text"
                      value={customerCity}
                      onChange={(e) => setCustomerCity(e.target.value)}
                      placeholder="e.g. Surat, Ahmedabad, Mumbai"
                      className="w-full px-3.5 py-2.5 bg-[#F5F3EC] border border-[#1A3321]/15 rounded-lg text-xs sm:text-sm text-[#132417]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#132417] mb-1">
                    Plant Preferences / Notes
                  </label>
                  <textarea
                    rows={2}
                    value={deliveryNotes}
                    onChange={(e) => setDeliveryNotes(e.target.value)}
                    placeholder="e.g. Include ceramic planters, preference for healthy bushy specimens..."
                    className="w-full px-3.5 py-2.5 bg-[#F5F3EC] border border-[#1A3321]/15 rounded-lg text-xs sm:text-sm text-[#132417] resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#132417] text-white rounded-xl text-xs font-semibold uppercase tracking-wider hover:bg-[#1A3321] transition-colors"
                  >
                    Submit Order Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
