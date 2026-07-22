import React, { Suspense, lazy, useState } from 'react';
import { BrowserRouter, Routes, Route, useOutletContext } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { Cross } from 'lucide-react';

// Lazy loading pages as explicitly required in prompt
const Home = lazy(() => import('./pages/Home').then(m => ({ default: m.Home })));
const About = lazy(() => import('./pages/About').then(m => ({ default: m.About })));
const Services = lazy(() => import('./pages/Services').then(m => ({ default: m.Services })));
const Gallery = lazy(() => import('./pages/Gallery').then(m => ({ default: m.Gallery })));
const Contact = lazy(() => import('./pages/Contact').then(m => ({ default: m.Contact })));
const NotFound = lazy(() => import('./pages/NotFound').then(m => ({ default: m.NotFound })));

// Loading Spinner Fallback
const PageLoader = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 bg-slate-50 dark:bg-slate-950 text-emerald-600">
    <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center animate-bounce mb-3 shadow-md">
      <Cross className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
    </div>
    <span className="text-xs font-bold text-slate-600 dark:text-slate-300 tracking-wider uppercase">Loading Guddu Medical Hall...</span>
  </div>
);

interface LayoutContextType {
  onOpenWhatsAppOrder: (prefilledMedicine?: string) => void;
}

// Wrapper components to pass outlet context to lazy pages
const HomeWrapper = () => {
  const { onOpenWhatsAppOrder } = useOutletContext<LayoutContextType>();
  return <Home onOpenWhatsAppOrder={onOpenWhatsAppOrder} />;
};

const AboutWrapper = () => {
  const { onOpenWhatsAppOrder } = useOutletContext<LayoutContextType>();
  return <About onOpenWhatsAppOrder={onOpenWhatsAppOrder} />;
};

const ServicesWrapper = () => {
  const { onOpenWhatsAppOrder } = useOutletContext<LayoutContextType>();
  return <Services onOpenWhatsAppOrder={onOpenWhatsAppOrder} />;
};

const GalleryWrapper = () => {
  const { onOpenWhatsAppOrder } = useOutletContext<LayoutContextType>();
  return <Gallery onOpenWhatsAppOrder={onOpenWhatsAppOrder} />;
};

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<HomeWrapper />} />
            <Route path="about" element={<AboutWrapper />} />
            <Route path="services" element={<ServicesWrapper />} />
            <Route path="gallery" element={<GalleryWrapper />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
