import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { HeroIllustration } from "./HeroIllustration";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden flex flex-col items-center justify-center text-center px-6">
      {/* Full Section Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-50"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1000px] bg-[radial-gradient(circle_at_top,rgba(45,212,191,0.15)_0%,rgba(59,130,246,0.05)_40%,transparent_70%)]"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-medium text-slate-600 mb-8"
      >
        <span className="flex h-2 w-2 rounded-full bg-teal-500 animate-pulse"></span>
        <span>Now accepting new clients for FY 2026-27</span>
        <ChevronRight className="w-3 h-3 ml-1 text-slate-400" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="relative z-10 text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter max-w-5xl mx-auto leading-[1.1] text-slate-900"
      >
        A One Stop Solution for <br className="hidden md:block" />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-blue-600">
          Individuals & Business
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative z-10 mt-8 text-lg md:text-xl text-slate-500 max-w-2xl mx-auto font-light leading-relaxed"
      >
        Taxation, compliance, accounting, and digital services—all under one
        roof. Focus on growing your business while we handle the complexities.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="relative z-10 mt-10 flex flex-col sm:flex-row items-center gap-4"
      >
        <button className="bg-slate-900 text-white px-8 py-4 rounded-full font-medium flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 hover:shadow-xl hover:-translate-y-0.5 w-full sm:w-auto justify-center">
          Explore Services <ArrowRight className="w-4 h-4" />
        </button>
        <button className="bg-white border border-slate-200 text-slate-700 px-8 py-4 rounded-full font-medium hover:bg-slate-50 transition-all shadow-sm w-full sm:w-auto justify-center">
          Book Consultation
        </button>
      </motion.div>

      {/* Advanced SVG Illustration */}
      <HeroIllustration />
    </section>
  );
}
