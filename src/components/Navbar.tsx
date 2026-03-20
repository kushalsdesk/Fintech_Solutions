import { motion, AnimatePresence } from "framer-motion";
import { Building2, Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-x-0 border-t-0">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-teal-600 flex items-center justify-center shadow-sm">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          <span className="font-work font-semibold text-xl tracking-tight text-slate-900">
            FinTech Solutions
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-500">
          <a href="#services" className="hover:text-teal-600 transition-colors">
            Services
          </a>
          <a href="#pricing" className="hover:text-teal-600 transition-colors">
            Pricing
          </a>
          <a href="#clients" className="hover:text-teal-600 transition-colors">
            Clients
          </a>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          className="md:hidden text-slate-500"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden glass border-t border-slate-200 bg-white/90 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              <a
                href="#services"
                className="text-slate-600 hover:text-teal-600 font-medium"
                onClick={() => setIsOpen(false)}
              >
                Services
              </a>
              <a
                href="#pricing"
                className="text-slate-600 hover:text-teal-600 font-medium"
                onClick={() => setIsOpen(false)}
              >
                Pricing
              </a>
              <a
                href="#clients"
                className="text-slate-600 hover:text-teal-600 font-medium"
                onClick={() => setIsOpen(false)}
              >
                Clients
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
