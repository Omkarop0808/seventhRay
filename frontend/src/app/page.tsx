"use client";

import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ShieldCheck, Zap, Layers, RefreshCw } from 'lucide-react';
import { useRef } from 'react';

export default function LandingPage() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div ref={containerRef} className="min-h-screen bg-neutral-950 text-white font-sans overflow-x-hidden selection:bg-indigo-500/30">
      
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600/10 blur-[150px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-fuchsia-600/10 blur-[150px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.05] bg-neutral-950/40 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            </div>
            <span className="font-bold text-xl tracking-tight">SeventhRay</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/auth/login" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">
              Sign In
            </Link>
            <Link href="/auth/signup" className="text-sm font-medium bg-white text-black px-5 py-2.5 rounded-full hover:scale-105 hover:shadow-xl hover:shadow-white/10 transition-all active:scale-95">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 pt-32 sm:pt-48">
        {/* Hero Section */}
        <motion.main 
          style={{ y: heroY, opacity }}
          className="px-6 max-w-7xl mx-auto flex flex-col items-center text-center pb-20"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm"
          >
            <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse shadow-[0_0_10px_#6366f1]" />
            <span className="text-xs font-semibold text-neutral-300 tracking-wider uppercase">Contracts OS v2.0 is Live</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight mb-8 leading-[1.1]"
          >
            Contracts that <br />
            <span className="bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
              work at lightspeed.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="text-lg sm:text-2xl text-neutral-400 max-w-3xl mb-12 leading-relaxed"
          >
            A completely reimagined platform for managing legal documents. Unbelievably fast, inherently secure, and designed for modern teams.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <Link href="/auth/signup" className="w-full sm:w-auto px-8 py-4 bg-white text-black font-semibold rounded-full hover:scale-105 transition-transform active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.15)] flex items-center justify-center gap-2">
              Start Building Free
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </Link>
            <Link href="/auth/login" className="w-full sm:w-auto px-8 py-4 bg-neutral-900 border border-white/10 text-white font-semibold rounded-full hover:bg-neutral-800 transition-colors">
              Book a Demo
            </Link>
          </motion.div>
        </motion.main>

        {/* Dashboard Mockup 3D */}
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-6xl mx-auto px-6 relative z-20 mb-32"
        >
          <div className="w-full aspect-[16/10] rounded-2xl sm:rounded-[2rem] border border-white/10 bg-neutral-900/40 p-2 sm:p-4 backdrop-blur-2xl shadow-2xl shadow-indigo-500/10 transform perspective-1000 rotateX-2">
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent z-10 rounded-2xl sm:rounded-[2rem]" />
            <div className="w-full h-full rounded-xl sm:rounded-3xl bg-neutral-950 border border-white/5 overflow-hidden relative shadow-inner">
              {/* Mock Dashboard UI */}
              <div className="absolute inset-0 p-4 sm:p-8 flex flex-col">
                <div className="w-full pb-4 sm:pb-6 border-b border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                      <Layers className="w-4 h-4 text-indigo-400" />
                    </div>
                    <span className="font-semibold text-white">Recent Contracts</span>
                  </div>
                  <div className="flex gap-2">
                    <div className="hidden sm:flex px-3 py-1.5 rounded-lg bg-white/5 text-xs text-neutral-400 items-center">
                      <Zap className="w-3 h-3 mr-1.5" /> 12 Active
                    </div>
                    <div className="px-3 py-1.5 rounded-lg bg-indigo-500 text-xs font-semibold text-white flex items-center shadow-lg shadow-indigo-500/20">
                      + New
                    </div>
                  </div>
                </div>
                <div className="flex-1 mt-6 flex flex-col gap-4">
                  {[
                    { title: "Vendor Agreement - TechCorp", owner: "Alice Smith", status: "APPROVED", iconBg: "bg-emerald-500/20", iconText: "text-emerald-400", badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20", time: "2h ago" },
                    { title: "Office Lease - SF Branch", owner: "Bob Jones", status: "REVIEW", iconBg: "bg-yellow-500/20", iconText: "text-yellow-400", badge: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20", time: "5h ago" },
                    { title: "NDA - Stealth Startup", owner: "Diana Prince", status: "DRAFT", iconBg: "bg-neutral-500/20", iconText: "text-neutral-400", badge: "bg-neutral-500/10 text-neutral-400 border-neutral-500/20", time: "1d ago" },
                    { title: "Service Level Agreement", owner: "Eve Adams", status: "ACTIVE", iconBg: "bg-blue-500/20", iconText: "text-blue-400", badge: "bg-blue-500/10 text-blue-400 border-blue-500/20", time: "2d ago" },
                  ].map((contract, i) => (
                    <div key={i} className="w-full h-16 sm:h-20 bg-white/[0.02] hover:bg-white/[0.04] transition-colors border border-white/5 rounded-xl flex items-center px-4 sm:px-6">
                       <div className={`w-8 sm:w-10 h-8 sm:w-10 rounded-full flex items-center justify-center shrink-0 ${contract.iconBg} ${contract.iconText}`}>
                         <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                       </div>
                       <div className="ml-4 flex-1">
                         <div className="text-sm sm:text-base font-semibold text-white mb-0.5">{contract.title}</div>
                         <div className="text-xs sm:text-sm text-neutral-400 flex items-center gap-2">
                           <span>{contract.owner}</span>
                           <span className="w-1 h-1 rounded-full bg-neutral-600" />
                           <span>{contract.time}</span>
                         </div>
                       </div>
                       <div className="hidden sm:flex items-center gap-4">
                         <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${contract.badge}`}>
                           {contract.status}
                         </span>
                         <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-neutral-400">
                           <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                         </div>
                       </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Features Section */}
        <div className="max-w-7xl mx-auto px-6 py-24 border-t border-white/5">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold mb-4">Everything you need.</h2>
            <p className="text-neutral-400 text-lg">Designed for scale, engineered for speed.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Zap, title: "Lightning Fast", desc: "Built on Next.js 15 and Spring Boot for sub-millisecond response times." },
              { icon: ShieldCheck, title: "Bank-Grade Security", desc: "JWT stateless authentication ensures your contracts remain completely private." },
              { icon: Layers, title: "Advanced Workflows", desc: "Track every state change with immutable timeline histories." },
              { icon: RefreshCw, title: "Real-time Sync", desc: "Changes reflect instantly across all your connected devices." },
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white/[0.02] border border-white/5 p-8 rounded-3xl hover:bg-white/[0.04] transition-colors"
              >
                <div className="w-12 h-12 bg-indigo-500/10 text-indigo-400 rounded-2xl flex items-center justify-center mb-6">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-neutral-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="max-w-5xl mx-auto px-6 py-32">
          <div className="relative rounded-[3rem] overflow-hidden bg-gradient-to-br from-indigo-500/10 to-fuchsia-500/10 border border-white/10 p-12 sm:p-20 text-center">
            <div className="absolute inset-0 bg-neutral-950/50 backdrop-blur-3xl -z-10" />
            <h2 className="text-4xl sm:text-6xl font-bold mb-6">Ready to upgrade?</h2>
            <p className="text-xl text-neutral-400 mb-10 max-w-2xl mx-auto">
              Join thousands of modern teams managing their legal documents with SeventhRay.
            </p>
            <Link href="/auth/signup" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-semibold rounded-full hover:scale-105 transition-transform active:scale-95 shadow-xl">
              Create your account
            </Link>
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-white/5 py-12 text-center text-neutral-500 text-sm">
          <p>© 2026 SeventhRay Inc. All rights reserved.</p>
        </footer>
      </div>

      <style jsx global>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          animation: gradient 6s ease infinite;
        }
        .rotateX-2 {
          transform: perspective(1000px) rotateX(2deg);
        }
      `}</style>
    </div>
  );
}
