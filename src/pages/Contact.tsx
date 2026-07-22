import React, { useState } from 'react';
import { MapPin, Phone, MessageSquare, Clock, Send, CheckCircle2, ShieldCheck, Mail, Building } from 'lucide-react';
import { SEO } from '../components/SEO';
import { DISPLAY_PHONE, BUSINESS_ADDRESS, BUSINESS_NAME, generateWhatsAppQuickInquiryUrl } from '../utils/whatsapp';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) {
      alert("Please enter your name, phone number, and message.");
      return;
    }

    const text = `Inquiry via Website Contact Form:
Name: ${formData.name}
Phone: ${formData.phone}
Subject: ${formData.subject}
Message: ${formData.message}`;

    const url = generateWhatsAppQuickInquiryUrl(text);
    setSubmitted(true);
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans">
      
      {/* SEO Metadata */}
      <SEO
        title="Contact Guddu Medical Hall - Belhari, Gaya, Bihar"
        description="Contact Guddu Medical Hall in Belhari Belajang, Gaya, Bihar 804403. Phone: 9572423464. Get directions, working hours, and WhatsApp inquiry."
        path="/contact"
      />

      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=1600"
            alt="Pharmacy Contact"
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950 to-slate-950" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 rounded-full text-xs font-extrabold uppercase tracking-widest">
            <Phone className="w-4 h-4" /> Get in Touch
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Contact Guddu Medical Hall
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            We are always here to assist you with medicine inquiries, prescription pricing, stock confirmation, and health advice.
          </p>
        </div>
      </section>

      {/* Contact Content Body */}
      <div className="max-w-7xl mx-auto px-4 py-16 space-y-16">
        
        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Address */}
          <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-lg space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">Store Address</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {BUSINESS_ADDRESS}
            </p>
            <a
              href="https://maps.google.com/?q=Guddu+Medical+Belhari+Belajang+Gaya+Bihar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xs font-bold text-emerald-600 hover:underline pt-1"
            >
              Google Maps Directions →
            </a>
          </div>

          {/* Call Us */}
          <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-lg space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">Phone Support</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Direct call for urgent medicine inquiry or prescription check.
            </p>
            <a
              href={`tel:${DISPLAY_PHONE.replace(/[^0-9]/g, '')}`}
              className="inline-block text-sm font-black text-blue-600 dark:text-blue-400 hover:underline pt-1"
            >
              {DISPLAY_PHONE}
            </a>
          </div>

          {/* WhatsApp */}
          <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-lg space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">WhatsApp Order</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Send prescription photos or medicine list on WhatsApp.
            </p>
            <a
              href="https://wa.me/919572423464"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xs font-bold text-emerald-600 hover:underline pt-1"
            >
              Chat on WhatsApp →
            </a>
          </div>

          {/* Opening Hours */}
          <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-lg space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">Working Hours</h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Monday - Sunday: <strong className="text-slate-900 dark:text-white">7:00 AM - 10:00 PM</strong>
            </p>
            <p className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              24/7 Emergency Assistance
            </p>
          </div>

        </div>

        {/* Contact Form & Google Map Embed Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Form */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xl space-y-6">
            <div className="space-y-1">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">Send Us a Direct Message</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Fill in your query and click submit to launch a prefilled WhatsApp message directly to our pharmacist.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-2xl text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Message Dispatched!</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Your inquiry has been formatted and redirected to our WhatsApp desk ({DISPLAY_PHONE}).
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sanjeev Kumar"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9572423464"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                    Subject / Category
                  </label>
                  <select
                    value={formData.subject}
                    onChange={e => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Medicine Availability">Medicine Availability Query</option>
                    <option value="Prescription Price Quote">Prescription Price Quote</option>
                    <option value="Medical Devices Stock">Medical Devices / BP Monitor Stock</option>
                    <option value="General Store Inquiry">General Store Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                    Your Message / Required Medicines <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Write your medicine requirement, dosage, or question here..."
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <Send className="w-4 h-4" /> Send Inquiry via WhatsApp
                </button>

              </form>
            )}

          </div>

          {/* Map Preview & Directions */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xl space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-emerald-600" /> Interactive Store Map (Gaya)
              </h3>

              <div className="w-full h-72 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 relative">
                <iframe
                  title="Guddu Medical Hall Full Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.1!2d85.0002!3d24.7955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQ3JzfourthLjgiTiA4NcKwMDAnMDAuNyJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>

              <a
                href="https://maps.google.com/?q=Guddu+Medical+Belhari+Belajang+Gaya+Bihar"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-center text-xs flex items-center justify-center gap-2 shadow-md"
              >
                <MapPin className="w-4 h-4" /> Open in Google Maps App
              </a>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
