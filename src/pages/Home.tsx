import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, ShoppingBag, MapPin, ShieldCheck, Award, HeartHandshake, Truck, Clock, ArrowRight, CheckCircle2, ChevronRight, Sparkles, HelpCircle, Send } from 'lucide-react';
import { SEO } from '../components/SEO';
import { MedicineStockChecker } from '../components/MedicineStockChecker';
import { SERVICES_DATA } from '../data/servicesData';
import { REVIEWS_SUMMARY_DATA } from '../data/reviewsData';
import { FAQS_DATA } from '../data/faqsData';
import { DISPLAY_PHONE, BUSINESS_ADDRESS } from '../utils/whatsapp';

interface HomeProps {
  onOpenWhatsAppOrder: (prefilledMedicine?: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenWhatsAppOrder }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans transition-colors">
      
      {/* SEO Metadata */}
      <SEO
        title="Guddu Medical Hall - Trusted Pharmacy in Belhari, Gaya, Bihar"
        description="Guddu Medical Hall in Belhari Belajang, Gaya provides 100% genuine allopathic medicines, surgical supplies, healthcare devices, and baby care. Call 9572423464 or WhatsApp order."
        path="/"
        faqSchemaItems={FAQS_DATA.map(f => ({ question: f.question, answer: f.answer }))}
      />

      {/* Hero Banner Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center bg-[#1A365D] text-white overflow-hidden py-16 px-4">
        {/* Glow & Overlay */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#0A8F6A] opacity-20 blur-3xl rounded-full -mr-20 -mt-20"></div>
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=1920"
            alt="Guddu Medical Hall Store Pharmacy"
            className="w-full h-full object-cover object-center opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A365D] via-[#1A365D]/95 to-[#1A365D]/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Badge */}
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#0A8F6A] text-white text-xs font-bold rounded-full uppercase tracking-wider shadow-sm">
              <ShieldCheck className="w-4 h-4" /> Verified Pharmacy
            </span>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-white">
              Your Trusted Partner for <br/><span className="text-[#0A8F6A]">Genuine Medicines</span>
            </h1>

            {/* Description */}
            <p className="text-slate-300 text-base sm:text-lg max-w-lg leading-relaxed mx-auto lg:mx-0">
              Guddu Medical Hall provides high-quality healthcare products, surgical supplies, and baby care essentials with professional care and authenticity in Belhari Belajang, Gaya.
            </p>

            {/* Emergency & Working Hours Info Cards */}
            <div className="pt-2 flex flex-wrap justify-center lg:justify-start gap-4">
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/10">
                <div className="text-2xl">📞</div>
                <div className="text-left">
                  <p className="text-[10px] uppercase text-slate-400 font-semibold">Emergency Call</p>
                  <p className="font-bold text-white text-sm">{DISPLAY_PHONE}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/10">
                <div className="text-2xl">🕒</div>
                <div className="text-left">
                  <p className="text-[10px] uppercase text-slate-400 font-semibold">Working Hours</p>
                  <p className="font-bold text-white text-sm">07:00 AM - 10:00 PM</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <button
                onClick={() => onOpenWhatsAppOrder()}
                className="w-full sm:w-auto bg-[#0A8F6A] hover:bg-[#087859] text-white px-7 py-3.5 rounded-full text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-green-900/20 transition-all"
              >
                <ShoppingBag className="w-4 h-4" /> Order via WhatsApp
              </button>

              <a
                href={`tel:${DISPLAY_PHONE.replace(/[^0-9]/g, '')}`}
                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white px-6 py-3.5 rounded-full text-sm font-bold flex items-center justify-center gap-2 border border-white/20 transition-all"
              >
                <Phone className="w-4 h-4" /> Call Store Directly
              </a>
            </div>

          </div>

          {/* Hero Right Interactive Card */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-8 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl space-y-6">
              
              <div className="flex items-center gap-3">
                <div className="p-3 bg-[#0A8F6A]/20 text-[#0A8F6A] rounded-2xl">
                  <Truck className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Belhari Local Medicine Delivery</h3>
                  <p className="text-xs text-slate-300">Fast home delivery & store pickup in Belajang, Gaya</p>
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-200">
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-[#0A8F6A] shrink-0" />
                  <span>Send Doctor Prescription Photo on WhatsApp</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-[#0A8F6A] shrink-0" />
                  <span>Instant Availability & Price Confirmation</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-[#0A8F6A] shrink-0" />
                  <span>Fresh Stock from Cipla, Sun Pharma, Mankind</span>
                </div>
              </div>

              <button
                onClick={() => onOpenWhatsAppOrder()}
                className="w-full py-3.5 bg-[#0A8F6A] hover:bg-[#087859] text-white font-bold rounded-xl shadow-lg transition-all text-sm flex items-center justify-center gap-2"
              >
                Send Prescription Now <ChevronRight className="w-4 h-4" />
              </button>

            </div>
          </div>

        </div>
      </section>

      {/* Short About Preview Section */}
      <section className="py-16 sm:py-24 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800">
              <img
                src="https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&q=80&w=1000"
                alt="Inside Guddu Medical Hall"
                className="w-full h-[400px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-emerald-600 text-white p-6 rounded-2xl shadow-2xl hidden sm:block max-w-xs border border-emerald-400/30">
              <p className="text-2xl font-black">Community Trust</p>
              <p className="text-xs text-emerald-100 mt-1">Serving Belhari Belajang, Gaya with authentic health products and patient care.</p>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 rounded-full text-xs font-bold">
              <Award className="w-4 h-4" /> About Guddu Medical Hall
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Your Premier Destination for Authentic Medicines in Belhari, Gaya
            </h2>

            <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
              Established with a deep commitment to healthcare excellence, <strong>Guddu Medical Hall</strong> is a cornerstone retail pharmacy in Belhari Belajang, Gaya, Bihar. We bridge the gap between quality pharmaceutical manufacturers and our local community.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm pt-2">
              <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" /> 100% Genuine
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Direct pharma distribution sourcing only.</p>
              </div>

              <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <HeartHandshake className="w-4 h-4 text-emerald-600" /> Patient Care
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Clear dosage guidance by qualified staff.</p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold rounded-xl shadow-md hover:bg-slate-800 dark:hover:bg-white transition-all text-sm"
              >
                Read Full Business Story <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>

        </div>
      </section>

      {/* Featured Services Preview (Maximum 6) */}
      <section className="py-16 bg-slate-100/70 dark:bg-slate-900/50 px-4 border-y border-slate-200/60 dark:border-slate-800">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              Healthcare Category Solutions
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Our Core Pharmacy Offerings
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Complete range of pharmaceutical drugs, health monitors, surgical dressings, and baby care essentials.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.slice(0, 6).map((service) => (
              <div
                key={service.id}
                className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-xl group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <Sparkles className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {service.shortDesc}
                  </p>

                  <div className="space-y-1.5 pt-2">
                    {service.highlights.slice(0, 2).map((h, i) => (
                      <div key={i} className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 dark:border-slate-800 mt-6 flex items-center justify-between">
                  <button
                    onClick={() => onOpenWhatsAppOrder(service.title)}
                    className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    Order Category
                  </button>
                  <Link
                    to="/services"
                    className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-emerald-600 hover:text-white transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <Link
              to="/services"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-lg transition-all text-sm"
            >
              View All Services & Inventory <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 sm:py-24 px-4 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            Uncompromising Standards
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Why Belhari Chooses Guddu Medical Hall
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            We prioritize patient safety, genuine medicines, and responsive customer service above all else.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: "100% Authentic Brands",
              desc: "Direct procurement from Cipla, Sun Pharma, Mankind, and Alkem guarantees 100% genuine formulation."
            },
            {
              icon: Clock,
              title: "Daily Store Hours",
              desc: "Open every day from 7:00 AM to 10:00 PM with emergency WhatsApp assistance."
            },
            {
              icon: Truck,
              title: "Belhari Local WhatsApp Order",
              desc: "Send your prescription on WhatsApp (9572423464) for quick preparation before pickup."
            },
            {
              icon: Award,
              title: "Affordable MRP Pricing",
              desc: "Fair pricing on all essential, chronic, and surgical care items with local discounts."
            }
          ].map((item, idx) => (
            <div key={idx} className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-md space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{item.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Medicine Stock Checker Preview */}
      <section className="py-16 bg-slate-900 text-white px-4">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Live Store Inventory Search
            </span>
            <h2 className="text-3xl font-extrabold text-white">Check Medicine Availability</h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Instantly search our current inventory stock for Dolo 650, Pan 40, Omron BP monitors, baby food, and more.
            </p>
          </div>

          <MedicineStockChecker onOrderClick={onOpenWhatsAppOrder} compact={true} />
        </div>
      </section>

      {/* Customer Reviews Preview Section */}
      <section className="py-16 sm:py-24 px-4 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            Community Feedback
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Loved by Patients Across Gaya & Belhari
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Summary of authentic community satisfaction regarding medicine availability and prompt service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REVIEWS_SUMMARY_DATA.feedbackSummaries.map((item, idx) => (
            <div key={idx} className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-md space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold rounded-full">
                  {item.tag}
                </span>
                <span className="text-xs text-slate-400">{item.date}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{item.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                "{item.description}"
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Preview Accordion */}
      <section className="py-16 bg-slate-100/80 dark:bg-slate-900/60 px-4 border-t border-slate-200/80 dark:border-slate-800">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              Got Questions?
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-3">
            {FAQS_DATA.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                  className="w-full p-4 text-left font-bold text-sm sm:text-base text-slate-900 dark:text-white flex items-center justify-between gap-4"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    {faq.question}
                  </span>
                  <span className="text-emerald-600 font-extrabold text-lg">
                    {openFaqIndex === idx ? '−' : '+'}
                  </span>
                </button>

                {openFaqIndex === idx && (
                  <div className="px-4 pb-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
            Need Medicines Urgently in Belhari, Gaya?
          </h2>
          <p className="text-base sm:text-lg text-emerald-100 max-w-2xl mx-auto">
            Order directly on WhatsApp at 9572423464 or call our store pharmacist for immediate stock confirmation and prescription preparation.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => onOpenWhatsAppOrder()}
              className="py-4 px-8 bg-white text-emerald-900 font-extrabold rounded-2xl shadow-xl hover:bg-emerald-50 transition-all flex items-center justify-center gap-2 text-base"
            >
              <ShoppingBag className="w-5 h-5 text-emerald-600" /> Order on WhatsApp
            </button>
            <a
              href={`tel:${DISPLAY_PHONE.replace(/[^0-9]/g, '')}`}
              className="py-4 px-8 bg-emerald-900/60 hover:bg-emerald-950 text-white font-extrabold rounded-2xl border border-emerald-400/40 backdrop-blur-md transition-all flex items-center justify-center gap-2 text-base"
            >
              <Phone className="w-5 h-5" /> Call Store Now
            </a>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-12 bg-slate-900 text-slate-300 px-4 border-t border-slate-800">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h3 className="text-xl font-bold text-white">Stay Updated on Health & Medicine Offers</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Subscribe to receive occasional updates on seasonal medicine stock, baby care discounts, and health tips.
          </p>

          {subscribed ? (
            <div className="p-3 bg-emerald-950 border border-emerald-700 text-emerald-300 rounded-xl text-xs inline-block">
              ✓ Thank you for subscribing to Guddu Medical Hall updates!
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row max-w-md mx-auto gap-2">
              <input
                type="email"
                required
                placeholder="Enter your email address..."
                value={newsletterEmail}
                onChange={e => setNewsletterEmail(e.target.value)}
                className="flex-1 px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                type="submit"
                className="py-2.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-sm transition-all"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

    </div>
  );
};
