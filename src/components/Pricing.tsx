
import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

const packages = [
  {
    name: "Starter Plan",
    price: "₹1,999",
    period: "/month",
    description: "Perfect for freelancers and small traders starting out.",
    features: [
      "Basic Accounting",
      "GST Filing",
      "Business Advisory",
      "Email Support",
    ],
    popular: false,
  },
  {
    name: "Business Plan",
    price: "₹4,999",
    period: "/month",
    description: "Ideal for growing SMEs and established retail stores.",
    features: [
      "Advanced Accounting",
      "GST & TDS Filing",
      "Compliance Management",
      "Priority Support",
    ],
    popular: true,
  },
  {
    name: "Premium Plan",
    price: "₹9,999",
    period: "/month",
    description: "Comprehensive solution for larger businesses and startups.",
    features: [
      "Full Accounting",
      "GST, TDS & Payroll",
      "Tax Planning",
      "Website Maintenance",
      "Dedicated Account Manager",
    ],
    popular: false,
  },
];

const oneTimeServices = [
  { name: "ITR Filing", price: "₹800 – ₹3,000" },
  { name: "GST Registration", price: "₹1,200 – ₹3,500" },
  { name: "MSME Registration", price: "₹500 – ₹1,200" },
  { name: "PAN / TAN", price: "₹300 – ₹800" },
  { name: "Trade License", price: "₹1,500 – ₹5,000" },
  { name: "Business Website", price: "₹8,000 – ₹25,000" },
  { name: "E-commerce Website", price: "₹20,000 – ₹60,000" },
  { name: "Landing Page", price: "₹4,000 – ₹8,000" },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-32 px-6 relative z-10 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-slate-900">
            Transparent Pricing
          </h2>
          <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto font-light">
            Choose a monthly package that fits your business needs, or opt for
            our one-time services.
          </p>
        </div>

        {/* Monthly Packages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`glass-card p-8 flex flex-col relative ${pkg.popular ? "border-teal-500 shadow-[0_8px_30px_rgba(13,148,136,0.12)] ring-1 ring-teal-500/20" : ""}`}
            >
              {pkg.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-teal-500 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-bold mb-2 text-slate-900">
                {pkg.name}
              </h3>
              <p className="text-slate-500 text-sm mb-6 h-10">
                {pkg.description}
              </p>
              <div className="mb-8">
                <span className="text-4xl font-bold tracking-tight text-slate-900">
                  {pkg.price}
                </span>
                <span className="text-slate-500 text-sm font-medium">
                  {pkg.period}
                </span>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {pkg.features.map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-slate-600 text-sm"
                  >
                    <CheckCircle2
                      className={`w-5 h-5 shrink-0 ${pkg.popular ? "text-teal-500" : "text-slate-400"}`}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3.5 rounded-xl font-semibold transition-all shadow-sm ${pkg.popular ? "bg-teal-600 text-white hover:bg-teal-700 hover:shadow-md" : "bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100"}`}
              >
                Select Plan
              </button>
            </motion.div>
          ))}
        </div>

        {/* One-Time Services Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="glass-card p-8 md:p-12 bg-slate-50/50"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
            <div>
              <h3 className="text-2xl font-bold mb-2 text-slate-900">
                One-Time Services
              </h3>
              <p className="text-slate-500 text-sm">
                A la carte services for specific needs.
              </p>
            </div>
            <button className="text-sm font-semibold text-teal-600 hover:text-teal-700 transition-colors flex items-center gap-1">
              View full catalog <span className="text-lg leading-none">→</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-6">
            {oneTimeServices.map((service, index) => (
              <div
                key={index}
                className="flex justify-between items-center py-3 border-b border-slate-200/60"
              >
                <span className="text-slate-700 font-medium">
                  {service.name}
                </span>
                <span className="text-slate-500 font-mono text-sm bg-white px-2 py-1 rounded border border-slate-100">
                  {service.price}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
