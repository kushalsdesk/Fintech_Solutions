import { motion, useScroll, useTransform } from "framer-motion";
import React, { useRef } from "react";
import {
  FileText,
  Calculator,
  Landmark,
  Users,
  Briefcase,
  FileSignature,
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
  },
  {
    title: "GST Services",
    description:
      "End-to-end GST solutions including registration, timely return filing (GSTR1, GSTR3B, GSTR9), advisory, and professional notice replies.",
    icon: <Landmark className="w-6 h-6 text-blue-600" />,
    stats: "Zero Penalties",
  },
  {
    title: "Payroll & HR Compliance",
    description:
      "Seamless PF & ESI registration, optimized salary structuring, and accurate monthly payroll processing for your growing team.",
    icon: <Users className="w-6 h-6 text-teal-600" />,
    stats: "Automated Processing",
  },
  {
    title: "Business Registrations",
    description:
      "Quick and hassle-free MSME, Trade License, Professional Tax, FSSAI, and Shop & Establishment registrations to get you started.",
    icon: <Briefcase className="w-6 h-6 text-blue-600" />,
    stats: "Fast Turnaround",
  },
  {
    title: "Accounting & Bookkeeping",
    description:
      "Meticulous monthly accounting, preparation of financial statements, balance sheets, P&L, and thorough audit preparation.",
    icon: <PieChart className="w-6 h-6 text-teal-600" />,
    stats: "Real-time Insights",
  },
  {
    title: "Digital Services",
    description:
      "Modern website development, high-converting landing pages, SEO optimization, and professional business email setup.",
    icon: <Globe className="w-6 h-6 text-blue-600" />,
    stats: "Digital Growth",
  },
];

function ServiceCard({
  service,
  index,
}: {
  key?: React.Key | number | string;
  service: any;
  index: number;
}) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: isEven ? -50 : 50,
        rotateY: isEven ? 10 : -10,
        scale: 0.9,
      }}
      whileInView={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`relative w-full md:w-[45%] ${isEven ? "md:mr-auto" : "md:ml-auto"} mb-16 md:mb-24 perspective-1000`}
    >
      <div className="glass-card p-8 relative overflow-hidden group">
        {/* Subtle background gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50/50 to-blue-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100 shadow-sm group-hover:scale-110 transition-transform duration-300">
              {service.icon}
            </div>
            <span className="text-xs font-semibold text-teal-600 bg-teal-50 px-3 py-1 rounded-full border border-teal-100">
              {service.stats}
            </span>
          </div>

          <h3 className="text-2xl font-bold mb-3 text-slate-900">
            {service.title}
          </h3>
          <p className="text-slate-500 leading-relaxed font-light">
            {service.description}
          </p>

          <div className="mt-8 pt-6 border-t border-slate-100">
            <a
              href="#"
              className="inline-flex items-center text-sm font-semibold text-slate-900 hover:text-teal-600 transition-colors"
            >
              Explore details{" "}
              <span className="ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                →
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Connecting line to center (desktop only) */}
      <div
        className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-[10%] border-t-2 border-dashed border-slate-200 ${isEven ? "-right-[10%]" : "-left-[10%]"}`}
      ></div>
      {/* Node on the center line */}
      <div
        className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-teal-500 ring-4 ring-white ${isEven ? "-right-[10%] translate-x-1.5" : "-left-[10%] -translate-x-1.5"}`}
      ></div>
    </motion.div>
  );
}

export function Services() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="services" className="py-32 px-6 relative z-10 bg-slate-50/50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-slate-900">
            Everything you need to scale
          </h2>
          <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto font-light">
            We handle the complexities of taxation, compliance, and digital
            presence so you can focus on what matters most—your business.
          </p>
        </div>

        <div className="relative" ref={containerRef}>
          {/* Central Timeline Line (Desktop only) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 -translate-x-1/2">
            <motion.div
              className="w-full bg-gradient-to-b from-teal-500 to-blue-500 origin-top"
              style={{ height: lineHeight }}
            />
          </div>

          <div className="flex flex-col relative w-full perspective-[1000px]">
            {services.map((service, index) => (
              <ServiceCard key={index} service={service} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
