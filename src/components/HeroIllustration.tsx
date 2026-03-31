import { useRef, useLayoutEffect, useState, memo } from "react";
import { motion, useReducedMotion, useInView, type Variants } from "framer-motion";
import { Calculator, CheckCircle2 } from "lucide-react";
import { AnimatedBeam } from "@/components/ui/animated-beam";

const Shimmer = memo(function Shimmer() {
  return (
    <motion.div
      className="absolute inset-0 z-10 bg-linear-to-r from-transparent via-white/60 dark:via-slate-800/60 to-transparent"
      initial={{ x: "-100%" }}
      animate={{ x: "200%" }}
      transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
      style={{ willChange: "transform" }}
    />
  );
});

const SvgDefs = memo(function SvgDefs() {
  return (
    <svg className="absolute w-0 h-0" aria-hidden="true">
      <defs>
        <linearGradient id="tealBlue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0d9488" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
        <linearGradient id="greenGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
});

const BEAM_COMMON = {
  pathColor: "#e2e8f0",
  pathOpacity: 0.5,
  duration: 8,
} as const;

const nodeVariants: Variants = {
  hidden: { opacity: 0, y: 12, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1 },
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < breakpoint : false
  );
  useLayoutEffect(() => {
    let raf: number;
    const handler = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setIsMobile(window.innerWidth < breakpoint));
    };
    window.addEventListener("resize", handler, { passive: true });
    return () => {
      window.removeEventListener("resize", handler);
      cancelAnimationFrame(raf);
    };
  }, [breakpoint]);
  return isMobile;
}

export function HeroIllustration() {
  const containerRef = useRef<HTMLDivElement>(null);
  const node1Ref = useRef<HTMLDivElement>(null);
  const node2Ref = useRef<HTMLDivElement>(null);
  const node3Ref = useRef<HTMLDivElement>(null);
  const node4Ref = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);

  const isMobile = useIsMobile();

  // These fire only after each node's entrance animation completes
  const [earningReady, setEarningReady] = useState(false);
  const [revenueReady, setRevenueReady] = useState(false);
  const [beamsReady, setBeamsReady] = useState(false);

  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-5xl mx-auto mt-8 md:mt-12 flex flex-col md:block items-center gap-12 md:gap-0 md:h-[500px] z-10"
    >
      <SvgDefs />

      {beamsReady && (
        isMobile ? (
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={node4Ref}
            toRef={node3Ref}
            isStraight
            {...BEAM_COMMON}
            duration={15}
            gradientStartColor="#0d9488"
            gradientStopColor="#10b981"
          />
        ) : (
          <>
            <AnimatedBeam containerRef={containerRef} fromRef={node4Ref} toRef={hubRef} curvature={0}   {...BEAM_COMMON} gradientStartColor="#0d9488" gradientStopColor="#2563eb" />
            <AnimatedBeam containerRef={containerRef} fromRef={node1Ref} toRef={hubRef} curvature={-40} {...BEAM_COMMON} gradientStartColor="#0d9488" gradientStopColor="#2563eb" />
            <AnimatedBeam containerRef={containerRef} fromRef={node2Ref} toRef={hubRef} curvature={40}  {...BEAM_COMMON} gradientStartColor="#0d9488" gradientStopColor="#2563eb" />
            <AnimatedBeam containerRef={containerRef} fromRef={hubRef} toRef={node3Ref} curvature={0}   {...BEAM_COMMON} gradientStartColor="#2563eb" gradientStopColor="#10b981" />
          </>
        )
      )}

      {/* Node 4 — Earning */}
      <motion.div
        ref={node4Ref}
        variants={nodeVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: shouldReduceMotion ? 0 : 0.1, ease: EASE }}
        onAnimationComplete={() => setEarningReady(true)}
        className="relative md:absolute md:top-1/2 md:-translate-y-1/2 md:left-[0%] lg:left-[2%] w-[130px] h-[130px] md:w-[120px] md:h-[120px] bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-full flex flex-col items-center justify-center shadow-xl shadow-slate-200/50 dark:shadow-none z-10 transform-gpu"
      >
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="46" fill="none" stroke="#f1f5f9" strokeWidth="6" />
          <motion.circle
            cx="50" cy="50" r="46"
            fill="none"
            stroke="url(#tealBlue)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="289"
            strokeDashoffset="289"
            animate={earningReady ? { strokeDashoffset: 40 } : { strokeDashoffset: 289 }}
            transition={{ duration: shouldReduceMotion ? 0 : 1.5, ease: "easeOut" }}
            style={{ willChange: "stroke-dashoffset" }}
          />
        </svg>
        <span className="text-xl md:text-3xl font-work font-medium text-slate-800 dark:text-slate-100 relative z-10">₹</span>
        <span className="text-[9px] md:text-[10px] text-slate-500 dark:text-slate-400 mt-1 relative z-10">Earning</span>
      </motion.div>

      {/* Node 1 — Tax Calculation */}
      <motion.div
        ref={node1Ref}
        variants={nodeVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: shouldReduceMotion ? 0 : 0.2, ease: EASE }}
        className="relative md:absolute md:top-[10%] md:left-[20%] lg:left-[24%] w-[208px] md:w-[180px] bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-2xl p-3 md:p-4 shadow-xl shadow-slate-200/50 dark:shadow-none z-10 transform-gpu"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-teal-50 dark:bg-teal-900/30 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0">
            <Calculator className="w-4 h-4 md:w-5 md:h-5" />
          </div>
          <div className="space-y-1.5 flex-1">
            <div className="h-1.5 md:h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden relative"><Shimmer /></div>
            <div className="h-1.5 md:h-2 w-2/3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden relative"><Shimmer /></div>
          </div>
        </div>
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <span className="font-mono text-xs md:text-sm font-semibold text-slate-800 dark:text-slate-100">+ ₹4.88 lac</span>
          <span className="text-[9px] md:text-[10px] text-teal-600 font-medium">Calculated</span>
        </div>
      </motion.div>

      {/* Node 2 — GST Compliance */}
      <motion.div
        ref={node2Ref}
        variants={nodeVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: shouldReduceMotion ? 0 : 0.3, ease: EASE }}
        className="relative md:absolute md:bottom-[10%] md:left-[20%] lg:left-[24%] w-[195px] md:w-[160px] bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-2xl p-3 md:p-4 shadow-xl shadow-slate-200/50 dark:shadow-none z-10 transform-gpu"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
            <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5" />
          </div>
          <div className="space-y-1.5 flex-1">
            <div className="h-1.5 md:h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden relative"><Shimmer /></div>
            <div className="h-1.5 md:h-2 w-1/2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden relative"><Shimmer /></div>
          </div>
        </div>
        <div className="mt-2 py-1.5 px-2 bg-slate-50 dark:bg-slate-800 rounded-lg text-center">
          <span className="text-[9px] md:text-[10px] text-slate-500 dark:text-slate-400 font-medium">GST Compliant</span>
        </div>
      </motion.div>

      {/* Hub */}
      <motion.div
        ref={hubRef}
        variants={nodeVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: shouldReduceMotion ? 0 : 0.4, ease: EASE }}
        onAnimationComplete={() => setBeamsReady(true)}
        className="relative md:absolute md:top-1/2 md:-translate-y-1/2 md:left-[55%] lg:left-[55%] md:-translate-x-1/2 w-[104px] h-[104px] md:w-[120px] md:h-[120px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl md:rounded-[32px] flex items-center justify-center shadow-2xl shadow-teal-900/10 dark:shadow-none z-20 transform-gpu"
      >
        {/* Ripple 1 */}
        {!shouldReduceMotion && (
          <motion.div
            className="absolute inset-0 rounded-2xl md:rounded-[32px] border-2 border-teal-400/50"
            animate={{ scale: [1, 1.5], opacity: [1, 0] }}
            transition={{ duration: isMobile ? 8 : 3, repeat: Infinity, ease: "easeOut", delay: 0 }}
            style={{ willChange: "transform, opacity" }}
          />
        )}
        {/* Ripple 2 (Desktop Only) */}
        {!isMobile && !shouldReduceMotion && (
          <motion.div
            className="absolute inset-0 rounded-2xl md:rounded-[32px] border-2 border-teal-400/50"
            animate={{ scale: [1, 1.5], opacity: [1, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeOut", delay: 1.5 }}
            style={{ willChange: "transform, opacity" }}
          />
        )}
        <div className="w-[52px] h-[52px] md:w-[60px] md:h-[60px] bg-white/80 dark:bg-slate-800/80 rounded-xl md:rounded-2xl flex items-center justify-center relative z-10 p-2">
          <div className="absolute inset-0 bg-teal-400/20 blur-xl rounded-full" aria-hidden="true" />
          <img
            src="/logo.png"
            alt="FinTech Solutions"
            width={60}
            height={60}
            decoding="async"
            fetchPriority="high"
            className="w-full h-full object-contain relative z-10"
          />
        </div>
      </motion.div>

      {/* Node 3 — Q3 Revenue */}
      <motion.div
        ref={node3Ref}
        variants={nodeVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: shouldReduceMotion ? 0 : 0.5, ease: EASE }}
        onAnimationComplete={() => setRevenueReady(true)}
        className="relative md:absolute md:top-1/2 md:-translate-y-1/2 md:right-[0%] lg:right-[2%] w-[208px] md:w-[200px] bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-2xl p-3 md:p-4 shadow-xl shadow-slate-200/50 dark:shadow-none z-10 transform-gpu"
      >
        <div className="h-12 md:h-16 w-full relative mb-2">
          <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible" aria-hidden="true">
            <motion.path
              d="M 0 30 Q 20 30 40 20 T 70 10 T 100 0 L 100 40 L 0 40 Z"
              fill="url(#greenGradient)"
              animate={revenueReady ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 1.2, ease: "easeOut" }}
            />
            <motion.path
              d="M 0 30 Q 20 30 40 20 T 70 10 T 100 0"
              fill="none"
              stroke="#2563eb"
              strokeWidth="1.5"
              strokeLinecap="round"
              animate={revenueReady ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 1.2, ease: "easeOut" }}
            />
            <motion.circle cx="100" cy="0" r="4" fill="#10b981" animate={revenueReady ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }} transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: shouldReduceMotion ? 0 : 0.6 }} />
            <motion.circle cx="70" cy="10" r="3" fill="#10b981" animate={revenueReady ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }} transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: shouldReduceMotion ? 0 : 0.4 }} />
            <motion.circle cx="40" cy="20" r="3" fill="#10b981" animate={revenueReady ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }} transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: shouldReduceMotion ? 0 : 0.2 }} />
          </svg>
        </div>
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          <span className="text-[9px] md:text-[10px] text-slate-500 dark:text-slate-400 font-medium">Q3 Revenue Projection</span>
        </div>
      </motion.div>
    </div>
  );
}
