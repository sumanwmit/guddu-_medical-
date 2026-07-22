import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import Footer from '../components/Footer';
import { FloatingButtons } from '../components/FloatingButtons';
import { WhatsAppOrderModal } from '../components/WhatsAppOrderModal';

export const MainLayout: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('guddu_theme') === 'dark';
  });

  const [orderModalOpen, setOrderModalOpen] = useState<boolean>(false);
  const [prefilledMedicine, setPrefilledMedicine] = useState<string>('');

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('guddu_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('guddu_theme', 'light');
    }
  }, [isDarkMode]);

  const handleOpenWhatsAppOrder = (medName?: string) => {
    if (medName) {
      setPrefilledMedicine(medName);
    } else {
      setPrefilledMedicine('');
    }
    setOrderModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors">
      
      {/* Navbar */}
      <Navbar
        onOpenWhatsAppOrder={handleOpenWhatsAppOrder}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
      />

      {/* Main Outlet */}
      <main className="flex-1">
        <Outlet context={{ onOpenWhatsAppOrder: handleOpenWhatsAppOrder }} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Action Buttons */}
      <FloatingButtons onOpenWhatsAppOrder={handleOpenWhatsAppOrder} />

      {/* WhatsApp Order Modal */}
      <WhatsAppOrderModal
        isOpen={orderModalOpen}
        onClose={() => setOrderModalOpen(false)}
        prefilledMedicine={prefilledMedicine}
      />

    </div>
  );
};
