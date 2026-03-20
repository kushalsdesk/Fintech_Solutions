import { useState } from "react";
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

function ServiceCard({ service }: { service: any }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="group relative bg-white rounded-[2rem] p-8 pt-28 transition-transform duration-300 hover:-translate-y-2 flex flex-col h-full overflow-hidden border border-slate-100 shadow-sm">
      {/* Fake cutout matching the section background, with borders to complete the card's outline */}
      <div className="absolute -top-[1px] -left-[1px] w-[96px] h-[96px] bg-slate-50 rounded-br-[2.5rem] border-b border-r border-slate-100 z-0 flex items-center justify-center">
        {/* Engraved Track (Teal Gradient) */}
        <div className="w-[72px] h-[72px] bg-gradient-to-br from-teal-100/60 to-slate-200/60 rounded-full shadow-inner border border-slate-200/50 p-1.5 flex items-center justify-center">
          {/* White Island */}
          <div className="w-full h-full bg-white rounded-full shadow-sm flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
            {service.icon}
          </div>
        </div>
      </div>

      <div className="relative z-10 flex-grow">
        <h3 className="text-2xl font-bold text-slate-900 mb-4">
          {service.title}
        </h3>
        <p className="text-slate-500 text-sm leading-relaxed mb-8">
          {service.description}
        </p>
      </div>

      <div className="relative z-10 mt-auto">
        <button
          onClick={() => setIsExpanded(true)}
          className="inline-flex items-center gap-2 text-sm font-semibold transition-colors text-teal-600 hover:opacity-80"
        >
          Read more <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Overlay for features */}
      <div
        className={`absolute inset-0 bg-white z-20 p-8 flex flex-col transition-transform duration-300 ease-in-out ${
          isExpanded ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-lg font-bold text-slate-900">Key Deliverables</h4>
          <button
            onClick={() => setIsExpanded(false)}
            className="p-2 bg-slate-50 text-slate-500 hover:text-slate-900 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <ul className="space-y-4 flex-grow overflow-y-auto pr-2">
          {service.features.map((feature: string, i: number) => (
            <li key={i} className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0 mt-2" />
              <span className="text-slate-600 text-sm">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section
      id="services"
      className="py-24 md:py-32 px-6 relative z-10 bg-slate-50"
    >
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 pt-6">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
