import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Award, Heart, HeartPulse, Sparkles, Phone, ShoppingBag, ArrowRight, CheckCircle2, Clock, MapPin, Users, Building2 } from 'lucide-react';
import { SEO } from '../components/SEO';
import { DISPLAY_PHONE, BUSINESS_ADDRESS } from '../utils/whatsapp';

interface AboutProps {
  onOpenWhatsAppOrder: (prefilledMedicine?: string) => void;
}

export const About: React.FC<AboutProps> = ({ onOpenWhatsAppOrder }) => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans">
      
      {/* SEO Metadata */}
      <SEO
        title="About Guddu Medical Hall - Trusted Pharmacy in Belhari Gaya"
        description="Learn about Guddu Medical Hall's mission, story, pharmacist expertise, and commitment to providing 100% genuine medicines in Belhari Belajang, Gaya, Bihar 804403."
        path="/about"
      />

      {/* Header Hero Banner */}
      <section className="bg-slate-900 text-white py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&q=80&w=1600"
            alt="Pharmacy Racks"
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950 to-slate-950" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 rounded-full text-xs font-extrabold uppercase tracking-widest">
            <Award className="w-4 h-4" /> About Our Medical Store
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Serving Belhari, Gaya with Unwavering Medical Trust
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Guddu Medical Hall was founded to bring authentic, high quality healthcare products and reliable prescription fulfillment to every household in Belhari Belajang, Gaya.
          </p>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="max-w-7xl mx-auto px-4 py-16 space-y-20">
        
        {/* Business Story Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 rounded-lg text-xs font-bold">
              <Building2 className="w-4 h-4" /> Our Business Story
            </div>

            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              A Legacy of Quality Healthcare Distribution in Gaya, Bihar
            </h2>

            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              At <strong>Guddu Medical Hall</strong>, we understand that health is life’s most precious asset. Located strategically at Belhari Belajang in Gaya, Bihar (804403), our retail store serves as a vital healthcare lifeline for thousands of families across nearby villages and towns.
            </p>

            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              We maintain direct supply lines with India’s premier pharmaceutical companies—including Cipla, Mankind Pharma, Sun Pharma, Alkem, and Dr. Reddy's. By bypassing unauthorized intermediaries, we guarantee that every tablet, syrup, insulin vial, and health device sold at our counter is 100% genuine and stored in temperature-controlled conditions.
            </p>

            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 rounded-2xl flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-sm">Official License Guarantee</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  Fully licensed retail drug store under the Food and Drug Control Administration, Bihar.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800">
              <img
                src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&q=80&w=800"
                alt="Store Pharmacist at Guddu Medical Hall"
                className="w-full h-[450px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                <p className="text-lg font-bold">Pharmacist Consultation Area</p>
                <p className="text-xs text-slate-300">Guddu Medical Belhari Belajang, Gaya, Bihar 804403</p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission, Vision, Values Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xl space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <HeartPulse className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Our Mission</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              To provide authentic, affordable, and accessible medicines and healthcare essentials to the residents of Belhari Belajang and surrounding regions in Gaya with standard patient care guidance.
            </p>
          </div>

          <div className="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xl space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Our Vision</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              To become the most reliable, tech-enabled community medical store in Gaya, combining local accessibility with convenient WhatsApp ordering and digital stock tracking.
            </p>
          </div>

          <div className="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xl space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Core Values</h3>
            <ul className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Zero Compromise on Drug Quality
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Transparent & Fair MRP Pricing
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Compassionate Patient Communication
              </li>
            </ul>
          </div>

        </section>

        {/* Owner / Pharmacist Message */}
        <section className="bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950 text-white p-8 sm:p-12 rounded-3xl shadow-2xl space-y-6 relative overflow-hidden">
          <div className="max-w-3xl space-y-4 relative z-10">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Message from Store Management
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              "Your Health & Peace of Mind is Our Sacred Duty"
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed italic">
              "When a patient comes to Guddu Medical Hall with a doctor's prescription, they trust us with their family's health. We take this responsibility with utmost seriousness. From checking batch numbers and expiry dates to storing temperature-sensitive insulins in proper refrigeration, every detail matters."
            </p>
            <div className="pt-2">
              <div className="font-bold text-white text-base">Guddu Kumar & Team</div>
              <div className="text-xs text-emerald-400">Guddu Medical Hall, Belhari Belajang, Gaya</div>
            </div>
          </div>
        </section>

        {/* Business Timeline */}
        <section className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Business Journey</h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Milestones of continuous growth and local community trust in Gaya.</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6 relative before:absolute before:inset-0 before:left-6 sm:before:left-1/2 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
            {[
              {
                year: "Store Launch",
                title: "Inauguration in Belhari, Gaya",
                desc: "Established retail medical store with essential OTC remedies and prescription drugs."
              },
              {
                year: "Pharma Expansion",
                title: "Direct Distributorships Secured",
                desc: "Partnered directly with Cipla, Mankind, and Sun Pharma distributors to expand inventory."
              },
              {
                year: "Surgicals & Devices",
                title: "Added Health Monitors & Baby Care",
                desc: "Introduced digital BP monitors, glucometers, surgical dressings, and infant nutrition powders."
              },
              {
                year: "Digital Enablement",
                title: "WhatsApp Order & Live Stock Checker",
                desc: "Launched fast WhatsApp prescription ordering and online inventory checker for patient convenience."
              }
            ].map((item, idx) => (
              <div key={idx} className="relative flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-md w-full sm:w-[45%] space-y-1">
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">{item.year}</span>
                  <h4 className="font-bold text-slate-900 dark:text-white">{item.title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center py-12 bg-emerald-50 dark:bg-emerald-950/40 rounded-3xl border border-emerald-200 dark:border-emerald-800/60 space-y-6 p-8">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Have Questions for Our Pharmacist?
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
            Contact us directly on WhatsApp or call our store in Belhari, Gaya for any prescription or medicine stock query.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => onOpenWhatsAppOrder()}
              className="py-3 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-md text-sm flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" /> WhatsApp Order
            </button>
            <Link
              to="/contact"
              className="py-3 px-6 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold rounded-xl text-sm flex items-center justify-center gap-2"
            >
              <MapPin className="w-4 h-4" /> Contact & Location
            </Link>
          </div>
        </section>

      </div>

    </div>
  );
};
