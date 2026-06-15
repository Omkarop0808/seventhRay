'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, ChevronLeft, ChevronRight, FileText, Clock, User, AlertCircle, ChevronDown } from 'lucide-react';
import { Contract, PaginatedResponse } from '@/lib/api';
import Link from 'next/link';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

interface DashboardClientProps {
  initialData: PaginatedResponse<Contract> | null;
  error: string | null;
  currentPage: number;
  currentSize: number;
  currentSearch?: string;
  currentStatus?: string;
}

const statusColors: Record<string, string> = {
  DRAFT: 'bg-neutral-800 text-neutral-300 border-neutral-700',
  REVIEW: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
  APPROVED: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  REJECTED: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
  ACTIVE: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
};

export default function DashboardClient({
  initialData,
  error: initialError,
  currentPage,
  currentSize,
  currentSearch,
  currentStatus
}: DashboardClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(currentSearch || '');
  const [status, setStatus] = useState(currentStatus || '');
  const [isPending, setIsPending] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const statuses = [
    { value: '', label: 'All Statuses' },
    { value: 'DRAFT', label: 'Draft' },
    { value: 'REVIEW', label: 'Review' },
    { value: 'APPROVED', label: 'Approved' },
    { value: 'REJECTED', label: 'Rejected' },
    { value: 'ACTIVE', label: 'Active' },
  ];
  
  const selectedStatusLabel = statuses.find(s => s.value === status)?.label || 'All Statuses';

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (search !== currentSearch || status !== currentStatus) {
        handleFilterChange(search, status, 0); // Reset to page 0 on filter change
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [search, status]);

  const handleFilterChange = (newSearch: string, newStatus: string, newPage: number) => {
    setIsPending(true);
    const params = new URLSearchParams(searchParams);
    params.set('page', newPage.toString());
    params.set('size', currentSize.toString());
    
    if (newSearch) params.set('search', newSearch);
    else params.delete('search');
    
    if (newStatus) params.set('status', newStatus);
    else params.delete('status');

    router.push(`${pathname}?${params.toString()}`);
    setIsPending(false); // In a real app with useTransition, this would be smoother
  };

  if (initialError) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-500">
        <AlertCircle className="w-12 h-12 mb-4" />
        <h2 className="text-xl font-semibold">Failed to load contracts</h2>
        <p className="text-sm mt-2 opacity-80">{initialError}</p>
      </div>
    );
  }

  const data = initialData;

  return (
    <div className="space-y-6 relative">
      {/* Filters Section */}
      <div className="relative z-20 flex flex-col sm:flex-row gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
          <input
            type="text"
            placeholder="Search by title or owner..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-neutral-900/50 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-neutral-500"
          />
        </div>
        <div className="relative min-w-[200px]" ref={dropdownRef}>
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400 z-10 pointer-events-none" />
          <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="w-full bg-neutral-900/50 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-left focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all flex items-center justify-between shadow-inner shadow-white/5"
          >
            <span className="text-white font-medium">{selectedStatusLabel}</span>
            <ChevronDown className={cn("w-4 h-4 text-neutral-400 transition-transform duration-200", isDropdownOpen && "rotate-180")} />
          </button>
          
          <AnimatePresence>
            {isDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute z-50 w-full mt-2 bg-neutral-900 border border-white/10 rounded-xl shadow-2xl overflow-hidden py-1 backdrop-blur-xl"
              >
                {statuses.map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    onClick={() => {
                      setStatus(s.value);
                      setIsDropdownOpen(false);
                    }}
                    className={cn(
                      "w-full text-left px-4 py-2.5 text-sm transition-colors",
                      status === s.value 
                        ? "bg-indigo-500/20 text-indigo-400 font-medium" 
                        : "text-neutral-300 hover:bg-white/5 hover:text-white"
                    )}
                  >
                    {s.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 border-b border-white/10 text-neutral-400">
              <tr>
                <th className="px-6 py-4 font-medium">Contract Title</th>
                <th className="px-6 py-4 font-medium">Owner</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Created Date</th>
                <th className="px-6 py-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <AnimatePresence mode="popLayout">
                {data?.content.length === 0 ? (
                  <motion.tr
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <td colSpan={5} className="px-6 py-12 text-center text-neutral-500">
                      <FileText className="w-12 h-12 mx-auto mb-3 opacity-20" />
                      <p>No contracts found matching your criteria.</p>
                    </td>
                  </motion.tr>
                ) : (
                  data?.content.map((contract, index) => (
                    <motion.tr
                      key={contract.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-white/5 transition-colors group"
                    >
                      <td className="px-6 py-4">
                        <div className="font-medium text-neutral-200 group-hover:text-indigo-400 transition-colors">
                          {contract.title}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-neutral-400">
                          <User className="w-4 h-4" />
                          {contract.ownerName}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-xs font-medium border flex w-max",
                          statusColors[contract.status] || 'bg-neutral-800 text-neutral-300 border-neutral-700'
                        )}>
                          {contract.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-neutral-400 flex items-center gap-2" suppressHydrationWarning>
                        <Clock className="w-4 h-4" />
                        {new Date(contract.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Link 
                          href={`/contracts/${contract.id}`}
                          className="inline-flex items-center justify-center px-4 py-2 bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 border border-indigo-500/20 rounded-lg text-xs font-medium transition-colors"
                        >
                          View Details
                        </Link>
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {data && data.totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-white/10 bg-white/5">
            <div className="text-sm text-neutral-400">
              Showing page <span className="text-white font-medium">{currentPage + 1}</span> of{' '}
              <span className="text-white font-medium">{data.totalPages}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleFilterChange(search, status, currentPage - 1)}
                disabled={currentPage === 0}
                className="p-2 rounded-lg bg-neutral-900 border border-white/10 text-neutral-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => handleFilterChange(search, status, currentPage + 1)}
                disabled={currentPage >= data.totalPages - 1}
                className="p-2 rounded-lg bg-neutral-900 border border-white/10 text-neutral-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
