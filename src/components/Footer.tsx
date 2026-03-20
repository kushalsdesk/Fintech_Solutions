import {
  Building2,
  Mail,
  Phone,
  MapPin,
  Instagram,
  Facebook,
  MessageCircle,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 pt-24 pb-12 px-6 relative z-10 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-teal-600 flex items-center justify-center shadow-sm">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <span className="font-work font-semibold text-xl tracking-tight text-slate-900">
                FinTech Solutions
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              A One Stop Solution for Individuals and Business Entities.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 hover:border-slate-300 transition-colors shadow-sm text-slate-600"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 hover:border-slate-300 transition-colors shadow-sm text-slate-600"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 hover:border-slate-300 transition-colors shadow-sm text-slate-600"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-work font-semibold mb-6 text-slate-900">Services</h4>
            <ul className="space-y-4 text-sm text-slate-500 font-medium">
              <li>
                <a href="#" className="hover:text-teal-600 transition-colors">
                  Taxation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-600 transition-colors">
                  GST Services
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-600 transition-colors">
                  Payroll Compliance
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-600 transition-colors">
                  Business Registrations
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-600 transition-colors">
                  Digital Services
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-work font-semibold mb-6 text-slate-900">Company</h4>
            <ul className="space-y-4 text-sm text-slate-500 font-medium">
              <li>
                <a href="#" className="hover:text-teal-600 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-600 transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-600 transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-600 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-work font-semibold mb-6 text-slate-900">Contact</h4>
            <ul className="space-y-4 text-sm text-slate-500 font-medium">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-teal-600" />
                <span>Durgapur, West Bengal, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 shrink-0 text-teal-600" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 shrink-0 text-teal-600" />
                <span>hello@fintechsolutions.in</span>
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
