import { Users2, Target, Shield, Award, Quote } from "lucide-react";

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

        <div className="mb-24 bg-slate-50 dark:bg-slate-900/50 rounded-3xl p-8 md:p-12 border border-slate-200 dark:border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-teal-500/10 dark:bg-teal-400/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-64 h-64 bg-blue-500/10 dark:bg-blue-400/10 rounded-full blur-3xl"></div>

          <div className="flex flex-col md:flex-row gap-12 items-center relative z-10">
            <div className="w-full md:w-1/3 flex justify-center">
              <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl">
                <img
                  src="/header.jpg"
                  alt="Suvodeep Chanda - Founder"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="w-full md:w-2/3 text-center md:text-left">
              <div className="relative">
                <Quote className="absolute -top-4 -left-2 md:-left-6 w-10 h-10 text-teal-500/20 dark:text-teal-400/20 rotate-180" />
                <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed italic mb-8 relative z-10 pl-4 md:pl-0">
                  "In an era where technology and AI are rapidly changing how we do business, we believe that true trust is built on human connection. While we leverage cutting-edge tools to provide efficient and accurate services, our core remains deeply human. We are real people, managing real businesses, and we care about your success just as much as you do. You're not just a number to an algorithm; you're a valued partner to our team."
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white ">Suvodeep Chanda</h3>
                <p className="text-teal-600 dark:text-teal-400 font-medium mt-1">& TEAM</p>
              </div>
            </div>
          </div>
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
