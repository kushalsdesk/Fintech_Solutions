import { Users2, Target, Shield, Award } from "lucide-react";

export function About() {
  return (
    <main id="about" className="pt-24 pb-16 min-h-screen relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold font-work text-slate-900 dark:text-white mb-6">
            About Us
          </h1>
          <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
            We are a team of dedicated financial experts, tax consultants, and digital strategists committed to simplifying business operations and driving growth for our clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <h2 className="text-3xl font-semibold font-work text-slate-900 dark:text-white mb-6">
              Our Mission
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              Our mission is to empower businesses and individuals by providing comprehensive, transparent, and technology-driven financial and compliance solutions. We believe that managing taxes, accounting, and legal requirements shouldn't be a hurdle to your success.
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              By combining industry expertise with modern digital tools, we ensure that our clients stay compliant, optimize their finances, and focus on what they do best: growing their business.
            </p>
          </div>
          <div className="relative h-[400px] rounded-3xl overflow-hidden glass-card border border-slate-200 dark:border-slate-800 shadow-2xl">
            <img
              src="/hq.webp"
              alt="Our Office"
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-linear-to-t from-slate-900/80 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8">
              <p className="text-white font-medium text-lg">Headquartered in the heart of the financial district.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {[
            { icon: Users2, title: "Client-Centric", desc: "Your success is our priority. We tailor solutions to fit your unique needs." },
            { icon: Target, title: "Result-Oriented", desc: "We focus on delivering measurable outcomes and optimizing your financial health." },
            { icon: Shield, title: "Integrity & Trust", desc: "Transparency and ethical practices are the foundation of everything we do." },
            { icon: Award, title: "Excellence", desc: "We strive for the highest standards in service delivery and professional expertise." },
          ].map((value, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-900/30 flex items-center justify-center text-teal-600 dark:text-teal-400 mb-4">
                <value.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold font-work text-slate-900 dark:text-white mb-2">{value.title}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
