import React, { useRef, useEffect, useState } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { Calculator, CheckCircle2, Building2 } from "lucide-react";
import { AnimatedBeam } from "@/components/ui/animated-beam";

export function HeroIllustration() {
  const containerRef = useRef<HTMLDivElement>(null);
  const node1Ref = useRef<HTMLDivElement>(null); // Calculated
  const node2Ref = useRef<HTMLDivElement>(null); // GST
  const node3Ref = useRef<HTMLDivElement>(null); // Q3 Revenue
  const node4Ref = useRef<HTMLDivElement>(null); // Earning
  const hubRef = useRef<HTMLDivElement>(null); // Center Hub

  const count = useMotionValue(0);
  const displayCount = useTransform(count, (v) => v.toFixed(2));
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const controls = animate(count, [4.25, 3.68, 2.44, 5.72, 7.79, 6.56, 4.88], {
      duration: 6,
      times: [0, 0.16, 0.33, 0.5, 0.66, 0.83, 1],
      ease: "easeInOut",
      repeat: Infinity,
    });
    return controls.stop;
  }, [count]);

  const Shimmer = () => (
    <motion.div
      className="absolute inset-0 z-10 bg-gradient-to-r from-transparent via-white/60 to-transparent"
      animate={{ x: ["-100%", "200%", "200%", "-100%"] }}
      transition={{ duration: 6, times: [0, 0.4, 0.6, 1], repeat: Infinity, ease: "easeInOut" }}
      style={{ willChange: "transform" }}
    />
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-5xl mx-auto mt-8 md:mt-12 flex flex-col md:block items-center gap-12 md:gap-0 md:h-[500px] z-10"
    >
      {/* SVG Defs for Gradients */}
      <svg className="absolute w-0 h-0">
        <defs>
          <linearGradient id="tealBlue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0d9488" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
      </svg>

      {/* Beams */}
      {isMobile ? (
        <>
          {/* Mobile Beams (Backbone) */}
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={node4Ref}
            toRef={node1Ref}
            isStraight={true}
            pathColor="#e2e8f0"
            pathOpacity={0.5}
            gradientStartColor="#0d9488"
            gradientStopColor="#2563eb"
            duration={4}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={node1Ref}
            toRef={node2Ref}
            isStraight={true}
            pathColor="#e2e8f0"
            pathOpacity={0.5}
            gradientStartColor="#0d9488"
            gradientStopColor="#2563eb"
            duration={4}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={node2Ref}
            toRef={hubRef}
            isStraight={true}
            pathColor="#e2e8f0"
            pathOpacity={0.5}
            gradientStartColor="#0d9488"
            gradientStopColor="#2563eb"
            duration={4}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={hubRef}
            toRef={node3Ref}
            isStraight={true}
            pathColor="#e2e8f0"
            pathOpacity={0.5}
            gradientStartColor="#2563eb"
            gradientStopColor="#10b981"
            duration={4}
          />
        </>
      ) : (
        <>
          {/* Desktop Beams */}
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={node4Ref}
            toRef={hubRef}
            curvature={0}
            pathColor="#e2e8f0"
            pathOpacity={0.5}
            gradientStartColor="#0d9488"
            gradientStopColor="#2563eb"
            duration={8}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={node1Ref}
            toRef={hubRef}
            curvature={-40}
            pathColor="#e2e8f0"
            pathOpacity={0.5}
            gradientStartColor="#0d9488"
            gradientStopColor="#2563eb"
            duration={8}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={node2Ref}
            toRef={hubRef}
            curvature={40}
            pathColor="#e2e8f0"
            pathOpacity={0.5}
            gradientStartColor="#0d9488"
            gradientStopColor="#2563eb"
            duration={8}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={hubRef}
            toRef={node3Ref}
            curvature={0}
            pathColor="#e2e8f0"
            pathOpacity={0.5}
            gradientStartColor="#2563eb"
            gradientStopColor="#10b981"
            duration={8}
          />
        </>
      )}

      {/* Node 4: Currency/Earning (Far Left) */}
      <motion.div
        ref={node4Ref}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="relative md:absolute md:top-1/2 md:-translate-y-1/2 md:left-[0%] lg:left-[2%] w-[130px] h-[130px] md:w-[120px] md:h-[120px] bg-white/90 backdrop-blur-md border border-slate-200 rounded-full flex flex-col items-center justify-center shadow-xl shadow-slate-200/50 z-10"
      >
        <svg
          className="absolute inset-0 w-full h-full -rotate-90"
          viewBox="0 0 100 100"
        >
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="#f1f5f9"
            strokeWidth="6"
          />
          <motion.circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="url(#tealBlue)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="289"
            strokeDashoffset="289"
            animate={{ strokeDashoffset: [289, 40, 40, 289] }}
            transition={{
              duration: 6,
              times: [0, 0.4, 0.6, 1],
              ease: "easeInOut",
              repeat: Infinity,
            }}
            style={{ willChange: "stroke-dashoffset" }}
          />
        </svg>
        <span className="text-xl md:text-3xl font-work font-medium text-slate-800 relative z-10">
          ₹
        </span>
        <span className="text-[9px] md:text-[10px] text-slate-500 mt-1 relative z-10">
          Earning
        </span>
      </motion.div>

      {/* Node 1: Tax/Calculation Card (Mid Left Top) */}
      <motion.div
        ref={node1Ref}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative md:absolute md:top-[10%] md:left-[20%] lg:left-[24%] w-[208px] md:w-[180px] bg-white/90 backdrop-blur-md border border-slate-200 rounded-2xl p-3 md:p-4 shadow-xl shadow-slate-200/50 z-10"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
            <Calculator className="w-4 h-4 md:w-5 md:h-5" />
          </div>
          <div className="space-y-1.5 flex-1">
            <div className="h-1.5 md:h-2 w-full bg-slate-200 rounded-full overflow-hidden relative">
              <Shimmer />
            </div>
            <div className="h-1.5 md:h-2 w-2/3 bg-slate-100 rounded-full overflow-hidden relative">
              <Shimmer />
            </div>
          </div>
        </div>
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <span className="font-mono text-xs md:text-sm font-semibold text-slate-800 flex items-center">
            + ₹<motion.span>{displayCount}</motion.span> lac
          </span>
          <span className="text-[9px] md:text-[10px] text-teal-600 font-medium">
            Calculated
          </span>
        </div>
      </motion.div>

      {/* Node 2: Packaging/Compliance (Mid Left Bottom) */}
      <motion.div
        ref={node2Ref}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="relative md:absolute md:bottom-[10%] md:left-[20%] lg:left-[24%] w-[195px] md:w-[160px] bg-white/90 backdrop-blur-md border border-slate-200 rounded-2xl p-3 md:p-4 shadow-xl shadow-slate-200/50 z-10"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
            <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5" />
          </div>
          <div className="space-y-1.5 flex-1">
            <div className="h-1.5 md:h-2 w-full bg-slate-200 rounded-full overflow-hidden relative">
              <Shimmer />
            </div>
            <div className="h-1.5 md:h-2 w-1/2 bg-slate-100 rounded-full overflow-hidden relative">
              <Shimmer />
            </div>
          </div>
        </div>
        <div className="mt-2 py-1.5 px-2 bg-slate-50 rounded-lg text-center">
          <span className="text-[9px] md:text-[10px] text-slate-500 font-medium">
            GST Compliant
          </span>
        </div>
      </motion.div>

      {/* Central Hub */}
      <motion.div
        ref={hubRef}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="relative md:absolute md:top-1/2 md:-translate-y-1/2 md:left-[55%] lg:left-[55%] md:-translate-x-1/2 w-[104px] h-[104px] md:w-[120px] md:h-[120px] bg-white border border-slate-200 rounded-2xl md:rounded-[32px] flex items-center justify-center shadow-2xl shadow-teal-900/10 z-20"
      >
        {/* Ripple 1 */}
        <motion.div
          className="absolute inset-0 rounded-2xl md:rounded-[32px] border-2 border-teal-400/50"
          animate={{ scale: [1, 1.5], opacity: [1, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeOut",
            delay: 0,
          }}
          style={{ willChange: "transform, opacity" }}
        />
        {/* Ripple 2 */}
        <motion.div
          className="absolute inset-0 rounded-2xl md:rounded-[32px] border-2 border-teal-400/50"
          animate={{ scale: [1, 1.5], opacity: [1, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeOut",
            delay: 1.5,
          }}
          style={{ willChange: "transform, opacity" }}
        />
        <div className="w-[52px] h-[52px] md:w-[60px] md:h-[60px] bg-teal-50/80 rounded-xl md:rounded-2xl flex items-center justify-center relative z-10">
          <div className="absolute inset-0 bg-teal-400/20 blur-xl rounded-full"></div>
          <Building2 className="w-5 h-5 md:w-8 md:h-8 text-teal-600 relative z-10" />
        </div>
      </motion.div>

      {/* Node 3: Growth/Chart (Right) */}
      <motion.div
        ref={node3Ref}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="relative md:absolute md:top-1/2 md:-translate-y-1/2 md:right-[0%] lg:right-[2%] w-[208px] md:w-[200px] bg-white/90 backdrop-blur-md border border-slate-200 rounded-2xl p-3 md:p-4 shadow-xl shadow-slate-200/50 z-10"
      >
        <div className="h-12 md:h-16 w-full relative mb-2">
          <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible">
            <motion.path
              d="M 0 30 Q 20 30 40 20 T 70 10 T 100 0"
              fill="none"
              stroke="url(#tealBlue)"
              strokeWidth="3"
              strokeLinecap="round"
              animate={{ pathLength: [0, 1, 1, 0] }}
              transition={{ duration: 6, times: [0, 0.4, 0.6, 1], ease: "easeInOut", repeat: Infinity }}
            />
            <motion.circle
              cx="100" cy="0" r="4" fill="#2563eb"
              animate={{ scale: [0, 0, 1, 1, 0, 0], opacity: [0, 0, 1, 1, 0, 0] }}
              transition={{ duration: 6, times: [0, 0.35, 0.4, 0.6, 0.65, 1], repeat: Infinity }}
            />
            <motion.circle
              cx="70" cy="10" r="3" fill="#0d9488"
              animate={{ scale: [0, 0, 1, 1, 0, 0], opacity: [0, 0, 1, 1, 0, 0] }}
              transition={{ duration: 6, times: [0, 0.25, 0.3, 0.7, 0.75, 1], repeat: Infinity }}
            />
            <motion.circle
              cx="40" cy="20" r="3" fill="#0d9488"
              animate={{ scale: [0, 0, 1, 1, 0, 0], opacity: [0, 0, 1, 1, 0, 0] }}
              transition={{ duration: 6, times: [0, 0.15, 0.2, 0.8, 0.85, 1], repeat: Infinity }}
            />
          </svg>
        </div>
        <div className="pt-2 border-t border-slate-100">
          <span className="text-[9px] md:text-[10px] text-slate-500 font-medium">
            Q3 Revenue Projection
          </span>
        </div>
      </motion.div>
    </div>
  );
}
