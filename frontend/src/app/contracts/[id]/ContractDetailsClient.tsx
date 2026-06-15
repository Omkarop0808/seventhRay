'use client';

import { Contract, WorkflowHistory } from '@/lib/api';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, User, Calendar, FileText, CheckCircle2, History } from 'lucide-react';
import Link from 'next/link';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

interface ContractDetailsClientProps {
  contract: Contract | null;
  history: WorkflowHistory[] | null;
  error: string | null;
}

const statusColors: Record<string, string> = {
  DRAFT: 'bg-neutral-800 text-neutral-300 border-neutral-700',
  REVIEW: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
  APPROVED: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  REJECTED: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
  ACTIVE: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
};

export default function ContractDetailsClient({ contract, history, error }: ContractDetailsClientProps) {
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-500 mt-12">
        <h2 className="text-xl font-semibold">Error</h2>
        <p className="mt-2">{error}</p>
        <Link href="/" className="mt-6 px-4 py-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition">
          Return Home
        </Link>
      </div>
    );
  }

  if (!contract) return null;

  return (
    <div className="space-y-8 pb-12">
      <Link href="/" className="inline-flex items-center gap-2 text-neutral-400 hover:text-white transition-colors group">
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Dashboard
      </Link>

      {/* Contract Header & Details */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md relative overflow-hidden"
      >
        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-indigo-500/20 blur-3xl rounded-full pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 relative z-10">
          <div className="space-y-4">
            <h1 className="text-3xl font-bold tracking-tight">{contract.title}</h1>
            <p className="text-neutral-400 max-w-2xl leading-relaxed">
              {contract.description || 'No description provided.'}
            </p>
          </div>
          <span className={cn(
            "px-4 py-1.5 rounded-full text-sm font-semibold border flex items-center gap-2 w-max shadow-lg",
            statusColors[contract.status] || 'bg-neutral-800 text-neutral-300 border-neutral-700'
          )}>
            <div className="w-2 h-2 rounded-full bg-current animate-pulse" />
            {contract.status}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col gap-1">
            <span className="text-neutral-500 text-sm flex items-center gap-2">
              <User className="w-4 h-4" /> Owner
            </span>
            <span className="font-medium">{contract.ownerName}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-neutral-500 text-sm flex items-center gap-2">
              <Calendar className="w-4 h-4" /> Created
            </span>
            <span className="font-medium" suppressHydrationWarning>{new Date(contract.createdAt).toLocaleString()}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-neutral-500 text-sm flex items-center gap-2">
              <Clock className="w-4 h-4" /> Last Updated
            </span>
            <span className="font-medium" suppressHydrationWarning>{new Date(contract.updatedAt).toLocaleString()}</span>
          </div>
        </div>
      </motion.div>

      {/* Workflow History Timeline */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md"
      >
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-indigo-500/20 text-indigo-400 rounded-lg">
            <History className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-semibold">Workflow History</h2>
        </div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
          {history?.map((item, index) => (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + (index * 0.1) }}
              key={item.id} 
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              {/* Icon marker */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-neutral-950 bg-neutral-800 text-neutral-400 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-xl z-10">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              
              {/* Content Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl bg-neutral-900 border border-white/5 hover:border-white/20 transition-colors shadow-lg">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-400 font-medium">Status Change</span>
                      <span className="text-xs text-neutral-500 flex items-center gap-1" suppressHydrationWarning>
                      <Clock className="w-3 h-3" />
                      {new Date(item.changedAt).toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-3 mt-2">
                    {item.previousStatus && (
                      <>
                        <span className="px-2 py-1 text-xs rounded-md bg-neutral-800 text-neutral-400">
                          {item.previousStatus}
                        </span>
                        <span className="text-neutral-500">→</span>
                      </>
                    )}
                    <span className={cn(
                      "px-2 py-1 text-xs rounded-md font-medium",
                      statusColors[item.newStatus] || 'bg-neutral-800 text-neutral-300'
                    )}>
                      {item.newStatus}
                    </span>
                  </div>
                  
                  <div className="text-sm mt-3 pt-3 border-t border-white/5 text-neutral-300">
                    Changed by <span className="font-semibold text-white">{item.changedBy}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          
          {history?.length === 0 && (
            <div className="text-center text-neutral-500 py-8 relative z-10">
              No history recorded for this contract.
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
