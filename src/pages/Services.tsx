import React, { useState } from 'react';
import { ShieldCheck, Pill, Activity, Cross, Baby, HeartPulse, ShoppingCart, ArrowRight, CheckCircle2, Sparkles, Phone, MessageSquare } from 'lucide-react';
import { SEO } from '../components/SEO';
import { SERVICES_DATA, ServiceItem } from '../data/servicesData';
import { MedicineStockChecker } from '../components/MedicineStockChecker';
import { DISPLAY_PHONE } from '../utils/whatsapp';

interface ServicesProps {
  onOpenWhatsAppOrder: (prefilledMedicine?: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onOpenWhatsAppOrder }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredServices = activeCategory === 'All'
    ? SERVICES_DATA
    : SERVICES_DATA.filter(s => s.title.toLowerCase().includes(activeCategory.toLowerCase()) || s.category.toLowerCase().includes(activeCategory.toLowerCase()));

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans">
      
      {/* SEO Metadata */}
      <SEO
        title="Pharmacy Services & Product Catalog - Guddu Medical Hall Gaya"
        description="Browse genuine prescription drugs, OTC medicines, digital health devices, surgical supplies, baby care, and supplements at Guddu Medical Hall, Belhari Belajang, Gaya."
        path="/services"
      />

      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=1600"
            alt="Medical Equipment"
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950 to-slate-950" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 rounded-full text-xs font-extrabold uppercase tracking-widest">
            <Pill className="w-4 h-4" /> Full Service Pharmacy & Health Store
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Healthcare Products & Pharmacy Services
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Explore our comprehensive inventory of genuine prescription drugs, over-the-counter remedies, certified digital health devices, surgical items, and infant products.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <div className="max-w-7xl mx-auto px-4 py-16 space-y-20">
        
        {/* EXCLUSIVE FEATURE: Embedded Medicine Stock Checker */}
        <section className="space-y-4">
          <div className="p-4 bg-emerald-600 text-white rounded-2xl flex items-center justify-between shadow-lg">
            <div className="flex items-center gap-3">
              <Sparkles className="w-6 h-6 shrink-0" />
              <div>
                <h3 className="font-extrabold text-base sm:text-lg">Interactive Medicine Inventory Search</h3>
                <p className="text-xs text-emerald-100">Check live stock availability, MRP pricing, and brands before ordering.</p>
              </div>
            </div>
          </div>

          <MedicineStockChecker onOrderClick={onOpenWhatsAppOrder} />
        </section>

        {/* Services Category Cards */}
        <section className="space-y-10">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Product & Service Categories</h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Select a category to view detailed descriptions, key highlights, and popular items stocked at Belhari, Gaya.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {['All', 'Prescription', 'OTC', 'Devices', 'Surgical', 'Baby Care', 'Supplements'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeCategory === cat
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Service Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xl space-y-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold rounded-full">
                      {service.category}
                    </span>
                    <span className="text-xs text-slate-400">Belhari Gaya Store</span>
                  </div>

                  <h3 className="text-2xl font-black text-slate-900 dark:text-white">{service.title}</h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {service.fullDesc}
                  </p>

                  {/* Key Highlights */}
                  <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Key Guarantees:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {service.highlights.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Popular Stock Items */}
                  <div className="pt-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Popular In-Stock Brands:</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {service.popularItems.map((item, idx) => (
                        <span key={idx} className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-md text-xs font-semibold">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {/* CTA Action */}
                <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => onOpenWhatsAppOrder(service.title)}
                    className="flex-1 py-3 px-5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-md text-xs sm:text-sm transition-all flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" /> {service.ctaText}
                  </button>

                  <a
                    href={`tel:${DISPLAY_PHONE.replace(/[^0-9]/g, '')}`}
                    className="py-3 px-4 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold rounded-xl text-xs sm:text-sm flex items-center justify-center gap-1.5"
                  >
                    <Phone className="w-4 h-4 text-blue-600" /> Call
                  </a>
                </div>

              </div>
            ))}
          </div>

        </section>

      </div>

    </div>
  );
};
