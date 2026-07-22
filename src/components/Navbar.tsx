import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Phone, ShoppingBag, Menu, X, Sun, Moon, Cross, ShieldCheck, MapPin } from 'lucide-react';
import { DISPLAY_PHONE, BUSINESS_NAME } from '../utils/whatsapp';

interface NavbarProps {
  onOpenWhatsAppOrder: (prefilledMedicine?: string) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenWhatsAppOrder,
  isDarkMode,
  onToggleDarkMode
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services & Products', path: '/services' },
    { name: 'Store Gallery', path: '/gallery' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      
      {/* Top Notification Bar */}
      <div className="bg-[#1A365D] text-slate-200 text-xs py-2 px-4 border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-[#0A8F6A] font-extrabold">
              <ShieldCheck className="w-3.5 h-3.5" /> 100% Genuine Medicines Guarantee
            </span>
            <span className="hidden md:inline text-slate-400">•</span>
            <span className="hidden md:flex items-center gap-1 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" /> Belhari Belajang, Gaya, Bihar 804403
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-slate-300 font-medium">Daily Store Hours: <strong className="text-white">07:00 AM - 10:00 PM</strong></span>
            <a
              href={`tel:${DISPLAY_PHONE.replace(/[^0-9]/g, '')}`}
              className="text-[#0A8F6A] hover:text-emerald-300 font-bold flex items-center gap-1 transition-colors"
            >
              <Phone className="w-3 h-3" /> {DISPLAY_PHONE}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-sm py-3 border-b border-slate-200/80 dark:border-slate-800'
            : 'bg-white dark:bg-slate-900 py-3.5 border-b border-slate-200 dark:border-slate-800'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo Branding */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-[#0A8F6A] rounded-xl flex items-center justify-center text-white font-black text-xl shadow-md group-hover:bg-[#087859] transition-all">
              G
            </div>

            <div>
              <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1A365D] dark:text-white block leading-tight">
                Guddu Medical Hall
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-widest font-semibold block">
                Gaya, Bihar • Trusted Since 1998
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600 dark:text-slate-300">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `py-2 transition-all ${
                    isActive
                      ? 'text-[#0A8F6A] dark:text-emerald-400 font-bold border-b-2 border-[#0A8F6A]'
                      : 'hover:text-[#0A8F6A] dark:hover:text-emerald-400'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Action Right CTA & Dark Mode */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Dark Mode Toggle */}
            <button
              onClick={onToggleDarkMode}
              aria-label="Toggle Dark Mode"
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
            </button>

            {/* WhatsApp Order Button */}
            <button
              onClick={() => onOpenWhatsAppOrder()}
              className="bg-[#0A8F6A] text-white px-5 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 shadow-lg shadow-green-900/10 hover:bg-[#087859] transition-all"
            >
              <ShoppingBag className="w-4 h-4" /> Order via WhatsApp
            </button>
          </div>

          {/* Mobile Menu Toggle & Dark Mode */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onToggleDarkMode}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 pt-3 pb-6 space-y-3 animate-fade-in">
            <div className="flex flex-col gap-1.5">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                      isActive
                        ? 'bg-[#0A8F6A] text-white shadow-md'
                        : 'text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800/60'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenWhatsAppOrder();
                }}
                className="w-full py-3 bg-[#0A8F6A] text-white font-bold rounded-full text-center shadow-md flex items-center justify-center gap-2 text-sm"
              >
                <ShoppingBag className="w-4 h-4" /> Order via WhatsApp
              </button>

              <a
                href={`tel:${DISPLAY_PHONE.replace(/[^0-9]/g, '')}`}
                className="w-full py-3 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-bold rounded-full text-center flex items-center justify-center gap-2 text-sm"
              >
                <Phone className="w-4 h-4 text-[#0A8F6A]" /> Call {DISPLAY_PHONE}
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
