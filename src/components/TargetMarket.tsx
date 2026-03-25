import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users2, Heart, MessageSquareHeart, ChevronDown } from "lucide-react";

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

const reviews = [
  { name: "Rahul S.", text: "Saved us hours of tax filing!" },
  { name: "Priya M.", text: "Best financial advisory." },
  { name: "Amit K.", text: "Highly recommend for startups." },
  { name: "Sneha R.", text: "Smooth GST registration." }
];

const faqs = [
  {
    question: "How long does it take to register a company?",
    answer: "Typically, company registration takes 7-14 working days, depending on document availability and government processing times."
  },
  {
    question: "Do I need to visit your office for tax filing?",
    answer: "Not at all! Our entire process is 100% online. You can securely upload your documents through our portal."
  },
  {
    question: "What is included in the Premium Plan?",
    answer: "The Premium Plan includes full accounting, GST, TDS, Payroll management, tax planning, and a dedicated account manager."
  },
  {
    question: "Can I upgrade my plan later?",
    answer: "Yes, you can upgrade your plan at any time. The prorated amount will be adjusted in your next billing cycle."
  }
];

const carouselItems = [
  {
    image: "/city.jpg",
    badgeTitle: "Trusted by",
    badgeValue: "50+",
    badgeSubtitle: "Businesses",
  },
  {
    image: "/tax.jpg",
    badgeTitle: "Successfully Filed",
    badgeValue: "1k+",
    badgeSubtitle: "Tax Returns",
  },
  {
    image: "/trust.jpg",
    badgeTitle: "Client Rating",
    badgeValue: "4.5/5",
    badgeSubtitle: "on Google Reviews",
  },
];

export function TargetMarket() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselItems.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="clients"
      className="py-32 px-6 relative z-10 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-work font-semibold mb-6 text-slate-900 dark:text-white">
              We Served & got Loved{" "}
              <Heart className="w-10 h-10 inline-block fill-red-500 text-red-500 animate-pulse align-middle" />
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl font-light mb-12 leading-relaxed">
              From local shops to growing tech startups, we provide tailored
              financial and digital solutions to help you scale efficiently.
            </p>

            <div className="space-y-10">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 dark:bg-teal-900/30 flex items-center justify-center shrink-0 border border-teal-100 dark:border-teal-800 text-teal-600 dark:text-teal-400 shadow-sm">
                  <Users2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-work font-medium mb-4 text-slate-900 dark:text-white">
                    Industries
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {markets.map((market, i) => (
                      <span
                        key={i}
                        className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-teal-200 dark:hover:border-teal-800 hover:bg-teal-50 dark:hover:bg-teal-900/30 transition-colors cursor-default"
                      >
                        {market}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-900/30 flex items-center justify-center shrink-0 border border-rose-100 dark:border-rose-800 text-rose-600 dark:text-rose-400 shadow-sm">
                  <MessageSquareHeart className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-work font-medium mb-4 text-slate-900 dark:text-white">
                    Reviews & Feedback
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {reviews.map((review, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:border-rose-200 dark:hover:border-rose-800 hover:bg-rose-50/50 dark:hover:bg-rose-900/30 transition-colors cursor-default"
                      >
                        <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                          "{review.text}" <span className="text-slate-400 dark:text-slate-500 ml-1">- {review.name}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="relative h-[500px] rounded-3xl overflow-hidden glass-card border border-slate-200 dark:border-slate-800 shadow-2xl shadow-slate-200/50 dark:shadow-none"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent z-10"></div>

            <AnimatePresence mode="wait">
              <motion.img
                key={currentIndex}
                src={carouselItems[currentIndex].image}
                alt="Business professionals"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>

            <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-6 py-5 rounded-2xl border border-white/20 dark:border-slate-700/50 inline-block shadow-lg"
                >
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">
                    {carouselItems[currentIndex].badgeTitle}
                  </p>
                  <p className="text-3xl font-work font-semibold text-slate-900 dark:text-white">
                    {carouselItems[currentIndex].badgeValue}{" "}
                    <span className="text-lg font-medium text-slate-500 dark:text-slate-400">
                      {carouselItems[currentIndex].badgeSubtitle}
                    </span>
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Carousel Indicators Removed */}
          </div>
        </div>

        {/* FAQ Section */}
        <div
          className="mt-32 max-w-3xl mx-auto w-full"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-4xl font-work font-semibold text-slate-900 dark:text-white mb-4">Frequently Asked Questions</h3>
            <p className="text-slate-500 dark:text-slate-400">Got questions? We've got answers.</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 overflow-hidden shadow-sm hover:shadow-md dark:hover:shadow-none transition-shadow">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  <span className="font-work font-medium text-lg text-slate-900 dark:text-white">{faq.question}</span>
                  <motion.div
                    initial={false}
                    animate={{ rotate: openFaq === index ? 0 : -90 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <ChevronDown className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                  </motion.div>
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="p-6 pt-0 text-slate-600 dark:text-slate-400 leading-relaxed bg-white dark:bg-slate-900">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
