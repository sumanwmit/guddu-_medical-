import React, { useState } from 'react';
import { X, Send, HelpCircle, PhoneCall } from 'lucide-react';
import { generateWhatsAppQuickInquiryUrl, DISPLAY_PHONE } from '../utils/whatsapp';

interface QuickInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QuickInquiryModal: React.FC<QuickInquiryModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;

    const message = `Inquiry from ${name || 'a visitor'}: ${query}`;
    const url = generateWhatsAppQuickInquiryUrl(message);
    window.open(url, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
        <div className="bg-gradient-to-r from-blue-700 to-indigo-700 p-4 text-white flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <HelpCircle className="w-5 h-5 text-blue-200" />
            <h3 className="font-bold text-lg">Quick Medical Inquiry</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-full text-white/80 hover:text-white hover:bg-white/10">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Have a question about medicine availability, price, or dosage recommendations? Send us a direct WhatsApp query.
          </p>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Your Name</label>
            <input
              type="text"
              placeholder="e.g. Amit Singh"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Your Question / Medicine Query *</label>
            <textarea
              required
              rows={3}
              placeholder="e.g. Do you have Omron BP monitor strips available today?"
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="submit"
              className="flex-1 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg shadow-md transition-all flex items-center justify-center gap-2 text-sm"
            >
              <Send className="w-4 h-4" /> Ask via WhatsApp
            </button>
            <a
              href={`tel:${DISPLAY_PHONE.replace(/[^0-9]/g, '')}`}
              className="py-2.5 px-4 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold rounded-lg text-sm flex items-center gap-1.5"
            >
              <PhoneCall className="w-4 h-4 text-blue-600" /> Call
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};
