import React, { useState } from "react";
import {
  Calculator,
  Landmark,
  Users,
  Briefcase,
  PieChart,
  Globe,
  ArrowRight,
  X,
} from "lucide-react";

const services = [
  {
    title: "Taxation Services",
    description:
      "Comprehensive ITR 1-7 filing, strategic tax planning, advance tax computation, and expert handling of capital gains & scrutiny notices. We ensure your filings are accurate and submitted well before deadlines, giving you complete peace of mind.",
    icon: <Calculator className="w-6 h-6 text-teal-600" />,
    stats: "100% Compliance",
    features: [
      "ITR 1-7 Filing",
      "Strategic Tax Planning",
      "Advance Tax Computation",
      "Capital Gains Management",
      "Scrutiny Notice Handling",
    ],
  },
  {
    title: "GST Services",
    description:
      "End-to-end GST solutions including registration, timely return filing (GSTR1, GSTR3B, GSTR9), advisory, and professional notice replies. Stay fully compliant with changing regulations while optimizing your tax outflows.",
    icon: <Landmark className="w-6 h-6 text-teal-600" />,
    stats: "Zero Penalties",
    features: [
      "GST Registration",
      "GSTR1, GSTR3B, GSTR9 Filing",
      "GST Advisory & Consultation",
      "Professional Notice Replies",
      "Input Tax Credit Reconciliation",
    ],
  },
  {
    title: "Payroll & HR Compliance",
    description:
      "Seamless PF & ESI registration, optimized salary structuring, and accurate monthly payroll processing for your growing team. We handle the paperwork so you can focus on building a happy, productive workforce.",
    icon: <Users className="w-6 h-6 text-teal-600" />,
    stats: "Automated Processing",
    features: [
      "PF & ESI Registration",
      "Optimized Salary Structuring",
      "Monthly Payroll Processing",
      "TDS on Salary Deductions",
      "Labor Law Compliance",
    ],
  },
  {
    title: "Business Registrations",
    description:
      "Quick and hassle-free MSME, Trade License, Professional Tax, FSSAI, and Shop & Establishment registrations to get you started. Start your entrepreneurial journey on the right legal footing without the bureaucratic hassle.",
    icon: <Briefcase className="w-6 h-6 text-teal-600" />,
    stats: "Fast Turnaround",
    features: [
      "MSME / Udyam Registration",
      "Trade License Procurement",
      "Professional Tax Registration",
      "FSSAI Food License",
      "Shop & Establishment Act",
    ],
  },
  {
    title: "Accounting & Bookkeeping",
    description:
      "Meticulous monthly accounting, preparation of financial statements, balance sheets, P&L, and thorough audit preparation. Get crystal-clear visibility into your financial health to make informed strategic decisions.",
    icon: <PieChart className="w-6 h-6 text-teal-600" />,
    stats: "Real-time Insights",
    features: [
      "Monthly Accounting & Ledger",
      "Financial Statement Preparation",
      "Balance Sheet & P&L",
      "Thorough Audit Preparation",
      "Cash Flow Management",
    ],
  },
  {
    title: "Digital Services",
    description:
      "Modern website development, high-converting landing pages, SEO optimization, and professional business email setup. Transform your online presence into a powerful lead-generation engine that works 24/7.",
    icon: <Globe className="w-6 h-6 text-teal-600" />,
    stats: "Digital Growth",
    features: [
      "Modern Website Development",
      "High-Converting Landing Pages",
      "SEO Optimization",
      "Professional Business Email",
      "Cloud Hosting Setup",
    ],
  },
];

const ServiceCard: React.FC<{ service: any }> = ({ service }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="group relative h-full">
      <div className="relative bg-white dark:bg-slate-900 rounded-[2rem] p-8 flex flex-col h-full overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm">

        <div className="relative z-10 flex-grow flex flex-col">
          {/* Header aligned to the right of the cutout */}
          <div className="flex items-center min-h-[64px] ml-[84px] mb-6">
            <h3 className="text-xl font-work font-medium text-slate-900 dark:text-white leading-tight">
              {service.title}
            </h3>
          </div>

          <p className="text-slate-500 dark:text-slate-400 text-[15px] leading-loose tracking-wide mb-8">
            {service.description}
          </p>
        </div>

        <div className="relative z-10 mt-auto flex justify-end">
          <button
            onClick={() => setIsExpanded(true)}
            className="inline-flex items-center gap-2 text-sm font-semibold transition-colors text-teal-600 dark:text-teal-400 hover:opacity-80"
          >
            Read more <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Overlay for features */}
        <div
          className={`absolute inset-0 bg-white dark:bg-slate-900 z-20 p-8 flex flex-col transition-transform duration-300 ease-in-out ${isExpanded ? "translate-y-0" : "translate-y-full"
            }`}
        >
          <div className="flex items-start justify-between mb-6">
            <div className="min-h-[64px] ml-[84px] flex items-center">
              <h4 className="text-lg font-work font-medium text-slate-900 dark:text-white">Key Deliverables</h4>
            </div>
            <button
              onClick={() => setIsExpanded(false)}
              className="p-2 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-full transition-colors mt-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <ul className="space-y-4 flex-grow overflow-y-auto pr-2">
            {service.features.map((feature: string, i: number) => (
              <li key={i} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0 mt-2" />
                <span className="text-slate-600 dark:text-slate-300 text-[15px] leading-relaxed tracking-wide">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="absolute -top-[1px] -left-[1px] w-[104px] h-[104px] bg-white/40 dark:bg-slate-950/40 backdrop-blur-md rounded-br-[2.5rem] border-b border-r border-slate-100 dark:border-slate-800 z-30 pointer-events-none">

        {/* Engraved Track (Teal Gradient) */}
        <div className="absolute top-4 left-4 w-[72px] h-[72px] bg-gradient-to-br from-teal-100/60 to-slate-200/60 dark:from-teal-900/40 dark:to-slate-800/60 rounded-full shadow-inner border border-slate-200/50 dark:border-slate-700/50 p-1.5 flex items-center justify-center pointer-events-auto">

          {/* White Island */}
          <div className="w-full h-full bg-white dark:bg-slate-900 rounded-full shadow-sm flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
            {service.icon}
          </div>

        </div>

      </div>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 px-6 relative z-10 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 md:mb-24 text-center">
          <h2 className="text-3xl md:text-5xl font-work font-semibold mb-6 text-slate-900 dark:text-white">
            Everything you need to scale
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-sans font-semibold">
            We handle the complexities of taxation, compliance, and digital
            presence so you can focus on what matters most—your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 pt-6">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
