import React from 'react';
import { Link } from 'react-router-dom';
import { Pill, Home, ArrowLeft } from 'lucide-react';
import { SEO } from '../components/SEO';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 px-4 py-16">
      <SEO title="Page Not Found - Guddu Medical Hall" description="The requested page could not be found." />

      <div className="text-center max-w-md space-y-6">
        <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto">
          <Pill className="w-10 h-10" />
        </div>

        <h1 className="text-4xl font-black text-slate-900 dark:text-white">404 - Page Not Found</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          The page you are looking for doesn't exist or has been moved. Return to Guddu Medical Hall home page.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold rounded-xl shadow-lg hover:bg-emerald-700 transition-all text-sm"
        >
          <Home className="w-4 h-4" /> Back to Home Page
        </Link>
      </div>
    </div>
  );
};
