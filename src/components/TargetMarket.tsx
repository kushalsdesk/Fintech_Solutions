import { motion } from "motion/react";
import { MapPin, Users2 } from "lucide-react";

const markets = [
  "Small Traders",
  "Retail Stores",
  "Doctors",
  "Consultants",
  "Freelancers",
  "Restaurants",
  "Startups",
  "Online Businesses",
  "Local Manufacturers",
];

const locations = ["Durgapur", "Asansol", "Burdwan", "Kolkata"];

export function TargetMarket() {
  return (
    <section
      id="clients"
      className="py-32 px-6 relative z-10 border-t border-slate-100 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-slate-900">
              Who We Serve
            </h2>
            <p className="text-slate-500 text-lg md:text-xl font-light mb-12 leading-relaxed">
              From local shops to growing tech startups, we provide tailored
              financial and digital solutions to help you scale efficiently.
            </p>

            <div className="space-y-10">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center shrink-0 border border-teal-100 text-teal-600 shadow-sm">
                  <Users2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-4 text-slate-900">
                    Industries
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {markets.map((market, i) => (
                      <span
                        key={i}
                        className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-50 text-slate-600 border border-slate-200 hover:border-teal-200 hover:bg-teal-50 transition-colors cursor-default"
                      >
                        {market}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0 border border-blue-100 text-blue-600 shadow-sm">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-4 text-slate-900">
                    Locations
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {locations.map((loc, i) => (
                      <span
                        key={i}
                        className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-50 text-slate-600 border border-slate-200 hover:border-blue-200 hover:bg-blue-50 transition-colors cursor-default"
                      >
                        {loc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] rounded-3xl overflow-hidden glass-card border border-slate-200 shadow-2xl shadow-slate-200/50"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent z-10"></div>
            <img
              src="https://picsum.photos/seed/business/800/1000?blur=2"
              alt="Business professionals"
              className="w-full h-full object-cover opacity-90 mix-blend-multiply"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
              <div className="bg-white/90 backdrop-blur-md px-6 py-5 rounded-2xl border border-white/20 inline-block shadow-lg">
                <p className="text-sm font-medium text-slate-500 mb-1">
                  Trusted by
                </p>
                <p className="text-3xl font-bold text-slate-900 tracking-tight">
                  500+{" "}
                  <span className="text-lg font-medium text-slate-500">
                    Businesses
                  </span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
