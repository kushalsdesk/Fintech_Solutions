import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { HeroIllustration } from "./HeroIllustration";
import { AuroraText } from "@/components/ui/aurora-text";

export function Hero() {
  return (
    <section className="relative pt-24 pb-16 md:pt-20 md:pb-24 overflow-hidden flex flex-col items-center justify-center text-center px-6">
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
        <span className="hidden sm:inline">Now accepting new clients for FY 2026-27</span>
        <span className="sm:hidden">Preparing for FY 2026-2027</span>
        <ChevronRight className="w-3 h-3 ml-1 text-slate-400" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="relative z-10 text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter max-w-5xl mx-auto leading-[1.1] text-slate-900"
      >
        A One Stop Solution for <br className="hidden md:block" />
        <AuroraText colors={["#0d9488", "#0ea5e9", "#2563eb"]}>Individuals & Business</AuroraText>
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



      <HeroIllustration />
    </section>
  );
}
