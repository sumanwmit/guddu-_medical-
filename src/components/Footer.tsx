import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageSquare, Clock, ShieldCheck, Cross, ExternalLink, Heart, AlertCircle, X } from 'lucide-react';
import { DISPLAY_PHONE, BUSINESS_NAME, BUSINESS_ADDRESS } from '../utils/whatsapp';

export default function Footer() {
  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | 'disclaimer' | null>(null);

  // Global tracking script requirement from prompt
  useEffect(() => {
    const TRACKING_ENDPOINT = 'https://tools.cprajapati.com/tracker/track.php';
    const urlParams = new URLSearchParams(window.location.search);
    let cid = urlParams.get('cid') || localStorage.getItem('wmit_active_cid');
    if (urlParams.get('cid')) {
      localStorage.setItem('wmit_active_cid', urlParams.get('cid') || '');
    }
    if (!cid) return;
    let visitorId = localStorage.getItem('wmit_visitor_id') || 'wmit_' + Math.random().toString(36).substring(2, 15);
    localStorage.setItem('wmit_visitor_id', visitorId);
    let sessionId = sessionStorage.getItem('wmit_session_id') || 'wmit_' + Math.random().toString(36).substring(2, 15);
    sessionStorage.setItem('wmit_session_id', sessionId);
    const getPageName = () => {
      const path = window.location.pathname;
      const segment = path.replace(/\/$/, "").split("/").pop();
      return segment ? segment.split('?')[0] : 'Home';
    };
    const sendInitPayload = () => {
      const payload = {
        cid: cid,
        visitor_id: visitorId,
        session_id: sessionId,
        page_name: getPageName(),
        referrer: document.referrer || '',
        device: window.innerWidth < 768 ? 'Mobile' : 'Desktop',
        browser: navigator.userAgent,
        action: 'init'
      };
      fetch(TRACKING_ENDPOINT, {
        method: 'POST',
        mode: 'cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(() => {});
    };
    const sendExitPayload = () => {
      const payload = {
        cid: cid,
        session_id: sessionId,
        page_name: getPageName(),
        action: 'page_change'
      };
      if (navigator.sendBeacon) {
        const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
        navigator.sendBeacon(TRACKING_ENDPOINT, blob);
      } else {
        fetch(TRACKING_ENDPOINT, {
          method: 'POST',
          mode: 'cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          keepalive: true
        }).catch(() => {});
      }
    };
    sendInitPayload();

    const handleLocationChange = () => {
      sendExitPayload();
      setTimeout(sendInitPayload, 100);
    };
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('pagehide', sendExitPayload);
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        sendExitPayload();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('pagehide', sendExitPayload);
      window.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <footer className="bg-[#1A365D] text-slate-300 border-t border-slate-700/80 pt-16 pb-12 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Column 1: Business Overview */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0A8F6A] flex items-center justify-center text-white font-bold text-xl shadow-md">
                G
              </div>
              <div>
                <span className="text-xl font-extrabold text-white tracking-tight block">
                  Guddu Medical Hall
                </span>
                <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold block">
                  Gaya, Bihar • Since 1998
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Your trusted licensed retail pharmacy in Belhari Belajang, Gaya, Bihar. Dedicated to dispensing 100% genuine allopathic medicines, healthcare devices, surgical supplies, and baby care essentials.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-[#0A8F6A]">
              <ShieldCheck className="w-4 h-4 text-[#0A8F6A]" /> Authorized Retail Pharmacy License
            </div>
          </div>

          {/* Column 2: Quick Navigation Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-700 pb-2">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link to="/" className="hover:text-[#0A8F6A] transition-colors flex items-center gap-1.5">
                  • Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#0A8F6A] transition-colors flex items-center gap-1.5">
                  • About Guddu Medical Hall
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#0A8F6A] transition-colors flex items-center gap-1.5">
                  • Medicines & Health Services
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#0A8F6A] transition-colors flex items-center gap-1.5">
                  • Store Photos & Racks
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#0A8F6A] transition-colors flex items-center gap-1.5">
                  • Contact & Store Location
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Working Hours */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-700 pb-2">
              Store Information
            </h4>
            
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0A8F6A] shrink-0 mt-0.5" />
                <span>{BUSINESS_ADDRESS}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#0A8F6A] shrink-0" />
                <a href={`tel:${DISPLAY_PHONE.replace(/[^0-9]/g, '')}`} className="hover:text-white font-semibold">
                  {DISPLAY_PHONE}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-[#0A8F6A] shrink-0" />
                <a
                  href={`https://wa.me/919572423464`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0A8F6A] font-semibold text-emerald-300"
                >
                  WhatsApp Order Available
                </a>
              </div>

              <div className="flex items-start gap-2.5 pt-1">
                <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">Opening Hours:</div>
                  <div className="text-slate-300 text-xs">Mon - Sun: 07:00 AM - 10:00 PM</div>
                  <div className="text-[#0A8F6A] text-[11px] font-semibold mt-0.5">24/7 Emergency Support</div>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Google Map Location Preview */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-700 pb-2">
              Store Directions (Gaya)
            </h4>
            <div className="w-full h-36 rounded-2xl overflow-hidden border border-slate-700 bg-slate-800 relative group">
              <iframe
                title="Guddu Medical Hall Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.1!2d85.0002!3d24.7955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQ3JzfourthLjgiTiA4NcKwMDAnMDAuNyJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
                className="w-full h-full border-0 grayscale contrast-125 opacity-80 group-hover:opacity-100 group-hover:grayscale-0 transition-all"
                loading="lazy"
              />
              <a
                href="https://maps.google.com/?q=Guddu+Medical+Belhari+Belajang+Gaya+Bihar"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 flex items-center justify-center bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity text-white font-bold text-xs gap-1.5"
              >
                Open Google Maps <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <a
              href="https://maps.google.com/?q=Guddu+Medical+Belhari+Belajang+Gaya+Bihar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#0A8F6A] hover:underline font-semibold"
            >
              Get Directions on Mobile <ExternalLink className="w-3 h-3" />
            </a>
          </div>

        </div>

        {/* Legal Policy Links & Disclaimer */}
        <div className="border-t border-slate-700/80 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-300">
          <div className="flex items-center gap-4 uppercase font-bold tracking-tight">
            <button onClick={() => setActiveModal('privacy')} className="hover:text-[#0A8F6A] transition-colors">
              Privacy Policy
            </button>
            <span>•</span>
            <button onClick={() => setActiveModal('terms')} className="hover:text-[#0A8F6A] transition-colors">
              Terms of Service
            </button>
            <span>•</span>
            <button onClick={() => setActiveModal('disclaimer')} className="hover:text-[#0A8F6A] transition-colors text-[#0A8F6A]">
              Order Helpline: 9572423464
            </button>
          </div>

          <p className="text-[11px] text-slate-400 max-w-md text-center md:text-right">
            Disclaimer: Guddu Medical Hall dispenses prescription drugs strictly upon validation of a valid registered medical practitioner prescription.
          </p>
        </div>

        {/* Bottom Bar Footer */}
        <div className="border-t border-slate-700/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Guddu Medical Hall. All rights reserved. <a href="#" className="wmit-popup-trigger hover:text-white underline transition-colors" target="_blank" rel="noopener noreferrer">Developed by WMIT</a></p>

          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 bg-[#0A8F6A] text-white rounded-md text-[10px] font-bold">VERIFIED PHARMACY</span>
          </div>
        </div>

      </div>

      {/* Legal Modal Dialogs */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 text-slate-200 relative shadow-2xl">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {activeModal === 'privacy' && (
              <div className="space-y-3 text-xs">
                <h3 className="text-lg font-bold text-white mb-2">Privacy Policy</h3>
                <p>Guddu Medical Hall values customer privacy. Personal contact details and prescription information provided via WhatsApp or online forms are strictly used for preparing and delivering medicine orders in Belhari, Gaya.</p>
                <p>We do not share your medical records or personal information with third parties.</p>
              </div>
            )}

            {activeModal === 'terms' && (
              <div className="space-y-3 text-xs">
                <h3 className="text-lg font-bold text-white mb-2">Terms & Conditions</h3>
                <p>1. Prescription medicines require a valid doctor prescription.</p>
                <p>2. Prices listed on the website are MRP or discounted retail prices applicable at Guddu Medical Hall, Gaya.</p>
                <p>3. WhatsApp orders are subject to stock availability and address confirmation.</p>
              </div>
            )}

            {activeModal === 'disclaimer' && (
              <div className="space-y-3 text-xs">
                <h3 className="text-lg font-bold text-white mb-2">Medical Disclaimer</h3>
                <p>Information provided on this website is for general informational and inventory availability purposes only. It does not substitute professional medical advice, diagnosis, or treatment.</p>
                <p>Always consult your physician or qualified healthcare provider regarding any medical condition.</p>
              </div>
            )}
            
            <div className="pt-4 text-right">
              <button
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </footer>
  );
}
