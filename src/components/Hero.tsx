import { motion } from "motion/react";
import { ArrowRight, ChevronRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden flex flex-col items-center justify-center text-center px-6">
      <div className="glow-bg"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-medium text-slate-600 mb-8"
      >
        <span className="flex h-2 w-2 rounded-full bg-teal-500 animate-pulse"></span>
        <span>Now accepting new clients for FY 2026-27</span>
        <ChevronRight className="w-3 h-3 ml-1 text-slate-400" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter max-w-5xl mx-auto leading-[1.1] text-slate-900"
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
        className="mt-8 text-lg md:text-xl text-slate-500 max-w-2xl mx-auto font-light leading-relaxed"
      >
        Taxation, compliance, accounting, and digital services—all under one
        roof. Focus on growing your business while we handle the complexities.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-10 flex flex-col sm:flex-row items-center gap-4"
      >
        <button className="bg-slate-900 text-white px-8 py-4 rounded-full font-medium flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 hover:shadow-xl hover:-translate-y-0.5 w-full sm:w-auto justify-center">
          Explore Services <ArrowRight className="w-4 h-4" />
        </button>
        <button className="bg-white border border-slate-200 text-slate-700 px-8 py-4 rounded-full font-medium hover:bg-slate-50 transition-all shadow-sm w-full sm:w-auto justify-center">
          Book Consultation
        </button>
      </motion.div>

      {/* Advanced SVG Illustration */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        className="mt-20 w-full max-w-5xl mx-auto relative"
      >
        <div className="w-full aspect-[16/9] md:aspect-[21/9] relative rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-2xl shadow-teal-900/5">
          <svg
            viewBox="0 0 1000 400"
            className="w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="tealBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0d9488" />
                <stop offset="100%" stopColor="#2563eb" />
              </linearGradient>
              <linearGradient id="cardGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#f8fafc" />
              </linearGradient>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="20" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
              <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow
                  dx="0"
                  dy="8"
                  stdDeviation="12"
                  floodOpacity="0.06"
                  floodColor="#0f172a"
                />
              </filter>

              <pattern
                id="grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>

            {/* Background Grid */}
            <rect width="100%" height="100%" fill="url(#grid)" />

            {/* Central Glow */}
            <circle
              cx="500"
              cy="200"
              r="150"
              fill="url(#tealBlue)"
              opacity="0.05"
              filter="url(#glow)"
            />
            <circle
              cx="500"
              cy="200"
              r="80"
              fill="url(#tealBlue)"
              opacity="0.08"
              filter="url(#glow)"
            />

            {/* Connecting Lines */}
            <path
              d="M 280 150 C 350 150 400 200 500 200"
              fill="none"
              stroke="url(#tealBlue)"
              strokeWidth="2"
              strokeDasharray="6 6"
              opacity="0.5"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="100"
                to="0"
                dur="3s"
                repeatCount="indefinite"
              />
            </path>
            <path
              d="M 720 250 C 650 250 600 200 500 200"
              fill="none"
              stroke="url(#tealBlue)"
              strokeWidth="2"
              strokeDasharray="6 6"
              opacity="0.5"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="0"
                to="100"
                dur="3s"
                repeatCount="indefinite"
              />
            </path>
            <path
              d="M 300 300 C 380 300 450 200 500 200"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              opacity="0.4"
            />
            <path
              d="M 700 100 C 620 100 550 200 500 200"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              opacity="0.4"
            />

            {/* Element 1: Tax/Calculation Card (Left) */}
            <g transform="translate(120, 80)" filter="url(#shadow)">
              <rect
                width="180"
                height="110"
                rx="16"
                fill="url(#cardGrad)"
                stroke="#e2e8f0"
                strokeWidth="1"
              />
              <rect
                x="20"
                y="20"
                width="36"
                height="36"
                rx="10"
                fill="#0d9488"
                opacity="0.1"
              />
              <path
                d="M30 38 h16 M30 30 h16 M30 46 h8"
                stroke="#0d9488"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <rect x="70" y="25" width="60" height="6" rx="3" fill="#cbd5e1" />
              <rect x="70" y="40" width="40" height="6" rx="3" fill="#e2e8f0" />
              <rect x="20" y="75" width="140" height="1" fill="#e2e8f0" />
              <text
                x="20"
                y="95"
                fontFamily="monospace"
                fontSize="13"
                fontWeight="600"
                fill="#0f172a"
              >
                + ₹1,25,000
              </text>
              <text
                x="115"
                y="94"
                fontFamily="sans-serif"
                fontSize="10"
                fill="#10b981"
              >
                Calculated
              </text>
            </g>

            {/* Element 2: Packaging/Compliance (Bottom Left) */}
            <g transform="translate(160, 240)" filter="url(#shadow)">
              <rect
                width="160"
                height="90"
                rx="16"
                fill="url(#cardGrad)"
                stroke="#e2e8f0"
                strokeWidth="1"
              />
              <circle cx="35" cy="35" r="14" fill="#2563eb" opacity="0.1" />
              <path
                d="M30 35 l3 3 l7 -7"
                fill="none"
                stroke="#2563eb"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x="60"
                y="25"
                width="70"
                height="5"
                rx="2.5"
                fill="#cbd5e1"
              />
              <rect
                x="60"
                y="40"
                width="40"
                height="5"
                rx="2.5"
                fill="#e2e8f0"
              />
              <rect
                x="20"
                y="60"
                width="120"
                height="16"
                rx="8"
                fill="#f1f5f9"
              />
              <text
                x="80"
                y="71"
                fontFamily="sans-serif"
                fontSize="9"
                fontWeight="500"
                fill="#64748b"
                textAnchor="middle"
              >
                GST Compliant
              </text>
            </g>

            {/* Element 3: Growth/Chart (Right) */}
            <g transform="translate(680, 60)" filter="url(#shadow)">
              <rect
                width="200"
                height="130"
                rx="16"
                fill="url(#cardGrad)"
                stroke="#e2e8f0"
                strokeWidth="1"
              />
              <path
                d="M 20 90 Q 60 90 80 60 T 140 40 T 180 20"
                fill="none"
                stroke="url(#tealBlue)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="180" cy="20" r="5" fill="#2563eb" />
              <circle cx="140" cy="40" r="4" fill="#0d9488" />
              <circle cx="80" cy="60" r="4" fill="#0d9488" />
              <rect x="20" y="105" width="160" height="1" fill="#e2e8f0" />
              <text
                x="20"
                y="120"
                fontFamily="sans-serif"
                fontSize="10"
                fill="#64748b"
              >
                Q3 Revenue Projection
              </text>
            </g>

            {/* Element 4: Currency/Earning (Bottom Right) */}
            <g transform="translate(660, 220)" filter="url(#shadow)">
              <rect
                width="140"
                height="140"
                rx="70"
                fill="url(#cardGrad)"
                stroke="#e2e8f0"
                strokeWidth="1"
              />
              <circle
                cx="70"
                cy="70"
                r="50"
                fill="none"
                stroke="#f1f5f9"
                strokeWidth="8"
              />
              <circle
                cx="70"
                cy="70"
                r="50"
                fill="none"
                stroke="url(#tealBlue)"
                strokeWidth="8"
                strokeDasharray="200 314"
                strokeLinecap="round"
                transform="rotate(-90 70 70)"
              >
                <animate
                  attributeName="stroke-dasharray"
                  values="0 314; 200 314"
                  dur="2s"
                  fill="freeze"
                />
              </circle>
              <text
                x="70"
                y="78"
                fontFamily="sans-serif"
                fontSize="24"
                fontWeight="bold"
                fill="#0f172a"
                textAnchor="middle"
              >
                ₹
              </text>
              <text
                x="70"
                y="95"
                fontFamily="sans-serif"
                fontSize="10"
                fill="#64748b"
                textAnchor="middle"
              >
                Earning
              </text>
            </g>

            {/* Central Hub */}
            <g transform="translate(440, 140)" filter="url(#shadow)">
              <rect
                width="120"
                height="120"
                rx="32"
                fill="#ffffff"
                stroke="#e2e8f0"
                strokeWidth="1"
              />
              <rect
                x="30"
                y="30"
                width="60"
                height="60"
                rx="16"
                fill="url(#tealBlue)"
                opacity="0.1"
              />
              <path
                d="M50 50 h20 M50 60 h20 M50 70 h10"
                stroke="#0d9488"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="75" cy="70" r="8" fill="#2563eb" />
              <path
                d="M72 70 l2 2 l4 -4"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </svg>
        </div>
      </motion.div>
    </section>
  );
}
