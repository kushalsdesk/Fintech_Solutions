import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-x-0 border-t-0">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.png" alt="FinTech Solutions Logo" className="w-8 h-8 object-contain" />
          <span className="font-work font-semibold text-xl tracking-tight text-slate-900 dark:text-white">
            FinTech Solutions
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-500 dark:text-slate-400">
          <Link to="/" hash="services" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
            Services
          </Link>
          <Link to="/" hash="pricing" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
            Pricing
          </Link>
          <Link to="/" hash="clients" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
            Clients
          </Link>
          <Link to="/about/#about" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
            About Us
          </Link>
          <ThemeToggle />
        </div>

        {/* Mobile Nav Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <button
            className="text-slate-500 dark:text-slate-400"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden glass border-t border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              <Link
                to="/"
                hash="services"
                className="text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 font-medium"
                onClick={() => setIsOpen(false)}
              >
                Services
              </Link>
              <Link
                to="/"
                hash="pricing"
                className="text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 font-medium"
                onClick={() => setIsOpen(false)}
              >
                Pricing
              </Link>
              <Link
                to="/"
                hash="clients"
                className="text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 font-medium"
                onClick={() => setIsOpen(false)}
              >
                Clients
              </Link>
              <Link
                to="/about"
                className="text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 font-medium"
                onClick={() => setIsOpen(false)}
              >
                About Us
              </Link>
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-300 font-medium">Theme</span>
                <ThemeToggle />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
