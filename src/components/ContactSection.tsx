import React, { useState } from 'react';
import { BUSINESS_INFO } from '../data/extras';
import { Phone, MessageCircle, Mail, Instagram, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    plantPreference: '',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (status === 'error') {
      setStatus('idle');
      setErrorMessage('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setStatus('error');
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 10) {
      setStatus('error');
      setErrorMessage('Please provide a valid 10-digit phone number so Rajat can reach out.');
      return;
    }
    if (!formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please write your plant inquiry or question.');
      return;
    }

    setStatus('submitting');

    // Simulate sending inquiry
    setTimeout(() => {
      setStatus('success');
      // If user wants WhatsApp forward
      const autoWa = window.confirm(
        `Thank you ${formData.name}! Your enquiry has been drafted. Would you also like to open WhatsApp to send this directly to Rajat Morvadiya (+91 99999 99999)?`
      );
      if (autoWa) {
        const text = `Hello Rajat Morvadiya (RAMVAN NURSERY),\nName: ${formData.name}\nPhone: ${formData.phone}\nInterested in: ${formData.plantPreference || 'General Plants'}\nMessage: ${formData.message}`;
        window.open(`${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(text)}`, '_blank');
      }
    }, 700);
  };

  const handleDirectWhatsAppSend = () => {
    if (!formData.name.trim()) {
      setStatus('error');
      setErrorMessage('Please enter your name before opening WhatsApp.');
      return;
    }
    const text = `Hello Rajat Morvadiya (RAMVAN NURSERY),\nMy name is ${formData.name}${formData.phone ? ` (${formData.phone})` : ''}.\nInterested in: ${formData.plantPreference || 'Plant collection'}\nMessage: ${formData.message || 'I would like to inquire about plant varieties and care.'}`;
    window.open(`${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#F5F3EC]/70 border-t border-[#1A3321]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Business Details & Direct Action Buttons (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3 text-[#496B52] text-xs font-semibold tracking-[0.2em] uppercase">
                <span className="w-6 h-[1px] bg-[#496B52]" />
                <span>Get In Touch</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#132417] font-normal tracking-tight mb-4 text-balance">
                Connect With <br />
                <span className="italic font-serif font-light text-[#264A30]">RAMVAN NURSERY</span>
              </h2>

              <p className="text-sm text-[#1A3321]/80 font-light leading-relaxed mb-8">
                Have questions about light requirements, plant availability, or custom arrangements? Reach out directly to owner <strong className="font-semibold text-[#132417]">{BUSINESS_INFO.owner}</strong> for personal botanical guidance.
              </p>

              {/* Verified Business Profile Card */}
              <div className="bg-[#FBFBFA] p-6 rounded-2xl border border-[#1A3321]/15 shadow-sm space-y-4 mb-8">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#496B52] font-semibold block">Business</span>
                  <span className="font-serif text-lg font-bold text-[#132417]">{BUSINESS_INFO.nurseryName}</span>
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#496B52] font-semibold block">Owner</span>
                  <span className="text-sm font-semibold text-[#132417]">{BUSINESS_INFO.owner}</span>
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#496B52] font-semibold block">Direct Phone</span>
                  <a href={BUSINESS_INFO.telUrl} className="text-sm text-[#132417] hover:text-[#264A30] font-medium">
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#496B52] font-semibold block">Email</span>
                  <a href={BUSINESS_INFO.mailUrl} className="text-sm text-[#132417] hover:text-[#264A30] font-medium">
                    {BUSINESS_INFO.email}
                  </a>
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#496B52] font-semibold block">Instagram Handle</span>
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#264A30] hover:underline font-semibold"
                  >
                    {BUSINESS_INFO.instagram}
                  </a>
                </div>
              </div>

              {/* 4 Functional Direct Communication Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={BUSINESS_INFO.telUrl}
                  className="py-3 px-4 bg-[#132417] hover:bg-[#1A3321] text-[#ECE8DC] rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <Phone className="w-3.5 h-3.5 text-[#93BC48]" />
                  <span>Call Now</span>
                </a>

                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 bg-[#264A30] hover:bg-[#1D3423] text-white rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#93BC48]" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={BUSINESS_INFO.mailUrl}
                  className="py-3 px-4 bg-[#EDF2EE] hover:bg-[#DCE5DE] text-[#132417] border border-[#1A3321]/15 rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#264A30]" />
                  <span>Send Email</span>
                </a>

                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 bg-[#EDF2EE] hover:bg-[#DCE5DE] text-[#132417] border border-[#1A3321]/15 rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#264A30]" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact / Enquiry Form (7 cols) */}
          <div className="lg:col-span-7 bg-[#FBFBFA] p-8 sm:p-10 rounded-3xl border border-[#1A3321]/15 shadow-lg">
            
            <div className="mb-6">
              <h3 className="font-serif text-2xl text-[#132417] font-semibold mb-2">
                Send an Enquiry
              </h3>
              <p className="text-xs sm:text-sm text-[#1A3321]/70 font-light">
                Fill out the details below to request specific plants, custom planter pairings, or botanical care advice.
              </p>
            </div>

            {status === 'success' ? (
              <div className="p-8 text-center bg-[#EDF2EE] rounded-2xl border border-[#264A30]/30 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#264A30] mx-auto" />
                <h4 className="font-serif text-2xl text-[#132417] font-semibold">Enquiry Received</h4>
                <p className="text-sm text-[#1A3321]/80 max-w-md mx-auto font-light">
                  Thank you, <strong>{formData.name}</strong>. Rajat Morvadiya has received your plant inquiry and will reply shortly via phone or WhatsApp.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setStatus('idle');
                      setFormData({ name: '', phone: '', plantPreference: '', message: '' });
                    }}
                    className="px-5 py-2.5 bg-[#132417] text-white text-xs font-semibold uppercase tracking-wider rounded-lg"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {status === 'error' && errorMessage && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-xs text-red-700">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#132417] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 bg-[#F5F3EC] border border-[#1A3321]/15 rounded-xl text-sm text-[#132417] focus:outline-none focus:ring-1 focus:ring-[#264A30] placeholder:text-[#1A3321]/40"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#132417] mb-1.5">
                      Phone Number (WhatsApp) *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 bg-[#F5F3EC] border border-[#1A3321]/15 rounded-xl text-sm text-[#132417] focus:outline-none focus:ring-1 focus:ring-[#264A30] placeholder:text-[#1A3321]/40"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#132417] mb-1.5">
                      Plant of Interest
                    </label>
                    <select
                      name="plantPreference"
                      value={formData.plantPreference}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-[#F5F3EC] border border-[#1A3321]/15 rounded-xl text-sm text-[#132417] focus:outline-none focus:ring-1 focus:ring-[#264A30]"
                    >
                      <option value="">Select a plant category...</option>
                      <option value="Monstera Deliciosa">Monstera Deliciosa</option>
                      <option value="Snake Plant">Snake Plant</option>
                      <option value="Money Plant">Money Plant (Pothos)</option>
                      <option value="Areca Palm">Areca Palm</option>
                      <option value="Peace Lily">Peace Lily</option>
                      <option value="Jade Succulent">Jade Plant</option>
                      <option value="Fiddle Leaf Fig">Fiddle Leaf Fig</option>
                      <option value="Rubber Plant">Rubber Plant</option>
                      <option value="Balcony & Terrace Setup">Balcony & Terrace Setup</option>
                      <option value="Other Exotic Specimen">Other Specimen</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#132417] mb-1.5">
                    Your Message / Requirements *
                  </label>
                  <textarea
                    rows={4}
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your space (sunlight, room size, or pot preference)..."
                    className="w-full px-4 py-3 bg-[#F5F3EC] border border-[#1A3321]/15 rounded-xl text-sm text-[#132417] focus:outline-none focus:ring-1 focus:ring-[#264A30] placeholder:text-[#1A3321]/40 resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="flex-1 py-3.5 px-6 bg-[#132417] hover:bg-[#1A3321] text-[#ECE8DC] text-xs uppercase tracking-widest font-semibold rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 shadow-sm"
                  >
                    <Send className="w-3.5 h-3.5 text-[#93BC48]" />
                    <span>{status === 'submitting' ? 'Submitting...' : 'Submit Enquiry'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDirectWhatsAppSend}
                    className="py-3.5 px-5 bg-[#EDF2EE] hover:bg-[#DCE5DE] text-[#132417] border border-[#1A3321]/15 text-xs uppercase tracking-wider font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 text-[#264A30]" />
                    <span>Send via WhatsApp</span>
                  </button>
                </div>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
