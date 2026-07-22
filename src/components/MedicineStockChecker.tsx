import React, { useState, useMemo } from 'react';
import { Search, Pill, CheckCircle2, AlertTriangle, XCircle, ShoppingCart, RefreshCw, Filter, Sparkles } from 'lucide-react';
import medicineStockData from '../data/medicineStock.json';

export interface MedicineItem {
  id: string;
  name: string;
  brand: string;
  category: string;
  mrp: number;
  quantity: number;
  expiry: string;
  status: "Available" | "Limited Stock" | "Out of Stock";
}

interface MedicineStockCheckerProps {
  onOrderClick?: (medicineName: string) => void;
  compact?: boolean;
}

export const MedicineStockChecker: React.FC<MedicineStockCheckerProps> = ({
  onOrderClick,
  compact = false
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');

  // Categories list
  const categories = useMemo(() => {
    const set = new Set<string>();
    medicineStockData.forEach(item => set.add(item.category));
    return ['All', ...Array.from(set)];
  }, []);

  // Filtered inventory
  const filteredMedicines = useMemo(() => {
    return (medicineStockData as MedicineItem[]).filter(med => {
      const matchesSearch =
        med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        med.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        med.id.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory = selectedCategory === 'All' || med.category === selectedCategory;
      const matchesStatus = selectedStatus === 'All' || med.status === selectedStatus;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [searchTerm, selectedCategory, selectedStatus]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Available":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> Available
          </span>
        );
      case "Limited Stock":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" /> Limited Stock
          </span>
        );
      case "Out of Stock":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300 border border-rose-300 dark:border-rose-800">
            <XCircle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" /> Out of Stock
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className={`w-full bg-white dark:bg-slate-900 ${compact ? 'p-4 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-800' : 'p-6 sm:p-8 rounded-3xl shadow-xl border border-slate-200/80 dark:border-slate-800'}`}>
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 rounded-full text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Live Store Inventory
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Medicine Stock Checker
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Search genuine medicine stock available at Guddu Medical Hall, Belhari Belajang, Gaya.
          </p>
        </div>

        <button
          onClick={() => { setSearchTerm(''); setSelectedCategory('All'); setSelectedStatus('All'); }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors self-start md:self-auto px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Reset Filters
        </button>
      </div>

      {/* Search Bar & Filters */}
      <div className="space-y-4 mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search medicine name, brand, or formula (e.g. Dolo 650, Cipla, Pan 40)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 rounded-2xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm sm:text-base shadow-inner transition-all"
          />
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-4 pointer-events-none" />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-4 top-3.5 text-xs font-semibold bg-slate-200 dark:bg-slate-700 px-2 py-1 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-300"
            >
              Clear
            </button>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Category:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-500 dark:text-slate-400">Status:</span>
            {['All', 'Available', 'Limited Stock', 'Out of Stock'].map((st) => (
              <button
                key={st}
                onClick={() => setSelectedStatus(st)}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                  selectedStatus === st
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Count Bar */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-4 px-1">
        <span>Showing <strong className="text-slate-800 dark:text-slate-200">{filteredMedicines.length}</strong> medicines</span>
        <span>Store Location: <strong>Belhari Belajang, Gaya</strong></span>
      </div>

      {/* Inventory Table / Grid */}
      {filteredMedicines.length === 0 ? (
        <div className="py-12 text-center bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
          <Pill className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">No Medicine Found</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto mt-1 mb-4">
            We couldn't find "{searchTerm}". Don't worry! You can directly inquire on WhatsApp or call our pharmacist to get it ordered.
          </p>
          <button
            onClick={() => onOrderClick && onOrderClick(searchTerm || 'Medicine Inquiry')}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-xs shadow-md transition-all inline-flex items-center gap-2"
          >
            <ShoppingCart className="w-4 h-4" /> Ask Store Pharmacist on WhatsApp
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200 dark:border-slate-700">
                <th className="py-3.5 px-4">Medicine & Brand</th>
                <th className="py-3.5 px-4 hidden sm:table-cell">Category</th>
                <th className="py-3.5 px-4">MRP (₹)</th>
                <th className="py-3.5 px-4">Availability</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900">
              {filteredMedicines.map((med) => (
                <tr key={med.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-slate-900 dark:text-slate-100">{med.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2 mt-0.5">
                      <span>Brand: <strong>{med.brand}</strong></span>
                      {med.expiry !== 'N/A' && <span>• Exp: {med.expiry}</span>}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 hidden sm:table-cell">
                    <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-md text-xs">
                      {med.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-emerald-700 dark:text-emerald-400 text-base">
                    ₹{med.mrp.toFixed(2)}
                  </td>
                  <td className="py-3.5 px-4">
                    {getStatusBadge(med.status)}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => onOrderClick && onOrderClick(`${med.name} (${med.brand})`)}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold text-xs transition-all shadow-sm flex items-center gap-1.5 ml-auto"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" /> Order
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Footnote */}
      <div className="mt-4 text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between">
        <span>* Stock updated daily. Doctor prescription required for scheduled drugs.</span>
        <span>Guddu Medical Hall • Belhari Gaya</span>
      </div>

    </div>
  );
};
