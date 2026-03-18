import { motion } from "framer-motion";
import {
  Calculator,
  Landmark,
  Users,
  Briefcase,
  PieChart,
  Globe,
} from "lucide-react";

const services = [
  {
    title: "Taxation Services",
    description:
      "Comprehensive ITR 1-7 filing, strategic tax planning, advance tax computation, and expert handling of capital gains & scrutiny notices.",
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
      "End-to-end GST solutions including registration, timely return filing (GSTR1, GSTR3B, GSTR9), advisory, and professional notice replies.",
    icon: <Landmark className="w-6 h-6 text-blue-600" />,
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
      "Seamless PF & ESI registration, optimized salary structuring, and accurate monthly payroll processing for your growing team.",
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
      "Quick and hassle-free MSME, Trade License, Professional Tax, FSSAI, and Shop & Establishment registrations to get you started.",
    icon: <Briefcase className="w-6 h-6 text-blue-600" />,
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
      "Meticulous monthly accounting, preparation of financial statements, balance sheets, P&L, and thorough audit preparation.",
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
      "Modern website development, high-converting landing pages, SEO optimization, and professional business email setup.",
    icon: <Globe className="w-6 h-6 text-blue-600" />,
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

function ServiceCard({
  service,
  index,
  totalCards,
}: {
  service: any;
  index: number;
  totalCards: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="sticky w-full max-w-4xl mx-auto mb-[40vh]"
      style={{
        top: `calc(8vh + ${index * 20}px)`,
        zIndex: index,
      }}
    >
      <div className="bg-white/95 backdrop-blur-xl border border-slate-200 p-6 md:p-10 relative overflow-y-auto max-h-[80vh] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] group shadow-2xl shadow-slate-200/50 rounded-[2rem] transition-all hover:shadow-slate-300/60">
        {/* Subtle background gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50/50 to-blue-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 md:mb-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-slate-50 flex items-center justify-center border border-slate-100 shadow-sm group-hover:scale-110 transition-transform duration-300 shrink-0">
                {service.icon}
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-slate-900">
                {service.title}
              </h3>
            </div>
            <span className="inline-flex w-fit text-xs font-semibold text-teal-600 bg-teal-50 px-4 py-1.5 rounded-full border border-teal-100">
              {service.stats}
            </span>
          </div>

          {/* Creative Paragraph */}
          <div className="relative pl-5 md:pl-6 py-4 md:py-5 border-l-4 border-teal-500/40 bg-gradient-to-r from-teal-50/50 to-transparent rounded-r-2xl mb-8 md:mb-10">
            <p className="text-slate-700 text-base md:text-lg leading-relaxed font-medium italic">
              "{service.description}"
            </p>
          </div>

          {/* Features List (Always visible) */}
          <div>
            <h4 className="text-xs md:text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 md:mb-6">
              Key Deliverables
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
              {service.features.map((feature: string, i: number) => (
                <div
                  key={i}
                  className="flex items-start gap-3"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0 mt-2" />
                  <span className="text-slate-600 font-medium text-sm md:text-base">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 px-6 relative z-10 bg-slate-50/50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 md:mb-24 text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-slate-900">
            Everything you need to scale
          </h2>
          <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto font-light">
            We handle the complexities of taxation, compliance, and digital
            presence so you can focus on what matters most—your business.
          </p>
        </div>

        <div className="relative pb-10 md:pb-32">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              service={service}
              index={index}
              totalCards={services.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
