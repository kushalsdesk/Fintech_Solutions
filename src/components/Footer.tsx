import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 pt-24 pb-12 px-6 relative z-10 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:justify-around gap-12 mb-16">
          <div className="max-w-sm">
            <div className="flex items-center gap-2 mb-6">
              <img src="/fintech.png" alt="FinTech Solutions Logo" className="w-8 h-8 object-contain" />
              <span className="font-work font-semibold text-xl tracking-tight text-slate-900">
                FinTech Solutions
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              A One Stop Solution for Individuals and Business Entities.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="https://www.facebook.com/profile.php?id=61580778479631" target="_blank"
                className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 hover:border-slate-300 transition-colors shadow-sm text-slate-600"
              >
                <img src="/social/meta.svg" alt="Meta" className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/fintech_sol26?igsh=cjNrM3ZydTVsZnd0" target="_blank"
                className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 hover:border-slate-300 transition-colors shadow-sm text-slate-600"
              >
                <img src="/social/instagram.svg" alt="Instagram" className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/918348409668" target="_blank"
                className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 hover:border-slate-300 transition-colors shadow-sm text-slate-600"
              >
                <img src="/social/whatsapp.svg" alt="WhatsApp" className="w-4 h-4" />
              </a>
              <a
                href="/about"
                className="h-10 px-5 rounded-full bg-teal-600 text-white text-sm font-medium flex items-center justify-center hover:bg-teal-700 transition-colors shadow-sm ml-2"
              >
                About Us
              </a>
              <a
                href="https://cleartax.in/gst-number-search/19CLTPC2930D1Z5"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-5 rounded-full bg-teal-600 text-white text-sm font-medium flex items-center justify-center hover:bg-teal-700 transition-colors shadow-sm ml-2"
              >
                GSTIN: 19CLTPC2930D1Z5
              </a>
            </div>
          </div>



          <div>
            <h4 className="font-work font-semibold mb-6 text-slate-900">Contact</h4>
            <ul className="space-y-4 text-sm text-slate-500 font-medium">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-teal-600" />
                <span>Kolkata, West Bengal, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 shrink-0 text-teal-600" />
                <span>
                  <a href="tel:+918348409668" className="hover:text-teal-600 transition-colors">8348409668</a>
                  {" / "}
                  <a href="tel:+919851246820" className="hover:text-teal-600 transition-colors">9851246820</a>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 shrink-0 text-teal-600" />
                <a href="mailto:fintechsolutions26@gmail.com" className="hover:text-teal-600 transition-colors">
                  fintechsolutions26@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium">
          <p>© 2026 FinTech Solutions. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-teal-600 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-teal-600 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
