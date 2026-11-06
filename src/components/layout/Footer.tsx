import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";

// Social Icons as lightweight SVG components
function LinkedinIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95C18.05 21.45 22 17.19 22 12z" />
    </svg>
  );
}

function XIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative w-full bg-[#f8faf9] border-t border-[#dce9e7] pt-0 pb-12 text-[#2b3035] transition-colors">
      {/* Floating "Ready to Architect" CTA Card (Sitting half on section above, half on footer, Cynbit Teal Theme) */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -translate-y-1/2 -mb-16 sm:-mb-20 md:-mb-24">
        <div className="relative rounded-3xl sm:rounded-[2.5rem] bg-gradient-to-r from-[#006067] via-[#00555c] to-[#004247] text-white p-8 sm:p-12 md:p-14 lg:p-16 shadow-[0_30px_90px_rgba(0,96,103,0.40)] border border-teal-300/25 overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-8 sm:gap-10">
          {/* Subtle Ambient Cynbit Teal Radial Glow */}
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(45,212,191,0.18),transparent_65%)]"
            aria-hidden="true"
          />

          {/* Abstract Overlapping Geometric Teal & Cyan Circles (Veylox Geometry in Cynbit Palette) */}
          <div
            className="pointer-events-none absolute -right-16 sm:-right-10 md:right-0 -bottom-16 sm:-bottom-10 md:bottom-auto md:top-1/2 md:-translate-y-1/2 w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] lg:w-[500px] lg:h-[500px] opacity-80 md:opacity-95 z-0"
            aria-hidden="true"
          >
            {/* Large Circle (Upper-Right) - Deep Oceanic Teal */}
            <div
              className="absolute top-2 right-2 sm:top-4 sm:right-4 w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] lg:w-[380px] lg:h-[380px] rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 65% 35%, #008790 0%, #005c63 55%, #00363a 100%)",
                opacity: 0.8,
              }}
            />

            {/* Medium Circle (Lower-Left, Overlapping) - Luminous Cyan/Teal */}
            <div
              className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 w-[150px] h-[150px] sm:w-[200px] sm:h-[200px] lg:w-[240px] lg:h-[240px] rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 45% 45%, #14b8a6 0%, #0d9488 55%, #00565d 100%)",
                opacity: 0.9,
                boxShadow: "0 15px 35px rgba(0, 45, 50, 0.45)",
              }}
            />
          </div>

          {/* Left Side: Headline, Subtitle, and Action Buttons */}
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem] font-extrabold italic uppercase tracking-tight text-white leading-[1.12]">
              READY TO ARCHITECT<br className="hidden sm:inline" /> YOUR DIGITAL FUTURE?
            </h2>
            <p className="text-sm sm:text-base text-teal-50/90 font-normal mt-3 sm:mt-4 max-w-xl leading-relaxed">
              Start with a discovery phase or schedule a technical deep-dive with our principal systems architects.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 mt-7 sm:mt-8">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-white hover:bg-[#f0faf9] text-[#006067] font-bold text-xs sm:text-sm tracking-[0.12em] uppercase shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-white"
              >
                START DISCOVERY PHASE
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#00464c]/40 hover:bg-[#00464c]/65 text-white border border-white/35 hover:border-white/50 font-semibold text-xs sm:text-sm tracking-[0.12em] uppercase backdrop-blur-xs transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-white"
              >
                SPEAK TO AN ARCHITECT
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12">
          {/* Column 1 – Brand and Contact (Span 4 cols on desktop) */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            <div>
              {/* Logo */}
              <Link
                href="/"
                className="inline-block focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#006067] rounded-sm transition-opacity hover:opacity-90"
                aria-label="Cynbit Home"
              >
                <Image
                  src="/logo-cynbit.svg"
                  alt="Cynbit Technologies Logo"
                  width={160}
                  height={42}
                  className="h-11 w-auto object-contain max-h-11"
                />
              </Link>

              {/* Social Media Icons */}
              <div className="flex items-center space-x-6 mt-7 text-gray-500">
                <a
                  href="https://linkedin.com/company/cynbit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1 hover:text-[#006067] transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#006067] rounded-xs"
                  aria-label="Cynbit LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://instagram.com/cynbit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1 hover:text-[#006067] transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#006067] rounded-xs"
                  aria-label="Cynbit Instagram"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com/cynbit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1 hover:text-[#006067] transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#006067] rounded-xs"
                  aria-label="Cynbit Facebook"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://x.com/cynbit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1 hover:text-[#006067] transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#006067] rounded-xs"
                  aria-label="Cynbit X"
                >
                  <XIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Email & Phone Contact Block */}
            <div className="space-y-4 pt-4">
              {/* Email */}
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-full bg-[#e6f4f2] text-[#006067] flex items-center justify-center shrink-0">
                  <Mail size={16} aria-hidden="true" />
                </div>
                <a
                  href="mailto:opportunities@cynbit.in"
                  className="text-sm font-semibold text-gray-800 hover:text-[#006067] transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#006067] rounded-xs"
                >
                  opportunities@cynbit.in
                </a>
              </div>

              {/* Phone Numbers */}
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-full bg-[#e6f4f2] text-[#006067] flex items-center justify-center shrink-0 mt-0.5">
                  <Phone size={16} aria-hidden="true" />
                </div>
                <div className="text-sm font-semibold text-gray-800 flex flex-col space-y-1">
                  <a
                    href="tel:+918947962667"
                    className="hover:text-[#006067] transition-colors"
                  >
                    +91 89479 62667
                  </a>
                  <a
                    href="tel:+917891209777"
                    className="hover:text-[#006067] transition-colors"
                  >
                    +91 78912 09777
                  </a>
                  <a
                    href="tel:+918302337367"
                    className="hover:text-[#006067] transition-colors"
                  >
                    +91 83023 37367
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2 – Explore (Span 2 cols on desktop) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold text-[#006067] tracking-[0.18em] uppercase mb-5">
              EXPLORE
            </h3>
            <ul className="space-y-3.5 text-sm text-gray-700">
              <li>
                <Link
                  href="/#about"
                  className="hover:text-[#006067] transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#006067] rounded-xs"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/#team"
                  className="hover:text-[#006067] transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#006067] rounded-xs"
                >
                  Core Team
                </Link>
              </li>
              <li>
                <Link
                  href="/#services"
                  className="hover:text-[#006067] transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#006067] rounded-xs"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  href="/#products"
                  className="hover:text-[#006067] transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#006067] rounded-xs"
                >
                  Product Suite
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 – Impact (Span 2 cols on desktop) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold text-[#006067] tracking-[0.18em] uppercase mb-5">
              IMPACT
            </h3>
            <ul className="space-y-3.5 text-sm text-gray-700">
              <li>
                <Link
                  href="/#initiatives"
                  className="hover:text-[#006067] transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#006067] rounded-xs"
                >
                  Social Initiatives
                </Link>
              </li>
              <li>
                <Link
                  href="/#blog"
                  className="hover:text-[#006067] transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#006067] rounded-xs"
                >
                  Expert Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/#privacy"
                  className="hover:text-[#006067] transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#006067] rounded-xs"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/#support"
                  className="hover:text-[#006067] transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#006067] rounded-xs"
                >
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 – Stay Connected (Span 4 cols on desktop) */}
          <div className="lg:col-span-4 flex flex-col justify-start">
            <h3 className="text-xs font-bold text-[#006067] tracking-[0.18em] uppercase mb-5">
              STAY CONNECTED
            </h3>

            {/* Newsletter Subscription Card */}
            <div className="bg-[#edf4f3]/70 border border-[#d6e5e3] rounded-2xl p-6 shadow-xs hover:border-[#b8d7d3] transition-colors">
              <h4 className="text-base font-bold text-gray-900">
                Subscribe to our Briefing
              </h4>
              <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                Join 25k+ architects receiving our weekly technical and strategic deep-dives.
              </p>
              <div className="mt-5">
                <a
                  href="mailto:opportunities@cynbit.in?subject=Subscribe%20to%20Cynbit%20Briefing"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#006067] hover:bg-[#004e54] text-white text-xs font-bold uppercase tracking-[0.12em] shadow-xs hover:shadow-md transition-all duration-200 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#006067]"
                >
                  <span>JOIN THE NEWSLETTER</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Headquarters Card */}
            <div className="bg-[#edf4f3]/50 border border-[#d6e5e3] rounded-2xl p-4 mt-4 flex items-start gap-3 hover:border-[#b8d7d3] transition-colors">
              <div className="mt-0.5 text-gray-700 shrink-0">
                <MapPin size={16} aria-hidden="true" />
              </div>
              <div>
                <span className="block text-[10px] font-bold text-[#006067] tracking-[0.16em] uppercase">
                  HEADQUARTERS
                </span>
                <p className="text-xs font-semibold text-gray-800 mt-0.5 leading-snug">
                  32/115 Pratap Nagar, Jaipur
                </p>
                <p className="text-[11px] text-gray-500 mt-0.5">
                  Rajasthan, 302033
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="border-t border-gray-200/70 mt-14 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-medium text-gray-400 tracking-[0.14em] uppercase">
          <p className="text-center sm:text-left">
            © 2026 CYNBIT TECHNOLOGIES. ENGINEERED FOR OPTIMISM.
          </p>
          <div className="flex items-center space-x-6 sm:space-x-8">
            <Link
              href="/#terms"
              className="hover:text-[#006067] transition-colors focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#006067]"
            >
              TERMS
            </Link>
            <Link
              href="/#cookies"
              className="hover:text-[#006067] transition-colors focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#006067]"
            >
              COOKIES
            </Link>
            <Link
              href="/#navigation"
              className="hover:text-[#006067] transition-colors focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#006067]"
            >
              NAVIGATION
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
