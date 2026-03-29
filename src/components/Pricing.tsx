import { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { CheckCircle2, ArrowRight, Leaf, Building2, Crown } from "lucide-react";

function AnimatedPrice({ value }: { value: number }) {
  const count = useMotionValue(value);
  const display = useTransform(count, (latest) =>
    Math.round(latest).toLocaleString("en-IN")
  );

  const prevValue = useRef(value);

  useEffect(() => {
    const controls = animate(count, value, {
      duration: 0.6,
      ease: "easeOut",
    });
    prevValue.current = value;
    return controls.stop;
  }, [value]);

  return <motion.span>{display}</motion.span>;
}

const packages = [
  {
    name: "Starter Plan",
    badge: "STANDARD",
    icon: Leaf,
    monthlyPrice: 1999,
    yearlyPrice: 19999,
    description:
      "Perfect for freelancers and small traders starting out with a clean and simple setup.",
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
    badge: "MOST POPULAR",
    icon: Building2,
    monthlyPrice: 4999,
    yearlyPrice: 49999,
    description:
      "The comprehensive solution for growing SMEs looking for fully customized financial management.",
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
    badge: "PREMIUM",
    icon: Crown,
    monthlyPrice: 9999,
    yearlyPrice: 99999,
    description:
      "For businesses seeking a solid foundation with room for refinement and dedicated support.",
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
  { name: "Digital Signature Certificate", price: "₹1,500 – ₹3,000" },
  { name: "Import-Export Code", price: "₹2,000 – ₹5,500" },
  { name: "Business Website", price: "₹8,000 – ₹25,000" },
  { name: "E-commerce Website", price: "₹20,000 – ₹60,000" },
  { name: "Landing Page", price: "₹4,000 – ₹8,000" },
];


export function Pricing() {
  const [isYearly, setIsYearly] = useState(false);
  const [isAnimatingPrice, setIsAnimatingPrice] = useState(false);

  useEffect(() => {
    setIsAnimatingPrice(true);
    const timer = setTimeout(() => {
      setIsAnimatingPrice(false);
    }, 600); // matches the 0.6s duration of AnimatedPrice
    return () => clearTimeout(timer);
  }, [isYearly]);

  return (
    <section
      id="pricing"
      className="py-32 px-6 relative z-10 bg-transparent overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-5xl font-work font-semibold mb-6 text-slate-900 dark:text-white">
            Transparent Pricing
          </h2>
          <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto font-sans font-semibold">
            Find the ideal plan that fits your budget and goals. Make informed
            choices with ease.
          </p>
        </div>

        {/* Monthly / Yearly Toggle */}
        <div className="flex justify-center mb-20">
          <div className="bg-slate-200 dark:bg-slate-800 p-1.5 rounded-full inline-flex relative shadow-inner">
            <div
              className={`absolute inset-y-1.5 left-1.5 w-[calc(50%-6px)] bg-white dark:bg-slate-700 rounded-full shadow-sm transition-transform duration-300 ease-out ${isYearly ? "translate-x-full" : "translate-x-0"
                }`}
            />
            <button
              onClick={() => setIsYearly(false)}
              className={`relative z-10 px-8 py-2.5 text-sm font-semibold rounded-full transition-colors duration-300 ${!isYearly
                ? "text-slate-900 dark:text-white"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`relative z-10 px-8 py-2.5 text-sm font-semibold rounded-full transition-colors duration-300 flex items-center justify-center ${isYearly
                ? "text-slate-900 dark:text-white"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                }`}
            >
              Yearly
              <span
                className={`absolute -top-2.5 -right-3 text-[10px] font-extrabold px-2 py-0.5 rounded-full transition-all duration-300 shadow-sm ${isYearly
                  ? "bg-emerald-100 text-emerald-700 scale-100 opacity-100"
                  : "bg-slate-200 text-slate-500 scale-90 opacity-0 pointer-events-none"
                  }`}
              >
                save 16%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="flex flex-col lg:flex-row justify-center items-stretch gap-6 lg:gap-4 mb-32 max-w-6xl mx-auto">
          {packages.map((pkg, index) => {
            const isMiddle = index === 1;
            const isRight = index === 2;

            return (
              <div
                key={pkg.name}
                className={`relative w-full max-w-sm p-8 md:p-10 rounded-[2rem] transition-all duration-500 flex flex-col cursor-pointer transform-gpu bg-white dark:bg-slate-900 border
                  ${isMiddle
                    ? "z-20 border-slate-200 dark:border-slate-800 shadow-2xl lg:scale-105 lg:mx-2 shadow-[0_0_40px_rgba(20,184,166,0.25)] border-teal-200 dark:border-teal-800"
                    : "z-10 border-slate-200 dark:border-slate-800 shadow-lg hover:shadow-xl hover:border-teal-400 dark:hover:border-teal-600 mobile-card-active"
                  }
                  ${isRight ? "overflow-hidden group" : "group"}
                `}
              >
                {/* Premium Card Gradient — visible on mobile always, hover on desktop */}
                {isRight && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-br from-teal-200/50 via-emerald-100/30 to-teal-300/50 dark:from-teal-900/50 dark:via-emerald-900/30 dark:to-teal-800/50 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-500 z-0 rounded-[2rem]" />
                    <div className="absolute inset-0 overflow-hidden rounded-[2rem] z-0 pointer-events-none">
                      <div className="absolute inset-0 w-[150%] h-full bg-gradient-to-r from-transparent via-white dark:via-slate-800 to-transparent -translate-x-[150%] group-hover:translate-x-[100%] transition-transform duration-[1.2s] ease-in-out skew-x-12" />
                    </div>
                  </>
                )}

                <div className="relative z-10 flex flex-col h-full">
                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center mb-6 transition-colors duration-300 ${isMiddle
                      ? "bg-teal-500 text-white shadow-md shadow-teal-500/20"
                      : "bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 lg:bg-slate-100 lg:dark:bg-slate-800 lg:text-slate-700 lg:dark:text-slate-300 lg:group-hover:bg-teal-50 lg:group-hover:dark:bg-teal-900/30 lg:group-hover:text-teal-600 lg:group-hover:dark:text-teal-400"
                      }`}
                  >
                    <pkg.icon className="w-6 h-6" />
                  </div>

                  {/* Badge */}
                  <div
                    className={`text-[10px] font-semibold px-3 py-1.5 rounded-full w-fit mb-6 tracking-widest uppercase ${isMiddle
                      ? "bg-teal-100 dark:bg-teal-900/50 text-teal-700 dark:text-teal-300"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                      }`}
                  >
                    {pkg.badge}
                  </div>

                  {/* Price */}
                  <div className="mb-6 flex items-start flex-wrap md:flex-nowrap gap-2">
                    <div className="flex items-start shrink-0">
                      <span className="text-2xl font-semibold mt-1.5 mr-1 text-slate-500 dark:text-slate-400">
                        ₹
                      </span>
                      <span className="text-6xl md:text-5xl xl:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                        <AnimatedPrice
                          value={isYearly ? pkg.yearlyPrice : pkg.monthlyPrice}
                        />
                      </span>
                    </div>
                    <span className={`mt-2 text-[10px] font-bold px-2 py-1 rounded-md bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 border border-teal-100 dark:border-teal-800 self-start shrink-0 transition-opacity duration-300 ${isAnimatingPrice ? "opacity-0" : "opacity-100"}`}>
                      +18% GST
                    </span>
                  </div>

                  {/* Billing label */}
                  <p className="text-xs text-slate-400 -mt-4 mb-6 font-medium">
                    {isYearly ? "per year" : "per month"}
                  </p>

                  {/* Description */}
                  <p className="text-sm mb-8 leading-relaxed text-slate-500 dark:text-slate-400">
                    {pkg.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-5 mb-10 grow">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm font-medium"
                      >
                        <CheckCircle2
                          className={`w-5 h-5 shrink-0 ${isMiddle ? "text-teal-500" : "text-slate-400"
                            }`}
                        />
                        <span className="text-slate-700 dark:text-slate-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Footer CTA */}
                  <a
                    href={`https://wa.me/918348409668?text=${encodeURIComponent(
                      `Hello, I'm interested in the ${pkg.name} (${isYearly ? "Yearly" : "Monthly"}) plan.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto pt-6 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between relative z-10 group/btn"
                  >
                    <span
                      className={`text-sm font-semibold transition-colors text-slate-900 dark:text-white lg:group-hover:text-teal-600 lg:group-hover:dark:text-teal-400 ${!isMiddle ? "text-teal-600 dark:text-teal-400 lg:text-slate-900 lg:dark:text-white" : ""
                        }`}
                    >
                      Get started
                    </span>
                    <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 overflow-hidden relative bg-teal-50 dark:bg-teal-900/30 lg:bg-slate-50 lg:dark:bg-slate-800 lg:group-hover:bg-teal-50 lg:group-hover:dark:bg-teal-900/30 group-hover/btn:bg-teal-100 group-hover/btn:dark:bg-teal-900/50">
                      <ArrowRight className="w-4 h-4 absolute transition-all duration-300 translate-x-0 opacity-100 lg:-translate-x-8 lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100 text-teal-600" />
                      <ArrowRight className="w-4 h-4 absolute transition-all duration-300 translate-x-8 opacity-0 lg:translate-x-0 lg:opacity-100 lg:group-hover:translate-x-8 lg:group-hover:opacity-0 text-slate-400" />
                    </div>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* One-Time Services */}
        <div
          className="p-8 md:p-12 bg-white/60 dark:bg-slate-900 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-[2rem] shadow-xl shadow-slate-200/50 dark:shadow-none transition-all duration-500 hover:-translate-y-1 hover:border-teal-400/30 hover:shadow-[0_12px_40px_-12px_rgba(45,212,191,0.2)]"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
            <div>
              <h3 className="text-2xl font-work font-semibold mb-2 text-slate-900 dark:text-white">
                One-Time Services
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                We also provide services for specific needs.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-6">
            {oneTimeServices.map((service) => (
              <div
                key={service.name}
                className="flex justify-between items-center py-3 border-b border-slate-200/60 dark:border-slate-800 hover:border-teal-200 dark:hover:border-teal-800 transition-colors"
              >
                <span className="text-slate-700 dark:text-slate-300 font-medium">
                  {service.name}
                </span>
                <span className="text-slate-500 dark:text-slate-300 font-mono text-sm bg-white dark:bg-black px-3 py-1 rounded-lg border border-slate-100 dark:border-slate-800 shadow-sm">
                  {service.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
