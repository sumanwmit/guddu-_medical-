import React, { useState, useEffect } from 'react';
import { Phone, ArrowUp, ShoppingBag, MessageSquare } from 'lucide-react';
import { DISPLAY_PHONE, WHATSAPP_PHONE } from '../utils/whatsapp';

interface FloatingButtonsProps {
  onOpenWhatsAppOrder: (prefilledMedicine?: string) => void;
}

export const FloatingButtons: React.FC<FloatingButtonsProps> = ({ onOpenWhatsAppOrder }) => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 250) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop & Mobile Floating Stack (Right Side) */}
      <div className="fixed bottom-20 sm:bottom-8 right-4 sm:right-6 z-40 flex flex-col gap-3 items-end">
        
        {/* Back To Top Button */}
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            aria-label="Back to Top"
            className="p-3 bg-slate-900/80 dark:bg-slate-100/90 text-white dark:text-slate-900 rounded-full shadow-lg backdrop-blur-md hover:bg-slate-800 dark:hover:bg-white transition-all transform hover:scale-110"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}

        {/* Floating Direct Call Button */}
        <a
          href={`tel:${DISPLAY_PHONE.replace(/[^0-9]/g, '')}`}
          aria-label="Call Guddu Medical Hall"
          className="group relative p-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-xl transition-all transform hover:scale-105 flex items-center justify-center border-2 border-white/20"
        >
          <Phone className="w-6 h-6 animate-pulse" />
          <span className="absolute right-14 whitespace-nowrap bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden sm:block">
            Call Store: {DISPLAY_PHONE}
          </span>
        </a>

        {/* Floating WhatsApp Order Button */}
        <button
          onClick={() => onOpenWhatsAppOrder()}
          aria-label="Order Medicine on WhatsApp"
          className="group relative p-3.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-2xl transition-all transform hover:scale-105 flex items-center justify-center border-2 border-white/30"
        >
          <span className="relative flex h-6 w-6">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <MessageSquare className="relative inline-flex w-6 h-6 fill-white text-emerald-600" />
          </span>
          <span className="absolute right-14 whitespace-nowrap bg-emerald-950 text-emerald-100 text-xs font-bold px-3 py-1.5 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden sm:flex items-center gap-1.5">
            <ShoppingBag className="w-3.5 h-3.5 text-emerald-400" /> WhatsApp Medicine Order
          </span>
        </button>
      </div>

      {/* Mobile Sticky Quick CTA Navigation Bar (Bottom) */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-3 py-2 flex items-center justify-around shadow-2xl">
        <a
          href={`tel:${DISPLAY_PHONE.replace(/[^0-9]/g, '')}`}
          className="flex-1 mx-1 py-2 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-transform"
        >
          <Phone className="w-4 h-4" /> Call Now
        </a>
        <button
          onClick={() => onOpenWhatsAppOrder()}
          className="flex-1 mx-1 py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-transform"
        >
          <MessageSquare className="w-4 h-4" /> WhatsApp Order
        </button>
      </div>
    </>
  );
};
